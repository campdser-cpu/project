// Real React SSR entry point — SSR proof-of-concept (ssr-poc branch).
//
// Renders the ACTUAL client component tree (App.tsx, unmodified page
// components) to HTML via ReactDOMServer, instead of scripts/prerender.ts's
// hand-built HTML-template strings. Used only for the routes named in the
// POC scope; scripts/prerender.ts remains the system of record for every
// other route until this is validated and explicitly expanded.
//
// `renderToPipeableStream` (not `renderToString`) is required here, not a
// stylistic choice: several components in the tree (LocalizedHead, and the
// matched route itself) are wrapped in `React.lazy()` + `Suspense` for
// client-side code-splitting. `renderToString` cannot wait for a Suspense
// boundary to resolve — it synchronously renders whatever fallback is
// available and gives up. `renderToPipeableStream`'s `onAllReady` callback is
// the React-documented path for exactly this situation ("crawlers and static
// generation"): it waits for every Suspense boundary in the tree to settle
// before the stream is considered ready, so the matched page's real content
// (not a loading spinner) ends up in the output. `renderToStaticMarkup` was
// not used because it strips the markers `hydrateRoot` needs to verify a
// match — incompatible with this migration's goal.
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import App from './App';
import { registerAllTranslations } from './i18n/locales';
import { registerAllContentOverlays } from './i18n/content/overlays';
import { registerAllGuideOverlays } from './i18n/guides/overlays';
import { registerAllExperienceOverlays } from './i18n/experiences/overlays';
import { parseLangPath } from './lib/i18n-routing';
import { buildFullPageHtml, type SsrRouteType } from './entry-server-head';
import type { Lang } from './i18n/index';

let registered = false;
function ensureRegistered(): void {
  if (registered) return;
  // Mirrors scripts/prerender.ts's own startup sequence exactly (same two
  // calls, same functions) plus the two sibling overlay systems tour-detail
  // pages depend on (getLocalizedGuide) that prerender.ts's hand-built
  // templates reach via a different, parallel path. Registering all locales
  // once, synchronously, means `t(lang, key)` and the content/guide/
  // experience resolvers behave identically for any of the 11 locales with
  // no network fetch and no async gap — there is no "loading" state to
  // reconcile against during a build-time render.
  registerAllTranslations();
  registerAllContentOverlays();
  registerAllGuideOverlays();
  registerAllExperienceOverlays();
  registered = true;
}

/**
 * Renders the given app-relative URL (e.g. "/en/", "/fr/tours/7-day-...",
 * "/ar/destinations/merzouga") to a complete HTML string for the <div
 * id="root"> contents, using the real React tree. Rejects on any render
 * error (including an error thrown inside a Suspense boundary) rather than
 * silently emitting partial HTML.
 */
export function renderAppToHTML(ssrPath: string): Promise<string> {
  ensureRegistered();
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
    });
    writable.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')));
    writable.on('error', reject);

    const { pipe } = renderToPipeableStream(<App ssrPath={ssrPath} />, {
      onAllReady() {
        pipe(writable);
      },
      onError(error) {
        reject(error);
      },
    });
  });
}

// Phase 3: expanded from Phase 2's 3 shapes (home/tour/destination) to every
// page family identified in the Phase 3 route-architecture audit that
// carries its own distinct schema construction in scripts/prerender.ts
// (blog, merzouga-guide, comparisons, travel-info, city-hub, duration-hub).
// Order matters: the city/duration-hub patterns (`/tours/from-{city}[/...]`)
// must be checked BEFORE the generic `/tours/{id}` pattern, or "from-xxx"
// would be misread as a tour id.
//
// Every OTHER real, indexable route (listings like /tours, /destinations,
// /blog; static pages like /about, /gallery, /trip-builder; city-overview
// pages like /marrakech-tours; student-tours, etc.) falls through to
// 'generic' rather than throwing — title/description/canonical/hreflang
// still come from the same shared getLocalizedRouteMeta() every route type
// uses, so these pages are never broken, they simply carry no invented
// page-specific JSON-LD (a safe, honest fallback — see the SsrRouteType
// comment in entry-server-head.ts).
function classifyRoute(rest: string): { routeType: SsrRouteType; id?: string; days?: number } {
  if (rest === '/' || rest === '') return { routeType: 'home' };
  const durationHubMatch = rest.match(/^\/tours\/from-([^/]+)\/(\d+)-days\/?$/);
  if (durationHubMatch) return { routeType: 'duration-hub', id: durationHubMatch[1], days: Number(durationHubMatch[2]) };
  const cityHubMatch = rest.match(/^\/tours\/from-([^/]+)\/?$/);
  if (cityHubMatch) return { routeType: 'city-hub', id: cityHubMatch[1] };
  const tourMatch = rest.match(/^\/tours\/([^/]+)\/?$/);
  if (tourMatch) return { routeType: 'tour', id: tourMatch[1] };
  const destMatch = rest.match(/^\/destinations\/([^/]+)\/?$/);
  if (destMatch) return { routeType: 'destination', id: destMatch[1] };
  const blogMatch = rest.match(/^\/blog\/([^/]+)\/?$/);
  if (blogMatch) return { routeType: 'blog', id: blogMatch[1] };
  const guideMatch = rest.match(/^\/merzouga-guide\/([^/]+)\/?$/);
  if (guideMatch) return { routeType: 'guide', id: guideMatch[1] };
  const comparisonMatch = rest.match(/^\/comparisons\/([^/]+)\/?$/);
  if (comparisonMatch) return { routeType: 'comparison', id: comparisonMatch[1] };
  const travelInfoMatch = rest.match(/^\/travel-info\/([^/]+)\/?$/);
  if (travelInfoMatch) return { routeType: 'travel-info', id: travelInfoMatch[1] };
  return { routeType: 'generic' };
}

/**
 * Renders a COMPLETE HTML document (real <head>, real SSR body) for one of
 * the 5 POC test routes. ssrPath is the full app-relative URL including the
 * locale prefix, e.g. "/en/", "/fr/", "/ar/", "/en/destinations/merzouga",
 * "/en/tours/7-day-imperial-cities-sahara-escape".
 */
export async function renderFullPageHtml(ssrPath: string): Promise<string> {
  const { lang, rest } = parseLangPath(ssrPath);
  if (!lang) throw new Error(`[entry-server] renderFullPageHtml: "${ssrPath}" has no recognizable locale prefix.`);
  const bodyHtml = await renderAppToHTML(ssrPath);
  const { routeType, id, days } = classifyRoute(rest);
  return buildFullPageHtml({ lang: lang as Lang, rest, routeType, id, days, bodyHtml });
}
