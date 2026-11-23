// SSR proof-of-concept hydration test entry. NOT referenced by the real
// index.html / production build — exists only so a standalone test harness
// (see scripts/ssr-poc-test.mjs) can load a real browser against the actual
// SSR'd output from src/entry-server.tsx and verify hydrateRoot produces zero
// mismatches, without touching src/main.tsx (the real, unmodified production
// entry — still createRoot, still serving all 2,083 pages exactly as today).
import { hydrateRoot } from 'react-dom/client';

import App from './App';

import './index.css';

import { parseLangPath } from './lib/i18n-routing';
import { loadLocale } from './i18n';
import { loadContent } from './i18n/content';
import { loadGuides } from './i18n/guides';
import { loadExperiences } from './i18n/experiences';

async function bootstrap() {
  // The test harness serves this file at a static path (e.g.
  // /ssr-test-en-home.html), not the real app route the SSR content was
  // rendered for — fix up the URL via the History API (no reload) before
  // anything reads window.location, so App()'s own usePathname() sees the
  // same path entry-server.tsx actually rendered.
  const ssrRoute = (window as unknown as { __SSR_TEST_ROUTE__?: string }).__SSR_TEST_ROUTE__;
  if (ssrRoute) window.history.replaceState(null, '', ssrRoute);
  const { lang } = parseLangPath(window.location.pathname);
  const active = lang ?? 'en';
  // Same data this locale's SSR pass registered server-side (ensureRegistered
  // in entry-server.tsx registers ALL locales up front) — loaded here too so
  // the client tree's content matches what was actually rendered into the
  // HTML this script is hydrating against.
  await Promise.all([loadLocale(active), loadContent(active), loadGuides(active), loadExperiences(active)]);
  // Phase 4, Investigation D: instrumentation only — marks a window for
  // exactly the hydrateRoot call's own synchronous work, readable afterward
  // via performance.getEntriesByName('hydrate-duration'). Adds no behavior,
  // not used by any correctness check (Phase 2/3 tests read console/DOM
  // state only, never these marks).
  performance.mark('hydrate-start');
  hydrateRoot(document.getElementById('root')!, <App />);
  performance.mark('hydrate-end');
  performance.measure('hydrate-duration', 'hydrate-start', 'hydrate-end');
}

bootstrap();
