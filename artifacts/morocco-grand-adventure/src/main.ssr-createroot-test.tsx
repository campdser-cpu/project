// Phase 5, Investigation A — isolated control. Byte-for-byte identical to
// main.hydrate-test.tsx except for ONE line: createRoot instead of
// hydrateRoot. Both files load the exact same SSR-generated HTML (from
// src/entry-server.tsx); this file exists solely so that comparison can
// hold the HTML constant and vary ONLY the React root API, isolating the
// variable Phase 3/4's "SSR HTML vs. production prerendered HTML" framing
// could not: whether the measured improvement comes from hydrateRoot itself
// or from the different HTML underneath it.
//
// NOT referenced by the real index.html / production build. Never touches
// src/main.tsx.
import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';

import { parseLangPath } from './lib/i18n-routing';
import { loadLocale } from './i18n';
import { loadContent } from './i18n/content';
import { loadGuides } from './i18n/guides';
import { loadExperiences } from './i18n/experiences';

async function bootstrap() {
  const ssrRoute = (window as unknown as { __SSR_TEST_ROUTE__?: string }).__SSR_TEST_ROUTE__;
  if (ssrRoute) window.history.replaceState(null, '', ssrRoute);
  const { lang } = parseLangPath(window.location.pathname);
  const active = lang ?? 'en';
  await Promise.all([loadLocale(active), loadContent(active), loadGuides(active), loadExperiences(active)]);
  performance.mark('createroot-start');
  createRoot(document.getElementById('root')!).render(<App />);
  performance.mark('createroot-end');
  performance.measure('createroot-duration', 'createroot-start', 'createroot-end');
}

bootstrap();
