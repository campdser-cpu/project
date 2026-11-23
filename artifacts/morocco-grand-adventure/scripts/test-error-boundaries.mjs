// Permanent regression test for the production two-boundary ErrorBoundary
// design (src/components/ErrorBoundary.tsx, src/components/RouteFailureFallback.tsx,
// wired in src/App.tsx around the LocalizedHead branch and the AnimatedRouter
// branch respectively).
//
// Drives src/main.error-boundary-test.tsx (a permanent isolated harness that
// imports the REAL ErrorBoundary/RouteFailureFallback/LanguageProvider, with
// controllable stub lazy pages standing in for real routes) through a
// throwaway Vite dev server and a real, non-headless Chrome instance via CDP,
// asserting DOM/console outcomes for each required scenario.
//
// Not wired into the fast `test:deterministic` gate -- like the existing SSR
// POC test scripts (scripts/test-ssr-*.mjs), this needs a real browser and a
// dev server, so it is run on demand: `node scripts/test-error-boundaries.mjs`.
//
// Requires: a Chrome/Chromium binary reachable at CHROME_PATH (or the default
// Windows install path), and the project's own `vite` dev dependency.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DEV_PORT = 4198;
const CDP_PORT = 9222;
const BASE = `http://localhost:${DEV_PORT}/test-error-boundary.html`;
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function waitForHttp(url, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (async function poll() {
      try {
        const r = await fetch(url);
        if (r.ok || r.status < 500) return resolve();
      } catch {}
      if (Date.now() - start > timeoutMs) return reject(new Error(`Timed out waiting for ${url}`));
      setTimeout(poll, 300);
    })();
  });
}

async function cdpRun(fail, { path = '/', lang = 'en', waitMs = 2500, delayMs } = {}) {
  const tab = await fetch(`http://localhost:${CDP_PORT}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json());
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const consoleMsgs = [];
  const exceptions = [];
  function send(method, params = {}) {
    return new Promise((resolve) => {
      const msgId = ++id;
      pending.set(msgId, resolve);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
      return;
    }
    if (msg.method === 'Runtime.consoleAPICalled') {
      consoleMsgs.push({ type: msg.params.type, args: msg.params.args.map((a) => a.value ?? a.description).join(' ') });
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      exceptions.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
    }
  });
  await new Promise((resolve) => ws.addEventListener('open', resolve));
  await send('Runtime.enable');
  const delayParam = delayMs != null ? `&delay=${delayMs}` : '';
  const url = `${BASE}?fail=${fail}&lang=${lang}&path=${encodeURIComponent(path)}${delayParam}`;
  await send('Page.navigate', { url });
  await new Promise((r) => setTimeout(r, waitMs));
  const dom = await send('Runtime.evaluate', {
    expression: `JSON.stringify({
      routeBoundaryFallback: !!document.querySelector('[role="alert"]'),
      pageContent: document.querySelector('[data-testid="page-content"]') ? document.querySelector('[data-testid="page-content"]').innerText : null,
      documentTitle: document.title,
      dir: document.documentElement.dir,
      fallbackHeading: document.querySelector('[role="alert"] h1') ? document.querySelector('[role="alert"] h1').innerText : null,
      reloadButton: document.querySelector('[role="alert"] button') ? document.querySelector('[role="alert"] button').innerText : null,
    })`,
    returnByValue: true,
  });
  await send('Target.closeTarget', { targetId: tab.id });
  ws.close();
  return { dom: JSON.parse(dom.result.value), consoleMsgs, exceptions };
}

async function cdpClickReload(fail) {
  const tab = await fetch(`http://localhost:${CDP_PORT}/json/new?about:blank`, { method: 'PUT' }).then((r) => r.json());
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  let navigationCount = 0;
  function send(method, params = {}) {
    return new Promise((resolve) => {
      const msgId = ++id;
      pending.set(msgId, resolve);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
      return;
    }
    if (msg.method === 'Page.frameNavigated') navigationCount++;
  });
  await new Promise((resolve) => ws.addEventListener('open', resolve));
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: `${BASE}?fail=${fail}&path=/` });
  await new Promise((r) => setTimeout(r, 2000));
  navigationCount = 0;
  await send('Runtime.evaluate', { expression: `document.querySelector('[role="alert"] button').click()` });
  await new Promise((r) => setTimeout(r, 1000));
  await send('Target.closeTarget', { targetId: tab.id });
  ws.close();
  return { navigationFired: navigationCount > 0 };
}

function checkTranslationKeys() {
  const locales = ['en', 'fr', 'es', 'it', 'de', 'nl', 'pt', 'zh', 'ja', 'ko', 'ar'];
  const keys = ['error_boundary_heading', 'error_boundary_message', 'error_boundary_reload'];
  const missing = [];
  for (const locale of locales) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, `src/i18n/locales/${locale}.ts`), 'utf8');
    for (const key of keys) {
      if (!content.includes(`${key}:`)) missing.push(`${locale}.${key}`);
    }
  }
  return missing;
}

const results = [];
function expect(name, condition, detail) {
  results.push({ name, pass: !!condition, detail });
  console.log(`${condition ? 'PASS' : 'FAIL'}  ${name}${detail ? '  -- ' + detail : ''}`);
}

async function main() {
  console.log('Starting isolated Vite dev server for the ErrorBoundary regression harness...');
  const vite = spawn('npx', ['vite', '--port', String(DEV_PORT), '--strictPort'], { cwd: PROJECT_ROOT, shell: true });
  vite.stdout.on('data', () => {});
  vite.stderr.on('data', () => {});
  await waitForHttp(`http://localhost:${DEV_PORT}/test-error-boundary.html`, 20000);

  let chrome;
  const cdpAlreadyUp = await fetch(`http://localhost:${CDP_PORT}/json/version`).then(() => true).catch(() => false);
  if (!cdpAlreadyUp) {
    // No `shell: true` here: on Windows, shell:true re-tokenizes the command
    // line through cmd.exe, which mis-splits CHROME_PATH's spaces (e.g.
    // "C:/Program Files/...") unless manually quoted. Passing the path
    // directly to spawn (array args, no shell) goes straight to CreateProcess,
    // which handles the space-containing path correctly on its own.
    // The profile dir MUST live outside the project tree: Vite's dev-server
    // file watcher monitors the whole project root, and Chrome's own profile
    // writes (e.g. Default/Network/Cookies) collide with that watcher
    // (EBUSY), crashing the dev server mid-test -- this is what produced an
    // empty #root here until the profile dir was moved out to the OS temp dir.
    chrome = spawn(CHROME_PATH, [
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${path.join(os.tmpdir(), 'mga-errorboundary-test-chrome-profile')}`,
      '--no-first-run', '--no-default-browser-check', 'about:blank',
    ]);
    chrome.on('error', (err) => console.error('Chrome failed to spawn:', err.message));
    await waitForHttp(`http://localhost:${CDP_PORT}/json/version`, 15000);
  }

  try {
    // Warm-up: Vite's first-ever request after a cold dev-server start has to
    // run esbuild dependency pre-bundling for react/react-dom/wouter/
    // framer-motion/the i18n loaders, which is meaningfully slower than every
    // request after it. Throw away one full run before timing the real
    // assertions so later waits reflect steady-state load time, not cold start.
    await cdpRun('none', { waitMs: 6000 });

    // 1. Successful normal rendering
    {
      const { dom, exceptions } = await cdpRun('none');
      expect('1. Successful normal rendering: page content shows', dom.pageContent !== null, dom.pageContent);
      expect('1. Successful normal rendering: no fallback shown', dom.routeBoundaryFallback === false);
      expect('1. Successful normal rendering: zero uncaught exceptions', exceptions.length === 0);
    }

    // 2. Rejected LocalizedHead lazy import: page remains visible
    {
      const { dom, exceptions } = await cdpRun('localizedhead');
      expect('2. LocalizedHead rejection: page content still renders', dom.pageContent !== null, dom.pageContent);
      expect('2. LocalizedHead rejection: no route-level fallback shown', dom.routeBoundaryFallback === false);
      expect('2. LocalizedHead rejection: zero uncaught exceptions', exceptions.length === 0);
    }

    // 3. Rejected homepage lazy import: route fallback appears
    {
      const { dom, exceptions } = await cdpRun('shared-chunk-via-home');
      expect('3. Homepage lazy rejection: route fallback appears', dom.routeBoundaryFallback === true);
      expect('3. Homepage lazy rejection: head still updates independently', dom.documentTitle === 'stub: head updated');
      expect('3. Homepage lazy rejection: zero uncaught exceptions', exceptions.length === 0);
    }

    // 4. Rejected route-level lazy import: route fallback appears
    {
      const { dom, exceptions } = await cdpRun('route-level', { path: '/tours/x' });
      expect('4. Route-level lazy rejection: route fallback appears', dom.routeBoundaryFallback === true);
      expect('4. Route-level lazy rejection: zero uncaught exceptions', exceptions.length === 0);
    }

    // 5. Synchronous render error inside a route
    {
      const { dom, exceptions } = await cdpRun('render-throw', { path: '/tours/x' });
      expect('5. Synchronous render throw: route fallback appears', dom.routeBoundaryFallback === true);
      expect('5. Synchronous render throw: zero uncaught exceptions', exceptions.length === 0);
    }

    // 6. Reload button invokes the reload action (uses a fail mode that
    // actually produces a fallback at path "/", unlike 'route-level' which
    // only fires on /tours/:id)
    {
      const { navigationFired } = await cdpClickReload('shared-chunk-via-home');
      expect('6. Reload button triggers a real navigation', navigationFired === true);
    }

    // 7. Head updates remain independent of route failures (covered above in #3,
    // re-asserted explicitly here against the LocalizedHead-failure direction too)
    {
      const { dom } = await cdpRun('localizedhead');
      expect('7. Head failure does not block page content (independence, direction A)', dom.pageContent !== null);
      const { dom: dom2 } = await cdpRun('shared-chunk-via-home');
      expect('7. Route failure does not block head updates (independence, direction B)', dom2.documentTitle === 'stub: head updated');
    }

    // 8. RTL fallback rendering in Arabic. delayMs gives loadLocale('ar')
    // (triggered by LanguageProvider's own mount effect -- the same
    // mechanism PageLoader's app_loading text depends on) realistic time to
    // resolve before the simulated failure fires, so this measures real
    // localized content rather than the unrelated loadLocale-vs-render race
    // (t()'s registry is a plain module-level cache, not reactive state, so
    // a component that renders before its locale dict loads won't update
    // later on its own -- a pre-existing i18n-wide characteristic, not
    // something specific to this fallback).
    {
      const { dom } = await cdpRun('route-level', { path: '/tours/x', lang: 'ar', waitMs: 4000, delayMs: 2000 });
      expect('8. RTL: document.documentElement.dir is rtl', dom.dir === 'rtl', dom.dir);
      expect('8. RTL: fallback heading rendered in Arabic (not English fallback key)', !!dom.fallbackHeading && /[\u0600-\u06FF]/.test(dom.fallbackHeading), dom.fallbackHeading);
      expect('8. RTL: reload button rendered in Arabic', !!dom.reloadButton && /[\u0600-\u06FF]/.test(dom.reloadButton), dom.reloadButton);
    }

    // 9. All 11 locales contain the required translation keys
    {
      const missing = checkTranslationKeys();
      expect('9. All 11 locales contain error_boundary_* keys', missing.length === 0, missing.join(', '));
    }
  } finally {
    vite.kill();
    if (chrome) chrome.kill();
  }

  const failed = results.filter((r) => !r.pass);
  console.log();
  console.log(`${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    console.log('FAILED:', failed.map((f) => f.name).join('; '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Test runner crashed:', err);
  process.exitCode = 1;
});
