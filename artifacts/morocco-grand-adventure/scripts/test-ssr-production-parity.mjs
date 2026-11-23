// SSR proof-of-concept — Phase 2.1 Task 1 + Task 4.
//
// Compares the REAL, built production prerender output (scripts/prerender.ts's
// actual dist/{lang}/... files — not a mock, not a re-derivation) against the
// SSR POC's renderFullPageHtml() output, for the same 5 routes, field by
// field. Semantic equivalence, not byte-for-byte: harmless formatting
// differences (attribute order, quote style, JSON key order) are not
// failures — a different TITLE, a missing hreflang code, a duplicate
// BreadcrumbList, or a wrong canonical URL are.
//
// Requires dist/ (a real `npm run build`) and will build the SSR bundle
// itself if dist-ssr/entry-server.js is missing or stale relative to source.
// Run: node scripts/test-ssr-production-parity.mjs
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const ROUTES = [
  { name: 'English homepage', ssrPath: '/en/', prerenderedFile: 'en/index.html', isHome: true },
  { name: 'French homepage', ssrPath: '/fr/', prerenderedFile: 'fr/index.html', isHome: true },
  { name: 'Arabic homepage', ssrPath: '/ar/', prerenderedFile: 'ar/index.html', isHome: true },
  { name: 'Merzouga destination', ssrPath: '/en/destinations/merzouga', prerenderedFile: 'en/destinations/merzouga.html', isHome: false },
  { name: '7-day tour detail', ssrPath: '/en/tours/7-day-imperial-cities-sahara-escape', prerenderedFile: 'en/tours/7-day-imperial-cities-sahara-escape.html', isHome: false },
];

for (const r of ROUTES) {
  const full = path.join(root, 'dist', r.prerenderedFile);
  if (!fs.existsSync(full)) {
    console.error(`Missing real prerendered file: ${full} — run \`npm run build\` first.`);
    process.exit(1);
  }
}

console.log('Building SSR bundle (vite build --ssr)...');
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr --config vite.ssr.config.ts', { cwd: root, stdio: 'inherit' });
const { renderFullPageHtml } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

// ── extraction (semantic, not string-diff) ──────────────────────────────────
function extract(html) {
  const htmlTag = (html.match(/<html([^>]*)>/) ?? [, ''])[1];
  const lang = (htmlTag.match(/lang="([^"]*)"/) ?? [, null])[1];
  const dir = (htmlTag.match(/dir="([^"]*)"/) ?? [, null])[1];
  const title = (html.match(/<title>([^<]*)<\/title>/) ?? [, null])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) ?? [, null])[1];
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) ?? [, null])[1];
  const hreflang = {};
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)) hreflang[m[1]] = m[2];
  const og = {};
  for (const m of html.matchAll(/<meta property="(og:[^"]*)" content="([^"]*)"/g)) {
    // og:locale:alternate and og:image:width/height repeat intentionally (one
    // per alternate locale / a single image) — collect as arrays; everything
    // else is a single scalar value.
    if (og[m[1]] !== undefined) {
      og[m[1]] = Array.isArray(og[m[1]]) ? [...og[m[1]], m[2]] : [og[m[1]], m[2]];
    } else {
      og[m[1]] = m[2];
    }
  }
  const twitter = {};
  for (const m of html.matchAll(/<meta name="(twitter:[^"]*)" content="([^"]*)"/g)) twitter[m[1]] = m[2];
  const heroPreloadCount = (html.match(/sahara-camel-riders-poster\.webp|sahara-caravan-desktop-1920w\.webp/g) ?? []).length;

  const jsonLd = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      jsonLd.push(JSON.parse(m[1]));
    } catch (e) {
      jsonLd.push({ __parseError: e.message, __raw: m[1].slice(0, 200) });
    }
  }
  return { lang, dir, title, description, canonical, hreflang, og, twitter, heroPreloadCount, jsonLd };
}

function typeCounts(jsonLd) {
  const counts = {};
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (node && typeof node === 'object') {
      if (typeof node['@type'] === 'string') counts[node['@type']] = (counts[node['@type']] ?? 0) + 1;
      // Don't recurse into nested objects — top-level blocks and their
      // immediate itemListElement/mainEntity entries is what matters for
      // "how many BreadcrumbList/FAQPage/TouristTrip blocks exist", not
      // deeply-nested incidental @types (e.g. a PostalAddress inside an
      // Organization shouldn't inflate a "how many top-level entities" count).
    }
  };
  for (const block of jsonLd) walk(block);
  return counts;
}

function findByType(jsonLd, type) {
  return jsonLd.find((b) => b && b['@type'] === type);
}

function breadcrumbNames(block) {
  if (!block || !Array.isArray(block.itemListElement)) return null;
  return block.itemListElement.map((i) => ({ name: i.name, item: i.item }));
}

let failures = 0;

for (const route of ROUTES) {
  const label = route.name;
  try {
    const prerendered = extract(fs.readFileSync(path.join(root, 'dist', route.prerenderedFile), 'utf-8'));
    const ssr = extract(await renderFullPageHtml(route.ssrPath));

    // ── scalar fields: must match exactly (these ARE the page's real content) ──
    for (const field of ['lang', 'dir', 'title', 'description', 'canonical']) {
      assert.equal(ssr[field], prerendered[field], `${label}: ${field} mismatch — prerendered="${prerendered[field]}" ssr="${ssr[field]}"`);
    }

    // ── hreflang: same set of codes, same hrefs ──────────────────────────────
    assert.deepEqual(
      Object.keys(ssr.hreflang).sort(),
      Object.keys(prerendered.hreflang).sort(),
      `${label}: hreflang code set mismatch`,
    );
    for (const code of Object.keys(prerendered.hreflang)) {
      assert.equal(ssr.hreflang[code], prerendered.hreflang[code], `${label}: hreflang[${code}] mismatch — prerendered="${prerendered.hreflang[code]}" ssr="${ssr.hreflang[code]}"`);
    }

    // ── Open Graph: core fields must match; locale-alternate lists must match
    // as sets (order is not semantically meaningful) ────────────────────────
    for (const field of ['og:title', 'og:description', 'og:url', 'og:locale', 'og:type', 'og:site_name', 'og:image', 'og:image:alt']) {
      if (prerendered.og[field] === undefined && ssr.og[field] === undefined) continue;
      assert.deepEqual(ssr.og[field], prerendered.og[field], `${label}: ${field} mismatch — prerendered=${JSON.stringify(prerendered.og[field])} ssr=${JSON.stringify(ssr.og[field])}`);
    }
    if (prerendered.og['og:locale:alternate']) {
      const pSet = [].concat(prerendered.og['og:locale:alternate']).sort();
      const sSet = [].concat(ssr.og['og:locale:alternate'] ?? []).sort();
      assert.deepEqual(sSet, pSet, `${label}: og:locale:alternate set mismatch`);
    }

    // ── Twitter ──────────────────────────────────────────────────────────────
    for (const field of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
      if (prerendered.twitter[field] === undefined && ssr.twitter[field] === undefined) continue;
      assert.equal(ssr.twitter[field], prerendered.twitter[field], `${label}: ${field} mismatch`);
    }

    // ── homepage-only elements: hero preload + static single-crumb breadcrumb,
    // present on home, absent elsewhere, in BOTH systems identically ────────
    if (route.isHome) {
      assert.ok(prerendered.heroPreloadCount > 0, `${label}: test setup assumption failed — prerendered homepage should have a hero preload`);
      assert.ok(ssr.heroPreloadCount > 0, `${label}: SSR output is missing the homepage hero preload`);
    } else {
      assert.equal(prerendered.heroPreloadCount, 0, `${label}: test setup assumption failed — prerendered non-home route should have 0 hero preloads`);
      assert.equal(ssr.heroPreloadCount, 0, `${label}: SSR output incorrectly carries the homepage hero preload`);
    }

    // ── JSON-LD: same @type multiset (semantic — not raw script-tag count,
    // which can legitimately differ in formatting/whitespace) ───────────────
    const pCounts = typeCounts(prerendered.jsonLd);
    const sCounts = typeCounts(ssr.jsonLd);
    assert.deepEqual(sCounts, pCounts, `${label}: JSON-LD top-level @type counts mismatch — prerendered=${JSON.stringify(pCounts)} ssr=${JSON.stringify(sCounts)}`);

    // No parse errors in either.
    for (const block of [...prerendered.jsonLd, ...ssr.jsonLd]) {
      assert.ok(!block.__parseError, `${label}: a JSON-LD block failed to parse: ${block.__parseError} (${block.__raw})`);
    }

    // ── Breadcrumb hierarchy: same crumb names + paths, not just same count ──
    const pBreadcrumb = findByType(prerendered.jsonLd, 'BreadcrumbList');
    const sBreadcrumb = findByType(ssr.jsonLd, 'BreadcrumbList');
    assert.deepEqual(breadcrumbNames(sBreadcrumb), breadcrumbNames(pBreadcrumb), `${label}: BreadcrumbList item names/paths mismatch`);

    // ── Duplicate JSON-LD: neither system may carry more than one
    // BreadcrumbList or FAQPage ──────────────────────────────────────────────
    assert.ok((pCounts.BreadcrumbList ?? 0) <= 1, `${label}: test setup assumption failed — prerendered has duplicate BreadcrumbList`);
    assert.ok((sCounts.BreadcrumbList ?? 0) <= 1, `${label}: SSR output has duplicate BreadcrumbList`);
    assert.ok((pCounts.FAQPage ?? 0) <= 1, `${label}: test setup assumption failed — prerendered has duplicate FAQPage`);
    assert.ok((sCounts.FAQPage ?? 0) <= 1, `${label}: SSR output has duplicate FAQPage`);

    console.log(`PASS  ${label}`);
  } catch (err) {
    failures++;
    console.error(`FAIL  ${label}`);
    console.error(`      ${err.message}`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} of ${ROUTES.length} route(s) failed parity.`);
  process.exit(1);
}
console.log(`\nSSR vs. production prerender parity: PASS (${ROUTES.length} routes)`);
