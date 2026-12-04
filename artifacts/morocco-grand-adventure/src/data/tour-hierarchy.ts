// ─────────────────────────────────────────────────────────────────────────────
// Tours Information Architecture
// ─────────────────────────────────────────────────────────────────────────────
// Defines the Tours tree (Cities → Durations → Tours) that the /tours hub,
// city hubs and duration hubs render from.
//
// Every tour below is the canonical tour already shipped in src/data/content.ts
// — nothing here invents a price, hotel, pickup time, or itinerary. The
// departure-city assignment is derived from each tour's real name, description
// and day-one itinerary (all start in the city listed).
//
// Every one of the 5 departure cities now has at least one real tour (see
// TOUR_DEPARTURE_CITY below) and a verified 3-day product, so hasDurationDrive
// is true for all five. City hubs still carry genuinely useful,
// codebase-grounded destination content and direct travellers to the private
// trip-builder / contact flow for anything beyond the shipped itineraries.
// ─────────────────────────────────────────────────────────────────────────────

import type { ImageCredit } from './content';

export type DepartureCity = 'marrakech' | 'casablanca' | 'fes' | 'agadir' | 'tangier' | 'ouarzazate' | 'errachidia';

export const DEPARTURE_CITIES: DepartureCity[] = [
  'marrakech',
  'casablanca',
  'fes',
  'agadir',
  'tangier',
  'ouarzazate',
  'errachidia',
];

/**
 * Canonical tour id → departure city.
 * Grounded in tour name / description / day-one itinerary in content.ts.
 */
export const TOUR_DEPARTURE_CITY: Record<string, DepartureCity> = {
  '3-day-sahara-marrakech': 'marrakech',
  'family-morocco-adventure': 'marrakech',
  '5-day-imperial-cities': 'marrakech',
  '7-day-imperial-cities-sahara-escape': 'marrakech',
  'honeymoon-morocco': 'marrakech',
  '8-day-marrakech-essaouira-agadir-sahara': 'marrakech',
  '2-day-zagora-desert-marrakech': 'marrakech',
  '4-day-marrakech-merzouga-sahara': 'marrakech',
  '5-day-great-south-morocco': 'marrakech',
  '3-day-fes-merzouga-sahara': 'fes',
  '4-day-fes-marrakech-via-merzouga': 'fes',
  'marrakech-4-day': 'marrakech',
  'casablanca-3-day': 'casablanca',
  'casablanca-4-day': 'casablanca',
  'casablanca-5-day': 'casablanca',
  'casablanca-8-day': 'casablanca',
  'fes-4-day': 'fes',
  'fes-5-day': 'fes',
  'fes-8-day': 'fes',
  'agadir-4-day': 'agadir',
  'agadir-5-day': 'agadir',
  'agadir-8-day': 'agadir',
  '3-day-sahara-agadir': 'agadir',
  'tangier-3-day': 'tangier',
  'tangier-5-day': 'tangier',
  'marrakech-essaouira-2-day': 'marrakech',
  '14-day-grand-morocco-journey': 'marrakech',
  '10-day-morocco-highlights-sahara': 'casablanca',
  '12-day-northern-morocco-imperial-cities-sahara': 'tangier',
  '15-day-ultimate-morocco-grand-adventure': 'tangier',
  'marrakech-ourika-valley-day-trip': 'marrakech',
  'marrakech-ouzoud-waterfalls-day-trip': 'marrakech',
  'marrakech-imlil-day-trip': 'marrakech',
  'agadir-taghazout-day-trip': 'agadir',
  '3-day-ouarzazate-merzouga-fes': 'ouarzazate',
  '3-day-ouarzazate-merzouga-marrakech': 'ouarzazate',
  '2-day-ouarzazate-merzouga-sahara': 'ouarzazate',
  '3-day-errachidia-merzouga-marrakech': 'errachidia',
  '3-day-errachidia-merzouga-fes': 'errachidia',
  '2-day-errachidia-merzouga': 'errachidia',
};

// MGA_THREE_DAY_HIERARCHY_V1

/** Extract the leading number of days from a duration string like "3 Days / 2 Nights". */
export function tourDurationDays(duration: string): number {
  const match = duration.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

/** Returns the canonical tour ids that depart from a given city (may be empty). */
export function tourIdsForCity(city: DepartureCity): string[] {
  return Object.entries(TOUR_DEPARTURE_CITY)
    .filter(([, c]) => c === city)
    .map(([id]) => id);
}

/** Human label for a duration bucket used to group tours on the hub pages. */
export function durationLabel(days: number): string {
  if (days <= 2) return 'Day Trips & Short Escapes';
  if (days === 3) return '3-Day Tours';
  if (days === 4) return '4-Day Tours';
  if (days <= 6) return '5–6 Day Tours';
  if (days <= 8) return '7–8 Day Tours';
  return '9+ Day Tours';
}

export type CityHub = {
  id: DepartureCity;
  /** URL segment: /tours/from-<slug> */
  slug: string;
  name: string;
  heroImage: string;
  heroAlt: string;
  title: string;
  intro: string;
  body: string;
  /** Candidate destination ids linked as "related destinations". Missing ones are skipped. */
  destinationIds: string[];
  /** Whether a dedicated /tours/from-<slug>/<duration> hub has enough content to exist. */
  hasDurationDrive: boolean;
  /** Attribution for `heroImage`, when it's a licensed third-party photograph requiring credit. */
  heroCredit?: ImageCredit;
};

export const CITY_HUBS: CityHub[] = [
  {
    id: 'marrakech',
    slug: 'marrakech',
    name: 'Marrakech',
    heroImage: '/images/dest/marrakech.webp',
    heroAlt: 'The ochre walls and souks of Marrakech, Morocco',
    title: 'Tours from Marrakech',
    intro:
      'Marrakech is the natural starting point for most private Morocco itineraries — the Red City has an international airport, a treasure of palace and souk experiences, and sits just a few hours from the High Atlas and the Sahara.',
    body:
      'From Marrakech you can cross the Tizi n’Tichka Pass over the High Atlas on the way to the UNESCO kasbah of Aït Ben Haddou, wind through the Dades Valley and Todra Gorge, then ride a camel across the golden dunes of Erg Chebbi at sunset. Our private tours from Marrakech range from a compact 3-day Sahara loop to grand multi-city journeys that take in Fes, Chefchaouen and the Atlantic coast — all with your own English-speaking driver, handpicked riads and hotels, and a night in a luxury desert camp.',
    destinationIds: ['marrakech', 'ait-ben-haddou', 'dades-valley', 'todra-gorge', 'merzouga', 'erg-chebbi'],
    hasDurationDrive: true,
  },
  {
    id: 'casablanca',
    slug: 'casablanca',
    name: 'Casablanca',
    heroImage: '/images/curated/hassan-ii-mosque-minaret-casablanca.webp',
    heroAlt: 'The minaret of the Hassan II Mosque rising above Casablanca, Morocco',
    title: 'Tours from Casablanca',
    intro:
      'Casablanca is Morocco’s economic capital and a busy international arrival point — a fast, direct gateway that connects you to Marrakech, Rabat, Fes and the Sahara without doubling back.',
    body:
      'Most visitors fly into Casablanca and continue south or north from here. The city itself rewards a short stay with the breathtaking Hassan II Mosque on the Atlantic and elegant art-deco streets. From Casablanca we can build a private route through the imperial cities, across the High Atlas to Aït Ben Haddou and the Dades Valley, and out to the Erg Chebbi dunes — or head north to the blue walls of Chefchaouen. Because every journey is private, we simply plan the route and pace around your arrival time and dates.',
    destinationIds: ['casablanca', 'marrakech', 'rabat', 'fes', 'chefchaouen', 'merzouga'],
    hasDurationDrive: true,
  },
  {
    id: 'fes',
    slug: 'fes',
    name: 'Fes',
    heroImage: '/images/curated/leather-tanning-vats-fes-medina.webp',
    heroAlt: 'Traditional leather tanning vats in the Fes medina, Morocco',
    title: 'Tours from Fes',
    intro:
      'Fes is Morocco’s cultural and spiritual heart, and an ideal base for the northern imperial cities, the cedar forests of the Middle Atlas and the Sahara road to Merzouga.',
    body:
      'Home to the world’s oldest university and one of the largest living medieval medinas on Earth, Fes rewards at least a couple of days. From here you can visit Meknès, the Roman ruins of Volubilis and the blue city of Chefchaouen — or head south through the Ziz Valley to the dunes of Erg Chebbi. We’ll build a private Fes itinerary around you, pairing guided medina walks with comfortable, well-paced driving days.',
    destinationIds: ['fes', 'meknes', 'chefchaouen', 'ifrane', 'merzouga', 'erg-chebbi'],
    hasDurationDrive: true,
  },
  {
    id: 'agadir',
    slug: 'agadir',
    name: 'Agadir',
    heroImage: '/images/dest/agadir.webp',
    heroAlt: 'The beach and promenade of Agadir, on Morocco’s Atlantic coast',
    title: 'Tours from Agadir',
    intro:
      'Agadir is Morocco’s year-round beach resort on the Atlantic — a great place to unwind at the end of a journey or to start a route north via Essaouira and Marrakech or east toward the Sahara.',
    body:
      'With one of the sunniest climates in Morocco, Agadir pairs a long, sandy bay with easy access to the laid-back surf town of Taghazout and the walled souks of Taroudant. Heading inland, the road climbs through the Saffron Valley to Ouarzazate, the Dades and Todra gorges and the Erg Chebbi dunes. We can start a private itinerary in Agadir and shape the rest around how many days you have and where you want to finish.',
    destinationIds: ['agadir', 'taghazout', 'essaouira', 'marrakech', 'ait-ben-haddou', 'merzouga'],
    hasDurationDrive: true,
  },
  {
    id: 'tangier',
    slug: 'tangier',
    name: 'Tangier',
    heroImage: '/images/dest/tangier.webp',
    heroAlt: 'The old town and harbour of Tangier on the Strait of Gibraltar, Morocco',
    title: 'Tours from Tangier',
    intro:
      'Tangier is Morocco’s northern gateway — a short ferry from Spain and a fast train from Casablanca — and the natural start for a route through the Rif mountains rather than the southern desert road.',
    body:
      'From Tangier you can reach the UNESCO-listed Andalusian medina of Tétouan in under an hour, the blue-washed lanes of Chefchaouen, and the wild river gorges and waterfalls of the Akchour valley. Our private tours from Tangier range from a compact three-day loop through the north back to Tangier, to a one-way five-day route continuing south through the Middle Atlas cedar forests to the imperial city of Fes.',
    destinationIds: ['tangier', 'tetouan', 'chefchaouen', 'akchour'],
    hasDurationDrive: true,
  },
  {
    id: 'ouarzazate',
    slug: 'ouarzazate',
    name: 'Ouarzazate',
    heroImage: '/images/dest/ouarzazate.webp',
    heroAlt: 'Kasbah architecture under a wide desert sky in Ouarzazate, Morocco',
    title: 'Tours from Ouarzazate',
    intro:
      'Ouarzazate is the practical gateway between the High Atlas and the Sahara — close enough to Aït Ben Haddou for a half-day visit, and the jumping-off point for the Dades Valley, Todra Gorge and the dunes of Merzouga.',
    body:
      'Starting a private tour in Ouarzazate means you reach the Sahara faster than from Marrakech or Fes — the road east runs through the Dades Valley and Todra Gorge to Merzouga in around six hours of driving. From here we can route you onward to Fes via the Ziz Valley and the Middle Atlas cedar forest, loop back to Marrakech via Aït Ben Haddou and the Tizi n’Tichka pass, or keep a short round trip back to Ouarzazate itself if your schedule is tight. Every route is private, so the pace and stops are built around your dates.',
    destinationIds: ['ouarzazate', 'dades-valley', 'todra-gorge', 'merzouga', 'erg-chebbi', 'ait-ben-haddou'],
    hasDurationDrive: true,
  },
  {
    id: 'errachidia',
    slug: 'errachidia',
    name: 'Errachidia',
    heroImage: '/images/dest/errachidia.webp',
    heroAlt: 'A view across the town of Errachidia, Morocco, with the surrounding plateau behind it',
    title: 'Tours from Errachidia',
    intro:
      'Errachidia sits on the Fes–Errachidia–Midelt–Merzouga corridor documented by the Moroccan National Tourist Office, and is one of the closest real towns to the Erg Chebbi dunes — a transfer of around 1.5–2 hours rather than a full day of driving.',
    body:
      'Because Merzouga is so close, a private tour from Errachidia leaves more time in the dunes than routes starting further away. We can keep it simple with a short round trip back to Errachidia, or continue onward — west through Ouarzazate and Aït Ben Haddou to Marrakech, or north through Rissani, Erfoud and the Ziz Valley to Fes. Every itinerary is private and built around your travel dates.',
    destinationIds: ['merzouga', 'erg-chebbi', 'ouarzazate', 'ait-ben-haddou'],
    hasDurationDrive: true,
    heroCredit: { photographer: 'Ilya Davydov', source: 'Wikimedia Commons', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Errachidia_north_view.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  },
];

export function getCityHub(slug: string): CityHub | undefined {
  return CITY_HUBS.find((h) => h.slug === slug);
}

// ─────────────────────────────────────────────────────────────────────────────
// Duration hubs available per departure city — the single source of truth for
// the /tours/from-<city>/<N>-days routes (prerenderer + runtime + sitemap all
// derive from this, so a duration page can never "go missing" from the site).
//
// A duration in a city's list means the route HAS an intentional destination:
//   • if the city has a canned tour of that length it lists the real tour;
//   • otherwise the page honestly states no fixed itinerary is published and
//     funnels the traveller to the private trip-builder/quote flow — it never
//     invents a tour the business does not ship (see DURATION_HUB_* copy).
// ─────────────────────────────────────────────────────────────────────────────
// MGA_MISSING_TOURS_V1

export const CITY_HUB_DURATIONS: Record<DepartureCity, number[]> = {
  marrakech: [2, 3, 4, 5, 6, 7, 8, 9, 10, 14],
  casablanca: [3, 4, 5, 6, 7, 8, 10],
  fes: [3, 4, 5, 6, 7, 8],
  agadir: [3, 4, 5, 6, 7, 8],
  tangier: [3, 4, 5, 12, 15],
  ouarzazate: [2, 3],
  errachidia: [2, 3],
};

/** Canonical URL path for a city+duration hub, e.g. /tours/from-marrakech/3-days. */
export function durationHubPath(city: DepartureCity, days: number): string {
  const hub = getCityHub(city);
  const slug = hub?.slug ?? city;
  return `/tours/from-${slug}/${days}-days`;
}

/** All canonical duration-hub paths for a departure city. */
export function durationHubPaths(city: DepartureCity): string[] {
  return (CITY_HUB_DURATIONS[city] ?? []).map((days) => durationHubPath(city, days));
}

// ─────────────────────────────────────────────────────────────────────────────
// Client-side route matchers for the category hubs.
//
// wouter's default pattern parser (regexparam) only supports :param at the
// START of a segment, so string patterns like "/tours/from-:city" compile to a
// LITERAL "from-:city" regex and never match. Clicks then fell through to
// "/tours/:id" (tour detail → Page Not Found) or matched nothing, even though
// the prerendered URLs themselves were valid. These RegExp matchers keep the
// exact canonical URL structure while making client-side routing match it.
// Capture groups: [city, days?]
// ─────────────────────────────────────────────────────────────────────────────
export const TOUR_CITY_ROUTE = /^\/tours\/from-([a-z0-9-]+)\/?$/i;
export const TOUR_DURATION_ROUTE = /^\/tours\/from-([a-z0-9-]+)\/(\d+)-days\/?$/i;

// ─────────────────────────────────────────────────────────────────────────────
// Shared Trip Finder / tour-discovery filter logic.
//
// Single source of truth for "/tours" (the filterable index) and "/trip-finder"
// (the guided entry point) — both filter the SAME canonical `tours` array by
// the SAME rules, so a traveller never sees a different result set depending
// on which page they used to get there. Everything here is deterministic and
// reads only real tour data (name/category/highlights); nothing is invented.
// ─────────────────────────────────────────────────────────────────────────────

/** Trip-length buckets used across /tours and /trip-finder (real inventory on both ends). */
export const DURATION_BUCKETS = [
  { value: '1', minDays: 1, maxDays: 1 },
  { value: '2-3', minDays: 2, maxDays: 3 },
  { value: '4-6', minDays: 4, maxDays: 6 },
  { value: '7-10', minDays: 7, maxDays: 10 },
  { value: '10plus', minDays: 11, maxDays: null },
] as const;

export type DurationBucket = (typeof DURATION_BUCKETS)[number]['value'];

export function durationBucketDays(duration: string): number {
  const match = duration.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function durationInBucket(duration: string, bucket: string): boolean {
  const days = durationBucketDays(duration);
  const def = DURATION_BUCKETS.find((b) => b.value === bucket);
  if (!def) return true;
  return days >= def.minDays && (def.maxDays === null || days <= def.maxDays);
}

/**
 * Interest tags mapped to real product differentiation only. "Food" and
 * "Student / Group" are deliberately NOT included here: the canonical tours
 * have no genuine food-focused product (one incidental mention, not a real
 * category) and student travel is a separate product line entirely (see
 * src/data/student-group-departures.ts) — both are offered as their own
 * explore links in the Trip Finder UI instead of a fake filter match.
 */
export const INTEREST_TAGS = ['desert', 'mountains', 'imperial', 'coastal', 'culture', 'adventure'] as const;
export type InterestTag = (typeof INTEREST_TAGS)[number];

export function tourMatchesInterest(tour: { name: string; category?: string; highlights: string[] }, tag: string): boolean {
  const lower = (tour.name + ' ' + (tour.category ?? '') + ' ' + tour.highlights.join(' ')).toLowerCase();
  switch (tag) {
    case 'desert': return lower.includes('desert') || lower.includes('sahara') || lower.includes('dune');
    case 'imperial': return lower.includes('imperial') || lower.includes('marrakech') || lower.includes('fes') || lower.includes('meknes') || lower.includes('rabat') || lower.includes('casablanca');
    case 'mountains': return lower.includes('mountain') || lower.includes('atlas') || lower.includes('valley') || lower.includes('gorge');
    case 'coastal': return lower.includes('beach') || lower.includes('coast') || lower.includes('ocean') || lower.includes('surf') || lower.includes('essaouira') || lower.includes('agadir');
    case 'culture': return lower.includes('cultural') || lower.includes('culture') || lower.includes('heritage') || lower.includes('medina') || lower.includes('palace') || lower.includes('museum') || lower.includes('kasbah');
    case 'adventure': return lower.includes('adventure') || lower.includes('4x4') || lower.includes('quad') || lower.includes('trek') || lower.includes('off-road');
    default: return true;
  }
}

/** Real departure-city filter, grounded in TOUR_DEPARTURE_CITY (not a name guess). */
export function tourMatchesCity(tourId: string, city: string): boolean {
  return TOUR_DEPARTURE_CITY[tourId] === city;
}

/**
 * The real, bookable day-trip products (src/data/content.ts, all duration
 * "1 Day"). Single source of truth for both /day-trips (src/pages/day-trips.tsx)
 * and its prerendered mirror (scripts/prerender.ts) — adding a future verified
 * day trip here is enough on its own to make both surfaces show it.
 */
export const DAY_TRIP_PRODUCT_IDS = [
  'marrakech-ourika-valley-day-trip',
  'marrakech-ouzoud-waterfalls-day-trip',
  'marrakech-imlil-day-trip',
  'agadir-taghazout-day-trip',
];

/**
 * A curated cross-section for the homepage's "Featured Tours" — not the full
 * catalogue (browsing all of it lives at /tours and the departure-city
 * carousel). Single source of truth for src/pages/home.tsx and its
 * prerendered mirror (scripts/prerender.ts).
 *
 * The homepage's dedicated "Day Trips" section already shows all four real
 * day-trip products (DAY_TRIP_PRODUCT_IDS above), so no single day trip is
 * duplicated into this list — it stays focused on multi-day journeys.
 */
export const FEATURED_TOUR_IDS = [
  '3-day-sahara-marrakech',
  '7-day-imperial-cities-sahara-escape',
  'family-morocco-adventure',
  'honeymoon-morocco',
  '5-day-imperial-cities',
];

/**
 * The Marrakech/Fes Sahara-crossing routes for the homepage's "Popular Sahara
 * Itineraries" section — deliberately excludes '3-day-sahara-marrakech',
 * which is already shown in FEATURED_TOUR_IDS above, so the two sections
 * never repeat the same card. Single source of truth for src/pages/home.tsx
 * and its prerendered mirror (scripts/prerender.ts).
 */
export const SAHARA_CROSSING_TOUR_IDS = [
  '4-day-marrakech-merzouga-sahara',
  '3-day-fes-merzouga-sahara',
  '4-day-fes-marrakech-via-merzouga',
];

/**
 * The four comprehensive, multi-region private journeys (10/12/14/15 days).
 * Added per GSC evidence (Dec 2026 export): real search demand exists for
 * long/"grand tour" Morocco itineraries (e.g. "marrakech itinerary 14 days"
 * — 338 impressions, page-1 position, ~0 clicks), but none of these products
 * previously had a single curated placement anywhere site-wide. Single
 * source of truth for the live Footer ("Private Morocco Tours" list) and
 * its prerendered crawlable mirror (scripts/prerender.ts, buildFooterContent).
 */
export const LONG_TOUR_IDS = [
  '10-day-morocco-highlights-sahara',
  '12-day-northern-morocco-imperial-cities-sahara',
  '14-day-grand-morocco-journey',
  '15-day-ultimate-morocco-grand-adventure',
];