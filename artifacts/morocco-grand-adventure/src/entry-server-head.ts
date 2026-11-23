// SSR proof-of-concept — server-rendered <head>/document assembly (Phase 2).
//
// Deliberately NOT a modification of scripts/prerender.ts (forbidden this
// phase) — a parallel module, scoped to the 5 POC routes, that reuses the
// SAME exported, already-shared builder functions prerender.ts itself calls
// (getLocalizedRouteMeta, buildTourSchema, buildDestinationSchema,
// buildBreadcrumb, buildFaqSchema) so the two systems can't silently drift
// apart on title/description/schema content. The HTML-assembly mechanics
// below (string-splice a handful of named placeholders in the real built
// dist/index.html, strip the homepage-only blocks on other routes, append
// route JSON-LD before </head>) intentionally mirror prerender.ts's own
// injectHead/injectBody/injectLang/injectStructuredData/
// stripGlobalHomeBreadcrumb/stripHomeHeroPreload functions — not imported
// (they aren't exported, and prerender.ts must not be touched this phase),
// but matched field-for-field against that file so the two outputs agree.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { languages, type Lang } from './i18n/index';
import { getLocalizedRouteMeta, getRouteMeta, withBrandSuffix, ogImageAlt, BLOG_META } from './components/seo/route-metadata';
import { getLocalizedTour, getLocalizedDestination, blogPosts } from './i18n/content';
import { buildTourSchema, buildDestinationSchema, buildBreadcrumb, buildFaqSchema, buildBlogPostSchema, buildImageObjectSchema } from './components/seo/StructuredData';
import { TOUR_DEPARTURE_CITY, CITY_HUBS, CITY_HUB_DURATIONS, tourDurationDays } from './data/tour-hierarchy';
import { t as translate } from './i18n/index';
import { fmtTemplate } from './components/tours/intl';
import { getLocalizedGuide, guideCrumb } from './i18n/guides';
import { MERZOUGA_GUIDES, COMPARISONS, TRAVEL_INFO, type HubPage } from './data/seoHub';
import { localizedComparisonMeta } from './data/comparison-meta-i18n';

const SITE_URL = 'https://www.moroccograndadventure.com';
const OG_LOCALE: Record<string, string> = {
  en: 'en_US', fr: 'fr_FR', es: 'es_ES', it: 'it_IT', de: 'de_DE',
  nl: 'nl_NL', pt: 'pt_PT', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR', ar: 'ar_AR',
};

// Phase 3: expanded from the Phase 2 scope (home/tour/destination) to cover
// every page FAMILY discovered in the route-architecture audit that carries
// its own distinct schema-construction logic in scripts/prerender.ts.
// 'generic' is the deliberate, honest fallback for every other indexable
// route (listings, static pages, etc.) — title/description/canonical/
// hreflang only, zero invented JSON-LD. No schema is always safe; a guessed
// one is not.
export type SsrRouteType = 'home' | 'tour' | 'destination' | 'blog' | 'guide' | 'comparison' | 'travel-info' | 'city-hub' | 'duration-hub' | 'generic';

function tr(lang: Lang, key: string): string {
  return translate(lang, key as Parameters<typeof translate>[1]);
}

// Mirrors scripts/prerender.ts's metaFor() exactly — discovered by Phase 3
// route-matrix testing: /destinations' real production title ("Destinations
// — Morocco Grand Adventure") does NOT come from getLocalizedRouteMeta()
// alone. For a small, fixed set of static/listing routes with no authored
// per-locale SEO title (English title/description/ogImage identical to the
// localized lookup's result), prerender.ts falls back to the page's own nav
// label translation key instead of the longer SEO-crafted title. Confirmed
// this branch is only ever reached for these 5 routes — every tour,
// destination, blog, guide, comparison, travel-info, and hub route tested in
// the Phase 3 matrix (33 routes) already has real per-locale localization and
// never triggers it, so applying this universally (matching metaFor's own
// unconditional structure) changes nothing for those route types.
const STATIC_TITLE_KEYS: Record<string, string> = {
  '/tours': 'nav_tours',
  '/destinations': 'nav_destinations',
  '/contact': 'nav_contact',
  '/faq': 'nav_faq',
  '/blog': 'nav_blog',
};

function metaFor(rest: string, lang: Lang): { title: string; description: string; ogImage?: string } {
  if (rest === '/' || rest === '') return getLocalizedRouteMeta('/', lang);
  const en = getRouteMeta(rest);
  const loc = getLocalizedRouteMeta(rest, lang);
  const key = STATIC_TITLE_KEYS[rest];
  const hasLocalization = loc.title !== en.title || loc.description !== en.description || (loc.ogImage ?? '') !== (en.ogImage ?? '');
  if (hasLocalization) return { title: loc.title, description: loc.description, ogImage: loc.ogImage ?? en.ogImage };
  return { title: key ? tr(lang, key) || en.title : en.title, description: en.description, ogImage: en.ogImage };
}

function hrefsFor(rest: string): string {
  const clean = rest === '/' ? '' : rest;
  const links = languages.map((l) => `    <link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}${clean}" />`).join('\n');
  const xDefault = `    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/en${clean}" />`;
  return `${links}\n${xDefault}`;
}

// Same regex-based strip as prerender.ts's stripGlobalHomeBreadcrumb — the
// static homepage-only BreadcrumbList ships in the built index.html template
// and must not survive onto any non-home route (would duplicate/conflict
// with that route's own, real BreadcrumbList).
function stripGlobalHomeBreadcrumb(html: string): string {
  return html.replace(/[ \t]*<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "BreadcrumbList",\s*"itemListElement": \[\s*\{\s*"@type": "ListItem",\s*"position": 1,\s*"name": "Home",\s*"item": "https:\/\/www\.moroccograndadventure\.com\/"\s*\}\s*\]\s*\}\s*<\/script>\s*/, '');
}

// Same strip as prerender.ts's stripHomeHeroPreload — the homepage hero
// image preload is wasted bandwidth (and a misleading LCP hint) on any route
// that never renders that image.
function stripHomeHeroPreload(html: string): string {
  return html.replace(/[ \t]*<link rel="preload" as="image" href="\/images\/hero\/sahara-(?:camel-riders-poster|caravan-desktop-1920w)\.webp"[^>]*>\s*/g, '');
}

function injectLang(html: string, lang: Lang, rtl: boolean): string {
  const attrs = rtl ? ` lang="${lang}" dir="rtl"` : ` lang="${lang}"`;
  return html.replace(/<html[^>]*>/, `<html${attrs}>`);
}

function injectHead(html: string, meta: { title: string; description: string; ogImage?: string }, rest: string, lang: Lang): string {
  const clean = rest === '/' ? '' : rest;
  const currentUrl = `${SITE_URL}/${lang}${clean}`;
  const fullTitle = withBrandSuffix(meta.title);
  const hreflangLinks = hrefsFor(rest);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${fullTitle}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${meta.description}"`);
  html = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${currentUrl}"`);
  html = html.replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${currentUrl}"`);
  html = html.replace(/<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${OG_LOCALE[lang] ?? 'en_US'}"`);
  html = html.replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${fullTitle.replace(/"/g, '&quot;')}"`);
  html = html.replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${meta.description.replace(/"/g, '&quot;')}"`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${fullTitle.replace(/"/g, '&quot;')}"`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${meta.description.replace(/"/g, '&quot;')}"`);
  if (meta.ogImage) {
    html = html.replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE_URL}${meta.ogImage}"`);
    html = html.replace(/<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${ogImageAlt(meta.ogImage).replace(/"/g, '&quot;')}"`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${SITE_URL}${meta.ogImage}"`);
    html = html.replace(/<meta name="twitter:image:alt" content="[^"]*"/, `<meta name="twitter:image:alt" content="${ogImageAlt(meta.ogImage).replace(/"/g, '&quot;')}"`);
  }
  html = html.replace(/<!-- Hreflang alternates[\s\S]*?<!-- Open Graph -->/, `<!-- Hreflang alternates (SSR, route-specific set) -->\n${hreflangLinks}\n\n    <!-- Open Graph -->`);
  return html;
}

function injectStructuredData(html: string, schemas: Record<string, unknown>[]): string {
  if (!schemas.length) return html;
  const tags = schemas
    .map((s) => `    <script type="application/ld+json" data-ssr="1">\n${JSON.stringify(s).replace(/</g, '\\u003c')}\n    </script>`)
    .join('\n');
  return html.replace('</head>', `${tags}\n\n  </head>`);
}

function injectBody(html: string, bodyHtml: string): string {
  return html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
}

// Mirrors prerender.ts's exact tour-route breadcrumb construction (same
// departure-city / duration-hub awareness) — see scripts/prerender.ts around
// its `for (const id of TOUR_ROUTES)` loop. Kept in sync by hand since
// prerender.ts cannot be imported from or modified this phase.
function tourSchemas(id: string, lang: Lang): Record<string, unknown>[] {
  const t = getLocalizedTour(id, lang);
  if (!t) return [];
  const city = TOUR_DEPARTURE_CITY[id as keyof typeof TOUR_DEPARTURE_CITY];
  const hub = city ? CITY_HUBS.find((h) => h.id === city) : undefined;
  const days = tourDurationDays(t.duration);
  const hasDurHub = Boolean(city && (CITY_HUB_DURATIONS[city] ?? []).includes(days));
  const crumbs: { name: string; path: string }[] = [
    { name: tr(lang, 'nav_home'), path: '/' },
    { name: tr(lang, 'nav_tours'), path: '/tours' },
  ];
  if (hub) {
    crumbs.push({ name: tr(lang, `hub_${hub.id}_title`), path: `/tours/from-${hub.slug}` });
    if (hasDurHub) crumbs.push({ name: fmtTemplate(tr(lang, 'hub_dur_crumb'), { days, city: tr(lang, `hub_${hub.id}_name`) }), path: `/tours/from-${hub.slug}/${days}-days` });
  }
  crumbs.push({ name: t.name, path: `/tours/${id}` });
  return [
    ...(buildTourSchema(t, id, lang).slice(0, 1) as Record<string, unknown>[]),
    buildBreadcrumb(crumbs, lang) as Record<string, unknown>,
    ...(t.faq && t.faq.length ? [buildFaqSchema(t.faq) as Record<string, unknown>] : []),
  ];
}

function destinationSchemas(id: string, lang: Lang): Record<string, unknown>[] {
  const d = getLocalizedDestination(id, lang);
  return d ? (buildDestinationSchema(d, lang) as Record<string, unknown>[]) : [];
}

// Mirrors prerender.ts's blog-route construction exactly (same BLOG_META +
// blogPosts sources, same buildBlogPostSchema call — that function already
// returns [BlogPosting, BreadcrumbList] together).
function blogSchemas(slug: string, lang: Lang): Record<string, unknown>[] {
  const meta = BLOG_META[slug];
  const post = blogPosts.find((p) => p.slug === slug);
  if (!meta || !post) return [];
  return buildBlogPostSchema({ slug, title: meta.title, description: meta.description, date: post.date, image: post.image }, lang) as Record<string, unknown>[];
}

// Mirrors prerender.ts's real hero-image schema for every guide/comparison/
// travel-info page (same buildImageObjectSchema call, same fields) — never
// guesses width/height when a page doesn't declare its own real dimensions.
function heroImageSchema(p: HubPage): Record<string, unknown> {
  return buildImageObjectSchema({ url: p.heroImage, width: p.heroWidth, height: p.heroHeight, caption: p.heroAlt }) as unknown as Record<string, unknown>;
}

// Mirrors prerender.ts's `for (const page of MERZOUGA_GUIDES)` block exactly
// (same getLocalizedGuide + guideCrumb sources, same breadcrumb/FAQ/hero
// construction).
function guideSchemas(slug: string, lang: Lang): Record<string, unknown>[] {
  const page = MERZOUGA_GUIDES.find((p) => p.slug === slug);
  if (!page) return [];
  const rest = `/merzouga-guide/${slug}`;
  const localized = getLocalizedGuide(slug, lang) ?? page;
  return [
    buildBreadcrumb([
      { name: tr(lang, 'nav_home'), path: '/' },
      { name: guideCrumb(lang, slug, tr(lang, 'mg_breadcrumb')), path: '/merzouga-guide' },
      { name: localized.title, path: rest },
    ], lang) as Record<string, unknown>,
    buildFaqSchema(localized.faqs) as unknown as Record<string, unknown>,
    heroImageSchema(localized),
  ];
}

// Mirrors prerender.ts's `for (const page of COMPARISONS)` block exactly.
function comparisonSchemas(slug: string, lang: Lang): Record<string, unknown>[] {
  const page = COMPARISONS.find((p) => p.slug === slug);
  if (!page) return [];
  const rest = `/comparisons/${slug}`;
  return [
    buildBreadcrumb([
      { name: tr(lang, 'nav_home'), path: '/' },
      { name: tr(lang, 'seohub_comparisons_breadcrumb'), path: '/' },
      { name: localizedComparisonMeta(slug, lang)?.title ?? page.title, path: rest },
    ], lang) as Record<string, unknown>,
    ...(page.faqs.length ? [buildFaqSchema(page.faqs) as unknown as Record<string, unknown>] : []),
    heroImageSchema(page),
  ];
}

// Mirrors prerender.ts's `for (const page of TRAVEL_INFO)` block exactly.
function travelInfoSchemas(slug: string, lang: Lang): Record<string, unknown>[] {
  const page = TRAVEL_INFO.find((p) => p.slug === slug);
  if (!page) return [];
  const rest = `/travel-info/${slug}`;
  const localized = getLocalizedGuide(slug, lang) ?? page;
  return [
    buildBreadcrumb([
      { name: tr(lang, 'nav_home'), path: '/' },
      { name: tr(lang, 'seohub_travel_info_breadcrumb'), path: '/travel-info' },
      { name: localized.title, path: rest },
    ], lang) as Record<string, unknown>,
    ...(localized.faqs.length ? [buildFaqSchema(localized.faqs) as unknown as Record<string, unknown>] : []),
    heroImageSchema(localized),
  ];
}

// Mirrors prerender.ts's `for (const hub of CITY_HUBS)` block exactly.
function cityHubSchemas(citySlug: string, lang: Lang): Record<string, unknown>[] {
  const hub = CITY_HUBS.find((h) => h.slug === citySlug);
  if (!hub) return [];
  return [
    buildBreadcrumb([
      { name: tr(lang, 'nav_home'), path: '/' },
      { name: tr(lang, 'nav_tours'), path: '/tours' },
      { name: tr(lang, `hub_${hub.id}_title`), path: `/tours/from-${hub.slug}` },
    ], lang) as Record<string, unknown>,
  ];
}

// Mirrors prerender.ts's nested duration-hub loop exactly.
function durationHubSchemas(citySlug: string, days: number, lang: Lang): Record<string, unknown>[] {
  const hub = CITY_HUBS.find((h) => h.slug === citySlug);
  if (!hub) return [];
  return [
    buildBreadcrumb([
      { name: tr(lang, 'nav_home'), path: '/' },
      { name: tr(lang, 'nav_tours'), path: '/tours' },
      { name: tr(lang, `hub_${hub.id}_title`), path: `/tours/from-${hub.slug}` },
      { name: fmtTemplate(tr(lang, 'hub_dur_crumb'), { days, city: tr(lang, `hub_${hub.id}_name`) }), path: `/tours/from-${hub.slug}/${days}-days` },
    ], lang) as Record<string, unknown>,
  ];
}

let indexHtmlTemplate: string | null = null;
function loadIndexHtmlTemplate(): string {
  if (indexHtmlTemplate) return indexHtmlTemplate;
  // Same dependency scripts/prerender.ts already has: the real, built
  // client dist/index.html (vite build's output), never this repo's source
  // index.html directly — the built file is what actually ships to users,
  // with hashed asset paths etc. Building it is a precondition of this POC
  // script same as it already is for the real prerender pipeline.
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const distIndexPath = path.join(root, 'dist', 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`[entry-server-head] dist/index.html not found at ${distIndexPath}. Run \`npm run build\`'s vite step first.`);
  }
  indexHtmlTemplate = fs.readFileSync(distIndexPath, 'utf-8');
  return indexHtmlTemplate;
}

/**
 * Assembles a complete HTML document (real <head>, real SSR body) for one of
 * the POC's supported route types. `rest` is the locale-stripped path (e.g.
 * "/", "/destinations/merzouga", "/tours/7-day-imperial-cities-sahara-escape",
 * "/tours/from-marrakech/5-days"). `id` is the per-type identifier
 * (tour/destination/blog/guide/comparison/travel-info slug, or the city slug
 * for city-hub/duration-hub); `days` is set only for 'duration-hub'.
 */
export function buildFullPageHtml(opts: { lang: Lang; rest: string; routeType: SsrRouteType; id?: string; days?: number; bodyHtml: string }): string {
  const { lang, rest, routeType, id, days, bodyHtml } = opts;
  const isRtl = languages.find((l) => l.code === lang)?.dir === 'rtl';
  const isHome = rest === '/' || rest === '';

  const meta = metaFor(rest, lang);

  let schemas: Record<string, unknown>[] = [];
  if (routeType === 'tour' && id) schemas = tourSchemas(id, lang);
  else if (routeType === 'destination' && id) schemas = destinationSchemas(id, lang);
  else if (routeType === 'blog' && id) schemas = blogSchemas(id, lang);
  else if (routeType === 'guide' && id) schemas = guideSchemas(id, lang);
  else if (routeType === 'comparison' && id) schemas = comparisonSchemas(id, lang);
  else if (routeType === 'travel-info' && id) schemas = travelInfoSchemas(id, lang);
  else if (routeType === 'city-hub' && id) schemas = cityHubSchemas(id, lang);
  else if (routeType === 'duration-hub' && id && typeof days === 'number') schemas = durationHubSchemas(id, days, lang);
  // 'home': confirmed in the Phase 2.1 production-parity audit that
  // buildHomeSchemas()'s Review/AggregateRating output is unconditionally
  // stripped from every real production page by
  // scripts/verified-reviews-prerender.ts's removeReviewJsonLd() (any JSON-LD
  // containing a nested "@type":"Review" is deleted outright) — the real
  // homepage ships ZERO extra schema beyond the static Organization/WebSite
  // blocks, confirmed directly against dist/en/index.html. Appending nothing
  // here is correct parity, not a gap.
  // 'generic': deliberately no schema — see the SsrRouteType comment above.

  let html = loadIndexHtmlTemplate();
  html = injectLang(html, lang, isRtl);
  if (!isHome) {
    html = stripHomeHeroPreload(stripGlobalHomeBreadcrumb(html));
  }
  html = injectHead(html, meta, rest, lang);
  html = injectBody(html, bodyHtml);
  html = injectStructuredData(html, schemas);
  return html;
}
