// ─────────────────────────────────────────────────────────────────────────────
// Tour Depth — authored per-tour depth blocks and contextual guide links.
//
// Consumed by BOTH the runtime SPA (src/pages/tour-detail.tsx) and the
// prerenderer (scripts/prerender.ts), so crawlable HTML matches client output.
//
// • Every entry is grounded in the tour's own published facts in
//   src/data/content.ts (routeIds, itineraryDays, inclusions, duration).
//   Nothing here invents hotels, prices, group sizes or guarantees.
// • guideLinks reference hub slugs from src/data/seoHub.ts (unique across all
//   hub arrays); renderers resolve each slug to path + title via allHubs.
// ─────────────────────────────────────────────────────────────────────────────

export type TourDepth = {
  /** Why choose this itinerary — bullets grounded in the tour's own facts. */
  whyChoose: string[];
  /** Who this tour is best for — one honest sentence or two. */
  bestFor: string;
  /** Hub slugs for contextual "plan with our guides" links. */
  guideLinks: string[];
  /**
   * Explicit tour-id overrides for the "Related Tours" grid, checked ahead of
   * the automatic same-city/route-overlap/same-duration scoring in
   * tour-detail.tsx. Only needed where that scoring genuinely misses a
   * relevant tour — e.g. a same-corridor tour departing a DIFFERENT city
   * (the scoring's +100 same-city bonus can bury a real reverse-direction
   * match). Verified against real routeIds overlap before use; see the two
   * Fes<->Marrakech desert-crossing entries below.
   */
  relatedTourIds?: string[];
};

const MARRAKECH_CORE = ['marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack', 'marrakech-vs-fes'];
const FES_CORE = ['fes-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack', 'marrakech-vs-fes'];

export const TOUR_DEPTH: Record<string, TourDepth> = {
  '3-day-sahara-marrakech': {
    whyChoose: [
      'The shortest format we consider genuinely practical for the Marrakech–Merzouga overland route — honest about being a full schedule.',
      'Hits the corridor\'s headline stops: the High Atlas crossing, Aït Ben Haddou (UNESCO), the Dades Valley and Todra Gorge.',
      'A private journey throughout — your own vehicle and driver-guide, with the desert night built around a sunset camel trek into Erg Chebbi.',
    ],
    bestFor: 'First-time Sahara visitors from Marrakech who want the classic southern route and one night between the dunes, and who accept two full driving days for it. If you can spare a fourth day, the 4-day version buys you a real Merzouga desert day.',
    // Route itself crosses the High Atlas (Tizi n'Tichka) and ends at Erg
    // Chebbi — both already named in this tour's own description/FAQ above.
    guideLinks: [...MARRAKECH_CORE, 'erg-chebbi', 'atlas-mountains-guide'],
  },
  '4-day-marrakech-merzouga-sahara': {
    whyChoose: [
      'The comfortable version of the Marrakech–Merzouga route: the return leg stops being a marathon.',
      'Adds a proper half-day around Merzouga itself — the desert is a place, not just an overnight stop.',
      'Private vehicle and driver-guide throughout, with stops shaped around your party.',
    ],
    bestFor: 'Travellers who want the southern route without rushing: couples and families who would rather enjoy Aït Ben Haddou, the gorges and a full Merzouga day than endure back-to-back long drives.',
    // Same High Atlas crossing + Erg Chebbi night as the 3-day version above.
    guideLinks: [...MARRAKECH_CORE, 'erg-chebbi', 'atlas-mountains-guide'],
    // Same corridor as the Fes one-way crossing (6 of 8 routeIds shared:
    // ait-ben-haddou, dades-valley, todra-gorge, merzouga, erg-chebbi,
    // marrakech) — a traveller comparing "round trip from Marrakech" against
    // "one-way from Fes ending in Marrakech" should see both.
    relatedTourIds: ['4-day-fes-marrakech-via-merzouga', 'fes-5-day'],
  },
  '2-day-zagora-desert-marrakech': {
    whyChoose: [
      'The compact southern desert option: High Atlas, Aït Ben Haddou, Ouarzazate and the Draa Valley in two days.',
      'A different desert from Merzouga — Zagora and the Draa Valley, quieter and closer.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers with exactly two days who want a genuine desert night without the longer Merzouga drive. If the tall Erg Chebbi dunes are your priority, choose a Merzouga itinerary instead.',
    guideLinks: ['marrakech-to-merzouga', 'desert-camps', 'camel-trekking', 'best-time-to-visit', 'what-to-pack', 'how-many-days'],
  },
  'marrakech-4-day': {
    whyChoose: [
      'A round trip from Marrakech that reaches the Sahara without the longer southern detours — the High Atlas, Aït Ben Haddou, the Dades and Todra gorges and a night in the Erg Chebbi dunes.',
      'Four days give the return drive real breathing room compared with a three-day version of the same corridor.',
      'Private vehicle and driver-guide throughout, with the route confirmed around your dates.',
    ],
    bestFor: 'Travellers based in Marrakech who want the classic Sahara route at a fuller pace than a three-day trip allows — the same corridor, one extra day of comfort.',
    guideLinks: MARRAKECH_CORE,
    // Same corridor, same real routeIds overlap as above.
    relatedTourIds: ['4-day-fes-marrakech-via-merzouga', 'fes-5-day'],
  },
  // __TOUR_DEPTH_2__
  '3-day-sahara-agadir': {
    whyChoose: [
      'The direct road from the Atlantic coast to the Sahara: Agadir → southern Morocco → the Ouarzazate area → Merzouga.',
      'Skips the busier Marrakech–Merzouga corridor for a quieter southern approach.',
      'Private journey with your own driver-guide, route confirmed around your dates.',
    ],
    bestFor: 'Travellers based on the Atlantic coast — Agadir, Taghazout, Essaouira — who want the Sahara without first backtracking to Marrakech or Fes, and who are comfortable with a compact, quote-first itinerary rather than a fixed package.',
    guideLinks: ['camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  '3-day-fes-merzouga-sahara': {
    whyChoose: [
      'A focused Fes–Merzouga–Fes loop with the Middle Atlas and Ziz Valley crossings built in.',
      'Desert night in the Erg Chebbi dunes with sunset camel trek and camp.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers starting and finishing in Fes who want the dunes plus the Atlas landscapes between — a compact loop that avoids the longer southern road.',
    // Crosses the Middle Atlas (Ifrane/cedar forest), not the High Atlas, so
    // no atlas-mountains-guide link here — only the Erg Chebbi night this
    // route's own description and FAQ already name.
    guideLinks: [...FES_CORE, 'erg-chebbi'],
  },
  '4-day-fes-marrakech-via-merzouga': {
    whyChoose: [
      'The best-shaped Sahara itinerary in Morocco: a one-way crossing that never repeats a road.',
      'Fes → Middle Atlas → Merzouga & Erg Chebbi → Todra Gorge → Dades Valley → Aït Ben Haddou → Marrakech.',
      'Private vehicle and driver-guide; the desert, the gorges and the UNESCO ksar in one journey.',
    ],
    bestFor: 'Anyone travelling between Morocco\'s two great tourist cities who wants the Sahara as the bridge. Especially strong for visitors arriving in the north and finishing in Marrakech.',
    guideLinks: FES_CORE,
    // Ends in Marrakech and shares 6 of 8 routeIds with the Marrakech-based
    // round trips — the automatic scoring's same-city bonus otherwise buries
    // this real overlap (verified: ranks 7th-8th, outside any reasonable
    // top-N cutoff) even though the corridor is nearly identical.
    relatedTourIds: ['4-day-marrakech-merzouga-sahara', 'marrakech-4-day'],
  },
  'fes-4-day': {
    whyChoose: [
      'A round trip from Fes into the Sahara without changing base — the cedar forests of Ifrane, the Ziz Valley oases and a night in the Erg Chebbi dunes.',
      'Returns to Fes on day four, so onward travel from the same city is simple to plan.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers staying in or flying through Fes who want the Sahara as a there-and-back trip rather than a one-way crossing.',
    guideLinks: FES_CORE,
  },
  'fes-5-day': {
    whyChoose: [
      'A one-way private crossing from Fes to Marrakech, with an extra day over a four-day version of the same corridor to slow the pace.',
      'The full southern sweep: Ifrane and the Middle Atlas, a night in the Erg Chebbi dunes, the Todra and Dades gorges and Aït Ben Haddou.',
      'Ends with a free morning in Marrakech rather than a rushed arrival.',
    ],
    bestFor: 'Travellers moving between Fes and Marrakech who would rather take five unhurried days over this route than four fuller ones.',
    guideLinks: FES_CORE,
    // Same Fes->Marrakech corridor as 4-day-fes-marrakech-via-merzouga
    // (identical routeIds set) — same real gap, same fix.
    relatedTourIds: ['4-day-marrakech-merzouga-sahara', 'marrakech-4-day'],
  },
  'fes-8-day': {
    whyChoose: [
      'Combines guided days in both Fes and Marrakech with the full desert corridor between them — Meknès, Volubilis, the Sahara at Erg Chebbi and the Dades and Todra gorges.',
      'Eight days give the imperial cities and the desert crossing equal weight, rather than treating one as a detour from the other.',
      'Private vehicle and driver-guide throughout, with official local guides in Fes and Marrakech.',
    ],
    bestFor: 'Travellers with over a week who want Morocco\'s imperial north and the Sahara covered properly in one private journey, starting in Fes and finishing in Marrakech.',
    guideLinks: FES_CORE,
  },
  '5-day-great-south-morocco': {
    whyChoose: [
      'The southern Morocco grand tour: Marrakech, the Atlas, Aït Ben Haddou, the valleys and gorges, and the Sahara.',
      'Five days give every major stop real time instead of photo stops.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers who want the deep south — kasbahs, gorges, oases and dunes — at a pace that does each landscape justice.',
    guideLinks: ['marrakech-to-merzouga', 'camel-trekking', 'things-to-do', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  '7-day-imperial-cities-sahara-escape': {
    whyChoose: [
      'Combines the imperial cities with a proper Sahara leg — Merzouga gets a full desert day, not an overnight dash.',
      'One coherent private journey covering Morocco\'s cultural north and desert south.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'First-time visitors to Morocco with a week to spend who want the medinas and the dunes in a single, well-paced route.',
    // High Atlas crossing (Tizi n'Tichka) and the Erg Chebbi desert day are
    // both named in this tour's own highlights/description above.
    guideLinks: ['marrakech-to-merzouga', 'how-many-days', 'camel-trekking', 'luxury-desert-camps', 'things-to-do', 'best-time-to-visit', 'what-to-pack', 'erg-chebbi', 'atlas-mountains-guide'],
  },
  'casablanca-3-day': {
    whyChoose: [
      'A practical route for travellers landing in Casablanca who want the imperial north in one loop: Rabat, Chefchaouen, Meknès and Volubilis, finishing in Fes.',
      'A full overnight in Chefchaouen rather than a rushed day stop.',
      'Private vehicle and driver-guide, with a guided day in the Fes medina to finish.',
    ],
    bestFor: 'Travellers flying into Casablanca who want Morocco\'s imperial cities and the Blue City covered properly before continuing on to Fes or elsewhere — this route does not reach the Sahara.',
    guideLinks: ['how-many-days', 'best-time-to-visit', 'what-to-pack', 'marrakech-vs-fes'],
  },
  '5-day-imperial-cities': {
    whyChoose: [
      'The imperial cities route — Rabat, Meknes, Fes and Marrakech — as one private journey.',
      'Five days allow unhurried medina time with expert local guidance.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Culture-first travellers. Adding the Sahara? Ask us about the 7-day Imperial Cities & Sahara Escape, which extends this route to the dunes.',
    // Route highlights above already name the Atlas crossing, the Erg Chebbi
    // night and the luxury desert camp (this tour's own description).
    guideLinks: ['how-many-days', 'camel-trekking', 'best-time-to-visit', 'what-to-pack', 'erg-chebbi', 'atlas-mountains-guide', 'luxury-desert-camps'],
  },
  'honeymoon-morocco': {
    whyChoose: [
      'A private couples\' journey shaped around romantic stays — riads, luxury desert camps and coastal finishes.',
      'The Sahara night in a luxury camp is the centrepiece, not an add-on.',
      'Entirely private: your vehicle, your driver, your pace.',
    ],
    bestFor: 'Couples and honeymooners who want intimacy and comfort — private camps, quiet riads and the desert night done properly.',
    guideLinks: ['luxury-desert-camps', 'camel-trekking', 'things-to-do', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  'family-morocco-adventure': {
    whyChoose: [
      'Built for families: manageable driving days, varied activities and family-friendly stays.',
      'Includes the desert night with the camel trek that works for almost every age.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Families with children — the itinerary paces the long distances honestly and keeps the activity mix varied enough for different ages.',
    guideLinks: ['how-many-days', 'camel-trekking', 'things-to-do', 'best-time-to-visit', 'what-to-pack'],
  },
  'tangier-3-day': {
    whyChoose: [
      'A genuinely different Morocco from the desert routes: the Rif mountains, Andalusian architecture and a cooler, greener pace.',
      'Two nights in Chefchaouen give a real day for the Akchour valley, not just a drive-through.',
      'A round trip back to Tangier, the natural arrival point for travellers reaching Morocco from Spain.',
    ],
    bestFor: 'Travellers arriving in the north — by ferry from Spain or flying into Tangier — who want the Rif and the blue city without also committing to the Sahara. Pairs naturally with a separate desert trip on another visit.',
    guideLinks: [],
  },
  'tangier-5-day': {
    whyChoose: [
      'A one-way route from Tangier to Fes through the north rather than a there-and-back loop.',
      'Two nights in Chefchaouen for a full Akchour day, then the Middle Atlas cedar forests around Ifrane on the way south.',
      'Finishes with a guided day in Fes el-Bali, so the route ends inside Morocco’s oldest medina rather than on the road.',
    ],
    bestFor: 'Travellers who want to see northern Morocco properly before continuing south, or who are arriving via Tangier and heading toward Fes and the rest of the country afterward.',
    guideLinks: [],
  },
  'marrakech-essaouira-2-day': {
    whyChoose: [
      'The shortest genuine change of scene from Marrakech: three hours to the Atlantic instead of another day in the medina heat.',
      'Essaouira’s UNESCO-listed medina and the Sqala du Port ramparts are a real coastal counterpoint to Marrakech, not a beach add-on.',
      'A private round trip, so the pace is entirely yours.',
    ],
    bestFor: 'Travellers with a short window who want sea air and a different architectural register from Marrakech, without folding it into a longer desert itinerary.',
    guideLinks: [],
  },
  '14-day-grand-morocco-journey': {
    whyChoose: [
      'The complete private circuit — coast, south, Sahara, imperial cities and the north — built from the same legs as our shorter tours, joined into one route.',
      'Two full nights at Erg Chebbi, including a full desert day rather than a sunset-and-leave visit.',
      'Multi-night stops in Fes and Chefchaouen instead of a different city every day.',
    ],
    bestFor: 'Travellers with two weeks who want to understand how Morocco’s regions relate to each other rather than seeing one of them in isolation. If two weeks is more than you have, the same route exists in shorter forms.',
    guideLinks: ['how-many-days-in-morocco', 'marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit'],
  },
  '10-day-morocco-highlights-sahara': {
    whyChoose: [
      'A general-audience route, not a honeymoon theme — Morocco’s highlights at a comfortable pace in ten days.',
      'Two full nights at a desert camp near Merzouga, with a full day around Erg Chebbi in between.',
      'Finishes in Marrakech rather than looping back to Casablanca, so the last days aren’t a return drive.',
    ],
    bestFor: 'First-time visitors who want the country’s best-known regions — the north, the imperial cities, the Sahara and Marrakech — without a two-week commitment. Ask about the 12 or 15-day versions if you have more time.',
    guideLinks: ['how-many-days-in-morocco', 'marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit'],
    relatedTourIds: ['12-day-northern-morocco-imperial-cities-sahara', '15-day-ultimate-morocco-grand-adventure', 'casablanca-8-day'],
  },
  '12-day-northern-morocco-imperial-cities-sahara': {
    whyChoose: [
      'Starts in Tangier — no existing shorter Tangier tour reaches the Sahara or Marrakech, so this is genuinely new ground.',
      'A real two-night stay in Chefchaouen, not a rushed overnight.',
      'Includes a day in the High Atlas foothills at Imlil, on top of the desert and imperial cities.',
    ],
    bestFor: 'Travellers arriving via Tangier, or anyone who wants the north and the Rif Mountains given real time rather than a single overnight on the way to somewhere else.',
    guideLinks: ['how-many-days-in-morocco', 'marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit'],
    relatedTourIds: ['10-day-morocco-highlights-sahara', '15-day-ultimate-morocco-grand-adventure', 'tangier-5-day'],
  },
  '15-day-ultimate-morocco-grand-adventure': {
    whyChoose: [
      'The only one of our routes that visits two separate Sahara desert regions — Erg Chebbi at Merzouga and Erg Chigaga near M’Hamid.',
      'A clear distinction throughout between paved-road driving and the one genuine 4x4 desert transfer, from M’Hamid to the Erg Chigaga camp.',
      'Covers the north, the imperial cities, two deserts and the Atlantic coast at Essaouira without compressing any of them into a single rushed day.',
    ],
    bestFor: 'Travellers with real time who want to go further than our 14-day Grand Morocco tour — a second, wilder desert region instead of a longer coastal stretch.',
    guideLinks: ['how-many-days-in-morocco', 'marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit'],
    relatedTourIds: ['14-day-grand-morocco-journey', '12-day-northern-morocco-imperial-cities-sahara', '10-day-morocco-highlights-sahara'],
  },
  '8-day-marrakech-essaouira-agadir-sahara': {
    whyChoose: [
      'The wide-sweeping private journey: Marrakech, the Atlantic coast (Essaouira, Agadir) and the Sahara in one route.',
      'Eight days keep every leg comfortable, including the desert crossing.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers with a full week-plus who want coast and desert without choosing between them.',
    guideLinks: ['how-many-days', 'camel-trekking', 'luxury-desert-camps', 'things-to-do', 'best-time-to-visit', 'what-to-pack'],
  },
  'agadir-4-day': {
    whyChoose: [
      'A private route from the Atlantic coast to Marrakech through Taroudant\'s ramparts and the saffron terraces of Taliouine, rather than the busier direct road.',
      'Two nights left in Marrakech at the end, with a full guided day in the city.',
      'Private vehicle and driver-guide throughout — this route does not reach the Sahara.',
    ],
    bestFor: 'Travellers based in Agadir who want the kasbah country and Aït Ben Haddou on the way to Marrakech, without committing to the longer desert route.',
    guideLinks: ['how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  'agadir-5-day': {
    whyChoose: [
      'The Agadir-to-Marrakech route with the Sahara added — Taroudant, Taliouine\'s saffron terraces, the Dades and Todra gorges and a night in the Erg Chebbi dunes.',
      'One extra day over a four-day version of this route buys the desert night that shorter trip leaves out.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers on the Atlantic coast who want a genuine Sahara night on their way to Marrakech, not just the kasbah country.',
    guideLinks: ['camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  'agadir-8-day': {
    whyChoose: [
      'A full private loop from Agadir back to Agadir — the saffron country of Taliouine, the kasbah route, the Sahara at Erg Chebbi and the palm-lined Draa Valley.',
      'Eight days give the desert night, the gorges and the Draa Valley their own proper time rather than a rushed pass-through.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers flying in and out of Agadir who want the deep south — kasbahs, gorges, Sahara and the Draa Valley — as one unhurried circuit.',
    guideLinks: ['marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  'casablanca-4-day': {
    whyChoose: [
      'A gentler pace than a three-day version of this route, with a full night in Asilah added before Chefchaouen.',
      'Follows the Atlantic coast north from Casablanca before turning inland to the Blue City, imperial Meknès and Volubilis.',
      'Private vehicle and driver-guide throughout — this route does not reach the Sahara.',
    ],
    bestFor: 'Travellers landing in Casablanca who want the northern coast and imperial cities at a relaxed pace rather than a compact three-day trip.',
    guideLinks: ['how-many-days', 'best-time-to-visit', 'what-to-pack', 'marrakech-vs-fes'],
  },
  'casablanca-5-day': {
    whyChoose: [
      'Reaches the Sahara from Casablanca in one route, rather than treating the desert as a separate trip.',
      'Combines imperial Fes and Meknès with the cedar forests of Ifrane and a night in the Erg Chebbi dunes.',
      'Private vehicle and driver-guide throughout.',
    ],
    bestFor: 'Travellers flying into Casablanca who want the imperial cities and a real Sahara night in a single five-day private journey, finishing in Fes.',
    guideLinks: ['marrakech-to-merzouga', 'camel-trekking', 'luxury-desert-camps', 'how-many-days', 'best-time-to-visit', 'what-to-pack'],
  },
  'casablanca-8-day': {
    whyChoose: [
      'The complete private loop from Casablanca: the Blue City, the imperial cities, the Sahara and Marrakech, returning to where you started.',
      'Eight days let every leg breathe, including a full night in the Erg Chebbi dunes and the Todra and Dades gorges.',
      'Private vehicle and driver-guide throughout, with official local guides in Fes and Marrakech.',
    ],
    bestFor: 'Travellers flying in and out of Casablanca who want to see the whole of northern and southern Morocco — imperial cities, Sahara and Marrakech — without changing arrival and departure cities.',
    guideLinks: ['marrakech-to-merzouga', 'how-many-days', 'camel-trekking', 'luxury-desert-camps', 'things-to-do', 'best-time-to-visit', 'what-to-pack'],
  },
  // ── Day Trips (first batch) ───────────────────────────────────────────────
  // None of the Merzouga/Sahara guide hubs (camel trekking, desert camps,
  // how-many-days-in-the-Sahara, etc.) are relevant to a one-day valley,
  // waterfall, mountain-village or coastal excursion — explicit empty entries
  // here opt these four out of DEFAULT_GUIDE_LINKS instead of silently
  // inheriting it. "Plan with our guides" simply does not render for these
  // tours until a genuinely relevant guide exists to link.
  'marrakech-ourika-valley-day-trip': { whyChoose: [], bestFor: '', guideLinks: [] },
  'marrakech-ouzoud-waterfalls-day-trip': { whyChoose: [], bestFor: '', guideLinks: [] },
  'marrakech-imlil-day-trip': { whyChoose: [], bestFor: '', guideLinks: [] },
  'agadir-taghazout-day-trip': { whyChoose: [], bestFor: '', guideLinks: [] },
};

/** Fallback guide links for tours without an authored entry. */
export const DEFAULT_GUIDE_LINKS = ['how-many-days', 'camel-trekking', 'best-time-to-visit', 'what-to-pack'];

export function tourDepthFor(id: string): TourDepth {
  return (
    TOUR_DEPTH[id] ?? {
      whyChoose: [],
      bestFor: '',
      guideLinks: DEFAULT_GUIDE_LINKS,
    }
  );
}
