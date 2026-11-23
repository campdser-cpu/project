// SSR proof-of-concept — Phase 3, Tasks 3 + 4 + 5.
//
// 30+ real routes selected from the actual generated sitemap (dist/sitemap.xml)
// — never invented — spanning every page family the Phase 3 route-architecture
// audit found, across 5 locales (en, fr, ar, es, de), deliberately including
// edge cases: a 14-day long-itinerary tour, Arabic RTL destination content,
// FAQ-bearing guide/comparison pages, city-hub vs duration-hub breadcrumb
// depth, and the 'generic' no-schema fallback for ordinary static/listing
// pages. For every route: (1) confirm it actually renders and the real page
// content — not just metadata — is present in the server HTML before any JS
// runs, (2) compare semantically against the real production prerendered
// file for the same URL.
//
// Run: node scripts/test-ssr-route-matrix.mjs
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// { locale, path (app-relative, locale-prefixed), prerenderedFile (relative
// to dist/), type (label only, for the report), isHome, contentNeedle (a
// string that MUST appear in the real prerendered file's body and therefore
// must also appear in the SSR body — proves real content, not just head
// tags, reached the server HTML) }
const ROUTES = [
  // ── Homepage, 5 locales ──────────────────────────────────────────────────
  { locale: 'en', path: '/en/', file: 'en/index.html', type: 'home', isHome: true },
  { locale: 'fr', path: '/fr/', file: 'fr/index.html', type: 'home', isHome: true },
  { locale: 'ar', path: '/ar/', file: 'ar/index.html', type: 'home', isHome: true },
  { locale: 'es', path: '/es/', file: 'es/index.html', type: 'home', isHome: true },
  { locale: 'de', path: '/de/', file: 'de/index.html', type: 'home', isHome: true },

  // ── Tour detail: different templates/edge cases ─────────────────────────
  { locale: 'en', path: '/en/tours/14-day-grand-morocco-journey', file: 'en/tours/14-day-grand-morocco-journey.html', type: 'tour (long itinerary, edge case)' },
  { locale: 'en', path: '/en/tours/3-day-sahara-marrakech', file: 'en/tours/3-day-sahara-marrakech.html', type: 'tour (short, city-hub ancestry)' },
  { locale: 'en', path: '/en/tours/marrakech-essaouira-2-day', file: 'en/tours/marrakech-essaouira-2-day.html', type: 'tour (2-day)' },
  { locale: 'en', path: '/en/tours/agadir-8-day', file: 'en/tours/agadir-8-day.html', type: 'tour (8-day)' },
  { locale: 'en', path: '/en/tours/marrakech-imlil-day-trip', file: 'en/tours/marrakech-imlil-day-trip.html', type: 'tour (day-trip product)' },
  { locale: 'fr', path: '/fr/tours/7-day-imperial-cities-sahara-escape', file: 'fr/tours/7-day-imperial-cities-sahara-escape.html', type: 'tour' },
  { locale: 'ar', path: '/ar/tours/3-day-sahara-marrakech', file: 'ar/tours/3-day-sahara-marrakech.html', type: 'tour (Arabic, RTL)' },
  { locale: 'es', path: '/es/tours/14-day-grand-morocco-journey', file: 'es/tours/14-day-grand-morocco-journey.html', type: 'tour' },
  { locale: 'de', path: '/de/tours/agadir-4-day', file: 'de/tours/agadir-4-day.html', type: 'tour' },

  // ── Destination detail: edge cases ──────────────────────────────────────
  { locale: 'en', path: '/en/destinations/merzouga', file: 'en/destinations/merzouga.html', type: 'destination' },
  { locale: 'en', path: '/en/destinations/ait-ben-haddou', file: 'en/destinations/ait-ben-haddou.html', type: 'destination (UNESCO site)' },
  { locale: 'en', path: '/en/destinations/chefchaouen', file: 'en/destinations/chefchaouen.html', type: 'destination (accented name)' },
  { locale: 'ar', path: '/ar/destinations/chefchaouen', file: 'ar/destinations/chefchaouen.html', type: 'destination (Arabic, RTL, long native title)' },
  { locale: 'fr', path: '/fr/destinations/draa-valley', file: 'fr/destinations/draa-valley.html', type: 'destination' },
  { locale: 'es', path: '/es/destinations/ifrane', file: 'es/destinations/ifrane.html', type: 'destination' },
  { locale: 'de', path: '/de/destinations/taghazout', file: 'de/destinations/taghazout.html', type: 'destination' },

  // ── Blog articles ────────────────────────────────────────────────────────
  { locale: 'en', path: '/en/blog/best-time-to-visit-morocco-sahara', file: 'en/blog/best-time-to-visit-morocco-sahara.html', type: 'blog' },
  { locale: 'es', path: '/es/blog/best-time-to-visit-morocco-sahara', file: 'es/blog/best-time-to-visit-morocco-sahara.html', type: 'blog' },

  // ── Guides / comparisons / travel-info (FAQ-bearing hub-topic pages) ────
  { locale: 'en', path: '/en/merzouga-guide/camel-trekking', file: 'en/merzouga-guide/camel-trekking/index.html', type: 'guide (FAQ)' },
  { locale: 'en', path: '/en/comparisons/marrakech-vs-fes', file: 'en/comparisons/marrakech-vs-fes/index.html', type: 'comparison (FAQ)' },
  { locale: 'de', path: '/de/comparisons/erg-chebbi-vs-erg-chigaga', file: 'de/comparisons/erg-chebbi-vs-erg-chigaga/index.html', type: 'comparison' },
  { locale: 'en', path: '/en/travel-info/best-time-to-visit-morocco', file: 'en/travel-info/best-time-to-visit-morocco/index.html', type: 'travel-info (FAQ)' },
  { locale: 'de', path: '/de/travel-info/atlas-mountains-guide', file: 'de/travel-info/atlas-mountains-guide/index.html', type: 'travel-info' },

  // ── City-hub / duration-hub (breadcrumb depth 3 vs 4) ───────────────────
  { locale: 'en', path: '/en/tours/from-marrakech', file: 'en/tours/from-marrakech/index.html', type: 'city-hub (3-crumb breadcrumb)' },
  { locale: 'en', path: '/en/tours/from-marrakech/5-days', file: 'en/tours/from-marrakech/5-days/index.html', type: 'duration-hub (4-crumb breadcrumb)' },
  { locale: 'fr', path: '/fr/tours/from-fes', file: 'fr/tours/from-fes/index.html', type: 'city-hub' },

  // ── Generic fallback: ordinary static/listing pages, no page-specific
  // JSON-LD by design — proves these still render correctly with safe,
  // accurate metadata even without specialized schema ─────────────────────
  { locale: 'en', path: '/en/tours', file: 'en/tours/index.html', type: 'generic (listing)' },
  { locale: 'en', path: '/en/destinations', file: 'en/destinations/index.html', type: 'generic (listing)' },
  { locale: 'en', path: '/en/about', file: 'en/about/index.html', type: 'generic (static)' },
  { locale: 'fr', path: '/fr/gallery', file: 'fr/gallery/index.html', type: 'generic (static)' },
  { locale: 'ar', path: '/ar/about', file: 'ar/about/index.html', type: 'generic (Arabic, RTL)' },
  { locale: 'en', path: '/en/student-tours/3-day-morocco-student-tour', file: 'en/student-tours/3-day-morocco-student-tour/index.html', type: 'generic (student tour detail)' },
];

for (const r of ROUTES) {
  const full = path.join(root, 'dist', r.file);
  if (!fs.existsSync(full)) {
    console.error(`Missing real prerendered file for "${r.path}": ${full} — route selection error, or dist/ is stale (run \`npm run build\`).`);
    process.exit(1);
  }
}

console.log(`Building SSR bundle (vite build --ssr)... [${ROUTES.length} routes queued]`);
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr --config vite.ssr.config.ts', { cwd: root, stdio: 'inherit' });
const { renderFullPageHtml } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

function extract(html) {
  const htmlTag = (html.match(/<html([^>]*)>/) ?? [, ''])[1];
  const lang = (htmlTag.match(/lang="([^"]*)"/) ?? [, null])[1];
  const dir = (htmlTag.match(/dir="([^"]*)"/) ?? [, null])[1];
  const title = (html.match(/<title>([^<]*)<\/title>/) ?? [, null])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) ?? [, null])[1];
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) ?? [, null])[1];
  const hreflang = {};
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)) hreflang[m[1]] = m[2];
  const ogTitle = (html.match(/<meta property="og:title" content="([^"]*)"/) ?? [, null])[1];
  const ogDescription = (html.match(/<meta property="og:description" content="([^"]*)"/) ?? [, null])[1];
  const twitterCard = (html.match(/<meta name="twitter:card" content="([^"]*)"/) ?? [, null])[1];
  const whatsappLink = /wa\.me\//.test(html);
  const navLinkCount = (html.match(/<nav[\s\S]*?<\/nav>/)?.[0].match(/<a /g) ?? []).length;
  const jsonLd = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { jsonLd.push(JSON.parse(m[1])); } catch (e) { jsonLd.push({ __parseError: e.message }); }
  }
  return { lang, dir, title, description, canonical, hreflang, ogTitle, ogDescription, twitterCard, whatsappLink, navLinkCount, jsonLd };
}

function typeCounts(jsonLd) {
  const counts = {};
  for (const block of jsonLd) {
    if (block && typeof block['@type'] === 'string') counts[block['@type']] = (counts[block['@type']] ?? 0) + 1;
  }
  return counts;
}

function findByType(jsonLd, type) {
  return jsonLd.find((b) => b && b['@type'] === type);
}

// The page's own <h1> — every real page template (home, tour, destination,
// blog, guide, listing, static) renders exactly one, and unlike nav/footer
// text (which repeats identically across every page, including a sitewide
// "Student Tours" cross-sell block that an earlier version of this heuristic
// kept landing on instead) an <h1> is guaranteed route-specific real page
// content, not navigational chrome.
function realContentNeedle(prerenderedHtml) {
  const h1Match = prerenderedHtml.match(/<h1[^>]*>([^<]{3,200})/);
  return h1Match ? h1Match[1].trim() : null;
}

let passed = 0;
let failed = 0;
const failures = [];

for (const route of ROUTES) {
  const label = `[${route.locale}] ${route.type}: ${route.path}`;
  try {
    const prerenderedRaw = fs.readFileSync(path.join(root, 'dist', route.file), 'utf-8');
    const prerendered = extract(prerenderedRaw);
    const ssrRaw = await renderFullPageHtml(route.path);
    const ssr = extract(ssrRaw);

    // ── Task 4: real content check — the actual page content, not just
    // metadata, must be present in the SSR'd HTML before any JS runs ───────
    const needle = realContentNeedle(prerenderedRaw);
    if (needle) {
      assert.ok(ssrRaw.includes(needle), `${label}: expected real body content ("${needle.slice(0, 60)}...") to appear in SSR output — content may be missing, not just metadata`);
    }

    // ── scalar metadata ──────────────────────────────────────────────────
    for (const field of ['lang', 'title', 'description', 'canonical']) {
      assert.equal(ssr[field], prerendered[field], `${label}: ${field} mismatch`);
    }
    if (route.locale === 'ar') {
      assert.equal(ssr.dir, 'rtl', `${label}: Arabic route must have dir="rtl"`);
    } else {
      assert.notEqual(ssr.dir, 'rtl', `${label}: non-Arabic route must not have dir="rtl"`);
    }

    // ── hreflang: 12 reciprocal entries, matching production exactly ───────
    assert.equal(Object.keys(ssr.hreflang).length, 12, `${label}: expected 12 hreflang links, found ${Object.keys(ssr.hreflang).length}`);
    assert.deepEqual(Object.keys(ssr.hreflang).sort(), Object.keys(prerendered.hreflang).sort(), `${label}: hreflang code set mismatch`);

    // ── Open Graph / Twitter: present, matching production, no server/client
    // conflict (og:title must equal <title> exactly) ────────────────────────
    assert.equal(ssr.ogTitle, prerendered.ogTitle, `${label}: og:title mismatch`);
    assert.equal(ssr.ogDescription, prerendered.ogDescription, `${label}: og:description mismatch`);
    assert.equal(ssr.ogTitle, ssr.title, `${label}: og:title must exactly match <title> (no server/client metadata conflict)`);
    assert.equal(ssr.twitterCard, prerendered.twitterCard, `${label}: twitter:card mismatch`);

    // ── WhatsApp link + nav present (internal links / navigation intact) ───
    assert.equal(ssr.whatsappLink, true, `${label}: expected a wa.me WhatsApp link somewhere on the page`);
    assert.ok(ssr.navLinkCount > 0, `${label}: expected the <nav> to contain real internal links`);

    // ── JSON-LD: semantic @type-multiset parity with production, plus no
    // duplicate BreadcrumbList/FAQPage in either system, plus no parse errors ──
    const pCounts = typeCounts(prerendered.jsonLd);
    const sCounts = typeCounts(ssr.jsonLd);
    assert.deepEqual(sCounts, pCounts, `${label}: JSON-LD @type counts mismatch — prerendered=${JSON.stringify(pCounts)} ssr=${JSON.stringify(sCounts)}`);
    assert.ok((sCounts.BreadcrumbList ?? 0) <= 1, `${label}: duplicate BreadcrumbList`);
    assert.ok((sCounts.FAQPage ?? 0) <= 1, `${label}: duplicate FAQPage`);
    for (const block of ssr.jsonLd) assert.ok(!block.__parseError, `${label}: a JSON-LD block failed to parse`);

    // ── breadcrumb hierarchy: names + paths, not just count ─────────────────
    const pBreadcrumb = findByType(prerendered.jsonLd, 'BreadcrumbList');
    const sBreadcrumb = findByType(ssr.jsonLd, 'BreadcrumbList');
    if (pBreadcrumb || sBreadcrumb) {
      const names = (b) => (b?.itemListElement ?? []).map((i) => ({ name: i.name, item: i.item }));
      assert.deepEqual(names(sBreadcrumb), names(pBreadcrumb), `${label}: BreadcrumbList item names/paths mismatch`);
    }

    // ── homepage-only elements ──────────────────────────────────────────────
    // Scoped to real <link rel="preload"> tags only — the hero photo/video
    // poster filenames can legitimately appear elsewhere on other pages too
    // (e.g. gallery.tsx reuses the same real video poster image), which is
    // not the homepage-only preload link this check is actually about.
    const heroPreloadCount = (ssrRaw.match(/<link rel="preload" as="image" href="\/images\/hero\/sahara-(?:camel-riders-poster|caravan-desktop-1920w)\.webp"[^>]*>/g) ?? []).length;
    if (route.isHome) assert.ok(heroPreloadCount > 0, `${label}: homepage must keep its hero preload`);
    else assert.equal(heroPreloadCount, 0, `${label}: non-home route must not carry the homepage hero preload`);

    console.log(`PASS  ${label}`);
    passed++;
  } catch (err) {
    failed++;
    failures.push({ label, message: err.message });
    console.error(`FAIL  ${label}`);
    console.error(`      ${err.message}`);
  }
}

console.log(`\n${'='.repeat(70)}`);
console.log(`Route matrix: ${passed} passed, ${failed} failed, ${ROUTES.length} total`);
const byLocale = {};
const byType = {};
for (const r of ROUTES) {
  byLocale[r.locale] = (byLocale[r.locale] ?? 0) + 1;
  byType[r.type] = (byType[r.type] ?? 0) + 1;
}
console.log('By locale:', byLocale);
console.log('By type:', byType);
if (failed > 0) {
  console.log('\nFailures:');
  for (const f of failures) console.log(` - ${f.label}: ${f.message.split('\n')[0]}`);
  process.exit(1);
}
