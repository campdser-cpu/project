// ─────────────────────────────────────────────────────────────────────────────
// Locale overlay registry — split out of ./index.ts so that code which only
// needs to LOAD a locale's content overlay (main.tsx's bootstrap and
// LanguageContext's locale-switch effect — both part of the eager critical
// path, mounted on every page) never has to import the canonical English
// tours/destinations/faq/experiences dataset (src/data/content.ts, ~300 KB)
// that ./index.ts's localization helpers (getLocalizedTours etc.) depend on.
// Every export here is also re-exported from ./index.ts, so every other
// consumer (pages, TopicalLinks, prerender, audits) is unaffected.
// ─────────────────────────────────────────────────────────────────────────────
import type { Lang } from '@/i18n/index';
import type { ContentOverlay } from './types';

const overlayRegistry: Partial<Record<Lang, ContentOverlay>> = {};

export function registerOverlay(lang: Lang, data: ContentOverlay): void {
  overlayRegistry[lang] = data;
}

export function getOverlay(lang: Lang): ContentOverlay | undefined {
  return overlayRegistry[lang];
}

/**
 * Lazy loaders, one split chunk per locale. English has no overlay (it is the
 * canonical source), so only the other 10 languages are loaded on demand.
 */
const OVERLAY_LOADERS: Partial<Record<Lang, () => Promise<{ default: ContentOverlay }>>> = {
  fr: () => import('./generated/fr.json'),
  es: () => import('./generated/es.json'),
  it: () => import('./generated/it.json'),
  de: () => import('./generated/de.json'),
  nl: () => import('./generated/nl.json'),
  pt: () => import('./generated/pt.json'),
  zh: () => import('./generated/zh.json'),
  ja: () => import('./generated/ja.json'),
  ko: () => import('./generated/ko.json'),
  ar: () => import('./generated/ar.json'),
};

/**
 * Load (and register) the content overlay for a single locale. English is the
 * base, so it resolves immediately. Idempotent — safe to call repeatedly.
 */
export async function loadContent(lang: Lang): Promise<void> {
  if (lang === 'en' || overlayRegistry[lang]) return;
  const loader = OVERLAY_LOADERS[lang];
  if (!loader) return;
  const mod = await loader();
  registerOverlay(lang, mod.default as ContentOverlay);
}

export function pickText(base: string, over: string | undefined): string {
  return over != null && over !== '' ? over : base;
}

export function pickArr(base: string[], over: (string | undefined)[] | undefined): string[] {
  if (!over) return base;
  return base.map((b, i) => pickText(b, over[i]));
}
