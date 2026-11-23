// PERMANENT regression test fixture for the production two-boundary
// ErrorBoundary design (src/components/ErrorBoundary.tsx +
// src/components/RouteFailureFallback.tsx, wired in src/App.tsx). Never
// referenced by src/main.tsx or the real index.html, not part of the
// production build or any route -- driven only by scripts/test-error-boundaries.mjs
// via a throwaway Vite dev server.
//
// Reproduces the REAL tree shape from src/App.tsx (LanguageProvider ->
// [ErrorBoundary(head) -> Suspense(null) -> LocalizedHead-stub] sibling to
// [WouterRouter -> ErrorBoundary(route) -> AnimatedRouter-stub]), importing
// the ACTUAL production ErrorBoundary and RouteFailureFallback components
// (not look-alikes) and the real LanguageProvider/useLanguage (for authentic
// t()/RTL behavior), with controllable stub lazy pages standing in for the
// real route components so each failure mode can be triggered independently
// and the test stays stable across unrelated future content/hash changes.
import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage, type Lang } from './contexts/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteFailureFallback } from './components/RouteFailureFallback';

const params = new URLSearchParams(window.location.search);
// 'none' | 'localizedhead' | 'shared-chunk-via-head' | 'shared-chunk-via-home'
// | 'route-level' | 'render-throw'
const failMode = params.get('fail') ?? 'none';
const lang = (params.get('lang') ?? 'en') as Lang;
const testPath = params.get('path');
if (testPath) window.history.replaceState(null, '', testPath + window.location.search);

(window as unknown as { __TEST_READY__?: boolean }).__TEST_READY__ = false;

// Default 30ms mirrors how quickly a real rejected dynamic import surfaces.
// Overridable via ?delay= so a test can give loadLocale() (triggered by
// LanguageProvider's own mount effect, same mechanism PageLoader's
// `app_loading` text depends on) realistic time to finish first -- t()'s
// underlying registry is a plain module-level cache, not reactive state, so
// a component that renders before its locale dict loads will not update
// later on its own. That is a pre-existing i18n-wide characteristic, not
// something specific to the ErrorBoundary fallback being tested here.
const rejectDelayMs = Number(params.get('delay') ?? '30');
function rejectingImport(label: string) {
  return new Promise<{ default: React.ComponentType }>((_resolve, reject) => {
    setTimeout(() => reject(new TypeError(`Failed to fetch dynamically imported module: /assets/${label}-SIMULATED.js`)), rejectDelayMs);
  });
}

// Stand-in for: const LocalizedHead = lazy(() => import('./components/seo/LocalizedHead')...)
const LocalizedHeadStub = lazy((): Promise<{ default: React.ComponentType }> => {
  if (failMode === 'localizedhead') return rejectingImport('LocalizedHead');
  // Mirrors the confirmed real mechanism: LocalizedHead's own chunk fetches
  // fine, but a static dependency it pulls in (route-metadata.ts ->
  // book-copy.ts in production) is what actually rejects. From React's point
  // of view this is observationally identical to the lazy() promise itself
  // rejecting -- the distinction lives in Vite's bundler/preload runtime, not
  // in the ErrorBoundary contract being tested here.
  if (failMode === 'shared-chunk-via-head') return rejectingImport('LocalizedHead-via-book-copy');
  return Promise.resolve({
    default: function LocalizedHeadStubbed() {
      useEffect(() => { document.title = 'stub: head updated'; }, []);
      return null;
    },
  });
});

function HomeGood() {
  const { t } = useLanguage();
  return <div data-testid="page-content">{t('hero_heading1') || 'Home page content rendered.'}</div>;
}
const HomeStub = lazy(() => {
  if (failMode === 'shared-chunk-via-home') return rejectingImport('home-via-verifiedReviews');
  return Promise.resolve({ default: HomeGood });
});

function TourDetailThrow(): ReactNode {
  throw new Error('Deliberate synchronous render error inside a route component');
}
const TourDetailStub = lazy(() => {
  if (failMode === 'route-level') return rejectingImport('TourDetail');
  if (failMode === 'render-throw') return Promise.resolve({ default: TourDetailThrow });
  return Promise.resolve({ default: () => <div data-testid="page-content">Tour detail content rendered.</div> });
});

function PageLoader() {
  return <div data-testid="page-loader">Loading...</div>;
}

function AnimatedRouterStub() {
  const [location] = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="contents">
        <Suspense fallback={<PageLoader />}>
          <Switch location={location}>
            <Route path="/" component={HomeStub} />
            <Route path="/tours/:id" component={TourDetailStub} />
          </Switch>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function TestApp() {
  useEffect(() => {
    (window as unknown as { __TEST_READY__?: boolean }).__TEST_READY__ = true;
  }, []);
  // Exact same shape, exact same production ErrorBoundary/RouteFailureFallback
  // components, as the real wiring in src/App.tsx.
  return (
    <LanguageProvider lang={lang}>
      <ErrorBoundary fallback={null} name="head">
        <Suspense fallback={null}>
          <LocalizedHeadStub />
        </Suspense>
      </ErrorBoundary>
      <WouterRouter>
        <ErrorBoundary fallback={<RouteFailureFallback />} name="route">
          <AnimatedRouterStub />
        </ErrorBoundary>
      </WouterRouter>
    </LanguageProvider>
  );
}

createRoot(document.getElementById('root')!).render(<TestApp />);
