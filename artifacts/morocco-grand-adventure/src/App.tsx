import { useEffect, lazy, Suspense } from 'react';
// Diagnostic-only, side-effect import: registers a window-level
// "vite:preloadError" listener as early as possible (before any lazy()
// below can fail) without altering this component's own structure or
// behavior. See src/lib/vite-preload-diagnostics.ts for the full source
// evidence and a documented limitation on what it can and cannot capture.
import '@/lib/vite-preload-diagnostics';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { usePathname, navigate, useBrowserLocation, useSearch } from 'wouter/use-browser-location';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { PromoProvider } from './components/promo/PromoProvider';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteFailureFallback } from './components/RouteFailureFallback';
import { RAW_BASE, parseLangPath, preferredLang, langHref, canonicalizeRoute, normalizeHomeHref } from './lib/i18n-routing';
import { TOUR_CITY_ROUTE, TOUR_DURATION_ROUTE } from './data/tour-hierarchy';

// Lazy: LocalizedHead renders nothing (returns null) and only updates
// <title>/meta/hreflang tags in a useEffect — the prerendered HTML already
// carries the correct tags for the first paint, so this component's work can
// safely start after the main thread is free. Statically importing it pulled
// its whole dependency chain (route-metadata.ts -> content.ts, @/i18n/guides
// -> seoHub.ts, @/i18n/content -> tourDepth.ts + blog-article-sections.ts —
// confirmed by their strings appearing in dist/assets/index-*.js) into the
// main bundle that must parse before the hero H1 can paint, on every page.
const LocalizedHead = lazy(() =>
  import('./components/seo/LocalizedHead').then((m) => ({ default: m.LocalizedHead })),
);
const Home = lazy(() => import('./pages/home'));
const Destinations = lazy(() => import('./pages/destinations'));
const DestinationDetail = lazy(() => import('./pages/destination-detail'));
const Tours = lazy(() => import('./pages/tours'));
const TourDetail = lazy(() => import('./pages/tour-detail'));
const ToursFromCity = lazy(() => import('./pages/tours/from-city'));
const ToursFromCityDuration = lazy(() => import('./pages/tours/from-city-duration'));
const About = lazy(() => import('./pages/about'));
const Gallery = lazy(() => import('./pages/gallery'));
const Contact = lazy(() => import('./pages/contact'));
const Book = lazy(() => import('./pages/book'));
const ThingsToDo = lazy(() => import('./pages/things-to-do'));
const TripBuilder = lazy(() => import('./pages/trip-builder'));
const TripFinder = lazy(() => import('./pages/trip-finder'));
const BuildYourDayTrip = lazy(() => import('./pages/build-your-day-trip'));
const StudentTours = lazy(() => import('./pages/student-tours'));
 const StudentToursUniversityGroups = lazy(() => import('./pages/student-tours-university-groups'));
const StudentTourDetail = lazy(() => import('./pages/student-tour-detail'));
const DesertTours = lazy(() => import('./pages/desert-tours'));
const Flights = lazy(() => import('./pages/flights'));
const LuxuryCamp = lazy(() => import('./pages/luxury-camp'));
const CamelTrekking = lazy(() => import('./pages/camel-trekking'));
const FourByFourTours = lazy(() => import('./pages/4x4-tours'));
const MarrakechTours = lazy(() => import('./pages/marrakech-tours'));
const FesTours = lazy(() => import('./pages/fes-tours'));
const AgadirTours = lazy(() => import('./pages/agadir-tours'));
const CasablancaTours = lazy(() => import('./pages/casablanca-tours'));
const DayTrips = lazy(() => import('./pages/day-trips'));
const MerzougaGuide = lazy(() => import('./pages/merzouga-guide'));
const MerzougaGuideTopic = lazy(() => import('./pages/merzouga-guide-topic'));
const TravelInfo = lazy(() => import('./pages/travel-info'));
const TravelInfoTopic = lazy(() => import('./pages/travel-info-topic'));
const ComparisonPage = lazy(() => import('./pages/comparison-topic'));
const Faq = lazy(() => import('./pages/faq'));
const Blog = lazy(() => import('./pages/blog'));
const BlogPost = lazy(() => import('@/pages/blog/[slug]'));
const NotFound = lazy(() => import('@/pages/not-found'));

function PageLoader() {
  let loadingText = 'Loading...';
  try { loadingText = useLanguage().t('app_loading'); } catch {}
  return <div className="flex items-center justify-center min-h-[60vh] w-full"><div className="flex flex-col items-center gap-4"><div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" aria-hidden="true" /><span className="text-muted-foreground text-sm font-medium tracking-wide">{loadingText}</span></div></div>;
}

function AnimatedRouter() {
  const [location] = useLocation();
  const { lang } = useLanguage();
  const routedLocation = canonicalizeRoute(location, lang);
  // Page-level transition: the pre-rendered HTML is already visible, so we must
  // NOT gate the initial paint behind an opacity:0 -> 1 fade. `initial={false}`
  // on this first mount renders straight into the `animate` state (no hidden
  // flash, no forced layout read for the LCP). On route changes the outgoing
  // page still fades out for a clean transition, and the incoming page mounts
  // immediately — avoiding a wasted full-page reflow and keeping the cinematic
  // per-section reveal animations intact.
  return <AnimatePresence mode="wait" initial={false}><motion.div key={location} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' as const }} className="contents"><Suspense fallback={<PageLoader />}><Switch location={routedLocation}>
    <Route path="/" component={Home} />
    <Route path="/destinations" component={Destinations} /><Route path="/destinations/:id" component={DestinationDetail} />
    <Route path="/tours" component={Tours} /><Route path={TOUR_DURATION_ROUTE} component={ToursFromCityDuration} /><Route path={TOUR_CITY_ROUTE} component={ToursFromCity} /><Route path="/tours/:id" component={TourDetail} />
    <Route path="/gallery" component={Gallery} /><Route path="/about" component={About} /><Route path="/contact" component={Contact} /><Route path="/book" component={Book} /><Route path="/things-to-do-in-morocco" component={ThingsToDo} />
    <Route path="/trip-builder" component={TripBuilder} /><Route path="/trip-finder" component={TripFinder} /><Route path="/build-your-day-trip" component={BuildYourDayTrip} />
    {/* Order matters: the literal /university-groups route must be matched before
        the /:slug student-tour product route, and the hub last. */}
    <Route path="/student-tours/university-groups" component={StudentToursUniversityGroups} /><Route path="/student-tours/:slug" component={StudentTourDetail} /><Route path="/student-tours" component={StudentTours} />
    <Route path="/desert-tours" component={DesertTours} /><Route path="/flights" component={Flights} /><Route path="/luxury-camp" component={LuxuryCamp} /><Route path="/camel-trekking" component={CamelTrekking} /><Route path="/4x4-tours" component={FourByFourTours} />
    <Route path="/marrakech-tours" component={MarrakechTours} /><Route path="/fes-tours" component={FesTours} /><Route path="/agadir-tours" component={AgadirTours} /><Route path="/casablanca-tours" component={CasablancaTours} />
    <Route path="/day-trips" component={DayTrips} /><Route path="/merzouga-guide" component={MerzougaGuide} /><Route path="/merzouga-guide/:slug" component={MerzougaGuideTopic} /><Route path="/comparisons/:slug" component={ComparisonPage} /><Route path="/travel-info" component={TravelInfo} /><Route path="/travel-info/:slug" component={TravelInfoTopic} /><Route path="/faq" component={Faq} /><Route path="/blog" component={Blog} /><Route path="/blog/:slug" component={BlogPost} />
    <Route component={NotFound} />
  </Switch></Suspense></motion.div></AnimatePresence>;
}

// `ssrPath` is set only by the server-rendering entry point (src/entry-server.tsx)
// to render a specific, known URL without touching `window.location` (which
// doesn't exist in Node). It is never passed by the client bootstrap
// (src/main.tsx), so every hook below falls back to its normal
// browser-reading behavior there — confirmed equivalent to calling
// `usePathname()`/`<WouterRouter>` with no override at all when `ssrPath` is
// undefined (wouter's own documented SSR pattern, see use-browser-location.js).
function App({ ssrPath }: { ssrPath?: string } = {}) {
  const pathname = usePathname({ ssrPath });
  const { lang, rest } = parseLangPath(pathname);
  useEffect(() => { if (!lang) navigate(langHref(preferredLang(), rest, window.location.search, window.location.hash), { replace: true }); }, [lang, rest]);
  if (!lang) return <PageLoader />;
  // See normalizeHomeHref() in lib/i18n-routing.ts for the full root-cause
  // explanation: wouter's <Link href="/"> and langHref()'s established
  // canonical convention compute two different strings for the home route,
  // and LanguageContext's mount effect silently reconciled them post-hydrate
  // — invisible under the old createRoot() bootstrap, a real hydration
  // mismatch under real SSR. This Router-wide `hrefs` prop makes every <Link>
  // agree with the canonical convention up front instead.
  const homeHref = `${RAW_BASE}/${lang}`;
  const hrefs = (href: string) => normalizeHomeHref(href, homeHref);
  // Only during SSR: give the inner Router a hook reading the same resolved
  // pathname via wouter's own SSR-safe primitive (`usePathname`'s ssrFn
  // argument to useSyncExternalStore), instead of its default
  // window.location-reading hook (which would throw — there is no `window`
  // in Node). `wouter/memory-location`'s hook was tried first and rejected:
  // it calls `useSyncExternalStore` with no `getServerSnapshot` argument at
  // all, so it is not actually SSR-safe despite the name, confirmed by the
  // exact React error it throws server-side ("Missing getServerSnapshot").
  // Conditionally spread (not `hook={undefined}`) so the prop is omitted
  // entirely on the client, preserving wouter's default there.
  //
  // A second, independent gap found by Phase 3 route expansion testing
  // (/tours, the listing page, crashed with the same class of error):
  // wouter's `hook` and `searchHook` are SEPARATE concerns — a custom `hook`
  // does not automatically make `useSearch()` (reads location.search, used
  // by pages with query-string filter state) SSR-safe too. Router reads
  // `props.hook?.searchHook` (see wouter/src/index.js), so the fix is to
  // attach `.searchHook` directly to the hook function, mirroring exactly
  // how wouter's own `memoryLocation()` does it for its `useMemoryLocation`.
  // `ssrSearch: ''` (no query string) is accurate for every real SSR'd
  // route: prerender.ts never generates per-query-string page variants
  // either — filter state is a client-only feature (the filter pills were
  // already converted from <Link> to <button> upstream of this work, for
  // exactly that reason).
  let ssrLocationHook: (() => [string, typeof navigate]) & { searchHook?: () => string };
  if (ssrPath) {
    ssrLocationHook = () => useBrowserLocation({ ssrPath: pathname });
    ssrLocationHook.searchHook = () => useSearch({ ssrSearch: '' });
  }
  const ssrRouterProps = ssrPath ? { hook: ssrLocationHook! } : {};
  // LocalizedHead always renders null — its only job is mutating document.head
  // in a useEffect, which never runs during SSR — but it is rendered
  // unconditionally here on both server and client, passing ssrPath through,
  // so the tree shape (this Suspense boundary included) is IDENTICAL either
  // way. An earlier version of this code skipped rendering it during SSR
  // entirely; that produced a real, confirmed hydration mismatch (React
  // expected this Suspense boundary and found a different, hoisted <link>
  // element in its place instead) — fixed by making LocalizedHead itself
  // SSR-safe (see its own ssrPath prop) rather than changing the tree shape.
  // <head> tags for SSR'd routes are still generated separately by
  // entry-server.tsx, the same division of responsibility
  // scripts/prerender.ts already uses — this component's SSR output is just
  // the correct empty placeholder, never real tag content either way.
  // Two independent boundaries, not one: LocalizedHead and AnimatedRouter are
  // siblings here, not ancestor/descendant, so a single boundary around
  // either one cannot catch a failure in the other (confirmed by the
  // isolated placement-verification harness). HeadBoundary's fallback is
  // `null` — LocalizedHead only mutates document.head, so a failure there
  // must never blank out page content that rendered successfully.
  // RouteBoundary's fallback is the visible reload prompt, since a route
  // failing there means the actual page content is genuinely missing.
  return <LanguageProvider lang={lang}><ErrorBoundary fallback={null} name="head"><Suspense fallback={null}><LocalizedHead ssrPath={ssrPath} /></Suspense></ErrorBoundary><PromoProvider><TooltipProvider><WouterRouter base={homeHref} hrefs={hrefs} {...ssrRouterProps}><ErrorBoundary fallback={<RouteFailureFallback />} name="route"><AnimatedRouter /></ErrorBoundary></WouterRouter><Toaster /></TooltipProvider></PromoProvider></LanguageProvider>;
}
export default App;
