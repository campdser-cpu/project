// ─────────────────────────────────────────────────────────────────────────────
// Lightweight {id, name}[] lookup for Navbar/Footer — see
// scripts/generate-nav-names.mjs for what this replaces and why. Deliberately
// has ZERO import from src/data/content.ts or src/i18n/content/index.ts, so
// Navbar/Footer (eager, on every page via Layout) never pull in the full
// tour/destination dataset just to read a name.
//
// All 11 locales are tiny (~5-6 KB each, ~61 KB combined) and imported
// statically — far smaller than the ~300 KB single-locale cost this replaces,
// and importing all 11 avoids any async/loading-flash complexity in a
// component that must render synchronously on first paint.
// ─────────────────────────────────────────────────────────────────────────────
import * as en from './en';
import * as fr from './fr';
import * as es from './es';
import * as it from './it';
import * as de from './de';
import * as nl from './nl';
import * as pt from './pt';
import * as zh from './zh';
import * as ja from './ja';
import * as ko from './ko';
import * as ar from './ar';
import type { Lang } from '@/i18n/index';

export type NavTourName = { id: string; name: string; routeIds: string[] };
type NavNames = { DESTINATION_NAMES: { id: string; name: string }[]; TOUR_NAMES: NavTourName[] };

const REGISTRY: Record<Lang, NavNames> = { en, fr, es, it, de, nl, pt, zh, ja, ko, ar };

export function getNavDestinationNames(lang: Lang): { id: string; name: string }[] {
  return REGISTRY[lang]?.DESTINATION_NAMES ?? en.DESTINATION_NAMES;
}

export function getNavTourNames(lang: Lang): NavTourName[] {
  return REGISTRY[lang]?.TOUR_NAMES ?? en.TOUR_NAMES;
}
