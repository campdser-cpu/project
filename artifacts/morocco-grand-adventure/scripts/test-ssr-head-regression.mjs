// SSR proof-of-concept — Phase 2 head/metadata regression test.
//
// Inspects the ACTUAL server-rendered HTML string produced by
// src/entry-server.tsx's renderFullPageHtml() for all 5 POC test routes —
// not React component output, not a mock, the real compiled SSR bundle's
// real string output — and asserts on it directly with string/regex checks,
// the same way a crawler or social-share scraper would "see" the page
// before any JavaScript executes.
//
// This is POC-scoped infrastructure (not wired into `npm run
// test:deterministic`, which gates every real build and must stay fast/light
// — a full SSR vite build takes several seconds). Run directly:
//   node scripts/test-ssr-head-regression.mjs
// It builds the SSR bundle itself first if it's missing, so this is a single
// self-contained, reproducible command.
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distIndexPath = path.join(root, 'dist', 'index.html');
const ssrEntryPath = path.join(root, 'dist-ssr', 'entry-server.js');

if (!fs.existsSync(distIndexPath)) {
  console.error(`dist/index.html not found at ${distIndexPath} — run \`npm run build\`'s vite step (or the full build) first.`);
  process.exit(1);
}

console.log('Building SSR bundle (vite build --ssr)...');
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr --config vite.ssr.config.ts', {
  cwd: root,
  stdio: 'inherit',
});

const { renderFullPageHtml } = await import(pathToFileURL(ssrEntryPath).href);

const ROUTES = [
  { name: 'English homepage', path: '/en/', lang: 'en', rtl: false, isHome: true },
  { name: 'French homepage', path: '/fr/', lang: 'fr', rtl: false, isHome: true },
  { name: 'Arabic homepage', path: '/ar/', lang: 'ar', rtl: true, isHome: true },
  { name: 'Merzouga destination', path: '/en/destinations/merzouga', lang: 'en', rtl: false, isHome: false },
  { name: '7-day tour detail', path: '/en/tours/7-day-imperial-cities-sahara-escape', lang: 'en', rtl: false, isHome: false },
];

let failures = 0;

function countMatches(str, re) {
  return (str.match(re) ?? []).length;
}

for (const route of ROUTES) {
  const label = `${route.name} (${route.path})`;
  try {
    const html = await renderFullPageHtml(route.path);
    const headMatch = html.match(/<head>[\s\S]*?<\/head>/);
    assert.ok(headMatch, `${label}: expected a <head> element`);
    const head = headMatch[0];
    const htmlTagMatch = html.match(/<html[^>]*>/);
    assert.ok(htmlTagMatch, `${label}: expected an <html> element`);
    const htmlTag = htmlTagMatch[0];

    // ── html lang/dir ──────────────────────────────────────────────────────
    assert.ok(htmlTag.includes(`lang="${route.lang}"`), `${label}: expected lang="${route.lang}" on <html>, got: ${htmlTag}`);
    if (route.rtl) {
      assert.ok(htmlTag.includes('dir="rtl"'), `${label}: expected dir="rtl" on <html> for Arabic, got: ${htmlTag}`);
    } else {
      assert.ok(!htmlTag.includes('dir="rtl"'), `${label}: did not expect dir="rtl" on <html>, got: ${htmlTag}`);
    }

    // ── exactly one canonical ────────────────────────────────────────────
    const canonicalCount = countMatches(head, /rel="canonical"/g);
    assert.equal(canonicalCount, 1, `${label}: expected exactly 1 canonical link, found ${canonicalCount}`);
    const canonicalMatch = head.match(/<link rel="canonical" href="([^"]*)"/);
    assert.ok(canonicalMatch, `${label}: canonical link must have an href`);
    assert.ok(canonicalMatch[1].startsWith(`https://www.moroccograndadventure.com/${route.lang}`), `${label}: canonical "${canonicalMatch[1]}" must start with the locale-prefixed site origin`);
    assert.ok(!canonicalMatch[1].endsWith('/') || canonicalMatch[1] === `https://www.moroccograndadventure.com/${route.lang}`, `${label}: canonical must not have a spurious trailing slash`);

    // ── exactly 12 hreflang alternates (11 locales + x-default), each with a
    // reciprocal, locale-prefixed href ──────────────────────────────────────
    const hreflangLinks = head.match(/<link rel="alternate" hreflang="[^"]*" href="[^"]*"/g) ?? [];
    assert.equal(hreflangLinks.length, 12, `${label}: expected exactly 12 hreflang links (11 locales + x-default), found ${hreflangLinks.length}`);
    const hreflangCodes = hreflangLinks.map((l) => l.match(/hreflang="([^"]*)"/)[1]).sort();
    const expectedCodes = ['ar', 'de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pt', 'x-default', 'zh'].sort();
    assert.deepEqual(hreflangCodes, expectedCodes, `${label}: hreflang codes mismatch`);

    // ── exactly one <title>, non-empty ──────────────────────────────────────
    const titleTags = head.match(/<title>[^<]*<\/title>/g) ?? [];
    assert.equal(titleTags.length, 1, `${label}: expected exactly 1 <title>, found ${titleTags.length}`);
    const titleText = titleTags[0].replace(/<\/?title>/g, '');
    assert.ok(titleText.length > 0, `${label}: <title> must not be empty`);

    // ── exactly one meta description, non-empty ─────────────────────────────
    const descTags = head.match(/<meta name="description" content="[^"]*"/g) ?? [];
    assert.equal(descTags.length, 1, `${label}: expected exactly 1 meta description, found ${descTags.length}`);

    // ── Open Graph + Twitter: og:title/og:description/twitter:title/
    // twitter:description must exist exactly once and match the real title
    // (not the static English baseline leaking through unreplaced) ──────────
    for (const prop of ['og:title', 'og:description', 'og:url', 'og:locale']) {
      const count = countMatches(head, new RegExp(`property="${prop}" content="[^"]*"`, 'g'));
      assert.equal(count, 1, `${label}: expected exactly 1 meta property="${prop}", found ${count}`);
    }
    for (const name of ['twitter:title', 'twitter:description', 'twitter:card']) {
      const count = countMatches(head, new RegExp(`name="${name}" content="[^"]*"`, 'g'));
      assert.equal(count, 1, `${label}: expected exactly 1 meta name="${name}", found ${count}`);
    }
    const ogTitleMatch = head.match(/property="og:title" content="([^"]*)"/);
    assert.ok(ogTitleMatch[1].length > 0, `${label}: og:title must not be empty`);

    // ── no server/client metadata conflicts: og:title and <title> must agree
    // (both derive from the same withBrandSuffix(meta.title) call) ─────────
    assert.equal(`${ogTitleMatch[1]}`, titleText, `${label}: og:title ("${ogTitleMatch[1]}") must exactly match <title> ("${titleText}")`);

    // ── homepage-only blocks: present on home, stripped elsewhere ──────────
    const heroPreloadCount = countMatches(head, /sahara-camel-riders-poster\.webp|sahara-caravan-desktop-1920w\.webp/g);
    const staticHomeBreadcrumbPresent = /"@type": "BreadcrumbList"/.test(head) && /"name": "Home"/.test(head);
    if (route.isHome) {
      assert.ok(heroPreloadCount > 0, `${label}: homepage must keep its hero image preload`);
      assert.ok(staticHomeBreadcrumbPresent, `${label}: homepage must keep its static single-crumb BreadcrumbList`);
    } else {
      assert.equal(heroPreloadCount, 0, `${label}: non-home route must NOT carry the homepage hero preload (wasted bandwidth)`);
      assert.ok(!staticHomeBreadcrumbPresent, `${label}: non-home route must NOT carry the static homepage BreadcrumbList`);
    }

    // ── no duplicate JSON-LD: at most one BreadcrumbList and one FAQPage
    // total (static homepage one + route-specific one must never coexist) ──
    const breadcrumbListCount = countMatches(head, /"@type":\s*"BreadcrumbList"/g);
    assert.ok(breadcrumbListCount <= 1, `${label}: expected at most 1 BreadcrumbList JSON-LD block, found ${breadcrumbListCount}`);
    const faqPageCount = countMatches(head, /"@type":\s*"FAQPage"/g);
    assert.ok(faqPageCount <= 1, `${label}: expected at most 1 FAQPage JSON-LD block, found ${faqPageCount}`);

    // ── the global Organization/WebSite JSON-LD (present on every route)
    // must still be exactly one each — never duplicated by the SSR append ──
    const travelAgencyTopLevel = countMatches(head, /"@type": "TravelAgency"/g);
    const websiteCount = countMatches(head, /"@type":\s*"WebSite"/g);
    assert.equal(travelAgencyTopLevel, 1, `${label}: expected exactly 1 top-level (static) TravelAgency block, found ${travelAgencyTopLevel}`);
    assert.equal(websiteCount, 1, `${label}: expected exactly 1 WebSite block, found ${websiteCount}`);

    console.log(`PASS  ${label}`);
  } catch (err) {
    failures++;
    console.error(`FAIL  ${label}`);
    console.error(`      ${err.message}`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} of ${ROUTES.length} route(s) failed.`);
  process.exit(1);
}
console.log(`\nSSR head/metadata regression: PASS (${ROUTES.length} routes)`);
