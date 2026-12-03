import { useEffect, useState, lazy, Suspense } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { usePathname, navigate } from 'wouter/use-browser-location';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { PromoProvider } from './components/promo/PromoProvider';
import { RAW_BASE, parseLangPath, preferredLang, langHref, canonicalizeRoute } from './lib/i18n-routing';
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
const Pricing = lazy(() => import('./pages/pricing'));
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
    <Route path="/day-trips" component={DayTrips} /><Route path="/merzouga-guide" component={MerzougaGuide} /><Route path="/merzouga-guide/:slug" component={MerzougaGuideTopic} /><Route path="/comparisons/:slug" component={ComparisonPage} /><Route path="/travel-info" component={TravelInfo} /><Route path="/travel-info/:slug" component={TravelInfoTopic} /><Route path="/faq" component={Faq} /><Route path="/pricing" component={Pricing} /><Route path="/blog" component={Blog} /><Route path="/blog/:slug" component={BlogPost} />
    <Route component={NotFound} />
  </Switch></Suspense></motion.div></AnimatePresence>;
}

function App() {
  const pathname = usePathname();
  const { lang, rest } = parseLangPath(pathname);
  useEffect(() => { if (!lang) navigate(langHref(preferredLang(), rest, window.location.search, window.location.hash), { replace: true }); }, [lang, rest]);
  // The prerendered HTML already carries the correct <title>/meta/hreflang
  // for first paint (see the LocalizedHead lazy() comment above), so its
  // route-metadata.ts chunk fetch — the single largest JS download on the
  // site — can start after the main thread is free rather than competing
  // with the hero render for network/CPU the instant the app mounts. Same
  // idle-defer tradeoff Layout.tsx already uses for ConciergeChat/
  // StickyBookingCTA: fires once, ~1-2.5s after mount, and only delays how
  // soon a same-session client-side navigation's title updates — the tags a
  // crawler or a fresh visitor actually sees are unaffected either way.
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const show = () => !cancelled && setIdle(true);
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(show, { timeout: 2500 });
    } else {
      window.setTimeout(show, 1800);
    }
    return () => { cancelled = true; };
  }, []);
  if (!lang) return <PageLoader />;
  return <LanguageProvider lang={lang}>{idle && <Suspense fallback={null}><LocalizedHead /></Suspense>}<PromoProvider><TooltipProvider><WouterRouter base={`${RAW_BASE}/${lang}`}><AnimatedRouter /></WouterRouter><Toaster /></TooltipProvider></PromoProvider></LanguageProvider>;
}
export default App;
