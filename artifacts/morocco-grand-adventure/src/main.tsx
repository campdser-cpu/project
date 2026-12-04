import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';

import { parseLangPath, preferredLang } from './lib/i18n-routing';
import { loadLocale } from './i18n';
// Lightweight registry-only import (not the full './i18n/content', whose
// localization helpers eagerly pull in the ~300 KB src/data/content.ts) —
// see src/i18n/content/registry.ts.
import { loadContent } from './i18n/content/registry';
import { loadGuides } from './i18n/guides';
import { loadExperiences } from './i18n/experiences';

// Locale-based code splitting bootstrap: resolve the active language from the
// URL (falling back to the visitor's preferred language), load ONLY that
// locale's UI translations + content overlay, then render. The prerendered
// HTML stays visible while these lightweight locale chunks load, so there is
// never a blank screen or an untranslated English flash.
async function bootstrap() {
  const { lang } = parseLangPath(window.location.pathname);
  const active = lang ?? preferredLang();
  await Promise.all([loadLocale(active), loadContent(active), loadGuides(active), loadExperiences(active)]);
  createRoot(document.getElementById('root')!).render(<App />);
}

bootstrap();
