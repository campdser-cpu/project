// ─────────────────────────────────────────────────────────────────────────────
// Morocco Grand Adventure — Central Data
// Owner: Mohamed Boughrara
// ─────────────────────────────────────────────────────────────────────────────
// Moved to its own module (performance fix, see that file's header comment)
// so always-eager components importing only this constant no longer pull in
// this entire file's ~300 KB of tours/destinations/FAQ data. Re-exported here
// so every existing `from '@/data/content'` import keeps working unchanged.
export { contactInfo } from './contactInfo';
export type Destination = {
  id: string;
  name: string;
  category: "Imperial Cities" | "Sahara Desert" | "Mountains" | "Beaches" | "Northern Morocco" | "Oases & Valleys";
  shortDesc: string;
  image: string;
  /**
   * True when `image` is a decorative placeholder rather than a photograph of
   * the place: it renders with empty alt and is left out of image metadata.
   */
  imageDecorative?: boolean;
  /**
   * True when `image` is a real photograph whose location we cannot verify.
   * It still illustrates the page, but nothing may state that it shows this
   * place: the alt describes only what is visible and the image stays out of
   * the page's schema and share metadata.
   */
  imageUnverified?: boolean;
  bestTime: string;
  description: string;
  highlights: string[];
  region: string;
  /** approximate GPS for interactive map */
  coords: { lat: number; lng: number };
  /**
   * Optional curated photo gallery (Image-SEO pack). Alt text is natural and
   * descriptive — never keyword-stuffed. Captions render under each image.
   */
  gallery?: DestinationGalleryImage[];
};
export type DestinationGalleryImage = {
  src: string;
  alt: string;
  caption: string;
  /** Real, measured intrinsic size of the file — omit rather than guess. */
  width?: number;
  height?: number;
};
/**
 * Alt text for a destination's main image: empty for a decorative placeholder,
 * a description of what is visible when the location is unverified, and the
 * full localized alt when the photograph is of the place it claims.
 */
export function destinationImageAlt(
  d: Pick<Destination, 'imageDecorative' | 'imageUnverified'>,
  alt: string,
  unverifiedAlt = '',
): string {
  if (d.imageDecorative) return '';
  if (d.imageUnverified) return unverifiedAlt;
  return alt;
}
export const destinations: Destination[] = [
  // ── Imperial Cities ────────────────────────────────────────────────────────
  {
    id: "marrakech",
    name: "Marrakech",
    category: "Imperial Cities",
    shortDesc: "The Red City — vibrant medinas, Jemaa el-Fnaa square, luxury riads.",
    image: "/images/dest/marrakech.webp",
    bestTime: "Mar – May, Sep – Nov",
    description: "Marrakech is Morocco's red-walled southern capital and the starting point for most Sahara journeys. Behind the ramparts, the UNESCO-listed medina packs Jemaa el-Fnaa square, the Koutoubia minaret, the Bahia Palace and maze-like souks; outside the walls, the Majorelle Garden's cobalt blue and the Menara's reflecting pool give the city room to breathe. Give it two full days — one for the medina on foot, one for palaces, gardens and a hammam — because day trips into the High Atlas (Ourika, Imlil) start here as well. Practically, Marrakech is where Morocco Grand Adventure desert tours depart: the Tizi n'Tichka crossing toward Aït Ben Haddou and Merzouga begins at your riad door.",
    highlights: ["Jemaa el-Fnaa Square", "Majorelle Garden", "Bahia Palace", "Medina Souks", "Hammam & Spa"],
    region: "Central Morocco",
    coords: { lat: 31.6295, lng: -7.9811 },
    gallery: [
      {
        src: "/images/curated/marrakech-medina-street-life-locals-morocco.webp",
        alt: "Local life in the Marrakech medina — residents, cats, and a market vendor in narrow alleys",
        caption: "Authentic scenes of daily life in the winding alleys of the Marrakech medina.",
      },
      {
        src: "/images/curated/marrakech-medina-motorbike-archway-local-life.webp",
        alt: "Local man riding a motorbike through a stone archway in the old Marrakech medina",
        caption: "A local rider passes beneath a historic stone archway in the Marrakech medina.",
      },
      {
        src: "/images/catalog/jemaa-el-fna-night-marrakech.webp",
        alt: "Crowds and food stalls filling Jemaa el-Fna square in Marrakech at night, the Koutoubia minaret beyond",
        caption: "Jemaa el-Fna at night — food stalls, music and crowds.",
      },
      {
        src: "/images/catalog/menara-gardens-pavilion-marrakech.webp",
        alt: "The green-tiled Menara pavilion reflected in its basin with the Atlas behind, Marrakech",
        caption: "The Menara pavilion and its reflecting pool, with the Atlas beyond.",
      },
                ],
  },
  {
    id: "fes",
    name: "Fes",
    category: "Imperial Cities",
    shortDesc: "The cultural heart — world's oldest university and medieval medina.",
    image: "/images/dest/fes.webp",
    bestTime: "Mar – May, Sep – Nov",
    description: "Fes is Morocco's spiritual and cultural capital, home to the world's oldest continuously operating university (Al-Qarawiyyin) and one of the largest living medieval cities on earth. Fes el-Bali's 9,000-odd alleys are best navigated with a local guide — the Chouara Tannery's dye pits, the Bou Inania medersa's carved cedar and the sprawling Karaouiyine district reward a full day. Fes is also the most convenient departure point for the desert: the road to Merzouga via Ifrane, Midelt and the Ziz Valley is the shortest Sahara approach of any major city, and Morocco Grand Adventure's Fes-to-Merzouga and Fes-to-Marrakech routes start here.",
    highlights: ["Fes el-Bali Medina", "Chouara Tannery", "Al-Qarawiyyin University", "Medersa Bou Inania", "Bab Bou Jeloud"],
    region: "Northern Morocco",
    coords: { lat: 34.0181, lng: -5.0078 },
    gallery: [
      {
        src: "/images/curated/leather-tanning-vats-fes-medina.webp",
        alt: "Stone vats filled with natural dyes at the Chouara Tannery in the Fes medina, Morocco",
        caption: "Rows of stone dyeing vats hold natural pigments at the Chouara Tannery.",
      },
      {
        src: "/images/curated/tannery-workers-dyeing-pits-fes.webp",
        alt: "Workers treating leather hides among the dyeing pits of a traditional Fes tannery, Morocco",
        caption: "Tanners work the dyeing pits by hand, much as they have for centuries.",
      },
      {
        src: "/images/catalog/moroccan-palace-ceiling-muqarnas.webp",
        alt: "Intricately carved muqarnas cedar ceiling of a Moroccan palace",
        caption: "A muqarnas cedar ceiling — zellij and carved plaster around it.",
      },
      {
        src: "/images/catalog/moroccan-pastries-sweets.webp",
        alt: "Woman holding a gift box of assorted Moroccan pastries — almond, coconut and sesame sweets",
        caption: "A gift box of Moroccan pastries — almond, coconut and honey.",
      },

    ],
  },
  {
    id: "meknes",
    name: "Meknès",
    category: "Imperial Cities",
    shortDesc: "The forgotten imperial city — grand gates and Roman ruins nearby.",
    image: "/images/dest/meknes.webp",
    // Verified Meknès photograph (zellige-tiled archway and staircase,
    // Pexels, explicitly geotagged "Meknes, Fès-Meknès, Maroc" by the
    // platform) — replaces the earlier decorative placeholder.
    bestTime: "Mar – May, Sep – Nov",
    description: "Meknès is the quietest of the four imperial cities — and for many travellers the most rewarding. Sultan Moulay Ismail made it his 17th-century capital and left monumental works: the Bab Mansour gate, the vast Heri es-Souani granaries, and his own mausoleum. The medina is calmer than Fes or Marrakech, and Volubilis — the remarkably preserved Roman city among olive groves 30 km away — pairs naturally with a visit. Come for half a day from Fes, or stay a night and see the gates glow at dusk.",
    highlights: ["Bab Mansour Gate", "Mausoleum of Moulay Ismail", "Volubilis Roman Ruins", "Heri es-Souani", "Medina"],
    region: "Northern Morocco",
    coords: { lat: 33.8935, lng: -5.5473 },
  },
  {
    id: "casablanca",
    name: "Casablanca",
    category: "Imperial Cities",
    shortDesc: "Morocco's largest city and economic capital — the Hassan II Mosque and French-era art deco streets.",
    image: "/images/dest/casablanca.webp",
    bestTime: "Year-round",
    description: "Casablanca is Morocco's largest city and its commercial and economic centre — not the political capital, which is Rabat, but the country's most cosmopolitan address. The Hassan II Mosque is the centrepiece: inaugurated in 1993 on a platform built out into the Atlantic, its 210-metre minaret is one of the tallest religious structures in the world, built over seven years by thousands of Moroccan master craftsmen. Away from the mosque, the Ville Nouvelle's art deco streets date from the French protectorate era of the 1920s and 1930s, when planners laid wide boulevards alongside the old medina. The Corniche waterfront, Rick's Café (inspired by the 1942 film, which was in fact shot entirely in Hollywood), and a fast-modernising skyline round out a city most travellers pass through rather than linger in — Casablanca works well as an arrival or departure point for a wider Morocco itinerary.",
    highlights: ["Hassan II Mosque", "Corniche", "Art Deco Architecture", "Morocco Mall", "La Sqala"],
    region: "Atlantic Coast",
    coords: { lat: 33.5731, lng: -7.5898 },
    gallery: [
      {
        src: "/images/curated/hassan-ii-mosque-ornate-bronze-door-casablanca.webp",
        alt: "Woman standing before the giant ornate bronze door and mosaic wall of the Hassan II Mosque, Casablanca",
        caption: "A visitor stands dwarfed by the giant ornate bronze door of the Hassan II Mosque.",
      },
      {
        src: "/images/curated/hassan-ii-mosque-minaret-casablanca.webp",
        alt: "The tall minaret of the Hassan II Mosque rising above Casablanca, Morocco",
        caption: "The minaret of the Hassan II Mosque rises above the city.",
      },
      {
        src: "/images/curated/hassan-ii-mosque-interior-colonnades-casablanca.webp",
        alt: "Colonnaded interior of the Hassan II Mosque with carved arches, Casablanca, Morocco",
        caption: "Carved arches line the interior of the Hassan II Mosque.",
      },

    ],
  },
  {
    id: "rabat",
    name: "Rabat",
    category: "Imperial Cities",
    shortDesc: "Morocco's capital — the Kasbah of Oudayas and Hassan Tower.",
    image: "/images/dest/rabat.webp",
    bestTime: "Mar – Jun, Sep – Nov",
    description: "Rabat — Morocco’s capital and a UNESCO World Heritage city — pairs imperial history with Atlantic calm: the Hassan Tower and Mausoleum of Mohammed V, the cliff-top Kasbah of the Udayas with its blue lanes and Andalusian garden, and the modern Mohammed VI Tower skyline. The medina is relaxed, the corniche walkable, and the high-speed train puts Casablanca 50 minutes away. Rabat suits travellers who want imperial-city culture without Marrakech intensity.",
    highlights: ["Kasbah des Oudayas", "Hassan Tower", "Mohammed V Mausoleum", "Chellah Necropolis", "Medina"],
    region: "Atlantic Coast",
    coords: { lat: 34.0209, lng: -6.8416 },
    gallery: [
      {
        src: "/images/curated/hassan-tower-mohammed-v-mausoleum-rabat.webp",
        alt: "Hassan Tower beside the Mohammed V Mausoleum in Rabat, Morocco",
        caption: "Hassan Tower and the Mohammed V Mausoleum face each other across the esplanade.",
      },
    ],
  },
  // ── Sahara Desert ──────────────────────────────────────────────────────────
  {
    id: "merzouga",
    name: "Merzouga",
    category: "Sahara Desert",
    shortDesc: "Gateway to Erg Chebbi — the most dramatic dunes in Morocco.",
    image: "/images/dest/merzouga.webp",
    bestTime: "Oct – Apr",
        description: 'Merzouga is Morocco\'s most celebrated gateway to the Sahara, set at the foot of Erg Chebbi — a sea of golden sand dunes that rise to about 150 metres, the tallest dunes in the country. The village exists for one purpose: to put visitors onto the dunes, into the camel caravans and into desert camps under some of the clearest night skies in North Africa. It is where the road from Marrakech and Fes ends, and where the desert experience begins.',
    highlights: [
      "Erg Chebbi dunes (up to 150 m high — Morocco's tallest)",
      "Camel trekking at sunset into the camp",
      "Luxury and traditional desert camps",
      "Stargazing and astrophotography",
      "Khamlia music and nomadic culture",
      "Sunrise over the dunes",
      "Rissani weekly market",
    ],
    region: "Sahara Desert",
    coords: { lat: 31.0988, lng: -4.0134 },
    gallery: [
      {
        src: "/images/curated/berber-guide-camel-sahara-desert-merzouga.webp",
        alt: "Berber guide leading a camel across the dunes of Erg Chebbi near Merzouga, Morocco",
        caption: "A local Berber guide leads a camel over the Erg Chebbi dunes.",
      },
      {
        src: "/images/personal/luxury-camp-dusk.webp",
        alt: "Tents and lantern-lit lounge of a desert camp at dusk in the Erg Chebbi dunes",
        caption: "Camp at dusk between the dunes — dinner, fire and a clear sky ahead.",
      },
      {
        src: "/images/catalog/amazigh-music-ceremony.webp",
        alt: "Amazigh musicians in white djellabas playing bendir drums at an outdoor ceremony",
        caption: "Amazigh musicians at an outdoor celebration.",
      },
      {
        src: "/images/stock/stargazing-merzouga.webp",
        alt: "Stargazing under the Milky Way in the Sahara desert near Merzouga, Morocco",
        caption: "After dark the Erg Chebbi sky becomes the main event.",
      },
      {
        src: "/images/riad/courtyard.webp",
        alt: "Ornate Moroccan riad courtyard with carved stone facades and potted plants",
        caption: "Kasbah hotels and riads at the gateway to the dunes.",
      },
    ],
  },
  {
    id: "erg-chebbi",
    name: "Erg Chebbi",
    category: "Sahara Desert",
    shortDesc: "Morocco's most iconic sand sea — soaring dunes at sunrise.",
    image: "/images/dest/erg-chebbi.webp",
    bestTime: "Oct – Apr",
    description: "Erg Chebbi is one of Morocco's two great ergs — large seas of sand dunes. Stretching roughly 28km long and up to 7km wide, its dunes climb to about 150 metres — the tallest free-standing dunes in the country — and change colour from orange to gold to crimson with the shifting light. Ride a camel at sunset, drive the crests by 4x4, or simply walk up from Merzouga for a sunrise with the sand to yourself; however you meet it, a night between these dunes is among the world's great travel experiences.",
    highlights: ["Sunrise Camel Trek", "Dune Boarding", "Berber Music Evenings", "4x4 Desert Drive", "Luxury Camp Dinner", "Stargazing", "Quad Biking", "Gnawa Music in Khamlia"],
    region: "Sahara Desert",
    coords: { lat: 31.1556, lng: -3.9739 },
    gallery: [
      {
        src: "/images/library/srcset/camel-caravan-erg-chebbi-day-morocco-mga-024-1280w.webp",
        alt: "Camel caravan crossing the Erg Chebbi dunes by day near Merzouga",
        caption: "A camel caravan crosses the erg in full daylight.",
      },
      {
        src: "/images/library/srcset/erg-chebbi-dune-sea-morocco-mga-028-1280w.webp",
        alt: "Tourist in a colourful Moroccan djellaba facing the Erg Chebbi dune sea near Merzouga",
        caption: "Climb any crest and the erg rolls out in every direction.",
      },
      { src: "/images/catalog/luxury-desert-camp-sunset-merzouga.webp",
        alt: "Luxury desert camp at sunset on the Erg Chebbi margins near Merzouga",
        caption: "Camp on the dune edge: sunset, dinner, and the dunes to yourself.", },
    ],
  },
  {
    id: "ouarzazate",
    name: "Ouarzazate",
    category: "Sahara Desert",
    shortDesc: "The Hollywood of Africa — film sets, kasbahs, and desert landscapes.",
    image: "/images/dest/ouarzazate.webp",
    bestTime: "Sep – May",
    description: "Known internationally as the gateway to the Sahara and the 'Hollywood of Africa', Ouarzazate is where the Atlas mountains give way to desert. Blockbusters from Lawrence of Arabia to Gladiator and Game of Thrones have filmed here, and the Atlas Film Studios and Taourirt Kasbah make an easy half-day of sightseeing. For most Morocco Grand Adventure journeys it is a practical waypoint — close enough to Aït Ben Haddou for an afternoon visit, and the jumping-off point for the Draa Valley road south or the Dades road east toward Merzouga. Come for the kasbahs and film history, stay for the light: the surrounding stony desert turns gold at the end of every day.",
    highlights: ["Atlas Film Studios", "Taourirt Kasbah", "Aït Ben Haddou (30min)", "Draa Valley", "Fint Oasis", "Route of the Kasbahs"],
    region: "Southern Morocco",
    coords: { lat: 30.9189, lng: -6.8934 },
    gallery: [
      {
        src: "/images/dest/ouarzazate.webp",
        alt: "Ouarzazate, Morocco — kasbah architecture under a wide desert sky on the edge of the Sahara",
        caption: "Ouarzazate — the gateway city between the High Atlas and the Sahara.",
      },
      {
        src: "/images/curated/ait-ben-haddou-footbridge-ounila-river.webp",
        alt: "Footbridge over the Ounila river below the village of Aït Ben Haddou, seen from above",
        caption: "Aït Ben Haddou, about 30 minutes away, is an easy side trip from Ouarzazate.",
      },
    ],
  },
  {
    id: "ait-ben-haddou",
    name: "Aït Ben Haddou",
    category: "Sahara Desert",
    shortDesc: "UNESCO-listed fortified village — Morocco's most photographed kasbah.",
    image: "/images/dest/ait-ben-haddou.webp",
    bestTime: "Sep – May",
    description: "Aït Ben Haddou is the best-preserved ksar (fortified earthen village) in southern Morocco and a UNESCO World Heritage Site. Its stacked mud-brick towers have stood in for Jerusalem, Tibet and ancient Egypt on screen, but the real attraction is walking the raised alleys between them and climbing to the hilltop granary for the view over the Ounila valley. Half a day is enough: cross the river, wander the ksar, climb, and be back at the vehicle for lunch. It sits barely 30 minutes from Ouarzazate on the Marrakech–Sahara road, which makes it the most rewarding first-day stop on any Morocco Grand Adventure desert tour — arrive before mid-morning or in late afternoon to avoid the hottest light and the biggest crowds.",
    highlights: ["UNESCO Ksar", "Film Location Tour", "Sunrise Photography", "Berber Family Visits", "Pottery Workshops", "Hilltop Granary Views"],
    region: "Southern Morocco",
    coords: { lat: 31.0472, lng: -7.1291 },
    gallery: [
      {
        src: "/images/curated/ait-ben-haddou-footbridge-ounila-river.webp",
        alt: "Footbridge over the Ounila river between the new village and the old ksar of Aït Ben Haddou, seen from above",
        caption: "The footbridge over the Ounila river — the way into the old ksar.",
      },
      {
        src: "/images/library/ait-ben-haddou-ounila-river-reflection-morocco-mga-035.jpg",
        alt: "Ait Ben Haddou ksar reflected in the Ounila river",
        caption: "The ksar's earthen towers reflected in the Ounila river.",
        width: 1920,
        height: 2117,
      },
      {
        src: "/images/library/ait-ben-haddou-rooftop-view-morocco-mga-037.jpg",
        alt: "Tourist in a striped robe overlooking the ancient Ait Ben Haddou ksar from a rooftop",
        caption: "The view over the ksar from the hilltop granary.",
        width: 1707,
        height: 2560,
      },
    ],
  },
  {
    id: "zagora",
    name: "Zagora",
    category: "Sahara Desert",
    shortDesc: "Gateway to Erg Chigaga and the ancient Draa Valley.",
    image: "/images/dest/zagora.webp",
    bestTime: "Oct – Mar",
    description: "Zagora is the gateway to the southern Draa Valley and the famous Timbuktu sign — a reminder that trans-Saharan caravans once set off from here. The town is modest but the surroundings repay slow travel: palm groves, ksour villages, the Jbel Zagora sunset viewpoint, and desert-edge dunes at Tinfou. Travellers short on time often choose Zagora for a 2-day Sahara taste from Marrakech: a stony-reg desert experience rather than great sand seas, best combined with the Draa Valley road.",
    highlights: ["Erg Chigaga Dunes", "Draa Valley Oases", "Berber Camps", "Camel Trekking", "Date Palm Groves"],
    gallery: [
      {
        src: "/images/dest/zagora.webp",
        alt: "Palm groves and desert rooftops in Zagora, Draa Valley, Morocco",
        caption: "Palm groves around Zagora in the Draa Valley."
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 30.3295, lng: -5.8381 },
  },
  {
    id: "dades-valley",
    name: "Dades Valley",
    category: "Sahara Desert",
    shortDesc: "Spectacular gorges, ancient kasbahs, and rose-scented oases.",
    image: "/images/dest/dades-valley.webp",
    bestTime: "Mar – Nov",
    description: "The Dades Valley — the Valley of a Thousand Kasbahs — runs east from Ouarzazate toward the Todra Gorge through terraced gardens, canyon walls and kasbahs on every bend. The famous switchbacks above Boulmane Dades offer one of the country’s great road views. Travellers pass through on every Marrakech–Merzouga itinerary, usually overnighting in a valley guesthouse. Walkers can explore the Monkey Toes rock formations; photographers should time the bends for late afternoon light.",
    highlights: ["Dades Gorge", "Monkey Fingers Rocks", "Rose Festival (May)", "Ancient Kasbahs", "Valley Trekking", "Switchback Road Views"],
    gallery: [
      {
        src: "/images/dest/dades-valley.webp",
        alt: "Terraced fields and kasbahs in the Dades Valley, Morocco",
        caption: "Terraced gardens and kasbahs in the Dades Valley."
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 31.4917, lng: -6.0166 },
  },
  {
    id: "todra-gorge",
    name: "Todra Gorge",
    category: "Sahara Desert",
    shortDesc: "Towering 300m canyon walls — rock climbing and trekking paradise.",
    image: "/images/dest/todra-gorge.webp",
    bestTime: "Mar – Nov",
    description: "The Todra Gorge is Morocco’s great canyon — 300-metre limestone walls narrowing to a corridor barely 10 metres wide, threaded by the Todra river and palm gardens. Climbers know its hundreds of bolted routes; walkers follow the gorge road or palmery trails; photographers come for dawn light on the orange cliffs. Every Marrakech–Merzouga itinerary passes through, usually with a riverside lunch and a short canyon walk before the road to Merzouga.",
    highlights: ["Rock Climbing", "Canyon Walk", "Berber Guesthouses", "Photography", "Sunrise Views", "300m Cliff Walls"],
    region: "Southern Morocco",
    coords: { lat: 31.5863, lng: -5.5822 },
    gallery: [
      {
        src: "/images/curated/todra-gorge-river-canyon-high-atlas.webp",
        alt: "The Todra Gorge river canyon between towering rock walls, High Atlas, Morocco",
        caption: "The river winds beneath the 300-metre walls of the Todra Gorge.",
      },
      {
        src: "/images/curated/cascading-waterfall-todra-gorge.webp",
        alt: "Small waterfall cascading inside the Todra Gorge, Morocco",
        caption: "A spring-fed cascade tumbles inside the Todra Gorge.",
      },
    ],
  },
  {
    id: "skoura",
    name: "Skoura Oasis",
    category: "Oases & Valleys",
    shortDesc: "Morocco's most beautiful oasis — 1,000-year-old palm grove.",
    image: "/images/dest/skoura.webp",
    bestTime: "Sep – May",
    description: "Skoura is a vast palm oasis on the Road of a Thousand Kasbahs, 40 km east of Ouarzazate — home to the beautifully restored Amridil Kasbah, one of Morocco’s finest kasbah museums with its olive press and rooftop views over the palms. Quiet tracks thread between mud-brick villages, ideal for a gentle walk or bike ride. Skoura suits travellers who want kasbah culture without the crowds of Aït Ben Haddou, fitting neatly into a night between Marrakech and the Dades Valley.",
    highlights: ["Amerhidil Kasbah", "Palmeraie Cycling", "Horse Riding", "Bird Watching", "Berber Villages"],
    gallery: [
      {
        src: "/images/dest/skoura.webp",
        alt: "Palm groves and kasbahs in the Skoura oasis, Morocco",
        caption: "Palm groves and kasbahs of the Skoura oasis."
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 31.0625, lng: -6.5572 },
  },
  {
    id: "roses-valley",
    name: "Valley of Roses",
    category: "Oases & Valleys",
    shortDesc: "Morocco's most fragrant valley — blooms every April and May.",
    image: "/images/dest/roses-valley.webp",
    bestTime: "Apr – May (Rose Festival)",
    description: "Each spring the Valley of Roses — centred on Kelaat M’Gouna between Skoura and the Dades — turns pink for the rose harvest, celebrated with the annual Rose Festival of music and rose-water distilling. Even outside harvest season the valley repays the detour: terraced rose fields, Berber villages, and the dramatic approach through the Dades switchbacks. Rose water, oil and soap from village cooperatives make genuinely local souvenirs.",
    highlights: ["Rose Festival", "Rose Water Distillery", "Kelaat M'Gouna Kasbah", "Valley Trekking", "Argan Oil Cooperatives"],
    gallery: [
      {
        src: "/images/dest/roses-valley.webp",
        alt: "Rose fields and village houses in the Valley of Roses, Morocco",
        caption: "Rose fields in the Valley of Roses."
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 31.2354, lng: -6.1261 },
  },
  {
    id: "draa-valley",
    name: "Draa Valley",
    category: "Oases & Valleys",
    shortDesc: "Morocco's longest river valley — date palms, kasbahs, and ancient trade routes.",
    image: "/images/dest/draa-valley.webp",
    bestTime: "Oct – Apr",
    description: "The Draa is Morocco’s longest river and its greatest palm-grove corridor: over 100 km of continuous oasis from Agdz to Zagora, studded with ancient ksour such as Tamnougalt. The N9 road follows the valley floor past kasbah villages, autumn date harvests and weekly souks. It is the scenic backbone of every Zagora itinerary and the quieter alternative to the busier Dades road — best savoured slowly, with a night in a valley kasbah guesthouse.",
    highlights: ["Agdez Kasbah", "Tamegroute Green Pottery", "Palm Grove Walks", "Ancient Ksour", "Zagora Dunes"],
    gallery: [
      {
        src: "/images/dest/draa-valley.webp",
        alt: "Palm-filled Draa Valley with kasbah villages, Morocco",
        caption: "Kasbah villages along the palm-filled Draa Valley."
      },
      {
        src: "/images/stock/draa-valley-oasis-kasbah-village.webp",
        alt: "Dense palm oasis and an earthen kasbah village beneath a bare desert mountain in the Draa Valley, Morocco",
        caption: "The valley floor — dense palm groves and kasbah walls below the surrounding desert mountains.",
        width: 1920,
        height: 1277,
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 30.6904, lng: -6.3588 },
  },
  // ── Mountains ──────────────────────────────────────────────────────────────
  {
    id: "chefchaouen",
    name: "Chefchaouen",
    category: "Mountains",
    shortDesc: "The Blue Pearl — Instagram-famous blue medina in the Rif Mountains.",
    image: "/images/dest/chefchaouen.webp",
    bestTime: "Mar – May, Sep – Nov",
    description: "Wedged into the Rif Mountains, Chefchaouen is Morocco's most photographed town: a whole medina washed in shades of blue, from powder to indigo. Beyond the photos, it is a genuinely relaxed mountain town — walk the blue lanes early before the day-trippers arrive, climb to the Spanish Mosque viewpoint at sunset, and refuel at a rooftop table around Plaza Uta el-Hammam. The Akchour waterfalls and the natural stone arch of God's Bridge make a full-day hike for active travellers. Chefchaouen sits on the northern route between Tangier, Fes and the coast — it pairs naturally with an imperial-cities itinerary rather than a desert one, and Morocco Grand Adventure can link it into northern loops on request.",
    highlights: ["Blue Medina", "Plaza Uta el-Hammam", "Ras el-Ma Springs", "Akchour Waterfalls", "Rif Mountain Hikes", "Spanish Mosque Viewpoint"],
    region: "Northern Morocco",
    coords: { lat: 35.1688, lng: -5.2636 },
    gallery: [
      {
        src: "/images/curated/blue-streets-berber-carpets-chefchaouen-medina.webp",
        alt: "Blue-washed street lined with Berber carpets for sale in the Chefchaouen medina, Morocco",
        caption: "Handwoven Berber carpets add colour to a blue-washed medina lane.",
      },
      {
        src: "/images/curated/blue-stairway-craft-shops-chefchaouen.webp",
        alt: "Vibrant blue stairway with small craft shops in Chefchaouen, Morocco",
        caption: "A blue stairway lined with craft shops in the Blue Pearl.",
      },
      {
        src: "/images/curated/handmade-baskets-blue-city-chefchaouen.webp",
        alt: "Handmade baskets and souvenirs displayed in a shop in Chefchaouen, Morocco",
        caption: "Locally made baskets and souvenirs for sale in the Blue City.",
      },
      {
        src: "/images/curated/panoramic-view-chefchaouen-rif-mountains.webp",
        alt: "Panoramic view over the blue medina of Chefchaouen and the Rif Mountains, Morocco",
        caption: "The blue medina spreads below the Rif Mountains.",
      },
      {
        src: "/images/curated/couple-blue-steps-chefchaouen-medina.webp",
        alt: "Couple walking down blue-painted steps in the Chefchaouen medina, Morocco",
        caption: "Descending the famous blue steps of the Chefchaouen medina.",
      },
    ],
  },
  {
    id: "imlil",
    name: "Imlil",
    category: "Mountains",
    shortDesc: "Gateway to Toubkal — base camp for Morocco's highest peak trek.",
    image: "/images/dest/imlil.webp",
    bestTime: "Apr – Oct",
    description: "Imlil is the trailhead for Toubkal — North Africa’s highest peak at 4,167 m — and the easiest taste of High Atlas life from Marrakech, 90 minutes away. Walnut groves, mule tracks, Berber guesthouses and waterfall walks make it a destination in its own right. Travellers come for day hikes, two-day Toubkal ascents, or simply mountain air and views up the Mizane valley. Winter can bring snow; spring and autumn are ideal for walking.",
    highlights: ["Toubkal Summit Trek", "Berber Village Stays", "Mule Trekking", "Setti Fatma Waterfalls", "Mountain Cooking Classes"],
    gallery: [
      {
        src: "/images/dest/imlil.webp",
        alt: "Mountain village of Imlil in the High Atlas, Morocco",
        caption: "Imlil village in the High Atlas foothills."
      },
    ],
    region: "High Atlas",
    coords: { lat: 31.1356, lng: -7.9161 },
  },
  {
    id: "ourika-valley",
    name: "Ourika Valley",
    category: "Mountains",
    shortDesc: "Lush valley one hour from Marrakech — waterfalls and Berber markets.",
    image: "/images/dest/ourika-valley.webp",
    bestTime: "Year-round",
    description: "The Ourika Valley is Marrakech’s closest mountain escape — a green corridor of riverside restaurants, Berber villages and the Setti Fatma waterfalls, under an hour from the city. Day-trippers come for mint tea on a riverside terrace, a guided walk to the falls, and saffron and argan cooperatives. It pairs well with a desert itinerary: mountains in the morning, medina by evening.",
    highlights: ["Setti Fatma Waterfalls", "Berber Market", "Argan Oil Cooperative", "Herb Gardens", "Lunch at Valley Restaurants"],
    gallery: [
      {
        src: "/images/dest/ourika-valley.webp",
        alt: "Green Ourika Valley with Atlas foothills, Morocco",
        caption: "The green Ourika Valley below the Atlas."
      },
    ],
    region: "High Atlas",
    coords: { lat: 31.3714, lng: -7.7333 },
  },
  {
    id: "ouzoud",
    name: "Ouzoud Waterfalls",
    category: "Mountains",
    shortDesc: "Morocco's most spectacular waterfalls — Barbary macaques and rainbows.",
    image: "/images/dest/ouzoud.webp",
    bestTime: "Mar – May, Sep – Nov",
    description: "The Ouzoud Falls — 110 metres of tiered cascades about 150 km from Marrakech — are Morocco’s most famous waterfalls and a classic day trip. Small boats ferry visitors close to the spray, Barbary macaques work the olive groves above, and viewpoints and riverside paths reward a full afternoon. Visit in spring for maximum flow, or summer for the pools below. Combine with Azilal for a longer Atlas loop.",
    highlights: ["110m Waterfall", "Barbary Macaques", "Boat Tour below Falls", "Hammam", "Olive Oil Tasting"],
    gallery: [
      {
        src: "/images/dest/ouzoud.webp",
        alt: "Ouzoud waterfalls cascading in Morocco",
        caption: "The Ouzoud waterfalls in full flow."
      },
    ],
    region: "Middle Atlas",
    coords: { lat: 32.0167, lng: -6.7167 },
  },
  {
    id: "ifrane",
    name: "Ifrane & Cedar Forest",
    category: "Mountains",
    shortDesc: "Morocco's Switzerland — pine forests and wild Barbary macaques.",
    image: "/images/dest/ifrane.webp",
    // Verified Ifrane photograph (alpine-style red-roofed buildings, Pexels,
    // explicitly geotagged "Ifrane, Fez-Meknès, Morocco" by the platform) —
    // replaces the earlier unverified oak-woodland stand-in.
    bestTime: "Apr – Oct (summer), Dec – Feb (snow)",
    description: "Ifrane surprises first-time visitors: an alpine-style town of slate roofs and cedar forests in the Middle Atlas, nicknamed Little Switzerland, built by the French in the 1930s. Travellers on Fes–Merzouga routes pass through for the stone lion statue and nearby Michlifen slopes in winter; in summer the town is a cool escape. The cedar woods around Azrou shelter Barbary macaques and good birdwatching.",
    highlights: ["Cedar Forest of Azrou", "Barbary Macaques", "Ifrane National Park", "Skiing at Mischliffen", "Lake Aaoua"],
    region: "Middle Atlas",
    coords: { lat: 33.5333, lng: -5.1167 },
  },
  // ── Atlantic Coast ─────────────────────────────────────────────────────────
  {
    id: "essaouira",
    name: "Essaouira",
    category: "Beaches",
    shortDesc: "Windswept coastal gem — blue boats, fresh seafood, and Gnawa music.",
    image: "/images/dest/essaouira.webp",
    bestTime: "Year-round",
    description: "Essaouira — the Wind City of Africa — is Morocco’s most easygoing coastal town: a UNESCO-listed medina of blue-shuttered lanes, the Sqala ramparts with their cannon row over the Atlantic, a fishing port of blue boats, and wide beaches made for windsurfing and sunset walks. The Gnaoua World Music Festival fills the ramparts each summer. Three hours from Marrakech, it is the classic coast-and-culture add-on to a Sahara itinerary — and the port seafood grills are a rite of passage.",
    highlights: ["Ramparts & Medina", "Gnawa Music", "Kitesurfing", "Seafood at the Port", "Mellah Jewish Quarter", "Atlantic Beaches"],
    region: "Atlantic Coast",
    coords: { lat: 31.5085, lng: -9.7595 },
    gallery: [
      {
        src: "/images/catalog/essaouira-sqala-du-port-atlantic.webp",
        alt: "Stone Sqala du Port ramparts and cannons facing the Atlantic in Essaouira, Morocco",
        caption: "The Sqala du Port ramparts face the Atlantic swell.",
      },
      {
        src: "/images/dest/essaouira.webp",
        alt: "Whitewashed medina walls and blue boats in the windswept port of Essaouira, Morocco",
        caption: "Whitewashed walls, blue boats and a constant Atlantic breeze.",
      },
    ],
  },
  {
    id: "agadir",
    name: "Agadir",
    category: "Beaches",
    shortDesc: "Morocco's modern beach resort — golden sands and year-round sunshine.",
    image: "/images/dest/agadir.webp",
    bestTime: "Year-round",
    description: "Agadir is Morocco’s purpose-built beach resort — rebuilt after the 1960 earthquake with wide Atlantic beaches, a long promenade, and winter sun from November to March. Beyond the beach: the Kasbah Oufella at sunset, the Souk El Had, the Souss-Massa lagoon, and day trips to Paradise Valley or Taghazout. Travellers combining beach time with desert tours can fly or drive to Marrakech and join a Sahara itinerary from there.",
    highlights: ["Agadir Beach", "Souk el Had", "Kasbah Ruins at Sunset", "Souss-Massa Bird Reserve", "Marina"],
    gallery: [
      {
        src: "/images/dest/agadir.webp",
        alt: "Wide sandy beach and promenade in Agadir, Morocco",
        caption: "Agadir beach and promenade."
      },
    ],
    region: "Atlantic Coast",
    coords: { lat: 30.4278, lng: -9.5981 },
  },
  {
    id: "taghazout",
    name: "Taghazout",
    category: "Beaches",
    shortDesc: "World-class surf village — breaks, yoga retreats, and hippie vibes.",
    image: "/images/dest/taghazout.webp",
    bestTime: "Oct – Apr (surf season)",
    description: "Taghazout is Morocco’s surf capital — a former fishing village turned surf town 20 minutes north of Agadir. Anchor Point’s long right-hand break draws experienced surfers in winter; beginners learn on the sandy beaches with the village’s surf schools. Beyond the waves: yoga studios, seafood grills, sunset cafés, and easy trips to Paradise Valley or Essaouira.",
    highlights: ["Anchor Point (surf)", "Killer Point (surf)", "Surf Lessons", "Yoga Retreats", "Sidi Kaouki Beach"],
    gallery: [
      {
        src: "/images/dest/taghazout.webp",
        alt: "Surf beach and fishing village of Taghazout, Morocco",
        caption: "Taghazout, surf village on the Atlantic."
      },
    ],
    region: "Atlantic Coast",
    coords: { lat: 30.5435, lng: -9.7076 },
  },
  {
    id: "legzira",
    name: "Legzira Beach",
    category: "Beaches",
    shortDesc: "Dramatic red rock arches rising from the Atlantic — one of Africa's most beautiful beaches.",
    image: "/images/dest/legzira.webp",
    bestTime: "Apr – Oct",
    description: "Legzira beach, between Sidi Ifni and Mirleft, is famous for its immense natural sandstone arches; sunset through the main arch is one of Morocco’s iconic coastal sights. (One of the two great arches collapsed in 2016, so see the survivor while planning respectfully.) The beach suits wild coastal walks and solitude rather than swimming — currents are strong. Combine with Sidi Ifni and Mirleft for a far-south Atlantic loop few tourists attempt.",
    highlights: ["Natural Rock Arches", "Sunset Photography", "Secluded Swimming", "Sidi Ifni Town (15min)", "Atlantic Cliffs Walk"],
    gallery: [
      {
        src: "/images/dest/legzira.webp",
        alt: "Natural stone arches on Legzira beach, Morocco",
        caption: "The natural arches of Legzira beach."
      },
    ],
    region: "Atlantic Coast",
    coords: { lat: 29.3719, lng: -10.1736 },
  },
  {
    id: "el-jadida",
    name: "El Jadida",
    category: "Beaches",
    shortDesc: "Portuguese citadel on the Atlantic — UNESCO-listed Citerne Portugaise.",
    image: "/images/dest/el-jadida.webp",
    bestTime: "Year-round",
    description: "El Jadida — the former Portuguese Mazagan — guards a UNESCO-listed 16th-century fortress whose sea-washed ramparts and Manueline cistern are among Morocco’s most atmospheric historic sights; the cistern’s reflected light shaft is beloved by photographers. It pairs easily with Casablanca or Essaouira: wander the ramparts, swim at Deauville beach, and eat grilled fish in the old port. The Moussem of Moulay Abdellah adds horsemanship displays in summer.",
    highlights: ["Portuguese Citadel", "Citerne Portugaise", "El Jadida Beach", "Sidi Bouzid Beach", "Mazagan Heritage"],
    gallery: [
      {
        src: "/images/dest/el-jadida.webp",
        alt: "Portuguese cistern in El Jadida, Morocco",
        caption: "The Portuguese cistern in El Jadida."
      },
    ],
    region: "Atlantic Coast",
    coords: { lat: 33.2316, lng: -8.5007 },
  },
  // ── Northern Morocco ──────────────────────────────────────────────────────
  {
    id: "tangier",
    name: "Tangier",
    category: "Northern Morocco",
    shortDesc: "Gateway between Africa and Europe — Strait of Gibraltar, art, and intrigue.",
    image: "/images/dest/tangier.webp",
    bestTime: "Mar – Oct",
    description: "Tangier — where the Mediterranean meets the Atlantic — has always been Morocco's gateway: ferries from Spain arrive in under an hour, and the high-speed train reaches Casablanca in two hours. From 1923 to 1956 the city held a unique status as an internationally administered zone, governed jointly by foreign powers rather than by Morocco or Spain alone — the cosmopolitan, slightly bohemian reputation that drew writers and artists for decades traces back to those years. Beyond logistics and history, the city rewards explorers: the storied Kasbah and Petit Socco, the Caves of Hercules and Cap Spartel, and a fast-modernising corniche. Tangier suits travellers arriving from Europe, or anyone building a north-to-south route ending in the Sahara.",
    highlights: ["Kasbah Museum", "Cap Spartel", "Hércules Caves", "Café Hafa", "Petit Socco"],
    gallery: [
      {
        src: "/images/dest/tangier.webp",
        alt: "Old town and harbour of Tangier, Morocco",
        caption: "Tangier old town above the harbour."
      },
    ],
    region: "Northern Morocco",
    coords: { lat: 35.7595, lng: -5.8340 },
  },
  {
    id: "tetouan",
    name: "Tétouan",
    category: "Northern Morocco",
    shortDesc: "The little Jerusalem — Spain's whitest medina and Andalusian heritage.",
    image: "/images/dest/tetouan.webp",
    bestTime: "Mar – Oct",
    description: "Tétouan — the White Dove — is Morocco’s best-preserved Andalusian city, its UNESCO-listed medina a maze of whitewashed lanes built by refugees from Granada. The archaeological museum, Royal Palace square and the Roman site of Tamuda reward half a day; the Rif mountains and Martil beach sit on the doorstep. Tetouan pairs naturally with Chefchaouen (one hour away) on a northern Morocco loop.",
    highlights: ["UNESCO Medina", "Spanish Quarter", "Royal Palace Gardens", "Museum of Moroccan Arts", "Artisan Souks"],
    gallery: [
      {
        src: "/images/dest/tetouan.webp",
        alt: "Whitewashed medina of Tetouan, Morocco",
        caption: "The whitewashed medina of Tetouan."
      },
    ],
    region: "Northern Morocco",
    coords: { lat: 35.5733, lng: -5.3709 },
  },
  {
    id: "akchour",
    name: "Akchour & God's Bridge",
    category: "Northern Morocco",
    shortDesc: "Wild gorges, turquoise pools, and a natural stone bridge near Chefchaouen.",
    image: "/images/dest/akchour.webp",
    bestTime: "Apr – Oct",
    description: "Akchour is Chefchaouen’s wild counterpart — a hidden valley of turquoise-green rivers, deep gorges, and the natural limestone arch called God’s Bridge. Two spectacular hikes lead to small and large waterfalls through cedar and holm-oak forests, with river pools for swimming in summer. The trailheads need half a day minimum; local guides add safety and knowledge. Often combined with a Chefchaouen visit as a mountain-and-blue-city pairing.",
    highlights: ["God's Bridge Natural Arch", "Akchour Waterfalls", "Swimming in Gorge Pools", "Rif Forest Trek", "Berber Lunch"],
    gallery: [
      {
        src: "/images/dest/akchour.webp",
        alt: "Akchour waterfalls and natural pools near Chefchaouen, Morocco",
        caption: "Turquoise pools and waterfalls in the Akchour valley.",
      },
    ],
    region: "Northern Morocco",
    coords: { lat: 35.2333, lng: -5.2167 },
  },
  // ── Extra Southern Gems ────────────────────────────────────────────────────
  {
    id: "nkob",
    name: "Nkob",
    category: "Sahara Desert",
    shortDesc: "The village of 45 kasbahs — remote, unspoiled, and spectacularly beautiful.",
    image: "/images/dest/nkob.webp",
    bestTime: "Sep – May",
    description: "Nkob is Morocco’s hidden gem — a remote village in the Jbel Saghro foothills known as the village of 45 kasbahs, where fortress-houses have stood for centuries against desert winds. Few tourists reach it, yet the landscape of volcanic rock, palm oases and ancient fortresses is extraordinary. It is a base for Jbel Saghro treks — a dramatic, crowd-free alternative to Toubkal — and for dark-sky stargazing far from city glow.",
    highlights: ["45 Kasbahs", "Jbel Saghro Trek", "Wild Camping", "Berber Traditions", "Dark Sky Stargazing"],
    gallery: [
      {
        src: "/images/dest/nkob.webp",
        alt: "Kasbah village of Nkob in southern Morocco",
        caption: "Kasbah towers in the village of Nkob."
      },
    ],
    region: "Southern Morocco",
    coords: { lat: 30.8617, lng: -5.8447 },
  },
  {
    id: "mirleft",
    name: "Mirleft",
    category: "Beaches",
    shortDesc: "Unspoilt surf village between Tiznit and Sidi Ifni — wild Atlantic coast.",
    image: "/images/dest/mirleft.webp",
    bestTime: "Year-round",
    description: "Mirleft is the Atlantic coast’s quiet escape — an unspoilt surf and fishing village between Tiznit and Sidi Ifni, wrapped around wild beaches and red cliffs. Days here mean surf at Marabout, cliff-top sunset walks, snorkelling in clear coves, and seafood grills in the small town. Travellers seeking solitude pair it with Legzira and Sidi Ifni on a far-south loop, or use it as a slow-coast contrast to a Sahara itinerary.",
    highlights: ["Wild Atlantic Beaches", "Cliff-Top Sunsets", "Surf", "Snorkelling", "Argan Forest Walks"],
    gallery: [
      {
        src: "/images/dest/mirleft.webp",
        alt: "Cliffs and beach at Mirleft on the Atlantic coast, Morocco",
        caption: "Wild cliffs and beach at Mirleft."
      },
    ],
    region: "Atlantic Coast",
    coords: { lat: 29.5834, lng: -10.0474 },
  },
];
// ─────────────────────────────────────────────────────────────────────────────
// Tours
// ─────────────────────────────────────────────────────────────────────────────
export type PricingTier = {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
};
// Optional stop-by-stop detail for a day, used only when a real, verified
// breakdown exists. Absent for every tour today — the timeline falls back to
// `desc` + `stops` unchanged. `time` is a label, not a guarantee ("around
// 09:30", "after lunch"); never populate it with an invented exact time.
export type ItineraryStop = {
  title: string;
  time?: string;
  desc?: string;
  lunch?: 'included' | 'not_included';
};
export type ItineraryDay = {
  day: number;
  title: string;
  desc: string;
  stops: string[];
  /** Real stop-by-stop breakdown, when verified detail exists beyond `desc`/`stops`. */
  stopDetails?: ItineraryStop[];
  /** Real photo for this day, when a verified one exists (src.photoLibrary or a real site asset). Never a generic stock placeholder. */
  image?: { src: string; alt: string };
};
export type TourFaq = { question: string; answer: string };
/**
 * Attribution for a licensed third-party photograph (e.g. Wikimedia Commons).
 * Only present on images that require it — omitted entirely for the site's
 * own/already-cleared photography. `sourceUrl` points at the original file's
 * description page (verifiable provenance); `licenseUrl` at the license deed.
 */
export type ImageCredit = {
  photographer: string;
  source: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
};
export type TourGalleryImage = {
  src: string;
  caption: string;
  /** Real, measured intrinsic size of the file — omit rather than guess. */
  width?: number;
  height?: number;
  credit?: ImageCredit;
};
export type Tour = {
  id: string;
  name: string;
  duration: string;
  highlights: string[];
  /** Kept for the rare fixed-price product; private journeys carry the quote sentinel. */
  price: string;
  quoteOnly?: boolean;      // inquiry-only route; no public price is implied
  pricingTiers: PricingTier;
  image: string;
  category?: string;
  description?: string;
  aliases?: string[];
  // Optional rich content — when present, the tour detail page renders the full
  // premium layout (cinematic video, live route map, day-by-day timeline, gallery, FAQ).
  videoUrl?: string;
  videoPoster?: string;
  routeIds?: string[];
  routeCaption?: string;   // caption shown under the route map; falls back to a generic line
  itineraryDays?: ItineraryDay[];
  included?: string[];
  excluded?: string[];
  gallery?: TourGalleryImage[];
  faq?: TourFaq[];
  /** Short, verified practical facts (best time, packing, physical demands). No section renders when absent. */
  practicalInfo?: string[];
  /** Short, factual "who this suits" statements — no demographic assumptions, no personas. No section renders when absent. */
  suitableFor?: string[];
};
export const tourSlugAliases: Record<string, string> = {
  '3-days-marrakech-to-merzouga-desert-tour': '3-day-sahara-marrakech',
  '3-days-fes-to-marrakech-desert-tour': '5-day-imperial-cities',
  'merzouga-desert-tour': '3-day-sahara-marrakech',
  'morocco-desert-tour': '7-day-imperial-cities-sahara-escape',
  '2-days-marrakech-zagora-desert-tour': '2-day-zagora-desert-marrakech',
  '2-day-zagora-desert-tour': '2-day-zagora-desert-marrakech',
  '4-days-marrakech-to-merzouga-desert-tour': '4-day-marrakech-merzouga-sahara',
  '4-day-marrakech-merzouga-desert-tour': '4-day-marrakech-merzouga-sahara',
  '5-days-great-south-morocco-tour': '5-day-great-south-morocco',
  '5-day-great-south-morocco-tour': '5-day-great-south-morocco',
  '3-days-fes-to-merzouga-sahara-tour': '3-day-fes-merzouga-sahara',
  '3-day-fes-merzouga-desert-tour': '3-day-fes-merzouga-sahara',
  '4-days-fes-to-marrakech-via-merzouga': '4-day-fes-marrakech-via-merzouga',
  '4-day-fes-marrakech-merzouga-tour': '4-day-fes-marrakech-via-merzouga',
};
// ─────────────────────────────────────────────────────────────────────────────
// Reviews (localised via locale keys so every language shows real review text)
// ─────────────────────────────────────────────────────────────────────────────
export type Review = {
  /** Stable id used as a React key. */
  id: string;
  /** Translation key for the reviewer's display name. */
  nameKey: string;
  /** Country flag emoji shown beside the name. */
  country: string;
  /** Translation key for the review body text. */
  quoteKey: string;
  /** Translation key for the tour the reviewer booked. */
  tourKey: string;
  /** Star rating 1–5 (all showcase reviews are 5-star). */
  rating: number;
};
export const reviews: Review[] = [
  { id: 'rev1', nameKey: 'home_rev1_name', country: '🇬🇧', quoteKey: 'home_rev1_quote', tourKey: 'home_rev1_tour', rating: 5 },
  { id: 'rev2', nameKey: 'home_rev2_name', country: '🇺🇸', quoteKey: 'home_rev2_quote', tourKey: 'home_rev2_tour', rating: 5 },
  { id: 'rev3', nameKey: 'home_rev3_name', country: '🇨🇦', quoteKey: 'home_rev3_quote', tourKey: 'home_rev3_tour', rating: 5 },
  { id: 'rev4', nameKey: 'home_rev4_name', country: '🇩🇪', quoteKey: 'home_rev4_quote', tourKey: 'home_rev4_tour', rating: 5 },
  { id: 'rev5', nameKey: 'home_rev5_name', country: '🇦🇺', quoteKey: 'home_rev5_quote', tourKey: 'home_rev5_tour', rating: 5 },
  { id: 'rev6', nameKey: 'home_rev6_name', country: '🇪🇸', quoteKey: 'home_rev6_quote', tourKey: 'home_rev6_tour', rating: 5 },
];
export const tours: Tour[] = [
  {
    id: "3-day-sahara-marrakech",
    name: "3-Day Luxury Sahara Tour from Marrakech",
    duration: "3 Days / 2 Nights",
    category: "Desert & Adventure",
    highlights: [
      "Cross the High Atlas from Marrakech",
      "Aït Ben Haddou — UNESCO World Heritage site",
      "Dades Valley and Todra Gorge",
      "Sunset camel trek in Erg Chebbi",
      "Night in a Sahara desert camp",
    ],
    // Published premium private price. The "from" figure is the two-traveller
    // per-person rate; the full ladder lives in src/data/pricing/ladder.ts.
    price: "425",
    pricingTiers: { 1: 600, 2: 425, 3: 410, 4: 395, 5: 380 },
    quoteOnly: false,
    image: "/images/curated/berber-guide-camel-sahara-desert-merzouga.webp",
    aliases: ['3-days-marrakech-to-merzouga-desert-tour', 'merzouga-desert-tour'],
    description: "A three-day private journey from Marrakech to the dunes of Merzouga, built for travelers who want a real Sahara experience without pretending the road is short. Cross the High Atlas, visit Aït Ben Haddou, travel through the Dades Valley and Todra Gorge, reach Merzouga and Erg Chebbi for a sunset camel trek and desert-camp night, then return to Marrakech through the changing landscapes of southern Morocco. Three days is the shortest practical format for this overland route; if you prefer slower travel or more time in the desert, ask us about a longer itinerary.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi"],
    routeCaption: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → Marrakech. The road is part of the experience, not just a transfer.",
    itineraryDays: [
      { day: 1, title: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley",
        desc: "Leave Marrakech in the morning and climb into the High Atlas, crossing the Tizi n'Tichka Pass — at over 2,260 metres, the highest road pass in North Africa and the dividing line between the green north and the pre-Sahara south. The road winds past Berber villages and terraced slopes before dropping toward Aït Ben Haddou, the best-preserved fortified ksar in southern Morocco and a UNESCO World Heritage Site: its stacked mud-brick towers have stood in for Jerusalem, Tibet and ancient Egypt on screen, but the real draw is walking the raised alleys between them and climbing to the hilltop granary for the view over the Ounila valley. From there it's on to Ouarzazate, Morocco's film-industry hub, and into the Dades Valley — the Valley of a Thousand Kasbahs — where the road climbs the famous switchbacks above Boulmane Dades before the first night's stop.",
        stops: ["Marrakech", "High Atlas Mountains", "Tizi n'Tichka Pass", "Aït Ben Haddou (UNESCO)", "Ouarzazate", "Dades Valley"],
        image: { src: '/images/library/kasbah-gateway-high-atlas-road-morocco-mga-016.jpg', alt: "Moroccan kasbah gateway on a desert road with snow-capped High Atlas behind" },
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "Climb into the High Atlas and cross the Tizi n'Tichka Pass — at over 2,260 metres, the highest road pass in North Africa." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Walk the raised alleys of Morocco's best-preserved ksar and climb to the hilltop granary for the view over the Ounila valley." },
          { title: "Ouarzazate", desc: "Pass through Morocco's film-industry hub, barely 30 minutes from Aït Ben Haddou." },
          { title: "Dades Valley", desc: "Arrive via the famous switchbacks above Boulmane Dades, in the Valley of a Thousand Kasbahs, for the first night." },
        ] },
      { day: 2, title: "Dades Valley → Todra Gorge → Rissani → Merzouga",
        desc: "The second day threads deeper into the pre-Sahara. Soon after leaving the Dades Valley, the road enters the Todra Gorge, Morocco's great canyon — 300-metre limestone walls narrowing to a corridor barely 10 metres wide, cut by the Todra river and shaded by palm gardens. After a riverside stop, the route continues east through the Tafilalet palm groves toward Rissani, the historic market town at the edge of the Sahara, before the tarmac finally gives way to the dunes of Merzouga. Erg Chebbi's dunes climb to about 150 metres — the tallest free-standing dunes in Morocco — and this is where the trip's centerpiece begins: a camel caravan led by a Berber guide out across the sand as the light turns from gold to crimson, followed by dinner and a desert-camp night under some of the clearest skies in North Africa.",
        stops: ["Dades Valley", "Todra Gorge", "Rissani area", "Merzouga", "Erg Chebbi", "Sunset camel trek", "Desert camp"],
        image: { src: '/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg', alt: "Berber guide leading a camel caravan across Erg Chebbi at dusk" },
        stopDetails: [
          { title: "Todra Gorge", desc: "Walk the floor of Morocco's great canyon — 300-metre limestone walls narrowing to a corridor barely 10 metres wide." },
          { title: "Rissani area → Merzouga", desc: "Continue through the Tafilalet palm groves and the historic market town of Rissani toward Merzouga." },
          { title: "Erg Chebbi dunes", time: "Late afternoon", desc: "Reach dunes that climb to about 150 metres, the tallest free-standing dunes in Morocco." },
          { title: "Sunset camel trek & desert camp", time: "Around sunset", desc: "A Berber-led camel caravan into the dunes as the light turns from gold to crimson, then dinner and a night at the desert camp." },
        ] },
      { day: 3, title: "Merzouga → Eastern Morocco → Middle Atlas → Marrakech",
        desc: "Morning in the dunes comes early — there's time to watch the light change over Erg Chebbi before the camp packs up and the return journey begins. This is the longest road day of the trip, so the itinerary deliberately keeps the focus honest: a long but scenic drive back through the Tafilalet, past the Ziz Valley's palm oases and over the Middle and High Atlas, rather than promising a rushed list of extra stops the schedule can't really support. Travelers who want more time in the dunes, or a slower pace through the valleys crossed on day one, can extend this same route to four days or longer — the dunes, the gorge and the kasbah don't change, only how much time you get with each of them.",
        stops: ["Merzouga sunrise", "Rissani / Tafilalet area", "Ziz Valley area", "Middle Atlas", "Marrakech"],
        image: { src: '/images/library/erg-chebbi-dune-sea-morocco-mga-028.jpg', alt: "Tourist in a colourful Moroccan djellaba facing the Erg Chebbi dune sea near Merzouga" },
        stopDetails: [
          { title: "Sunrise over the dunes", desc: "Watch the light change over Erg Chebbi before the camp packs up." },
          { title: "Return journey to Marrakech", desc: "The longest road day of the trip, via the Tafilalet, the Ziz Valley's palm oases and the Middle and High Atlas." },
        ] },
    ],
    gallery: [
      { src: '/images/library/kasbah-gateway-high-atlas-road-morocco-mga-016.jpg', caption: 'Crossing the High Atlas on the road to the south' },
      { src: '/images/library/ait-ben-haddou-rooftop-view-morocco-mga-037.jpg', caption: 'Rooftop view over the Aït Ben Haddou ksar' },
      { src: '/images/curated/todra-gorge-river-canyon-high-atlas.webp', caption: 'The Todra Gorge canyon walls' },
      { src: '/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg', caption: 'Sunset camel trek into Erg Chebbi' },
      { src: '/images/library/luxury-desert-camp-entrance-erg-chebbi-mga-005.jpg', caption: 'Desert camp at Erg Chebbi' },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "2 nights' accommodation: 1 night in the Dades Valley area, 1 night at a desert camp near Merzouga",
      "Sunset camel trek into the Erg Chebbi dunes",
      "Hotel pick-up and drop-off in Marrakech",
    ],
    excluded: [
      "International flights",
      "Lunches",
      "Drinks",
      "Monument and museum entrance fees",
      "Tips and personal expenses",
    ],
    faq: [
      { question: "Is three days really enough for Marrakech to Merzouga?", answer: "Three days is the shortest practical format for this overland route. It works when you want the key southern stops and one Sahara camp night, but you should expect long travel days. If you want a slower pace or more time in the dunes, four days or more is the better choice." },
      { question: "How much driving should I expect?", answer: "This is a long road journey rather than a short transfer. The route crosses the High Atlas and southern valleys before reaching Merzouga, then returns to Marrakech. We prefer to explain that honestly so you can choose the right number of days for your travel style." },
      { question: "What is the Sahara part of the trip like?", answer: "You reach Merzouga and the Erg Chebbi dune area on the second day, then head into the dunes for the sunset camel experience and a night at the desert camp. The exact camp setup and activity details are confirmed with you before booking rather than assumed." },
      { question: "When is the best time for this Sahara tour?", answer: "Morocco's National Tourist Office highlights spring and autumn as especially suitable seasons for the southern Sahara. The tour can be planned year-round, but summer heat and winter nights are important considerations when choosing dates." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
      { question: "Are flights included?", answer: "International flights are not part of this tour price. There is no single month that guarantees the cheapest airfare for every traveler because prices depend on your departure country, airline and dates. Once your tour dates are chosen, we can help you think through the most practical arrival and departure plan." },
    ],
    practicalInfo: [
      "Best travel season: Morocco's National Tourist Office highlights spring and autumn as especially suitable for the southern Sahara; the tour runs year-round, but summer heat and winter desert nights are worth considering when choosing dates.",
      "This is a long overland route with substantial driving each day rather than a series of short transfers.",
    ],
    // MGA_THREE_DAY_ENRICHED_V1
  },
  {
    id: "3-day-sahara-agadir", name: "3-Day Private Sahara Route from Agadir", duration: "3 Days / 2 Nights", category: "Private · Quote Only", quoteOnly: false,
    highlights: ["Agadir Atlantic coast", "Southern Morocco landscapes", "Ouarzazate / pre-Sahara", "Merzouga and Erg Chebbi", "Private onward planning"],
    price: "425", pricingTiers: { 1: 600, 2: 425, 3: 410, 4: 395, 5: 380 }, image: "/images/catalog/luxury-desert-camp-sunset-merzouga.webp",
    description: "A private three-day Sahara planning route starting in Agadir. The Moroccan National Tourist Office confirms Agadir as a gateway toward the Sahara and documents the southern Morocco connection toward the desert. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["agadir", "ouarzazate", "merzouga", "erg-chebbi"], routeCaption: "Agadir → southern Morocco / Ouarzazate area → Merzouga & Erg Chebbi. Exact road stops, nights and final destination are confirmed in the private quote.",
    itineraryDays: [
      { day: 1, title: "Agadir → Southern Morocco → Ouarzazate area", desc: "Head inland from Agadir through southern Morocco. The day is designed around the practical road journey rather than a fabricated checklist of fixed stops.", stops: ["Agadir", "Southern Morocco", "Ouarzazate area"] },
      { day: 2, title: "Ouarzazate area → Merzouga → Erg Chebbi", desc: "Continue east toward Merzouga and Erg Chebbi. If included in the confirmed itinerary, the desert portion can include a sunset camel experience and a camp night. Accommodation and meals are agreed before payment.", stops: ["Ouarzazate area", "Merzouga", "Erg Chebbi", "Sunset desert experience"] },
      { day: 3, title: "Merzouga → onward journey", desc: "Enjoy the desert morning and continue to the destination agreed in your quote. Because three days from Agadir is a compact overland format, the final routing should be chosen around your dates and onward plans.", stops: ["Merzouga sunrise", "Erg Chebbi", "Confirmed onward destination"] }
    ],
    included: ["Private itinerary planning", "Route confirmed around your dates", "Private transport when included in the confirmed quote", "Desert experience when included in the confirmed itinerary"],
    excluded: ["International flights", "Anything not explicitly included in the confirmed quote", "Personal expenses and gratuities unless agreed"],
    faq: [
      { question: "Is this a fixed-price Agadir Sahara tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
      { question: "Does Agadir lead toward the Sahara?", answer: "Yes. The Moroccan National Tourist Office identifies Agadir as one of the gateways toward the Sahara. The exact three-day routing depends on travel dates and where you need to finish." },
      { question: "Can the itinerary be one-way?", answer: "The onward destination can be discussed in the private quote. We avoid publishing a fixed return schedule until it is confirmed." },
      { question: "Can I book now and pay later?", answer: "Request the itinerary first. We confirm the route, inclusions and applicable payment terms before any payment is made." }
    ]
  },
  {
    id: "5-day-imperial-cities",
    name: "5-Day Imperial Cities & Desert",
    duration: "5 Days / 4 Nights",
    category: "Cultural",
    highlights: ["Atlas Mountains Crossing", "Aït Ben Haddou (UNESCO)", "Erg Chebbi Sahara & Luxury Camp", "Fes el-Bali Medina", "Chefchaouen Blue City", "Meknès & Volubilis"],
    price: "700",
    pricingTiers: { 1: 985, 2: 700, 3: 685, 4: 670, 5: 655 },
    quoteOnly: false,
    image: "/images/tours/ait-ben-haddou-ounila-reflection.webp",
    aliases: ['3-days-fes-to-marrakech-desert-tour'],
    description: "From the ochre imperial capital of Marrakech to the blue-washed lanes of Chefchaouen, this five-day journey weaves together Morocco's greatest imperial cities and a night under the Sahara stars. Cross the High Atlas to the UNESCO ksar of Aït Ben Haddou, sleep in a luxury desert camp among the dunes of Erg Chebbi, explore the medieval labyrinth of Fes, and wander the Roman ruins of Volubilis.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "skoura", "dades-valley", "todra-gorge", "merzouga", "ifrane", "fes", "meknes", "chefchaouen"],
    routeCaption: "From Marrakech over the High Atlas to the dunes of Erg Chebbi, then north through the imperial cities of Fes and Meknès to the blue medina of Chefchaouen. Tap any numbered stop to explore it.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley",
        desc: "Depart Marrakech in the morning and climb into the High Atlas, crossing the Tizi n'Tichka Pass — at over 2,260 metres, the highest road pass in North Africa. The road drops toward Aït Ben Haddou, the UNESCO-listed fortified ksar whose stacked mud-brick towers have stood in for Jerusalem, Tibet and ancient Egypt on screen; climb to the hilltop granary for the view over the Ounila valley before continuing to Ouarzazate, Morocco's film-industry hub. From there the route threads through Skoura, a 1,000-year-old palm oasis on the Road of a Thousand Kasbahs and home to the beautifully restored Amridil Kasbah, before the final climb into the dramatic Dades Valley — the Valley of a Thousand Kasbahs — for an overnight stay in a kasbah hotel or riad.",
        stops: ["High Atlas Mountains", "Tizi n'Tichka Pass", "Aït Ben Haddou (UNESCO)", "Ouarzazate", "Skoura Oasis", "Overnight: Dades Valley (Dinner & Breakfast)"],
        image: { src: '/images/library/ait-ben-haddou-rooftop-view-morocco-mga-037.jpg', alt: "Tourist in a striped robe overlooking the ancient Aït Ben Haddou ksar from a rooftop" },
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "Climb into the High Atlas and cross the Tizi n'Tichka Pass — at over 2,260 metres, the highest road pass in North Africa." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Climb to the hilltop granary of this UNESCO-listed fortified village for the view over the Ounila valley." },
          { title: "Ouarzazate & Skoura Oasis", desc: "Pass through Morocco's film-industry hub, then the 1,000-year-old palm oasis of Skoura and its restored Amridil Kasbah." },
          { title: "Overnight: Dades Valley", desc: "Arrive via the famous switchbacks above Boulmane Dades, in the Valley of a Thousand Kasbahs, for an overnight stay in a kasbah hotel or riad." },
        ],
      },
      {
        day: 2,
        title: "Dades Valley → Todra Gorge → Merzouga (Erg Chebbi)",
        desc: "Admire the winding Dades Valley and its famous switchbacks before driving to the Todra Gorge, Morocco's great canyon — 300-metre limestone walls narrowing to a corridor barely 10 metres wide, cut by the Todra river. Continue through Berber villages and the Tafilalet's palm groves to Merzouga at the edge of the Sahara, where Erg Chebbi's dunes climb to about 150 metres, the tallest free-standing dunes in the country. A camel caravan led by a Berber guide carries you out across the sand as the light turns from gold to crimson, to a luxury desert camp — dinner, live Berber music and star-filled skies included.",
        stops: ["Dades Valley", "Todra Gorge", "Rissani (optional)", "Erg Chebbi dunes", "Sunset camel trek", "Luxury desert camp (Dinner & Breakfast)"],
        image: { src: '/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg', alt: "Berber guide leading a camel caravan across Erg Chebbi at dusk" },
        stopDetails: [
          { title: "Dades Valley", desc: "Admire the winding valley and its famous switchbacks above Boulmane Dades." },
          { title: "Todra Gorge", desc: "Drive to Morocco's great canyon — 300-metre limestone walls narrowing to a corridor barely 10 metres wide." },
          { title: "Rissani (optional) → Merzouga", desc: "Continue through Berber villages and the Tafilalet's palm groves to Merzouga at the edge of the Sahara." },
          { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "A Berber-led camel caravan across dunes that climb to about 150 metres, the tallest free-standing dunes in Morocco." },
          { title: "Luxury desert camp", desc: "Dinner, live Berber music and star-filled skies." },
        ],
      },
      {
        day: 3,
        title: "Merzouga → Ziz Valley → Midelt → Fes",
        desc: "Wake for sunrise over the dunes before breakfast in Merzouga, then head north through the Ziz Valley's endless palm oases, stopping in Midelt for lunch. The road climbs through the cedar forests of the Middle Atlas, home to Barbary macaques, before reaching Ifrane, Morocco's alpine-style mountain town of red-roofed chalets and cool pine-covered hills, then continues on to the imperial city of Fes — Morocco's spiritual and cultural capital, and the most convenient gateway to the desert of any major city.",
        stops: ["Sunrise over Erg Chebbi", "Ziz Valley", "Midelt", "Cedar forest & Barbary monkeys", "Ifrane", "Overnight: Fes (Breakfast)"],
        image: { src: '/images/dest/ifrane.webp', alt: "Alpine-style red-roofed buildings in Ifrane, in the Middle Atlas" },
        stopDetails: [
          { title: "Sunrise over Erg Chebbi", desc: "Wake for sunrise over the dunes before breakfast in Merzouga." },
          { title: "Ziz Valley", desc: "Head north through the Ziz Valley's endless palm oases." },
          { title: "Midelt", lunch: "not_included", desc: "Stop in Midelt for lunch." },
          { title: "Cedar forest & Ifrane", desc: "Pass the Middle Atlas cedar forests, home to Barbary macaques, and the alpine-style mountain town of Ifrane." },
          { title: "Overnight: Fes", desc: "Arrive at Fes, Morocco's spiritual and cultural capital." },
        ],
      },
      {
        day: 4,
        title: "Guided Tour of Fes",
        desc: "Discover one of the world's oldest living cities with an official local guide. Fes el-Bali's roughly 9,000 alleys form the largest car-free urban area on earth, and a local guide is less a convenience than a necessity here. Explore the Royal Palace gates, then thread through the medina to Al-Qarawiyyin, the world's oldest continuously operating university, the carved cedar of the Bou Inania medersa, and the open-air dye pits of the Chouara Tannery, still worked by hand as they have been for centuries. Bustling souks and artisan workshops fill the hours between, and your evening is free to savour Fes at your own pace.",
        stops: ["Royal Palace gates", "Fes el-Bali medina", "Al Quaraouiyine University", "Chouara Tannery", "Souks & pottery workshops"],
        image: { src: '/images/library/leather-souk-archway-fes-medina-mga-020.jpg', alt: "Evocative arched leather souk tunnel in the Fes medina" },
        stopDetails: [
          { title: "Royal Palace gates", desc: "Explore the Royal Palace gates with an official local guide." },
          { title: "Fes el-Bali medina", desc: "Wander roughly 9,000 alleys — the largest car-free urban area on earth — past Al-Qarawiyyin, the world's oldest continuously operating university, and the Bou Inania medersa's carved cedar." },
          { title: "Chouara Tannery", desc: "See the open-air dye pits, still worked by hand as they have been for centuries." },
          { title: "Souks & pottery workshops", time: "Evening free", desc: "Browse the bustling souks and artisan workshops. Your evening is free to savour Fes at your own pace." },
        ],
      },
      {
        day: 5,
        title: "Fes → Meknès → Volubilis → Chefchaouen",
        desc: "Travel to Meknès, the quietest of Morocco's four imperial cities, where Sultan Moulay Ismail built a 17th-century capital on a monumental scale — the Bab Mansour gate, the vast Heri es-Souani granaries and his own mausoleum. From there it's a short drive to Volubilis, a remarkably preserved Roman city set among olive groves, before the road continues north to Chefchaouen — a whole medina washed in shades of blue, from powder to indigo, wedged into the Rif Mountains. The afternoon and evening are free to walk the blue lanes and climb to the Spanish Mosque viewpoint for sunset over the town.",
        stops: ["Bab Mansour Gate", "Mausoleum of Moulay Ismail", "Volubilis Roman Ruins (UNESCO)", "Chefchaouen medina", "Overnight: Chefchaouen"],
        image: { src: '/images/curated/blue-streets-berber-carpets-chefchaouen-medina.webp', alt: "Blue-washed street lined with Berber carpets for sale in the Chefchaouen medina, Morocco" },
        stopDetails: [
          { title: "Meknès — Bab Mansour Gate & Mausoleum of Moulay Ismail", desc: "See the monumental Bab Mansour gate, the vast Heri es-Souani granaries and the Mausoleum of Moulay Ismail, built by the sultan who made Meknès his 17th-century capital." },
          { title: "Volubilis (UNESCO)", desc: "Wander the remarkably preserved Roman ruins, set among olive groves." },
          { title: "Overnight: Chefchaouen", time: "Afternoon & evening free", desc: "Walk the blue-washed lanes and climb to the Spanish Mosque viewpoint for sunset over the town." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "Luxury desert camp",
      "Camel trek in Erg Chebbi",
      "Official local guide in Fes",
      "Riad/kasbah hotel nights as per itinerary (Dades Valley, Fes, Chefchaouen)",
      "1 night luxury desert camp",
      "Breakfasts daily",
      "Dinners as per itinerary",
      "Hotel pick-up & drop-off",
    ],
    excluded: [
      "International flights",
      "Lunches",
      "Drinks",
      "Monument & museum entrance fees",
      "Tips & gratuities",
      "Personal expenses",
    ],
    gallery: [
      { src: "/images/library/ait-ben-haddou-rooftop-view-morocco-mga-037.jpg", caption: "Rooftop view over the Aït Ben Haddou ksar" },
      { src: "/images/dest/skoura.webp", caption: "Palm groves and kasbahs in the Skoura oasis" },
      { src: "/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg", caption: "Sunset camel trek into Erg Chebbi" },
      { src: "/images/dest/ifrane.webp", caption: "Alpine-style red-roofed buildings in Ifrane" },
      { src: "/images/library/leather-souk-archway-fes-medina-mga-020.jpg", caption: "Souk alley in the Fes medina" },
      { src: "/images/curated/blue-streets-berber-carpets-chefchaouen-medina.webp", caption: "Blue-washed streets of the Chefchaouen medina" },
    ],
    faq: [
      {
        question: "Is this a private tour?",
        answer: "Yes — every departure is fully private for your party alone. You travel with your own dedicated English-speaking driver and set the pace together, with no strangers joining your group.",
      },
      {
        question: "What is the accommodation like?",
        answer: "Handpicked riads, kasbah hotels and city hotels with private rooms throughout — in the Dades Valley, Fes and Chefchaouen — plus one night in a luxury tented camp on the dunes of Erg Chebbi reached by camel, with dinner and live Berber music.",
      },
      {
        question: "Where does this tour end?",
        answer: "The tour ends in Chefchaouen, the Blue City, on day 5 after exploring Meknès and Volubilis. We can arrange transport onward — for example to Fes or back to Marrakech — when you book.",
      },
      {
        question: "How do I confirm my booking?",
        answer: "Message us on WhatsApp or through the contact form to lock in your dates and we'll tailor the details to you. Sending the request is free. Once we have confirmed your dates, itinerary and final price, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco.",
      },
    ],
  },
  {
    id: "7-day-imperial-cities-sahara-escape",
    name: "7-Day Imperial Cities & Sahara Escape",
    duration: "7 Days / 6 Nights",
    category: "Grand Tour",
    highlights: [
      "High Atlas & Tizi n'Tichka Pass",
      "Aït Ben Haddou (UNESCO)",
      "Dades Valley & Todra Gorge",
      "Erg Chebbi Camel Trek at Sunset",
      "Luxury Desert Camp under the Stars",
      "Imperial Fes Guided Tour",
      "Cedar Forest & Barbary Monkeys",
    ],
    price: "805",
    pricingTiers: { 1: 1135, 2: 805, 3: 790, 4: 775, 5: 760 },
    quoteOnly: false,
    image: "/images/curated/ait-ben-haddou-bridge-town-unesco-morocco.webp",
    aliases: ['morocco-desert-tour'],
    description:
      "Experience the very best of Morocco in seven unforgettable days. Cross the spectacular High Atlas Mountains over the Tizi n'Tichka Pass, explore the UNESCO kasbah of Aït Ben Haddou, wind through the Dades Valley and the towering Todra Gorge, then ride camels across the golden dunes of Erg Chebbi to a luxury desert camp beneath the stars. Journey north through the Ziz Valley and cedar forests to the medieval imperial city of Fes, before returning to Marrakech through some of the country's most breathtaking landscapes.",
    videoUrl: "/videos/dunes-camels.mp4",
    videoPoster: "/images/personal/dunes-camels-poster.webp",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "ifrane", "fes"],
    routeCaption: "A grand loop that begins and ends in Marrakech — south over the High Atlas to Aït Ben Haddou and the Dades and Todra gorges, on to the golden dunes of Merzouga, then north through the cedar forests to imperial Fes before the scenic return. Tap any numbered stop to explore it.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech → Aït Ben Haddou → Ouarzazate → Dades Valley",
        desc: "Meet your private driver in Marrakech and travel across the spectacular High Atlas Mountains via the Tizi n'Tichka Pass. Visit the UNESCO World Heritage site of Aït Ben Haddou, then continue to Ouarzazate, famous for its film studios. Drive through the Skoura Oasis and the Valley of Roses before arriving in the beautiful Dades Valley for the night.",
        stops: ["High Atlas Mountains", "Tizi n'Tichka Pass", "Aït Ben Haddou (UNESCO)", "Ouarzazate", "Skoura Oasis", "Valley of Roses", "Overnight: Dades Valley (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Marrakech — meet your driver", desc: "Travel across the spectacular High Atlas Mountains via the Tizi n'Tichka Pass." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Visit the UNESCO World Heritage site." },
          { title: "Ouarzazate", desc: "Continue to Ouarzazate, famous for its film studios." },
          { title: "Skoura Oasis & Valley of Roses", desc: "Drive through the Skoura Oasis and the Valley of Roses." },
          { title: "Overnight: Dades Valley", desc: "Arrive in the beautiful Dades Valley for the night." },
        ],
      },
      {
        day: 2,
        title: "Dades Valley → Todra Gorge → Merzouga Sahara",
        desc: "After breakfast, marvel at the magnificent Todra Gorge, then drive through palm groves and Berber villages toward Merzouga. Ride camels across the golden dunes of Erg Chebbi as the sun sets, then enjoy a traditional Moroccan dinner and live Berber music before sleeping under the stars in a luxury desert camp.",
        stops: ["Todra Gorge", "Palm groves & Berber villages", "Erg Chebbi dunes", "Sunset camel trek", "Berber music", "Overnight: Luxury Desert Camp (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Todra Gorge", time: "After breakfast", desc: "Marvel at the magnificent Todra Gorge." },
          { title: "Palm groves & Berber villages", desc: "Drive through palm groves and Berber villages toward Merzouga." },
          { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "Ride camels across the golden dunes of Erg Chebbi." },
          { title: "Luxury desert camp", desc: "Traditional Moroccan dinner and live Berber music before sleeping under the stars." },
        ],
      },
      {
        day: 3,
        title: "A Full Day in the Sahara Desert",
        desc: "Wake for a spectacular sunrise over the dunes and spend a full day exploring the desert — visit the village of Khamlia for soulful Gnawa music, share tea with nomad families, and discover the Black Desert, fossil beds, and a hidden oasis. Optional quad bikes, buggies, and sandboarding fill the afternoon before another magical desert evening.",
        stops: ["Sunrise over the dunes", "Khamlia village & Gnawa music", "Tea with nomad families", "Black Desert & fossils", "Oasis", "Sandboarding", "Overnight: Merzouga Hotel (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Sunrise over the dunes", time: "Sunrise", desc: "Wake for a spectacular sunrise over the dunes." },
          { title: "Khamlia village", desc: "Visit the village of Khamlia for soulful Gnawa music." },
          { title: "Nomad families, Black Desert & oasis", desc: "Share tea with nomad families and discover the Black Desert, fossil beds and a hidden oasis." },
          { title: "Quad bikes, buggies & sandboarding (optional)", time: "Afternoon", desc: "Optional activities fill the afternoon before another magical desert evening." },
        ],
      },
      {
        day: 4,
        title: "Merzouga → Ziz Valley → Midelt → Ifrane → Fes",
        desc: "Travel north through the spectacular Ziz Valley and its endless palm oases, stopping in Midelt for lunch. Visit the cedar forest where Barbary monkeys roam, pass through Ifrane — the 'Switzerland of Morocco' — and arrive in the imperial city of Fes.",
        stops: ["Ziz Valley", "Midelt", "Cedar Forest & Barbary monkeys", "Ifrane", "Overnight: Fes (Breakfast)"],
        stopDetails: [
          { title: "Ziz Valley", desc: "Travel north through the spectacular Ziz Valley and its endless palm oases." },
          { title: "Midelt", lunch: "not_included", desc: "Stop in Midelt for lunch." },
          { title: "Cedar Forest & Ifrane", desc: "Visit the cedar forest where Barbary monkeys roam, then pass through Ifrane, the 'Switzerland of Morocco'." },
          { title: "Overnight: Fes", desc: "Arrive in the imperial city of Fes." },
        ],
      },
      {
        day: 5,
        title: "Guided Tour of Fes",
        desc: "Discover one of the world's oldest living cities with an official local guide. Explore the Royal Palace gates, the Jewish Quarter, and the labyrinthine medieval medina — home to Al Quaraouiyine University, the famous tanneries, bustling souks, and traditional pottery workshops. Your evening is free to explore at your own pace.",
        stops: ["Royal Palace", "Jewish Quarter", "Medieval Medina", "Al Quaraouiyine University", "Tanneries", "Souks & pottery workshops", "Overnight: Fes (Breakfast)"],
        stopDetails: [
          { title: "Royal Palace & Jewish Quarter", desc: "Explore the Royal Palace gates and the Jewish Quarter with an official local guide." },
          { title: "Medieval Medina — Al Quaraouiyine University & Tanneries", desc: "Wander the labyrinthine medina, home to Al Quaraouiyine University and the famous tanneries." },
          { title: "Souks & pottery workshops", time: "Evening free", desc: "Browse the bustling souks and traditional pottery workshops. Your evening is free to explore at your own pace." },
        ],
      },
      {
        day: 6,
        title: "Fes → Cedar Forest → Beni Mellal → Marrakech",
        desc: "Leave Fes and travel through the Middle Atlas Mountains, passing beautiful forests, lakes, waterfalls, and traditional Berber villages on the scenic road back to Marrakech, where the evening is yours to enjoy.",
        stops: ["Middle Atlas Mountains", "Forests, lakes & waterfalls", "Beni Mellal", "Overnight: Marrakech (Breakfast)"],
        stopDetails: [
          { title: "Middle Atlas Mountains", desc: "Travel through the Middle Atlas, passing forests, lakes, waterfalls and traditional Berber villages." },
          { title: "Beni Mellal" },
          { title: "Overnight: Marrakech", time: "Evening free", desc: "Arrive in Marrakech, where the evening is yours to enjoy." },
        ],
      },
      {
        day: 7,
        title: "Marrakech Guided Tour & Departure",
        desc: "Explore the Red City with a certified local guide, visiting the exquisite Bahia Palace, the towering Koutoubia Mosque, the Saadian Tombs, the vibrant Jemaa el-Fna square, and the traditional souks — with an optional stop at the Majorelle Garden. Transfer to your hotel or Marrakech Airport at the end of your journey.",
        stops: ["Bahia Palace", "Koutoubia Mosque", "Saadian Tombs", "Majorelle Garden (optional)", "Jemaa el-Fna", "Traditional souks", "Airport / hotel drop-off"],
        stopDetails: [
          { title: "Bahia Palace & Koutoubia Mosque", desc: "Visit the exquisite Bahia Palace and the towering Koutoubia Mosque with a certified local guide." },
          { title: "Saadian Tombs & Majorelle Garden (optional)", desc: "See the Saadian Tombs, with an optional stop at the Majorelle Garden." },
          { title: "Jemaa el-Fna & traditional souks", desc: "Explore the vibrant Jemaa el-Fna square and the traditional souks." },
          { title: "Airport / hotel drop-off", desc: "Transfer to your hotel or Marrakech Airport at the end of your journey." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "Luxury desert camp",
      "Camel trek in Erg Chebbi",
      "Private rooms throughout",
      "Daily breakfasts",
      "Dinners as per itinerary",
      "Local guide in Fes",
      "Sandboarding",
      "Hotel pick-up & drop-off",
      "Free WiFi in most hotels",
    ],
    excluded: [
      "International flights",
      "Lunches",
      "Drinks",
      "Monument & museum entrance fees",
      "Tips & gratuities",
      "Personal expenses",
      "Optional quad bikes & buggies",
    ],
    gallery: [
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou — UNESCO ksar" },
      { src: "/images/dest/ouarzazate.webp", caption: "Ouarzazate — gateway to the desert" },
      { src: "/images/dest/dades-valley.webp", caption: "The winding Dades Valley" },
      { src: "/images/dest/todra-gorge.webp", caption: "The towering Todra Gorge" },
      { src: "/images/dest/merzouga.webp", caption: "Erg Chebbi dunes at Merzouga" },
      { src: "/images/personal/luxury-camp-dusk.webp", caption: "Our luxury desert camp at dusk" },
      { src: "/images/personal/sahara-dunes-golden.webp", caption: "Golden dunes at sunrise" },
      { src: "/images/dest/fes.webp", caption: "Fes — the medieval imperial city" },
      { src: "/images/dest/marrakech.webp", caption: "Marrakech — the Red City" },
      { src: "/images/personal/guide-guest-tea.webp", caption: "Sweet mint tea with our guests" },
      { src: "/images/personal/guests-sunset.webp", caption: "A Sahara sunset with our travelers" },
    ],
    faq: [
      {
        question: "Is this a private tour?",
        answer: "Yes — every departure is fully private for your party alone. You travel with your own dedicated English-speaking driver and set the pace together, with no strangers joining your group.",
      },
      {
        question: "What is the accommodation like?",
        answer: "Handpicked hotels and riads with private rooms throughout, plus one unforgettable night in a luxury tented camp on the dunes of Erg Chebbi, with real beds and en-suite bathrooms.",
      },
      {
        question: "How much time is spent in the Sahara?",
        answer: "Two nights near the dunes — the first in the luxury desert camp reached by camel, followed by a full day exploring Merzouga (nomad families, Gnawa music, sandboarding and more) with a second night at a desert hotel.",
      },
      {
        question: "When is the best time to take this tour?",
        answer: "It runs year-round. Spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights. Winter is crisp and clear; summer is hot inland, so we start early and plan around the heat.",
      },
      {
        question: "How do I confirm my booking?",
        answer: "Message us on WhatsApp to lock in your dates and we'll tailor the details to you. Sending the request is free. Once we have confirmed your dates, itinerary and final price, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco.",
      },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights; summer is hot inland, so early starts help, and winter is crisp and clear.",
    ],
  },
  {
    id: "honeymoon-morocco",
    name: "Romantic Morocco Honeymoon",
    duration: "10 Days / 9 Nights",
    category: "Honeymoon",
    highlights: ["Luxury Riads Only", "Private Desert Camp", "Hot Air Balloon over Marrakech", "Hammam & Spa", "Sunset Camel Trek"],
    price: "1450",
    pricingTiers: { 1: 0, 2: 1450, 3: 0, 4: 0, 5: 0 },
    quoteOnly: false,
    image: "/images/tours/couple-sunset-erg-chebbi.webp",
    description: "Designed exclusively for couples, this honeymoon itinerary weaves romance into every moment. Private riad suites, a candlelit dinner in the Sahara, a hot air balloon flight over the Atlas at dawn, and a hamam ritual for two — Morocco has never been so intimate.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi", "fes"],
    routeCaption: "A romantic grand loop — from the riads and gardens of Marrakech, across the High Atlas to the kasbah of Aït Ben Haddou and the Dades and Todra gorges, then the golden dunes of Erg Chebbi at Merzouga, north to the imperial city of Fes, and back to Marrakech. Tap any numbered stop to explore it.",
    videoUrl: "/videos/sahara-experience.mp4",
    videoPoster: "/images/personal/luxury-camp-dusk-768w.webp",
    itineraryDays: [
      {
        day: 1,
        title: "Arrive in Marrakech — Settle into the Red City",
        desc: "Meet your private driver at Marrakech airport and transfer to a traditional luxury riad in the heart of the medina. Settle in at your own pace, then step out into the atmosphere of Jemaa el-Fnaa and the candlelit maze of the souks for a gentle first evening in the Red City.",
        stops: ["Airport pick-up", "Private luxury riad", "Jemaa el-Fnaa", "First evening in the medina"],
        stopDetails: [
          { title: "Airport pick-up & private riad", desc: "Meet your private driver at Marrakech airport and transfer to a traditional luxury riad in the medina." },
          { title: "Jemaa el-Fnaa & the souks", time: "Evening", desc: "Step out into the atmosphere of Jemaa el-Fnaa and the candlelit maze of the souks for a gentle first evening." },
        ],
      },
      {
        day: 2,
        title: "Marrakech for Two — Gardens, Palaces & the Souks",
        desc: "Begin the day with a private hot air balloon drift over the Atlas at dawn, then explore the cobalt-blue Majorelle Garden and the exquisite courtyards of Bahia Palace. Wander the medina's souks together before returning to your riad for a relaxed evening.",
        stops: ["Hot air balloon at dawn (optional)", "Majorelle Garden", "Bahia Palace", "Medina & souks", "Overnight: Marrakech"],
        stopDetails: [
          { title: "Hot air balloon (optional)", time: "Dawn", desc: "A private hot air balloon drift over the Atlas." },
          { title: "Majorelle Garden & Bahia Palace", desc: "Explore the cobalt-blue Majorelle Garden and the exquisite courtyards of Bahia Palace." },
          { title: "Medina & souks", time: "Evening", desc: "Wander the medina's souks together before returning to your riad for a relaxed evening." },
        ],
      },
      {
        day: 3,
        title: "High Atlas → Aït Ben Haddou → Dades Valley",
        desc: "Leave Marrakech and cross the High Atlas Mountains over the dramatic Tizi n'Tichka Pass, the highest road pass in North Africa. Stop at the UNESCO-listed fortified ksar of Aït Ben Haddou, continue through Ouarzazate and the Skoura oasis, and wind into the Dades Valley for your first night on the desert route.",
        stops: ["High Atlas Mountains", "Tizi n'Tichka Pass", "Aït Ben Haddou (UNESCO)", "Ouarzazate", "Overnight: Dades Valley"],
        stopDetails: [
          { title: "High Atlas — Tizi n'Tichka Pass", desc: "Cross the High Atlas Mountains over the dramatic Tizi n'Tichka Pass, the highest road pass in North Africa." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Stop at the UNESCO-listed fortified ksar." },
          { title: "Ouarzazate & Skoura oasis", desc: "Continue through Ouarzazate and the Skoura oasis." },
          { title: "Overnight: Dades Valley", desc: "Wind into the Dades Valley for your first night on the desert route." },
        ],
      },
      {
        day: 4,
        title: "Dades Valley → Todra Gorge → Merzouga",
        desc: "Admire the winding switchbacks and red-rock formations of the Dades Valley before driving to the towering Todra Gorge, a 300-metre-high canyon. Continue through palm groves and Berber villages to Merzouga on the edge of the Sahara, where the golden dunes of Erg Chebbi appear on the horizon.",
        stops: ["Dades Valley viewpoints", "Todra Gorge", "Palm groves & Berber villages", "Arrive in Merzouga"],
        stopDetails: [
          { title: "Dades Valley viewpoints", desc: "Admire the winding switchbacks and red-rock formations of the Dades Valley." },
          { title: "Todra Gorge", desc: "Drive to the towering Todra Gorge, a 300-metre-high canyon." },
          { title: "Palm groves & Berber villages", desc: "Continue through palm groves and Berber villages toward Merzouga." },
          { title: "Arrive in Merzouga", desc: "The golden dunes of Erg Chebbi appear on the horizon." },
        ],
      },
      {
        day: 5,
        title: "Erg Chebbi — Sunset Camel Trek & a Night in the Dunes",
        desc: "Ride camels across the golden dunes of Erg Chebbi at sunset, when the sand glows amber and the desert goes quiet. Spend the night in a private luxury desert camp under a canopy of stars, with dinner served around the campfire — the romantic centrepiece of the honeymoon.",
        stops: ["Sunset camel trek", "Erg Chebbi dunes", "Private luxury desert camp", "Dinner under the stars"],
        stopDetails: [
          { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "Ride camels across the golden dunes, when the sand glows amber and the desert goes quiet." },
          { title: "Private luxury desert camp", desc: "Spend the night under a canopy of stars, with dinner served around the campfire." },
        ],
      },
      {
        day: 6,
        title: "A Slow Desert Morning in Merzouga",
        desc: "Wake for a spectacular sunrise over the dunes and enjoy a slow, unhurried morning at Erg Chebbi — watching the light move across the sand, or sharing mint tea with local Berbers. A relaxed second night near the dunes lets you savour the silence of the Sahara.",
        stops: ["Sunrise over the dunes", "Erg Chebbi", "Berber tea & hospitality", "Second night in Merzouga"],
        stopDetails: [
          { title: "Sunrise over the dunes", time: "Sunrise", desc: "A spectacular sunrise, then a slow, unhurried morning at Erg Chebbi watching the light move across the sand." },
          { title: "Berber tea & hospitality", desc: "Share mint tea with local Berbers." },
          { title: "Second night in Merzouga", desc: "A relaxed second night near the dunes to savour the silence of the Sahara." },
        ],
      },
      {
        day: 7,
        title: "Merzouga → Ziz Valley → Fes",
        desc: "Head north through the Ziz Valley and its endless palm oases, stopping in Midelt for lunch before passing the cedar forests of the Middle Atlas and the mountain town of Ifrane. Arrive in the evening at the imperial city of Fes.",
        stops: ["Ziz Valley", "Midelt", "Middle Atlas & cedar forests", "Ifrane", "Overnight: Fes"],
        stopDetails: [
          { title: "Ziz Valley", desc: "Head north through the Ziz Valley and its endless palm oases." },
          { title: "Midelt", lunch: "not_included", desc: "Stop in Midelt for lunch." },
          { title: "Middle Atlas & Ifrane", desc: "Pass the cedar forests of the Middle Atlas and the mountain town of Ifrane." },
          { title: "Overnight: Fes", time: "Evening", desc: "Arrive at the imperial city of Fes." },
        ],
      },
      {
        day: 8,
        title: "The Imperial City of Fes",
        desc: "Discover one of the world's oldest living cities with an official local guide. Explore the Royal Palace gates and the labyrinthine medieval medina of Fes el-Bali — Al Quaraouiyine University, the famous tanneries and bustling artisan souks — before an evening at your own pace.",
        stops: ["Royal Palace gates", "Fes el-Bali medina", "Al Quaraouiyine University", "Tanneries & souks", "Overnight: Fes"],
        stopDetails: [
          { title: "Royal Palace gates", desc: "Explore the Royal Palace gates with an official local guide." },
          { title: "Fes el-Bali medina", desc: "Wander the labyrinthine medieval medina — Al Quaraouiyine University, the famous tanneries and bustling artisan souks." },
          { title: "Overnight: Fes", time: "Evening free", desc: "An evening at your own pace." },
        ],
      },
      {
        day: 9,
        title: "Fes → Marrakech — The Scenic Return",
        desc: "Return to Marrakech through the Middle Atlas Mountains, passing forests, lakes and traditional Berber villages on the scenic road south. The evening is yours to enjoy a last wander through Jemaa el-Fnaa.",
        stops: ["Middle Atlas", "Forests & lakes", "Arrive in Marrakech", "Evening at Jemaa el-Fnaa"],
        stopDetails: [
          { title: "Middle Atlas — forests & lakes", desc: "Return to Marrakech through the Middle Atlas Mountains, passing forests, lakes and traditional Berber villages." },
          { title: "Evening at Jemaa el-Fnaa", time: "Evening", desc: "A last wander through Jemaa el-Fnaa." },
        ],
      },
      {
        day: 10,
        title: "Leisure in Marrakech & Departure",
        desc: "A relaxed final morning in the Red City — an optional hammam ritual for two, a last visit to the souks for gifts and mementoes — before your private driver transfers you to the airport for the journey home.",
        stops: ["Leisure morning", "Hammam for two (optional)", "Marrakech souks", "Airport / hotel transfer"],
        stopDetails: [
          { title: "Leisure morning in Marrakech", time: "Morning", desc: "An optional hammam ritual for two and a last visit to the souks for gifts and mementoes." },
          { title: "Airport transfer", desc: "Your private driver transfers you to the airport for the journey home." },
        ],
      },
    ],
    included: [
      "Private luxury riads with private rooms throughout",
      "One night in a private luxury desert camp",
      "Private, air-conditioned transportation",
      "Professional English-speaking driver",
      "Camel trekking in Erg Chebbi",
      "Daily breakfasts",
      "Dinners as per itinerary",
      "Hotel & airport pickup / drop-off",
    ],
    excluded: [
      "International flights",
      "Lunches",
      "Monument & museum entrance fees",
      "Travel insurance",
      "Gratuities for driver & guides",
      "Optional activities (hot air balloon flight, spa & hammam treatments)",
      "Personal expenses & souvenirs",
    ],
    gallery: [
      { src: "/images/dest/marrakech.webp", caption: "Marrakech — the Red City" },
      { src: "/images/personal/riad-tea.webp", caption: "Sweet mint tea in a private riad" },
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou — UNESCO ksar" },
      { src: "/images/dest/ouarzazate.webp", caption: "Ouarzazate — gateway to the desert" },
      { src: "/images/dest/dades-valley.webp", caption: "The winding Dades Valley" },
      { src: "/images/dest/todra-gorge.webp", caption: "The towering Todra Gorge" },
      { src: "/images/dest/merzouga.webp", caption: "Erg Chebbi dunes at Merzouga" },
      { src: "/images/dest/erg-chebbi.webp", caption: "Golden sands of Erg Chebbi" },
      { src: "/images/personal/luxury-camp-dusk.webp", caption: "Our private luxury desert camp at dusk" },
      { src: "/images/personal/sahara-dunes-golden.webp", caption: "Golden dunes at sunrise" },
      { src: "/images/personal/guide-guest-tea.webp", caption: "Sweet mint tea with our travelers" },
      { src: "/images/personal/guests-sunset.webp", caption: "A Sahara sunset for two" },
      { src: "/images/dest/fes.webp", caption: "Fes — the medieval imperial city" },
    ],
    faq: [
      {
        question: "Is this a private honeymoon tour?",
        answer: "Yes — every departure is fully private for your party alone. You travel with your own dedicated English-speaking driver and guide, with no strangers joining your group, so the pace, stops and experiences are entirely yours to enjoy together.",
      },
      {
        question: "Can the itinerary be customised for our honeymoon?",
        answer: "Absolutely. The route is designed as a flexible honeymoon and can be tailored around your preferences — a longer stay by the dunes, extra time in Marrakech, or a gentler daily rhythm. Message us on WhatsApp and we'll shape the details around your dates.",
      },
      {
        question: "What level of accommodation is included?",
        answer: "Handpicked private luxury riads with private rooms throughout, plus one unforgettable night in a private premium desert camp at Erg Chebbi with real beds and en-suite bathrooms, reached by camel at sunset.",
      },
      {
        question: "When is the best time to travel?",
        answer: "The tour runs year-round. Spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights. Winter is crisp and clear; summer is hot inland, so we start early and plan around the heat.",
      },
      {
        question: "How do I confirm my booking?",
        answer: "Message us on WhatsApp to lock in your dates and we'll tailor the details to you. Sending the request is free. Once we have confirmed your dates, itinerary and final price, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco.",
      },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights; summer is hot inland, so early starts help, and winter is crisp and clear.",
    ],
  },
  {
    id: "8-day-marrakech-essaouira-agadir-sahara",
    name: "8-Day Marrakech, Essaouira, Agadir & Sahara Desert Adventure",
    duration: "8 Days / 7 Nights",
    category: "Luxury Grand Tour",
    highlights: [
      "Imperial Marrakech & Bahia Palace",
      "Essaouira's Atlantic Medina",
      "Taghazout & Agadir Coastline",
      "UNESCO Aït Ben Haddou",
      "Todra Gorge & Dades Valley",
      "Erg Chebbi Camel Trek at Sunset",
      "Luxury Desert Camp under the Stars",
    ],
    price: "1050",
    pricingTiers: { 1: 1480, 2: 1050, 3: 1035, 4: 1020, 5: 1005 },
    quoteOnly: false,
    image: "/images/curated/todra-gorge-river-canyon-high-atlas.webp",
    description:
      "The ultimate grand loop of southern Morocco — from the palaces and souks of Marrakech to the windswept Atlantic port of Essaouira, down the surf coast through Taghazout and Agadir, then inland across saffron country to the UNESCO kasbah of Aït Ben Haddou, the dramatic Todra and Dades gorges, and finally the towering golden dunes of Erg Chebbi. Eight days of private travel, handpicked luxury riads and hotels, a night in a premium desert camp, and a camel trek beneath the Sahara stars.",
    videoUrl: "/videos/sahara-experience.mp4",
    videoPoster: "/images/personal/luxury-camp-dusk-768w.webp",
    routeIds: ["marrakech", "essaouira", "taghazout", "agadir", "ouarzazate", "ait-ben-haddou", "dades-valley", "todra-gorge", "merzouga"],
    routeCaption: "Follow the grand loop — from Marrakech out to the Atlantic coast, then across the High Atlas to the dunes of the Sahara, and back. Tap any numbered stop to explore it.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech — Arrival & the Red City",
        desc: "Your private driver welcomes you at Marrakech airport and transfers you to a traditional riad in the heart of the medina. Settle in, then step into the theatre of Jemaa el-Fnaa, admire the soaring Koutoubia Mosque, and lose yourself in the exquisite mosaics of Bahia Palace as the city glows at dusk.",
        stops: ["Airport pickup", "Traditional riad", "Jemaa el-Fnaa", "Koutoubia Mosque", "Bahia Palace"],
        stopDetails: [
          { title: "Airport pickup & riad", desc: "Your private driver welcomes you at Marrakech airport and transfers you to a traditional riad in the medina." },
          { title: "Jemaa el-Fnaa & Koutoubia Mosque", desc: "Step into the theatre of Jemaa el-Fnaa and admire the soaring Koutoubia Mosque." },
          { title: "Bahia Palace", time: "Dusk", desc: "Lose yourself in the exquisite mosaics of Bahia Palace as the city glows at dusk." },
        ],
      },
      {
        day: 2,
        title: "Marrakech → Essaouira",
        desc: "Drive west toward the Atlantic, pausing at a women's argan oil cooperative along the way. Reach the breezy port city of Essaouira and wander its UNESCO-listed medina and working fishing port, finishing with a golden sunset over the beach.",
        stops: ["Argan oil cooperative", "Atlantic coast", "Essaouira Medina", "Fishing port", "Sunset on the beach"],
        stopDetails: [
          { title: "Argan oil cooperative", desc: "Drive west toward the Atlantic, pausing at a women's argan oil cooperative." },
          { title: "Essaouira medina & fishing port", desc: "Wander the UNESCO-listed medina and working fishing port of Essaouira." },
          { title: "Sunset on the beach", time: "Sunset", desc: "Finish with a golden sunset over the beach." },
        ],
      },
      {
        day: 3,
        title: "Essaouira → Agadir",
        desc: "Follow the scenic coastal road south through the laid-back surf village of Taghazout, with an optional detour to the palm-fringed pools of Paradise Valley, before arriving at Agadir's modern marina and its long, sun-soaked beach.",
        stops: ["Scenic coastal drive", "Taghazout", "Paradise Valley (optional)", "Agadir Marina", "Agadir Beach"],
        stopDetails: [
          { title: "Taghazout", desc: "Follow the scenic coastal road south through the laid-back surf village of Taghazout." },
          { title: "Paradise Valley (optional)", desc: "An optional detour to the palm-fringed pools of Paradise Valley." },
          { title: "Agadir Marina & Beach", desc: "Arrive at Agadir's modern marina and its long, sun-soaked beach." },
        ],
      },
      {
        day: 4,
        title: "Agadir → Taroudant → Taliouine → Ouarzazate",
        desc: "Head inland to the walled town of Taroudant, the 'Grandmother of Marrakech', then on through Taliouine — Morocco's saffron capital — and its fragrant fields. Continue to Ouarzazate, gateway to the desert, visiting the mighty Kasbah Taourirt before your overnight stay.",
        stops: ["Taroudant", "Saffron fields", "Kasbah Taourirt", "Overnight in Ouarzazate"],
        stopDetails: [
          { title: "Taroudant", desc: "Head inland to the walled town of Taroudant, the 'Grandmother of Marrakech'." },
          { title: "Taliouine saffron fields", desc: "Continue through Taliouine, Morocco's saffron capital, and its fragrant fields." },
          { title: "Kasbah Taourirt — Ouarzazate", desc: "Visit the mighty Kasbah Taourirt in Ouarzazate before your overnight stay." },
        ],
      },
      {
        day: 5,
        title: "Ouarzazate → Aït Ben Haddou → Dades Valley",
        desc: "Tour the famous Atlas Studios, then explore the UNESCO-listed ksar of Aït Ben Haddou, a fortified earthen city seen in countless films. Drive on through the Valley of Roses to the sculpted red rock formations of the Dades Gorges.",
        stops: ["Atlas Studios", "UNESCO Aït Ben Haddou", "Valley of Roses", "Dades Gorges"],
        stopDetails: [
          { title: "Atlas Studios", desc: "Tour the famous Atlas Studios." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Explore the UNESCO-listed ksar, a fortified earthen city seen in countless films." },
          { title: "Valley of Roses & Dades Gorges", desc: "Drive through the Valley of Roses to the sculpted red rock formations of the Dades Gorges." },
        ],
      },
      {
        day: 6,
        title: "Dades Valley → Todra Gorge → Merzouga",
        desc: "Marvel at the towering walls of the Todra Canyon and pass through traditional Berber villages on the way to the edge of the Sahara at Erg Chebbi. Trade the vehicle for camels and trek into the dunes to your luxury desert camp for dinner and live Berber music under the stars.",
        stops: ["Todra Canyon", "Berber villages", "Erg Chebbi dunes", "Camel trekking", "Luxury desert camp", "Traditional Berber music"],
        stopDetails: [
          { title: "Todra Canyon", desc: "Marvel at the towering walls of the Todra Canyon." },
          { title: "Berber villages", desc: "Pass through traditional Berber villages on the way to the edge of the Sahara at Erg Chebbi." },
          { title: "Camel trek — Erg Chebbi", desc: "Trade the vehicle for camels and trek into the dunes." },
          { title: "Luxury desert camp", desc: "Dinner and live Berber music under the stars." },
        ],
      },
      {
        day: 7,
        title: "Merzouga — A Full Day in the Sahara",
        desc: "Wake for a spectacular sunrise over the dunes, then explore deeper by 4x4 — meeting nomad families and hearing soulful Gnawa music. Optional quad biking and sandboarding fill the afternoon before a final desert sunset and a night in a luxury hotel in Merzouga.",
        stops: ["Sunrise in the Sahara", "4x4 desert tour", "Nomad families", "Gnawa music", "Quad bike (optional)", "Sandboarding", "Sunset", "Luxury hotel in Merzouga"],
        stopDetails: [
          { title: "Sunrise in the Sahara", time: "Sunrise", desc: "Wake for a spectacular sunrise over the dunes." },
          { title: "4x4 desert tour", desc: "Explore deeper by 4x4 — meeting nomad families and hearing soulful Gnawa music." },
          { title: "Quad biking & sandboarding (optional)", time: "Afternoon", desc: "Optional activities fill the afternoon." },
          { title: "Desert sunset — Luxury hotel in Merzouga", time: "Sunset", desc: "A final desert sunset and a night in a luxury hotel in Merzouga." },
        ],
      },
      {
        day: 8,
        title: "Merzouga → Marrakech",
        desc: "Journey back across the roof of Morocco — through Alnif and the palm oases of the Draa Valley, then climbing the High Atlas Mountains over the dramatic Tizi n'Tichka Pass before arriving back in Marrakech.",
        stops: ["Alnif", "Draa Valley", "High Atlas Mountains", "Tizi n'Tichka Pass", "Arrival in Marrakech"],
        stopDetails: [
          { title: "Alnif & Draa Valley", desc: "Journey back across the roof of Morocco through Alnif and the palm oases of the Draa Valley." },
          { title: "High Atlas — Tizi n'Tichka Pass", desc: "Climb the High Atlas Mountains over the dramatic Tizi n'Tichka Pass." },
          { title: "Arrival in Marrakech", desc: "Arrive back in Marrakech." },
        ],
      },
    ],
    included: [
      "Luxury accommodation throughout",
      "Daily breakfast",
      "Daily dinner",
      "Private, air-conditioned transportation",
      "Professional English-speaking driver",
      "Camel trekking in Erg Chebbi",
      "One night in a luxury desert camp",
      "Hotel & airport pickup",
      "Drop-off at the end of the tour",
      "Free WiFi in the vehicle",
      "Bottled mineral water daily",
    ],
    excluded: [
      "International flights",
      "Lunches",
      "Monument & museum entrance fees",
      "Travel insurance",
      "Optional activities (Paradise Valley, quad biking)",
      "Personal expenses & souvenirs",
      "Gratuities for driver & guides",
    ],
    gallery: [
      { src: "/images/dest/marrakech.webp", caption: "Marrakech — the Red City" },
      { src: "/images/dest/essaouira.webp", caption: "Essaouira — windswept Atlantic port" },
      { src: "/images/dest/taghazout.webp", caption: "Taghazout — the surf coast" },
      { src: "/images/dest/agadir.webp", caption: "Agadir — marina & beach" },
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou — UNESCO ksar" },
      { src: "/images/dest/dades-valley.webp", caption: "The winding Dades Valley" },
      { src: "/images/dest/todra-gorge.webp", caption: "The towering Todra Gorge" },
      { src: "/images/dest/merzouga.webp", caption: "Erg Chebbi dunes at Merzouga" },
      { src: "/images/personal/luxury-camp-dusk.webp", caption: "Our luxury desert camp at dusk" },
      { src: "/images/personal/sahara-dunes-golden.webp", caption: "Golden dunes at sunrise" },
      { src: "/images/personal/guide-guest-tea.webp", caption: "Sweet mint tea with our guests" },
      { src: "/images/personal/guests-sunset.webp", caption: "A Sahara sunset with our travelers" },
    ],
    faq: [
      {
        question: "Is this a private tour?",
        answer: "Yes — every departure is fully private for your party alone. You travel with your own dedicated English-speaking driver and set the pace together, with no strangers joining your group.",
      },
      {
        question: "What level of accommodation is included?",
        answer: "Handpicked luxury riads and hotels throughout, plus one unforgettable night in a premium tented desert camp at Erg Chebbi with real beds and en-suite bathrooms.",
      },
      {
        question: "When is the best time to take this tour?",
        answer: "It runs year-round. Spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights. Winter is crisp and clear; summer is hot inland but the Atlantic coast stays pleasant.",
      },
      {
        question: "Is the tour suitable for families and older travelers?",
        answer: "Absolutely. The itinerary is privately paced and easily adapted for children or a gentler rhythm. The camel trek is optional and short, and 4x4 transfers to the camp can be arranged if preferred.",
      },
      {
        question: "How do I confirm my booking?",
        answer: "Message us on WhatsApp to lock in your dates and we'll tailor the details to you. Sending the request is free. Once we have confirmed your dates, itinerary and final price, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco.",
      },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) bring warm days and comfortable desert nights; summer is hot inland but the Atlantic coast stays pleasant, and winter is crisp and clear.",
      "The camel trek to the desert camp is optional and short — a 4x4 transfer can be arranged instead if preferred, making the route adaptable for families or less mobile travelers.",
    ],
  },
  {
    id: "family-morocco-adventure",
    name: "Family Morocco Adventure",
    duration: "9 Days / 8 Nights",
    category: "Family",
    highlights: ["Marrakech Family Activities", "Atlas Mountain Mule Ride", "Desert Camel Trek", "Hammam for Kids", "Snake Charmers & Storytellers"],
    price: "950",
    pricingTiers: { 1: 1360, 2: 0, 3: 950, 4: 935, 5: 920 },
    quoteOnly: false,
    image: "/images/curated/cascading-waterfall-todra-gorge.webp",
    description: "Morocco captivates children and adults alike. This family itinerary is carefully paced with experiences that delight all ages — riding camels in the Sahara, exploring ancient kasbahs, tasting street food in the medina, and learning traditional crafts from Berber artisans.",
    routeIds: ["marrakech", "ait-ben-haddou", "dades-valley", "todra-gorge", "merzouga", "fes"],
    routeCaption: "From the squares of Marrakech across the High Atlas to the dune field of Erg Chebbi at Merzouga, then north through the mountain towns to the imperial city of Fes. The route is paced for families, with easy stops and time to explore. Tap any numbered stop to explore it.",
    itineraryDays: [
      {
        day: 1,
        title: "Arrive in Marrakech — First Taste of the Red City",
        desc: "Meet your private driver and settle into your family hotel or riad in Marrakech. This evening, take an easy first wander through the medina and try a few street-food bites — mint tea, fresh juices and Moroccan pastries — before an early night after the journey.",
        stops: ["Marrakech arrival & transfer", "Medina wander", "Street food tasting", "Overnight: Marrakech"],
        stopDetails: [
          { title: "Marrakech arrival & transfer", desc: "Meet your private driver and settle into your family hotel or riad." },
          { title: "Medina wander & street food", time: "Evening", desc: "An easy first wander through the medina and street-food bites — mint tea, fresh juices and Moroccan pastries — before an early night after the journey." },
        ],
      },
      {
        day: 2,
        title: "Marrakech Family Day — Squares, Crafts & Storytellers",
        desc: "A relaxed family day in the Red City. Watch the snake charmers, musicians and storytellers of Jemaa el-Fna, wander the colourful souks, and try traditional crafts with local artisans — the kind of hands-on experiences children remember long after the holiday.",
        stops: ["Jemaa el-Fna", "Snake charmers & storytellers", "Souks & crafts", "Kid-friendly hammam (optional)", "Overnight: Marrakech"],
        stopDetails: [
          { title: "Jemaa el-Fna — snake charmers & storytellers", desc: "Watch the snake charmers, musicians and storytellers of Jemaa el-Fna." },
          { title: "Souks & crafts", desc: "Wander the colourful souks and try traditional crafts with local artisans." },
          { title: "Kid-friendly hammam (optional)" },
        ],
      },
      {
        day: 3,
        title: "High Atlas Crossing & Mountain Mule Ride",
        desc: "Leave the city and climb into the High Atlas over the dramatic Tizi n'Tichka mountain pass. Today your family swaps the road for a gentle mule ride through the mountains, meeting the sights and sounds of Morocco's high country at an easy, family-friendly pace.",
        stops: ["High Atlas Mountains", "Tizi n'Tichka Pass", "Atlas mule ride", "Berber villages", "Overnight: Dades Valley"],
        stopDetails: [
          { title: "High Atlas — Tizi n'Tichka Pass", desc: "Climb into the High Atlas over the dramatic Tizi n'Tichka mountain pass." },
          { title: "Atlas mule ride", desc: "Your family swaps the road for a gentle mule ride through the mountains, at an easy, family-friendly pace." },
          { title: "Berber villages" },
          { title: "Overnight: Dades Valley" },
        ],
      },
      {
        day: 4,
        title: "Aït Ben Haddou & the Dades Valley",
        desc: "Stop at the famous UNESCO fortified village of Aït Ben Haddou, a centuries-old kasbah you may recognise from the cinema. Wander its clay lanes together, then follow the winding road through the Dades Valley, with its cliff-hugging turns and dramatic red rock landscape.",
        stops: ["Aït Ben Haddou (UNESCO)", "Kasbah exploration", "Dades Valley viewpoints", "Overnight: Dades Valley"],
        stopDetails: [
          { title: "Aït Ben Haddou (UNESCO)", desc: "Stop at the famous fortified village, a centuries-old kasbah you may recognise from the cinema. Wander its clay lanes together." },
          { title: "Dades Valley viewpoints", desc: "Follow the winding road through the Dades Valley, with its cliff-hugging turns and dramatic red rock landscape." },
        ],
      },
      {
        day: 5,
        title: "Todra Gorge & the Road to the Sahara",
        desc: "Pass through the towering Todra Gorge, one of Morocco's most dramatic canyons, then continue through palm groves and Berber villages towards the edge of the Sahara. Kids love watching the landscape open out as the golden dunes of Erg Chebbi appear on the horizon.",
        stops: ["Todra Gorge", "Palm groves & Berber villages", "Erg Chebbi dunes on the horizon", "Overnight: Merzouga"],
        stopDetails: [
          { title: "Todra Gorge", desc: "Pass through the towering Todra Gorge, one of Morocco's most dramatic canyons." },
          { title: "Palm groves & Berber villages", desc: "Continue through palm groves and Berber villages towards the edge of the Sahara." },
          { title: "Erg Chebbi dunes on the horizon", desc: "The golden dunes of Erg Chebbi appear on the horizon." },
          { title: "Overnight: Merzouga" },
        ],
      },
      {
        day: 6,
        title: "Camel Trek at Sunset over Erg Chebbi",
        desc: "The highlight for many families — a gentle camel trek across the golden dunes of Erg Chebbi at sunset, when the sand glows amber and the desert goes quiet. Sleep near the dunes and wake to a sunrise over the Sahara your children will talk about for years.",
        stops: ["Erg Chebbi dunes", "Sunset camel trek", "Desert camp night", "Star-filled evening", "Overnight: Merzouga"],
        stopDetails: [
          { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "A gentle camel trek across the golden dunes, when the sand glows amber and the desert goes quiet." },
          { title: "Desert camp night", desc: "Sleep near the dunes under a star-filled evening and wake to a Sahara sunrise." },
        ],
      },
      {
        day: 7,
        title: "Family Day in Merzouga",
        desc: "A relaxed day to slow down: early sunrise over the sand, sandboarding and time on the dunes, visits with local families, and learning traditional crafts from Berber artisans. A gentle day that balances active fun with real connection to desert life.",
        stops: ["Sunrise over the dunes", "Sandboarding & free time", "Berber crafts & hospitality", "Overnight: Merzouga"],
        stopDetails: [
          { title: "Sunrise over the dunes", time: "Early morning", desc: "An early sunrise over the sand." },
          { title: "Sandboarding & free time", desc: "Sandboarding and time on the dunes." },
          { title: "Berber crafts & hospitality", desc: "Visits with local families and learning traditional crafts from Berber artisans." },
        ],
      },
      {
        day: 8,
        title: "North to Fes Through the Mid-Atlas",
        desc: "Bid farewell to the desert and drive north through the mountain towns towards the imperial city of Fes. Break the journey with easy stops and a taste of the Middle Atlas highlands before arriving in Fes for the final night of the adventure.",
        stops: ["Journey north", "Mid-Atlas towns", "Arrival in Fes", "Overnight: Fes"],
        stopDetails: [
          { title: "Journey north — Mid-Atlas towns", desc: "Drive north through the mountain towns, with easy stops and a taste of the Middle Atlas highlands." },
          { title: "Overnight: Fes", desc: "Arrive in Fes for the final night of the adventure." },
        ],
      },
      {
        day: 9,
        title: "Morning in Fes & Departure",
        desc: "A short guided glimpse of Fes, Morocco's imperial cultural heart, catching the medina's atmosphere at its liveliest. After lunch your private driver transfers you to the airport or hotel for the journey home at the end of your family Morocco adventure.",
        stops: ["Fes medina & sights", "Fes highlights", "Airport / hotel transfer", "End of tour"],
        stopDetails: [
          { title: "Fes medina & highlights", desc: "A short guided glimpse of Fes, Morocco's imperial cultural heart, catching the medina's atmosphere at its liveliest." },
          { title: "Airport / hotel transfer", time: "After lunch", lunch: "not_included", desc: "Your private driver transfers you to the airport or hotel for the journey home." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "Private accommodation throughout",
      "Desert camp night with camel trek",
      "Daily breakfasts",
      "Hotel & riad pick-up / drop-off",
      "Free WiFi in most hotels",
    ],
    excluded: [
      "International flights",
      "Lunches & drinks",
      "Monument & museum entrance fees",
      "Tips & gratuities",
      "Personal expenses",
    ],
    faq: [
      {
        question: "Is this tour suitable for children?",
        answer: "Yes — this itinerary is designed for families. It uses a private vehicle so you set the pace, keeps travel days manageable, and balances active highlights like the camel trek and Atlas mule ride with relaxed days exploring squares, souks and crafts that appeal to all ages.",
      },
      {
        question: "Is this a private tour?",
        answer: "Yes — every departure is fully private for your family alone. You travel with your own dedicated English-speaking driver and guide where needed, with no strangers joining your group, so you can stop when the children need a break.",
      },
      {
        question: "What is the accommodation like?",
        answer: "Handpicked family-friendly hotels and riads with private rooms throughout, plus an unforgettable night near the dunes of Erg Chebbi with real beds. Meals and board are arranged around your family's needs.",
      },
      {
        question: "What is the best time to travel with a family?",
        answer: "The tour runs year-round. Spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable nights. Summer is hot inland, so we start early and plan around the heat; winter is crisp, clear and quieter.",
      },
      {
        question: "How do I confirm my booking?",
        answer: "Message us on WhatsApp to lock in your dates and we'll tailor the details to your family. Sending the request is free. Once we have confirmed your dates, itinerary and final price, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco.",
      },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable nights; summer is hot inland (early starts help), and winter is crisp, clear and quieter.",
      "The private vehicle keeps travel days manageable, balancing active highlights like the camel trek and Atlas mule ride with more relaxed days exploring squares, souks and crafts.",
    ],
  },
{
  id: "marrakech-4-day",
  name: "4-Day Marrakech to Merzouga Sahara Explorer",
  duration: "4 Days / 3 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "High Atlas crossing via the Tizi n'Tichka pass",
    "Aït Ben Haddou and the Ouarzazate kasbahs",
    "Dades and Todra gorges",
    "Sunset camel trek in Erg Chebbi",
    "A night in a Sahara desert camp",
  ],
  price: "530",
  pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
  image: "/images/tours/guided-walk-todra-gorge.webp",
  routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi"],
  routeCaption: "Marrakech → High Atlas → Aït Ben Haddou → Dades & Todra → Merzouga & Erg Chebbi → return to Marrakech.",
  description: "A private four-day loop from Marrakech to the Sahara and back. You climb the High Atlas, explore Aït Ben Haddou and the Ouarzazate kasbahs, thread the Dades and Todra gorges and spend a night by camel in Erg Chebbi before returning across the mountains. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley", desc: "Cross the Tizi n'Tichka pass over the High Atlas with sweeping views, visit the famous ksar of Aït Ben Haddou, stop at Ouarzazate and Skoura, and finish the day in the dramatic Dades Valley.", stops: ["Tizi n'Tichka", "Aït Ben Haddou", "Ouarzazate", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Tizi n'Tichka pass — High Atlas", desc: "Cross the High Atlas with sweeping views." },
        { title: "Aït Ben Haddou", desc: "Visit the famous ksar." },
        { title: "Ouarzazate & Skoura", desc: "Stop at Ouarzazate and Skoura." },
        { title: "Overnight: Dades Valley", desc: "Finish the day in the dramatic Dades Valley." },
      ] },
    { day: 2, title: "Dades → Todra Gorge → Merzouga", desc: "Follow the Dades canyon, walk between the sheer walls of Todra Gorge, then continue across the desert plain to Merzouga for a sunset camel trek into Erg Chebbi and a night in a desert camp.", stops: ["Dades Gorge", "Todra Gorge", "Erg Chebbi camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Dades Gorge & Todra Gorge", desc: "Follow the Dades canyon and walk between the sheer walls of Todra Gorge." },
        { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "Continue across the desert plain to Merzouga for a camel trek into Erg Chebbi." },
        { title: "Desert camp night" },
      ] },
    { day: 3, title: "Merzouga → Rissani → Erfoud → Ouarzazate region", desc: "Watch the sunrise over the dunes, browse the Rissani souk and Erfoud's fossil workshops, then head west past Skoura to overnight near Ouarzazate.", stops: ["Erg Chebbi sunrise", "Rissani", "Erfoud", "Overnight: Ouarzazate area"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Watch the sunrise over the dunes." },
        { title: "Rissani & Erfoud", desc: "Browse the Rissani souk and Erfoud's fossil workshops." },
        { title: "Overnight: Ouarzazate area", desc: "Head west past Skoura to overnight near Ouarzazate." },
      ] },
    { day: 4, title: "Ouarzazate → Aït Ben Haddou → Marrakech", desc: "Return over the High Atlas with time for a last look at the kasbah landscape, descending to Marrakech to end the tour.", stops: ["Aït Ben Haddou", "Tizi n'Tichka", "End: Marrakech"],
      stopDetails: [
        { title: "Aït Ben Haddou & Tizi n'Tichka", desc: "Return over the High Atlas with time for a last look at the kasbah landscape." },
        { title: "End: Marrakech", desc: "Descend to Marrakech to end the tour." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads, guesthouses and a desert camp per the confirmed itinerary",
    "3 breakfasts and 3 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this tour priced publicly?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the tour end?", answer: "It is a loop designed to return to Marrakech on day four, though a one-way finish elsewhere can be arranged." },
    { question: "Is the desert camp included?", answer: "Yes, a sunset camel trek and a night at an Erg Chebbi desert camp are part of the proposed itinerary and confirmed before booking." },
  ],
},
{
  id: "casablanca-3-day",
  name: "3-Day Casablanca to Fes via Rabat, Meknès & Volubilis",
  duration: "3 Days / 2 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "The Hassan II Mosque on the Casablanca seafront",
    "Rabat's Atlantic capital and its kasbah",
    "The imperial city of Meknès",
    "The Roman ruins of Volubilis",
    "A guided day in the medina of Fes",
  ],
  price: "425",
  pricingTiers: { 1: 600, 2: 425, 3: 410, 4: 395, 5: 380 },
  image: "/images/curated/hassan-tower-mohammed-v-mausoleum-rabat.webp",
  routeIds: ["casablanca", "rabat", "meknes", "chefchaouen", "fes"],
  routeCaption: "Casablanca → Rabat → Chefchaouen → Meknès & Volubilis → Fes. A northern imperial sweep ending in Fes.",
  description: "A private route linking Casablanca, Morocco's economic capital, with Fes via the administrative capital of Rabat, the blue town of Chefchaouen, imperial Meknès and the Roman ruins of Volubilis. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Casablanca → Rabat → Chefchaouen", desc: "Take in the Hassan II Mosque and the Corniche in Casablanca, then drive north via Rabat, whose Atlantic kasbah and Hassan Tower merit a stop, before reaching the blue town of Chefchaouen for the night.", stops: ["Hassan II Mosque", "Rabat's Udayas Kasbah", "Hassan Tower", "Overnight: Chefchaouen"],
      stopDetails: [
        { title: "Hassan II Mosque & the Corniche", desc: "Take in the Hassan II Mosque and the Corniche in Casablanca." },
        { title: "Rabat — Udayas Kasbah & Hassan Tower", desc: "Drive north via Rabat, whose Atlantic kasbah and Hassan Tower merit a stop." },
        { title: "Overnight: Chefchaouen", desc: "Reach the blue town of Chefchaouen for the night." },
      ] },
    { day: 2, title: "Chefchaouen → Meknès → Volubilis → Fes", desc: "Wander Chefchaouen's blue-washed alleys in the morning, then visit the monumental Bab Mansour gate in Meknès and the Roman site of Volubilis before arriving in Fes for the night.", stops: ["Chefchaouen medina", "Bab Mansour Gate", "Volubilis", "Overnight: Fes"],
      stopDetails: [
        { title: "Chefchaouen medina", time: "Morning", desc: "Wander Chefchaouen's blue-washed alleys." },
        { title: "Meknès — Bab Mansour Gate", desc: "Visit the monumental Bab Mansour gate." },
        { title: "Volubilis", desc: "See the Roman site of Volubilis." },
        { title: "Overnight: Fes", desc: "Arrive in Fes for the night." },
      ] },
    { day: 3, title: "Guided Fes medina and souks", desc: "A guided tour of Fes: the royal gates, the medieval medina around Al Quaraouiyine University, the Chouara tannery and the artisan souks, where the tour ends.", stops: ["Fes el-Bali", "Al Quaraouiyine University", "Chouara Tannery", "End: Fes"],
      stopDetails: [
        { title: "Fes el-Bali — royal gates & medina", desc: "A guided tour of Fes: the royal gates and the medieval medina around Al Quaraouiyine University." },
        { title: "Chouara Tannery & artisan souks", desc: "Visit the Chouara tannery and the artisan souks, where the tour ends." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads and hotels per the confirmed itinerary",
    "2 breakfasts and 1 dinner, as set out in the itinerary",
    "Official local guide in Fes",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price Casablanca tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the tour end?", answer: "It is designed to end in Fes, though we can arrange a return to Casablanca or an onward transfer." },
    { question: "Does the tour visit Chefchaouen?", answer: "Yes, the Blue City is the night stop on day one, so you have an evening and a morning there." },
  ],
},
{
  id: "casablanca-4-day",
  name: "4-Day Casablanca to Fes via the Atlantic Coast & Chefchaouen",
  duration: "4 Days / 3 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "The Hassan II Mosque and Casablanca's Corniche",
    "Rabat and the coastal route to Asilah",
    "The Blue City of Chefchaouen",
    "Imperial Meknès and the Roman ruins of Volubilis",
    "A guided day in Fes",
  ],
  price: "530",
  pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
  image: "/images/curated/hassan-ii-mosque-ornate-bronze-door-casablanca.webp",
  routeIds: ["casablanca", "rabat", "chefchaouen", "meknes", "fes"],
  routeCaption: "Casablanca → Rabat → Asilah → Chefchaouen → Meknès & Volubilis → Fes.",
  description: "A relaxed private route from Casablanca to Fes along Morocco's Atlantic and northern highlights, with a gentler pace than a shorter circuit. It follows the coast past Rabat to the walled medina of Asilah, turns inland to the Blue City of Chefchaouen, and continues through imperial Meknès and the Roman site of Volubilis to finish in Fes. The itinerary is confirmed around your dates on a basis. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Casablanca → Rabat → Asilah", desc: "Admire the Hassan II Mosque and Casablanca's seafront, stop in Rabat for the Udayas Kasbah and Hassan Tower, then continue up the coast to the whitewashed medina of Asilah for the night.", stops: ["Hassan II Mosque", "Rabat", "Asilah", "Overnight: Asilah"],
      stopDetails: [
        { title: "Hassan II Mosque & Casablanca seafront", desc: "Admire the Hassan II Mosque and Casablanca's seafront." },
        { title: "Rabat — Udayas Kasbah & Hassan Tower", desc: "Stop in Rabat for the Udayas Kasbah and Hassan Tower." },
        { title: "Overnight: Asilah", desc: "Continue up the coast to the whitewashed medina of Asilah for the night." },
      ] },
    { day: 2, title: "Asilah → Chefchaouen", desc: "Wander Asilah's art-filled ramparts in the morning, then cross the Rif toward the blue-washed streets of Chefchaouen for a relaxed evening.", stops: ["Asilah medina", "Rif Mountains", "Chefchaouen", "Overnight: Chefchaouen"],
      stopDetails: [
        { title: "Asilah medina", time: "Morning", desc: "Wander Asilah's art-filled ramparts." },
        { title: "Overnight: Chefchaouen", time: "Evening", desc: "Cross the Rif toward the blue-washed streets of Chefchaouen for a relaxed evening." },
      ] },
    { day: 3, title: "Chefchaouen → Meknès → Volubilis → Fes", desc: "Enjoy the morning light in Chefchaouen, then visit Bab Mansour in Meknès and the Roman ruins of Volubilis before reaching Fes for the night.", stops: ["Chefchaouen", "Bab Mansour Gate", "Volubilis", "Overnight: Fes"],
      stopDetails: [
        { title: "Chefchaouen", time: "Morning", desc: "Enjoy the morning light in Chefchaouen." },
        { title: "Meknès — Bab Mansour Gate", desc: "Visit Bab Mansour in Meknès." },
        { title: "Volubilis", desc: "See the Roman ruins of Volubilis." },
        { title: "Overnight: Fes", desc: "Reach Fes for the night." },
      ] },
    { day: 4, title: "Guided Fes and departure", desc: "A guided tour of Fes's medina, tanneries and souks before finishing the tour, with onward travel arranged as needed.", stops: ["Fes el-Bali", "Chouara Tannery", "End: Fes"],
      stopDetails: [
        { title: "Fes el-Bali & Chouara Tannery", desc: "A guided tour of Fes's medina, tanneries and souks." },
        { title: "End: Fes", desc: "The tour finishes, with onward travel arranged as needed." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads and hotels per the confirmed itinerary",
    "3 breakfasts and 2 dinners, as set out in the itinerary",
    "Official local guide in Fes",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Does the tour reach the Sahara?", answer: "No, this route focuses on the Atlantic coast and the imperial cities. Ask about our desert tours if you wish to continue south." },
    { question: "What is the final city?", answer: "The tour is designed to end in Fes, with a return to Casablanca or onward travel arranged on request." },
  ],
  practicalInfo: [
    "This route focuses on the Atlantic coast and the imperial cities rather than the Sahara — for a desert route heading south, ask about our dedicated desert tours.",
  ],
},
{
  id: "casablanca-5-day",
  name: "5-Day Casablanca to Merzouga & Fes Desert Route",
  duration: "5 Days / 4 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "The Hassan II Mosque in Casablanca",
    "Imperial Meknès, Volubilis and Fes",
    "Ifrane and the cedar-forest Middle Atlas",
    "The Ziz Valley and Merzouga",
    "Sunset camel trek and desert-camp night in Erg Chebbi",
  ],
  price: "625",
  pricingTiers: { 1: 880, 2: 625, 3: 610, 4: 595, 5: 580 },
  image: "/images/tours/camel-trek-sunset-erg-chebbi.webp",
  routeIds: ["casablanca", "fes", "ifrane", "merzouga", "erg-chebbi", "meknes"],
  routeCaption: "Casablanca → Fes → Meknès & Volubilis → Middle Atlas → Merzouga & Erg Chebbi → Fes.",
  description: "A private route from Casablanca east to Fes and then south into the Sahara, with a night in the dunes at Erg Chebbi before returning to Fes. It pairs the imperial cities and the Roman site of Volubilis with the cedar forests of the Middle Atlas, the palm-filled Ziz Valley and a sunset camel trek in Merzouga. Offered on a basis with details confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Casablanca → Meknès → Volubilis → Fes", desc: "Leave Casablanca after the Hassan II Mosque, visit imperial Meknès and the Roman ruins of Volubilis, and arrive in Fes for the night.", stops: ["Hassan II Mosque", "Meknès", "Volubilis", "Overnight: Fes"],
      stopDetails: [
        { title: "Hassan II Mosque", desc: "Leave Casablanca after the Hassan II Mosque." },
        { title: "Meknès & Volubilis", desc: "Visit imperial Meknès and the Roman ruins of Volubilis." },
        { title: "Overnight: Fes", desc: "Arrive in Fes for the night." },
      ] },
    { day: 2, title: "Fes → Ifrane → Middle Atlas → Midelt → Merzouga", desc: "Cross the cedar forests of the Middle Atlas via Ifrane, pause in Midelt, follow the Ziz Valley's oases and reach Merzouga on the edge of Erg Chebbi.", stops: ["Ifrane", "Cedar forest", "Midelt", "Ziz Valley", "Overnight: Merzouga"],
      stopDetails: [
        { title: "Ifrane & cedar forest", desc: "Cross the cedar forests of the Middle Atlas via Ifrane." },
        { title: "Midelt & Ziz Valley", desc: "Pause in Midelt and follow the Ziz Valley's oases." },
        { title: "Overnight: Merzouga", desc: "Reach Merzouga on the edge of Erg Chebbi." },
      ] },
    { day: 3, title: "Erg Chebbi — camel trek and desert camp", desc: "A day among the dunes, capped by a sunset camel ride into Erg Chebbi and a night in a desert camp with dinner and music.", stops: ["Erg Chebbi", "Sunset camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Erg Chebbi dunes", desc: "A day among the dunes." },
        { title: "Sunset camel trek & desert camp", time: "Sunset", desc: "A sunset camel ride into Erg Chebbi and a night in a desert camp with dinner and music." },
      ] },
    { day: 4, title: "Merzouga → Rissani → Ziz Valley → Midelt region", desc: "Watch the sunrise over the dunes, browse the Rissani souk, then return north through the Ziz Valley to overnight in the Midelt region.", stops: ["Erg Chebbi sunrise", "Rissani", "Ziz Valley", "Overnight: Midelt area"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Watch the sunrise over the dunes." },
        { title: "Rissani souk", desc: "Browse the Rissani souk." },
        { title: "Overnight: Midelt area", desc: "Return north through the Ziz Valley to overnight in the Midelt region." },
      ] },
    { day: 5, title: "Midelt → Ifrane → Fes", desc: "Climb through the Middle Atlas and Ifrane to finish the tour in Fes, where onward travel can be arranged.", stops: ["Middle Atlas", "Ifrane", "End: Fes"],
      stopDetails: [
        { title: "Middle Atlas & Ifrane", desc: "Climb through the Middle Atlas and Ifrane." },
        { title: "End: Fes", desc: "Finish the tour in Fes, where onward travel can be arranged." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected guesthouses and a desert camp per the confirmed itinerary",
    "4 breakfasts and 3 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price Casablanca tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the route finish?", answer: "It is designed to end in Fes on day five, though a return to Casablanca can be arranged." },
    { question: "Is the desert night included?", answer: "Yes, a sunset camel trek and a night in an Erg Chebbi desert camp are part of the proposed itinerary." },
  ],
},
{
  id: "casablanca-8-day",
  name: "8-Day Casablanca Grand Morocco Circuit (Imperial Cities & Sahara)",
  duration: "8 Days / 7 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Casablanca's Hassan II Mosque and Rabat's capital sights",
    "Chefchaouen, the Blue City, and Volubilis",
    "A guided day in Fes",
    "Ifrane and the cedar-forest Middle Atlas",
    "Merzouga, Erg Chebbi and a desert-camp night",
    "Todra and Dades gorges and the kasbahs of Ouarzazate",
    "Marrakech's palaces and Jemaa el-Fnaa",
  ],
  price: "890",
  pricingTiers: { 1: 1255, 2: 890, 3: 875, 4: 860, 5: 845 },
  image: "/images/curated/hassan-ii-mosque-exterior-arches-golden-hour-casablanca.webp",
  routeIds: ["casablanca", "rabat", "chefchaouen", "fes", "ifrane", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "marrakech"],
  routeCaption: "Casablanca → Rabat → Chefchaouen → Fes → Middle Atlas → Merzouga → Dades & Todra → Marrakech → Casablanca. A complete loop of northern and southern Morocco.",
  description: "A private eight-day loop beginning and ending in Casablanca that takes in the imperial cities, the Blue City, the Sahara and the Red City. Highlights include Rabat, Chefchaouen, a guided day in Fes, a night in the dunes at Erg Chebbi, the Todra and Dades gorges, the Aït Ben Haddou ksar and the bustle of Marrakech. This grand itinerary is offered on a basis, with every night and inclusion confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Casablanca Airport → Rabat → Chefchaouen", desc: "Your driver meets you at Casablanca airport, then the route takes in the Hassan II Mosque before continuing via Rabat's Atlantic kasbah and Hassan Tower to the blue-washed streets of Chefchaouen for the night.", stops: ["Airport pickup", "Hassan II Mosque", "Rabat", "Chefchaouen", "Overnight: Chefchaouen"],
      stopDetails: [
        { title: "Casablanca airport pickup", desc: "Your driver meets you at Casablanca airport." },
        { title: "Hassan II Mosque", desc: "See the Hassan II Mosque." },
        { title: "Rabat — Atlantic kasbah & Hassan Tower", desc: "Travel via Rabat's Atlantic kasbah and Hassan Tower." },
        { title: "Overnight: Chefchaouen", desc: "Reach the blue-washed streets of Chefchaouen for the night." },
      ] },
    { day: 2, title: "Chefchaouen → Volubilis → Meknès → Fes", desc: "Absorb Chefchaouen's morning blue, visit the Roman ruins of Volubilis and the Bab Mansour gate in Meknès, then continue to Fes.", stops: ["Chefchaouen", "Volubilis", "Meknès", "Overnight: Fes"],
      stopDetails: [
        { title: "Chefchaouen", time: "Morning", desc: "Absorb Chefchaouen's morning blue." },
        { title: "Volubilis & Meknès", desc: "Visit the Roman ruins of Volubilis and the Bab Mansour gate in Meknès." },
        { title: "Overnight: Fes", desc: "Continue to Fes." },
      ] },
    { day: 3, title: "Guided Fes — medina, tanneries and souks", desc: "A guided day in Fes including the royal gates, Fes el-Bali around Al Quaraouiyine University, the Chouara tannery and the artisan souks.", stops: ["Fes el-Bali", "Al Quaraouiyine", "Chouara Tannery", "Royal Palace gates"],
      stopDetails: [
        { title: "Royal Palace gates & Fes el-Bali", desc: "A guided day in Fes including the royal gates and Fes el-Bali around Al Quaraouiyine University." },
        { title: "Chouara Tannery & souks", desc: "Visit the Chouara tannery and the artisan souks." },
      ] },
    { day: 4, title: "Fes → Ifrane → Middle Atlas → Ziz Valley → Merzouga", desc: "Cross the cedar forests of the Middle Atlas via Ifrane and the Ziz Valley's palm oases, arriving in Merzouga for the night.", stops: ["Ifrane", "Cedar forest", "Ziz Valley", "Overnight: Merzouga"],
      stopDetails: [
        { title: "Ifrane & cedar forest", desc: "Cross the cedar forests of the Middle Atlas via Ifrane." },
        { title: "Ziz Valley", desc: "Follow the Ziz Valley's palm oases." },
        { title: "Overnight: Merzouga", desc: "Arrive in Merzouga for the night." },
      ] },
    { day: 5, title: "Erg Chebbi — camel trek and desert camp", desc: "A day at the great dunes, ending with a sunset camel ride into Erg Chebbi and a night in a desert camp.", stops: ["Erg Chebbi", "Sunset camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Erg Chebbi dunes", desc: "A day at the great dunes." },
        { title: "Sunset camel trek & desert camp", time: "Sunset", desc: "A sunset camel ride into Erg Chebbi and a night in a desert camp." },
      ] },
    { day: 6, title: "Merzouga → Rissani → Todra Gorge → Dades Valley", desc: "Sunrise over the dunes and the Rissani souk, then the vast walls of Todra Gorge and the cliffs of the Dades Valley for the night.", stops: ["Erg Chebbi sunrise", "Rissani", "Todra Gorge", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Sunrise over the dunes." },
        { title: "Rissani souk", desc: "The Rissani souk." },
        { title: "Todra Gorge", desc: "The vast walls of Todra Gorge." },
        { title: "Overnight: Dades Valley", desc: "The cliffs of the Dades Valley for the night." },
      ] },
    { day: 7, title: "Dades → Skoura → Aït Ben Haddou → Marrakech", desc: "Pass the Skoura oasis and Ouarzazate, explore the ksar of Aït Ben Haddou, climb the High Atlas and reach Marrakech by evening.", stops: ["Skoura", "Aït Ben Haddou", "Tizi n'Tichka", "Overnight: Marrakech"],
      stopDetails: [
        { title: "Skoura & Ouarzazate", desc: "Pass the Skoura oasis and Ouarzazate." },
        { title: "Aït Ben Haddou", desc: "Explore the ksar of Aït Ben Haddou." },
        { title: "Overnight: Marrakech", time: "Evening", desc: "Climb the High Atlas and reach Marrakech by evening." },
      ] },
    { day: 8, title: "Marrakech morning → Casablanca Airport", desc: "A final morning in Marrakech, then the return along the highway to Casablanca, with drop-off at Casablanca airport to complete the loop.", stops: ["Marrakech", "Coastal road", "End: Casablanca", "Airport drop-off"],
      stopDetails: [
        { title: "Marrakech — final morning", time: "Morning", desc: "A final morning in Marrakech." },
        { title: "Casablanca airport drop-off", desc: "Return along the highway to Casablanca, with drop-off at Casablanca airport to complete the loop." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Airport pickup and drop-off in Casablanca",
    "Selected riads, guesthouses and a desert camp per the confirmed itinerary",
    "7 breakfasts and 4 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
    "Official local guide in Fes and Marrakech",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the circuit start and end?", answer: "It begins and ends in Casablanca, with airport pickup on day one and airport drop-off on the final day." },
    { question: "Are the guided city days included?", answer: "Yes, official local guides for the Fes and Marrakech cultural days are part of the proposed itinerary." },
    { question: "I have a bit more time — is there a longer version of this route?", answer: "Yes. Our 10 Days Morocco Highlights & Sahara Adventure follows the same regions at a less compressed pace, with a full second night in the desert and a finish in Marrakech rather than a loop back to Casablanca." },
  ],
  practicalInfo: [
    "This circuit begins and ends in Casablanca, which is convenient for travelers flying in and out of the same city.",
  ],
},
{
  id: "fes-4-day",
  name: "4-Day Fes to Merzouga Sahara Route",
  duration: "4 Days / 3 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Ifrane and the cedar-forest Middle Atlas",
    "The Ziz Valley palm corridor",
    "Merzouga and Erg Chebbi",
    "Sunset camel trek and desert-camp night",
    "Rissani souk and Erfoud fossils",
  ],
  price: "530",
  pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
  image: "/images/curated/tannery-workers-dyeing-pits-fes.webp",
  routeIds: ["fes", "ifrane", "merzouga", "erg-chebbi"],
  routeCaption: "Fes → Ifrane → Middle Atlas → Ziz Valley → Merzouga & Erg Chebbi → return to Fes.",
  description: "A private round trip from Fes to the Sahara and back over four days. The road south crosses the cedar forests and mountain town of Ifrane, descends the palm-filled Ziz Valley, and reaches Merzouga and the great dunes of Erg Chebbi for a sunset camel trek and a night in the desert before returning to Fes. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Fes → Ifrane → Middle Atlas → Midelt → Ziz Valley → Merzouga", desc: "Head south through Ifrane and the cedar country of the Middle Atlas, pause in Midelt, follow the Ziz Valley's oases, and arrive at Merzouga for the night.", stops: ["Ifrane", "Cedar forest", "Midelt", "Ziz Valley", "Overnight: Merzouga"],
      stopDetails: [
        { title: "Ifrane & cedar forest", desc: "Head south through Ifrane and the cedar country of the Middle Atlas." },
        { title: "Midelt & Ziz Valley", desc: "Pause in Midelt and follow the Ziz Valley's oases." },
        { title: "Overnight: Merzouga", desc: "Arrive at Merzouga for the night." },
      ] },
    { day: 2, title: "Merzouga and Erg Chebbi — camel trek and desert night", desc: "Explore the dunes and the Erg Chebbi edge, then ride a camel into the dunes at sunset for a night in a desert camp with dinner and music.", stops: ["Erg Chebbi", "Sunset camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Erg Chebbi", desc: "Explore the dunes and the Erg Chebbi edge." },
        { title: "Sunset camel trek & desert camp", time: "Sunset", desc: "Ride a camel into the dunes for a night in a desert camp with dinner and music." },
      ] },
    { day: 3, title: "Merzouga → Rissani → Erfoud → Midelt region", desc: "Catch the sunrise over the dunes, visit the Rissani souk and Erfoud's fossil workshops, then travel north through the Ziz Valley to overnight in the Midelt region.", stops: ["Erg Chebbi sunrise", "Rissani", "Erfoud", "Overnight: Midelt area"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Catch the sunrise over the dunes." },
        { title: "Rissani & Erfoud", desc: "Visit the Rissani souk and Erfoud's fossil workshops." },
        { title: "Overnight: Midelt area", desc: "Travel north through the Ziz Valley to overnight in the Midelt region." },
      ] },
    { day: 4, title: "Midelt → Ifrane → Fes", desc: "Climb back through the Middle Atlas and Ifrane to finish in Fes, where the tour ends.", stops: ["Ifrane", "Middle Atlas", "End: Fes"],
      stopDetails: [
        { title: "Middle Atlas & Ifrane", desc: "Climb back through the Middle Atlas and Ifrane." },
        { title: "End: Fes", desc: "Finish in Fes, where the tour ends." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected guesthouses and a desert camp per the confirmed itinerary",
    "3 breakfasts and 3 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price Fes tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Is Fes connected to the Merzouga route?", answer: "Yes. The Moroccan National Tourist Office presents Fes as a gateway to the Sahara and documents the Fes-Errachidia-Midelt-Merzouga connection." },
    { question: "Does the trip return to Fes?", answer: "The standard route is a round trip ending back in Fes, but a one-way finish can be arranged in your quote." },
  ],
},
{
  id: "fes-5-day",
  name: "5-Day Fes to Marrakech via Merzouga, Dades & the Atlas",
  duration: "5 Days / 4 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Ifrane and the cedar-forest Middle Atlas",
    "The Ziz Valley and the dunes of Erg Chebbi",
    "Sunset camel trek and desert-camp night",
    "Todra Gorge and the Dades Valley",
    "Aït Ben Haddou and the High Atlas into Marrakech",
  ],
  price: "625",
  pricingTiers: { 1: 880, 2: 625, 3: 610, 4: 595, 5: 580 },
  image: "/images/dest/dades-valley.webp",
  routeIds: ["fes", "ifrane", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "marrakech"],
  routeCaption: "Fes → Ifrane → Middle Atlas → Merzouga → Todra & Dades → Aït Ben Haddou → Marrakech. A one-way route from Fes to the Red City.",
  description: "A private one-way journey that links Fes and Marrakech across the very best of the south. It drops through the cedar-fringed Middle Atlas to the dunes of Erg Chebbi for a night in the desert, then traces the Todra and Dades gorges and crosses the High Atlas past Aït Ben Haddou to finish in Marrakech. Offered on a basis, with details confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Fes → Ifrane → Middle Atlas → Ziz Valley → Merzouga", desc: "Travel south through Ifrane and the cedar forests of the Middle Atlas, follow the oases of the Ziz Valley, and arrive in Merzouga for the night.", stops: ["Ifrane", "Middle Atlas cedar forest", "Ziz Valley", "Overnight: Merzouga"],
      stopDetails: [
        { title: "Ifrane & Middle Atlas cedar forest", desc: "Travel south through Ifrane and the cedar forests of the Middle Atlas." },
        { title: "Ziz Valley", desc: "Follow the oases of the Ziz Valley." },
        { title: "Overnight: Merzouga", desc: "Arrive in Merzouga for the night." },
      ] },
    { day: 2, title: "Merzouga and Erg Chebbi — camel trek and desert night", desc: "Spend the morning among the dunes, then ride a camel into Erg Chebbi at sunset for a night in a desert camp with dinner and Berber music.", stops: ["Erg Chebbi", "Sunset camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Erg Chebbi dunes", time: "Morning", desc: "Spend the morning among the dunes." },
        { title: "Sunset camel trek & desert camp", time: "Sunset", desc: "Ride a camel into Erg Chebbi for a night in a desert camp with dinner and Berber music." },
      ] },
    { day: 3, title: "Merzouga → Rissani → Todra Gorge → Dades Valley", desc: "Watch the sunrise, call at Rissani's souk, then head west through Todra Gorge and into the Dades Valley's striking cliff country for the night.", stops: ["Erg Chebbi sunrise", "Rissani", "Todra Gorge", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Watch the sunrise." },
        { title: "Rissani souk", desc: "Call at Rissani's souk." },
        { title: "Overnight: Dades Valley", desc: "Head west through Todra Gorge and into the Dades Valley's striking cliff country for the night." },
      ] },
    { day: 4, title: "Dades → Skoura → Aït Ben Haddou → Marrakech", desc: "Pass the Skoura palm groves and Ouarzazate, admire the ksar of Aït Ben Haddou, cross the Tizi n'Tichka pass over the High Atlas and arrive in Marrakech.", stops: ["Skoura", "Aït Ben Haddou", "Tizi n'Tichka", "Overnight: Marrakech"],
      stopDetails: [
        { title: "Skoura & Ouarzazate", desc: "Pass the Skoura palm groves and Ouarzazate." },
        { title: "Aït Ben Haddou", desc: "Admire the ksar." },
        { title: "Overnight: Marrakech", desc: "Cross the Tizi n'Tichka pass over the High Atlas and arrive in Marrakech." },
      ] },
    { day: 5, title: "A free morning in Marrakech", desc: "Enjoy a relaxed morning in a Marrakech riad, with time for the souks or Jemaa el-Fnaa before your onward travel.", stops: ["Marrakech", "End: Marrakech"],
      stopDetails: [
        { title: "Marrakech — relaxed morning", time: "Morning", desc: "Enjoy a relaxed morning in a Marrakech riad, with time for the souks or Jemaa el-Fnaa before your onward travel." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads, guesthouses and a desert camp per the confirmed itinerary",
    "4 breakfasts and 3 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the route finish?", answer: "It is designed to end in Marrakech, which suits travelers flying out of the city; other arrangements can be made." },
    { question: "Is the desert night included?", answer: "Yes, a sunset camel trek and a night in an Erg Chebbi camp are part of the proposed itinerary." },
  ],
  practicalInfo: [
    "This route is designed to end in Marrakech, which suits travelers flying out of the city; other finishing arrangements can be made.",
  ],
},
{
  id: "fes-8-day",
  name: "8-Day Fes Imperial Cities & Sahara Grand Tour",
  duration: "8 Days / 7 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "A guided day in Fes and the imperial city of Meknès",
    "The Roman ruins of Volubilis",
    "Ifrane and the cedar-forest Middle Atlas",
    "Merzouga, Erg Chebbi and a desert-camp night",
    "Todra Gorge, Dades Valley and Aït Ben Haddou",
    "Marrakech's palaces and souks",
  ],
  price: "890",
  pricingTiers: { 1: 1255, 2: 890, 3: 875, 4: 860, 5: 845 },
  image: "/images/curated/leather-tanning-vats-fes-medina.webp",
  routeIds: ["fes", "meknes", "ifrane", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "marrakech"],
  routeCaption: "Fes → Meknès & Volubilis → Middle Atlas → Merzouga → Todra & Dades → Aït Ben Haddou → Marrakech. A grand eight-day sweep across imperial and desert Morocco.",
  description: "A private eight-day journey that begins in the imperial city of Fes, takes in Meknès, Volubilis and the cedar forests of the Middle Atlas, spends a night in the dunes at Erg Chebbi, threads the Todra and Dades gorges, and crosses the High Atlas to finish in Marrakech. Offered as a itinerary, with every night and inclusion confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Guided Fes — medina, tanneries and souks", desc: "A guided day in Fes: the royal gates, the medina of Fes el-Bali around Al Quaraouiyine University, the Chouara tannery and the crafts of the old souks.", stops: ["Fes el-Bali", "Al Quaraouiyine University", "Chouara Tannery", "Royal Palace gates"],
      stopDetails: [
        { title: "Royal Palace gates & Fes el-Bali", desc: "A guided day in Fes: the royal gates and the medina of Fes el-Bali around Al Quaraouiyine University." },
        { title: "Chouara Tannery & old souks", desc: "The Chouara tannery and the crafts of the old souks." },
      ] },
    { day: 2, title: "Fes → Meknès → Volubilis → Middle Atlas", desc: "Visit the imperial monuments of Meknès and the Roman ruins of Volubilis, then head south through Ifrane and the cedar forests to overnight in the High Middle Atlas.", stops: ["Bab Mansour Gate", "Volubilis Roman ruins", "Ifrane", "Overnight: Middle Atlas"],
      stopDetails: [
        { title: "Meknès — Bab Mansour Gate", desc: "Visit the imperial monuments of Meknès." },
        { title: "Volubilis (Roman ruins)", desc: "See the Roman ruins of Volubilis." },
        { title: "Overnight: Middle Atlas", desc: "Head south through Ifrane and the cedar forests to overnight in the High Middle Atlas." },
      ] },
    { day: 3, title: "Middle Atlas → Ziz Valley → Merzouga", desc: "Descend the palm-filled Ziz Valley and reach Merzouga, with time to feel the edge of Erg Chebbi before the night.", stops: ["Ziz Valley", "Errachidia region", "Merzouga", "Overnight: Merzouga"],
      stopDetails: [
        { title: "Ziz Valley & Errachidia region", desc: "Descend the palm-filled Ziz Valley." },
        { title: "Overnight: Merzouga", desc: "Reach Merzouga, with time to feel the edge of Erg Chebbi before the night." },
      ] },
    { day: 4, title: "Erg Chebbi — camel trek and desert camp", desc: "A day around the great dunes capped by a sunset camel trek and a night in a desert camp with dinner and music.", stops: ["Erg Chebbi", "Sunset camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Erg Chebbi dunes", desc: "A day around the great dunes." },
        { title: "Sunset camel trek & desert camp", time: "Sunset", desc: "A sunset camel trek and a night in a desert camp with dinner and music." },
      ] },
    { day: 5, title: "Merzouga → Todra Gorge → Dades Valley", desc: "After sunrise over the dunes, call at Rissani, walk Todra Gorge's immense walls, and finish among the cliffs of the Dades Valley.", stops: ["Erg Chebbi sunrise", "Rissani", "Todra Gorge", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "After sunrise over the dunes." },
        { title: "Rissani", desc: "Call at Rissani." },
        { title: "Todra Gorge", desc: "Walk Todra Gorge's immense walls." },
        { title: "Overnight: Dades Valley", desc: "Finish among the cliffs of the Dades Valley." },
      ] },
    { day: 6, title: "Dades → Skoura → Aït Ben Haddou → Marrakech", desc: "Pass the Skoura oasis and Ouarzazate, explore Aït Ben Haddou, climb over the High Atlas and reach Marrakech for the night.", stops: ["Skoura", "Aït Ben Haddou", "Tizi n'Tichka", "Overnight: Marrakech"],
      stopDetails: [
        { title: "Skoura & Ouarzazate", desc: "Pass the Skoura oasis and Ouarzazate." },
        { title: "Aït Ben Haddou", desc: "Explore Aït Ben Haddou." },
        { title: "Overnight: Marrakech", desc: "Climb over the High Atlas and reach Marrakech for the night." },
      ] },
    { day: 7, title: "Guided Marrakech — palaces, gardens and Jemaa el-Fnaa", desc: "A full guided day in the Red City from the Bahia Palace and Majorelle Garden to the souks and the evening life of Jemaa el-Fnaa.", stops: ["Bahia Palace", "Majorelle Garden", "Koutoubia", "Jemaa el-Fnaa"],
      stopDetails: [
        { title: "Bahia Palace & Majorelle Garden", desc: "A full guided day in the Red City from the Bahia Palace and Majorelle Garden." },
        { title: "Koutoubia & Jemaa el-Fnaa", time: "Evening", desc: "The souks and the evening life of Jemaa el-Fnaa." },
      ] },
    { day: 8, title: "Marrakech free morning → onward", desc: "A relaxed morning in Marrakech before your onward travel, with help arranging transfers as needed.", stops: ["Marrakech", "End: Marrakech"],
      stopDetails: [
        { title: "Marrakech — relaxed morning", time: "Morning", desc: "A relaxed morning in Marrakech before your onward travel." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads, guesthouses and a desert camp per the confirmed itinerary",
    "7 breakfasts and 4 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
    "Official local guide in Fes and Marrakech",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price Fes tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the tour end?", answer: "It is designed to end in Marrakech, though a return to Fes or a different finish can be arranged." },
    { question: "Are the guided city days included?", answer: "Yes, official local guides for the Fes and Marrakech cultural days are part of the proposed itinerary." },
  ],
},
{
  id: "agadir-4-day",
  name: "4-Day Agadir to Marrakech via Taroudant & the Atlas",
  duration: "4 Days / 3 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Agadir's Atlantic promenade and kasbah",
    "Taroudant's ramparts and Taliouine saffron terraces",
    "Aït Ben Haddou and the Ouarzazate kasbahs",
    "High Atlas Tizi n'Tichka crossing",
    "Two nights to explore Marrakech",
  ],
  price: "530",
  pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
  image: "/images/tours/ait-ben-haddou-rooftop-view.webp",
  routeIds: ["agadir", "ouarzazate", "ait-ben-haddou", "marrakech"],
  routeCaption: "Agadir → Taroudant → Ouarzazate → Aït Ben Haddou → Marrakech.",
  description: "A private route linking coastal Agadir with Marrakech across the Anti-Atlas and High Atlas. It passes the walled souks of Taroudant, the saffron fields of Taliouine, the kasbah country of Ouarzazate and the famous ksar of Aït Ben Haddou, with two nights left to enjoy Marrakech. Offered on a basis, with details confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Agadir → Taroudant → Taliouine → Ouarzazate", desc: "Depart Agadir through the Souss plains to Taroudant's ramparts and crafts market, climb the saffron terraces of Taliouine and cross the Anti-Atlas to Ouarzazate for the night.", stops: ["Taroudant", "Taliouine", "Anti-Atlas", "Overnight: Ouarzazate"],
      stopDetails: [
        { title: "Taroudant", desc: "Depart Agadir through the Souss plains to Taroudant's ramparts and crafts market." },
        { title: "Taliouine saffron terraces", desc: "Climb the saffron terraces of Taliouine." },
        { title: "Overnight: Ouarzazate", desc: "Cross the Anti-Atlas to Ouarzazate for the night." },
      ] },
    { day: 2, title: "Ouarzazate → Aït Ben Haddou → High Atlas → Marrakech", desc: "Admire Aït Ben Haddou and Taourirt Kasbah, cross the High Atlas over the Tizi n'Tichka pass and arrive in Marrakech for the famous evening of Jemaa el-Fnaa.", stops: ["Aït Ben Haddou", "Tizi n'Tichka", "Jemaa el-Fnaa", "Overnight: Marrakech"],
      stopDetails: [
        { title: "Aït Ben Haddou & Taourirt Kasbah", desc: "Admire Aït Ben Haddou and Taourirt Kasbah." },
        { title: "Overnight: Marrakech — Jemaa el-Fnaa", time: "Evening", desc: "Cross the High Atlas over the Tizi n'Tichka pass and arrive in Marrakech for the famous evening of Jemaa el-Fnaa." },
      ] },
    { day: 3, title: "Guided Marrakech — palaces, gardens and souks", desc: "A full day in the Red City with a local guide: the Bahia Palace, Koutoubia, the gardens and the labyrinthine souks, with free time at Jemaa el-Fnaa.", stops: ["Bahia Palace", "Koutoubia", "Majorelle Garden", "Jemaa el-Fnaa"],
      stopDetails: [
        { title: "Bahia Palace & Koutoubia", desc: "A full day in the Red City with a local guide: the Bahia Palace and Koutoubia." },
        { title: "Majorelle Garden & souks", desc: "The gardens and the labyrinthine souks, with free time at Jemaa el-Fnaa." },
      ] },
    { day: 4, title: "Marrakech free morning → return or onward", desc: "A slow breakfast in a Marrakech riad before returning to Agadir along the coast or continuing onward, as agreed in your quote.", stops: ["Marrakech riad", "Coastal return", "End: Agadir or onward"] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads and hotels per the confirmed itinerary",
    "3 breakfasts and 1 dinner, as set out in the itinerary",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this a fixed-price tour?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Does the tour reach the Sahara?", answer: "This itinerary focuses on Taroudant, Ouarzazate, Aït Ben Haddou and Marrakech. Ask about extending toward the Merzouga dunes." },
    { question: "Can I start in Marrakech and finish in Agadir?", answer: "Yes, the direction is easy to reverse and we will shape it around your flights." },
  ],
  practicalInfo: [
    "This itinerary focuses on Taroudant, Ouarzazate, Aït Ben Haddou and Marrakech rather than the Sahara — ask about extending it toward the Merzouga dunes.",
  ],
},
{
  id: "agadir-5-day",
  name: "5-Day Agadir to Marrakech via Ouarzazate & Merzouga",
  duration: "5 Days / 4 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Taroudant and the saffron country of Taliouine",
    "Aït Ben Haddou and the Ouarzazate kasbahs",
    "Dades and Todra gorges",
    "Sunset camel trek in Erg Chebbi",
    "High Atlas crossing into Marrakech",
  ],
  price: "625",
  pricingTiers: { 1: 880, 2: 625, 3: 610, 4: 595, 5: 580 },
  image: "/images/catalog/berber-camel-guide-sahara-merzouga.webp",
  routeIds: ["agadir", "ouarzazate", "ait-ben-haddou", "dades-valley", "todra-gorge", "merzouga", "marrakech"],
  routeCaption: "Agadir → Taroudant → Ouarzazate → Aït Ben Haddou → Dades & Todra → Merzouga → Marrakech.",
  description: "A private one-way route from the Agadir coast to Marrakech across the kasbah country and the Sahara. It crosses Taroudant and the saffron terraces of Taliouine, explores Ouarzazate and Aït Ben Haddou, threads the Dades and Todra gorges, and spends a sunset with a camel trek and a desert-camp night at Erg Chebbi before finishing in Marrakech. Offered on a basis, with details confirmed around your dates. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Agadir → Taroudant → Taliouine → Ouarzazate", desc: "Head inland through the Souss plains, stop at the walled souk city of Taroudant and the saffron fields of Taliouine, then cross the Anti-Atlas to Ouarzazate for the night.", stops: ["Taroudant", "Taliouine", "Anti-Atlas", "Overnight: Ouarzazate"],
      stopDetails: [
        { title: "Taroudant", desc: "Head inland through the Souss plains, stop at the walled souk city of Taroudant." },
        { title: "Taliouine saffron fields", desc: "The saffron fields of Taliouine." },
        { title: "Overnight: Ouarzazate", desc: "Cross the Anti-Atlas to Ouarzazate for the night." },
      ] },
    { day: 2, title: "Ouarzazate → Aït Ben Haddou → Skoura → Dades Valley", desc: "Visit Aït Ben Haddou and Taourirt Kasbah, drift through the Skoura palm groves and wind into the Dades Valley's cliffs for the night.", stops: ["Aït Ben Haddou", "Taourirt Kasbah", "Skoura", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Aït Ben Haddou & Taourirt Kasbah", desc: "Visit Aït Ben Haddou and Taourirt Kasbah." },
        { title: "Skoura palm groves", desc: "Drift through the Skoura palm groves." },
        { title: "Overnight: Dades Valley", desc: "Wind into the Dades Valley's cliffs for the night." },
      ] },
    { day: 3, title: "Dades → Todra Gorge → Merzouga", desc: "Trace the Dades canyon, walk beneath Todra Gorge's towering walls, then continue to Merzouga for a sunset camel trek into Erg Chebbi.", stops: ["Dades Gorge", "Todra Gorge", "Erg Chebbi camel trek", "Desert camp night"],
      stopDetails: [
        { title: "Dades Gorge & Todra Gorge", desc: "Trace the Dades canyon, walk beneath Todra Gorge's towering walls." },
        { title: "Sunset camel trek — Erg Chebbi", time: "Sunset", desc: "Continue to Merzouga for a sunset camel trek into Erg Chebbi." },
      ] },
    { day: 4, title: "Merzouga → Rissani → Erfoud → Ouarzazate region", desc: "Sunrise over the dunes, the Rissani souk and Erfoud's fossils, then west past Skoura to overnight near Ouarzazate.", stops: ["Erg Chebbi sunrise", "Rissani", "Erfoud", "Overnight: Ouarzazate area"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Sunrise over the dunes." },
        { title: "Rissani & Erfoud", desc: "The Rissani souk and Erfoud's fossils." },
        { title: "Overnight: Ouarzazate area", desc: "West past Skoura to overnight near Ouarzazate." },
      ] },
    { day: 5, title: "Ouarzazate → High Atlas → Marrakech", desc: "Cross the Tizi n'Tichka pass over the High Atlas and descend to Marrakech, where the tour ends.", stops: ["Tizi n'Tichka", "High Atlas", "End: Marrakech"],
      stopDetails: [
        { title: "Tizi n'Tichka pass — High Atlas", desc: "Cross the Tizi n'Tichka pass over the High Atlas." },
        { title: "End: Marrakech", desc: "Descend to Marrakech, where the tour ends." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Selected riads, guesthouses and a desert camp per the confirmed itinerary",
    "4 breakfasts and 4 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night at Erg Chebbi",
  ],
  excluded: ["International flights", "Lunches and drinks", "Entrance fees", "Tips and personal expenses"],
  faq: [
    { question: "Is this tour priced publicly?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the route finish?", answer: "It is designed to end in Marrakech; a return to Agadir can be arranged in your quote." },
    { question: "Is the desert camp guaranteed?", answer: "A sunset camel trek and a night at an Erg Chebbi camp are in the proposed itinerary and confirmed before booking." },
  ],
},
{
  id: "agadir-8-day",
  name: "8-Day Agadir Southern Morocco Grand Circuit",
  duration: "8 Days / 7 Nights",
  category: "Private · Quote Only",
  quoteOnly: false,
  highlights: [
    "Agadir's Atlantic coast and beachfront",
    "Taroudant's ramparts and the saffron country around Taliouine",
    "Ouarzazate, gateway to the Atlas kasbah route",
    "Dades and Todra gorges",
    "Merzouga, Erg Chebbi and a desert-camp night",
  ],
  price: "890",
  pricingTiers: { 1: 1255, 2: 890, 3: 875, 4: 860, 5: 845 },
  image: "/images/dest/agadir.webp",
  routeIds: ["agadir", "ouarzazate", "ait-ben-haddou", "dades-valley", "todra-gorge", "merzouga", "draa-valley", "zagora"],
  routeCaption: "Agadir → Taroudant → Ouarzazate → Aït Ben Haddou → Dades & Todra → Merzouga → Draa Valley → back to Agadir.",
  description: "A private circuit that loops the whole of southern Morocco from the Atlantic coast back to Agadir. You travel inland past the walled souk city of Taroudant and the saffron terraces of Taliouine, cross the film-set kasbah landscapes around Ouarzazate, thread the Dades and Todra gorges, spend a night in the dunes at Erg Chebbi and return through the palm-shaded Draa Valley. The exact nights, accommodation and daily pace are confirmed around your dates before booking, so nothing is invented in advance. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
  itineraryDays: [
    { day: 1, title: "Agadir, coast, kasbah and promenade", desc: "Start on the Atlantic with a relaxed orientation of Agadir: the beachfront promenade, the hilltop kasbah viewpoint and the lively souk, keeping the day light so you absorb the sea air before heading inland.", stops: ["Agadir beach", "Kasbah viewpoint", "Agadir souk"],
      stopDetails: [
        { title: "Agadir beachfront promenade", desc: "A relaxed orientation of Agadir: the beachfront promenade." },
        { title: "Kasbah viewpoint & souk", desc: "The hilltop kasbah viewpoint and the lively souk, keeping the day light so you absorb the sea air before heading inland." },
      ] },
    { day: 2, title: "Agadir → Taroudant → Taliouine → Ouarzazate", desc: "Drive through the Souss plains to the walled city of Taroudant for its ramparts and craft market, then climb toward Taliouine, Morocco's saffron heartland, before crossing the Anti-Atlas to Ouarzazate for the night.", stops: ["Taroudant ramparts", "Taliouine saffron country", "Anti-Atlas crossing", "Overnight: Ouarzazate"],
      stopDetails: [
        { title: "Taroudant ramparts", desc: "Drive through the Souss plains to the walled city of Taroudant for its ramparts and craft market." },
        { title: "Taliouine saffron country", desc: "Climb toward Taliouine, Morocco's saffron heartland." },
        { title: "Overnight: Ouarzazate", desc: "Cross the Anti-Atlas to Ouarzazate for the night." },
      ] },
    { day: 3, title: "Ouarzazate → Aït Ben Haddou → Skoura → Dades Valley", desc: "Visit the preserved ksar of Aït Ben Haddou and the cinema-star Taourirt Kasbah, pass the palm groves of Skoura, then wind into the Valley of a Thousand Kasbahs for a night in the Dades.", stops: ["Aït Ben Haddou ksar", "Taourirt Kasbah", "Skoura oasis", "Overnight: Dades Valley"],
      stopDetails: [
        { title: "Aït Ben Haddou & Taourirt Kasbah", desc: "Visit the preserved ksar of Aït Ben Haddou and the cinema-star Taourirt Kasbah." },
        { title: "Skoura oasis", desc: "Pass the palm groves of Skoura." },
        { title: "Overnight: Dades Valley", desc: "Wind into the Valley of a Thousand Kasbahs for a night in the Dades." },
      ] },
    { day: 4, title: "Dades → Todra Gorge → Merzouga", desc: "Follow the Dades canyon and pause at the soaring limestone walls of Todra Gorge before crossing the desert plain to Merzouga, where a sunset camel ride carries you into Erg Chebbi for a night under the stars.", stops: ["Dades Gorge", "Todra Gorge", "Merzouga", "Erg Chebbi desert camp"],
      stopDetails: [
        { title: "Dades Gorge & Todra Gorge", desc: "Follow the Dades canyon and pause at the soaring limestone walls of Todra Gorge." },
        { title: "Sunset camel ride — Erg Chebbi desert camp", time: "Sunset", desc: "Cross the desert plain to Merzouga, where a sunset camel ride carries you into Erg Chebbi for a night under the stars." },
      ] },
    { day: 5, title: "Merzouga → Rissani → Erfoud → Draa Valley", desc: "Watch the dunes turn gold at sunrise before exploring the souks of Rissani and the fossil workshops of Erfoud, then travel past the gorges to lose yourself in the date-palm oases of the Draa Valley.", stops: ["Erg Chebbi sunrise", "Rissani souk", "Erfoud fossils", "Overnight: Draa Valley / Zagora"],
      stopDetails: [
        { title: "Erg Chebbi sunrise", time: "Sunrise", desc: "Watch the dunes turn gold at sunrise." },
        { title: "Rissani souk & Erfoud fossils", desc: "Explore the souks of Rissani and the fossil workshops of Erfoud." },
        { title: "Overnight: Draa Valley / Zagora", desc: "Travel past the gorges to lose yourself in the date-palm oases of the Draa Valley." },
      ] },
    { day: 6, title: "Draa Valley → Zagora → Ouarzazate", desc: "Ride the long palm-fringed corridor of the Draa, with its mud-brick ksour and glimpse of the 'one-way road to Timbuktu' at Zagora, then return north to Ouarzazate for the night.", stops: ["Draa Valley oases", "Zagora's desert gateway", "Agdz", "Overnight: Ouarzazate"],
      stopDetails: [
        { title: "Draa Valley oases", desc: "Ride the long palm-fringed corridor of the Draa, with its mud-brick ksour." },
        { title: "Zagora's desert gateway", desc: "A glimpse of the 'one-way road to Timbuktu' at Zagora." },
        { title: "Overnight: Ouarzazate", desc: "Return north to Ouarzazate for the night." },
      ] },
    { day: 7, title: "Ouarzazate → Marrakech via the High Atlas", desc: "Cross the Tizi n'Tichka pass over the High Atlas with panoramic views, descending into the Red City in time for the evening atmosphere of Jemaa el-Fnaa. Overnight in Marrakech.", stops: ["Tizi n'Tichka pass", "High Atlas views", "Jemaa el-Fnaa", "Overnight: Marrakech"],
      stopDetails: [
        { title: "Tizi n'Tichka pass — High Atlas views", desc: "Cross the Tizi n'Tichka pass over the High Atlas with panoramic views." },
        { title: "Overnight: Marrakech — Jemaa el-Fnaa", time: "Evening", desc: "Descend into the Red City in time for the evening atmosphere of Jemaa el-Fnaa." },
      ] },
    { day: 8, title: "Marrakech → Agadir along the coast", desc: "Return to the Atlantic through the green plains and coastal roads, passing the surf town of Taghazout, and arrive back in Agadir to complete the loop. Your onward travel or extension can be arranged.", stops: ["Coastal road north of Agadir", "Taghazout", "End: Agadir"],
      stopDetails: [
        { title: "Coastal road & Taghazout", desc: "Return to the Atlantic through the green plains and coastal roads, passing the surf town of Taghazout." },
        { title: "End: Agadir", desc: "Arrive back in Agadir to complete the loop." },
      ] },
  ],
  included: [
    "Private air-conditioned vehicle",
    "Professional English-speaking driver",
    "Fuel and tolls",
    "Carefully selected riads, kasbah hotels and a desert camp as per the confirmed itinerary",
    "7 breakfasts and 6 dinners, as set out in the itinerary",
    "Sunset camel trek and desert-camp night in Erg Chebbi",
  ],
  excluded: [
    "International flights",
    "Lunches and drinks",
    "Monument and museum entrance fees",
    "Tips and personal expenses",
  ],
  faq: [
    { question: "Is this a fixed-price tour from Agadir?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    { question: "Where does the circuit start and end?", answer: "It is designed as a loop beginning and ending in Agadir, reaching Marrakech midway. A one-way finish (for example in Marrakech) can be arranged in your private quote." },
    { question: "Is the desert night included?", answer: "Yes, a sunset camel trek and a night in a desert camp at Erg Chebbi are part of the proposed route and will be confirmed in writing before booking." },
  ],
  practicalInfo: [
    "This circuit begins and ends in Agadir, reaching Marrakech midway — a one-way finish (for example in Marrakech) can be arranged in your private quote.",
  ],
},
  {
    id: "2-day-zagora-desert-marrakech",
    name: "2-Day Zagora Desert Tour from Marrakech",
    duration: "2 Days / 1 Night",
    category: "Desert & Adventure",
    highlights: ["High Atlas crossing", "Aït Ben Haddou (UNESCO)", "Ouarzazate and Draa Valley", "Sunset desert experience near Zagora", "Night in a desert camp"],
    price: "300",
    pricingTiers: { 1: 425, 2: 300, 3: 285, 4: 270, 5: 255 },
    quoteOnly: false,
    image: "/images/catalog/draa-valley-oasis-palm-grove.webp",
    aliases: ["2-days-marrakech-zagora-desert-tour", "2-day-zagora-desert-tour"],
    description: "A compact private desert journey from Marrakech to Zagora for travellers who want a southern desert experience without committing to the longer Merzouga route. Cross the High Atlas, visit Aït Ben Haddou and Ouarzazate, continue through the Draa Valley to Zagora, and return to Marrakech the following day.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "draa-valley", "zagora"],
    routeCaption: "Marrakech → High Atlas → Aït Ben Haddou → Ouarzazate → Draa Valley → Zagora → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Marrakech → High Atlas → Aït Ben Haddou → Ouarzazate → Zagora", desc: "Leave Marrakech and cross the High Atlas before visiting the UNESCO-listed ksar of Aït Ben Haddou. Continue through Ouarzazate and the Draa Valley to Zagora, where the landscape becomes increasingly open and arid. The evening is reserved for the confirmed desert experience and overnight stay.", stops: ["Marrakech", "High Atlas Mountains", "Aït Ben Haddou (UNESCO)", "Ouarzazate", "Draa Valley", "Zagora"],
        stopDetails: [
          { title: "Depart Marrakech", desc: "Cross the High Atlas." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Visit the UNESCO-listed ksar." },
          { title: "Ouarzazate & Draa Valley", desc: "Continue through Ouarzazate and the Draa Valley." },
          { title: "Zagora", time: "Evening", desc: "The landscape becomes increasingly open and arid. The evening is reserved for the confirmed desert experience and overnight stay." },
        ] },
      { day: 2, title: "Zagora → Draa Valley → High Atlas → Marrakech", desc: "Start the return journey after breakfast, following the Draa Valley back toward Ouarzazate and crossing the High Atlas to Marrakech. This is a fast two-day format, so travellers who prefer more time in the desert should consider a longer itinerary.", stops: ["Zagora", "Draa Valley", "Ouarzazate", "High Atlas", "Marrakech"] },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "1 night at a desert camp near Zagora",
      "1 breakfast and 1 dinner, as set out in the itinerary",
      "Hotel pick-up & drop-off",
    ],
    excluded: ["International flights", "Lunches", "Drinks", "Monument and museum entrance fees", "Optional activities not listed in the confirmed itinerary", "Tips & gratuities", "Personal expenses"],
    gallery: [
      { src: "/images/dest/zagora.webp", caption: "Zagora and the gateway to the Draa Valley" },
      { src: "/images/dest/draa-valley.webp", caption: "Palm groves and kasbah landscapes of the Draa Valley" },
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou on the route south from Marrakech" },
    ],
    faq: [
      { question: "Is the 2-day Zagora tour private?", answer: "Yes. The itinerary is designed as a private journey for your party, with your own vehicle and driver." },
      { question: "Is this the same Sahara experience as Merzouga?", answer: "No. Zagora is a different desert region from Erg Chebbi near Merzouga. Choose this shorter route for the Draa Valley and Zagora; choose a Merzouga itinerary when the Erg Chebbi dunes are your priority." },
      { question: "Is the desert camp included?", answer: "The confirmed package specifies the accommodation and desert experience included for your dates. We do not assume a particular camp or upgrade before booking." },
      { question: "Can I extend the trip?", answer: "Yes. If two days feels too compressed, ask us to build a longer private route through the Draa Valley or onward to Merzouga." },
      { question: "Are lunches included?", answer: "Lunches are not included unless they are specifically stated in the confirmed itinerary." },
      { question: "How is the price confirmed?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    ],
    practicalInfo: [
      "Zagora is a different desert region from Erg Chebbi near Merzouga — choose this shorter route for the Draa Valley and Zagora, or a Merzouga itinerary when the Erg Chebbi dunes are the priority.",
    ],
  },
  {
    id: "4-day-marrakech-merzouga-sahara",
    name: "4-Day Marrakech to Merzouga Sahara Desert Tour",
    duration: "4 Days / 3 Nights",
    category: "Desert & Adventure",
    highlights: ["High Atlas crossing", "Aït Ben Haddou and Ouarzazate", "Dades Valley and Todra Gorge", "Erg Chebbi sunset camel experience", "Extra time in Merzouga", "Desert camp night"],
    price: "530",
    pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
    quoteOnly: false,
    image: "/images/tours/dune-walk-erg-chebbi.webp",
    aliases: ["4-days-marrakech-to-merzouga-desert-tour", "4-day-marrakech-merzouga-desert-tour"],
    description: "A more comfortable alternative to the classic three-day Marrakech–Merzouga loop. The four-day format keeps the main southern highlights but gives the journey more breathing room, with a dedicated day around Merzouga before the return to Marrakech.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi"],
    routeCaption: "Marrakech → High Atlas → Aït Ben Haddou → Ouarzazate → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley", desc: "Cross the High Atlas and stop at Aït Ben Haddou before continuing through Ouarzazate and the southern valleys to the Dades Valley. The overnight stay breaks the long road south into a manageable first day.", stops: ["Marrakech", "High Atlas", "Aït Ben Haddou", "Ouarzazate", "Dades Valley"],
        stopDetails: [
          { title: "High Atlas crossing", desc: "Cross the High Atlas." },
          { title: "Aït Ben Haddou", desc: "Stop at Aït Ben Haddou." },
          { title: "Ouarzazate & southern valleys", desc: "Continue through Ouarzazate and the southern valleys." },
          { title: "Overnight: Dades Valley", desc: "The overnight stay breaks the long road south into a manageable first day." },
        ] },
      { day: 2, title: "Dades Valley → Todra Gorge → Erfoud → Merzouga", desc: "Follow the Dades landscape to Todra Gorge, then continue east through the pre-Sahara toward Erfoud and Merzouga. Arrive in time for the confirmed desert experience and sunset in the Erg Chebbi area.", stops: ["Dades Valley", "Todra Gorge", "Erfoud", "Merzouga", "Erg Chebbi"],
        stopDetails: [
          { title: "Todra Gorge", desc: "Follow the Dades landscape to Todra Gorge." },
          { title: "Erfoud → Merzouga", desc: "Continue east through the pre-Sahara toward Erfoud and Merzouga." },
          { title: "Erg Chebbi", time: "Sunset", desc: "Arrive in time for the confirmed desert experience and sunset in the Erg Chebbi area." },
        ] },
      { day: 3, title: "Merzouga and Erg Chebbi — Sahara Day", desc: "Use the extra day to experience the Merzouga area at a slower pace. Depending on the confirmed plan, explore the dunes and nearby communities and leave room for sunrise or sunset rather than spending the whole day on the road.", stops: ["Merzouga", "Erg Chebbi", "Desert sunrise", "Local communities", "Overnight: Merzouga area"] },
      { day: 4, title: "Merzouga → Ziz Valley → High Atlas → Marrakech", desc: "After breakfast, begin the return drive through the Ziz Valley and across the Atlas. The final day is a substantial road journey back to Marrakech, with stops paced around road conditions and your agreed itinerary.", stops: ["Merzouga", "Ziz Valley", "High Atlas", "Marrakech"],
        stopDetails: [
          { title: "Return journey", time: "After breakfast", desc: "Begin the return drive through the Ziz Valley and across the Atlas — a substantial road journey back to Marrakech, with stops paced around road conditions." },
        ] },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "3 nights' accommodation: 1 night in the Dades Valley area, 2 nights in the Merzouga area including a desert camp night",
      "3 breakfasts and 3 dinners, as set out in the itinerary",
      "Sunset camel trek into the Erg Chebbi dunes",
      "Hotel pick-up & drop-off",
    ],
    excluded: ["International flights", "Lunches", "Drinks", "Entrance fees", "Optional activities", "Tips & gratuities", "Personal expenses"],
    gallery: [
      { src: "/images/library/kasbah-gateway-high-atlas-road-morocco-mga-016.jpg", caption: "Crossing the High Atlas on the road south", width: 1920, height: 1064 },
      { src: "/images/library/ait-ben-haddou-rooftop-view-morocco-mga-037.jpg", caption: "Aït Ben Haddou — the UNESCO ksar, day one's main stop", width: 1707, height: 2560 },
      { src: "/images/dest/dades-valley.webp", caption: "Dades Valley on the road to Merzouga" },
      { src: "/images/dest/todra-gorge.webp", caption: "Todra Gorge in the eastern High Atlas" },
      { src: "/images/dest/merzouga.webp", caption: "Merzouga at the edge of Erg Chebbi" },
      { src: "/images/dest/erg-chebbi.webp", caption: "The dunes of Erg Chebbi" },
    ],
    faq: [
      { question: "Why choose four days instead of three?", answer: "Four days reduces the sense of a continuous road race and gives you a dedicated day around Merzouga. It is the better choice when the Sahara itself matters as much as the route to it." },
      { question: "Does this tour include Erg Chebbi?", answer: "Yes. The route reaches Merzouga and the Erg Chebbi dune area. The exact desert-camp and camel arrangements are confirmed with you before booking." },
      { question: "Is accommodation included?", answer: "Accommodation is selected according to the chosen package and confirmed availability. Exact properties are not promised before booking." },
      { question: "Can the route be customized?", answer: "Yes. This is a private itinerary and can be adjusted around your preferred pace, interests and finish point." },
      { question: "Is the return to Marrakech long?", answer: "Yes. Merzouga is a long drive from Marrakech. The four-day format adds time in the desert but the final return remains a substantial road day." },
      { question: "How is the price confirmed?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    ],
    practicalInfo: [
      "Merzouga is a long drive from Marrakech — the four-day format adds time in the desert, but the final return to Marrakech remains a substantial road day.",
    ],
  },
  {
    id: "5-day-great-south-morocco",
    name: "5-Day Great South Morocco Tour",
    duration: "5 Days / 4 Nights",
    category: "Grand South",
    highlights: ["High Atlas and Tizi n'Tichka", "Aït Ben Haddou", "Dades and Todra gorges", "Merzouga and Erg Chebbi", "Draa Valley and southern kasbah landscapes", "Return to Marrakech"],
    price: "625",
    pricingTiers: { 1: 880, 2: 625, 3: 610, 4: 595, 5: 580 },
    quoteOnly: false,
    image: "/images/dest/draa-valley.webp",
    aliases: ["5-days-great-south-morocco-tour", "5-day-great-south-morocco-tour"],
    description: "A five-day private circuit through southern Morocco, combining the High Atlas, the kasbah country around Aït Ben Haddou and Dades, the Todra Gorge and the Sahara around Merzouga with the palm-filled Draa Valley on the return.",
    routeIds: ["marrakech", "ait-ben-haddou", "ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi", "draa-valley", "zagora"],
    routeCaption: "Marrakech → High Atlas → Aït Ben Haddou → Ouarzazate → Dades → Todra → Merzouga → Draa Valley → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Marrakech → High Atlas → Aït Ben Haddou → Dades Valley", desc: "Cross the High Atlas, visit Aït Ben Haddou and continue through Ouarzazate and the southern valleys to the Dades Valley for the first overnight stay.", stops: ["Marrakech", "High Atlas", "Aït Ben Haddou", "Ouarzazate", "Dades Valley"],
        stopDetails: [
          { title: "High Atlas crossing", desc: "Cross the High Atlas." },
          { title: "Aït Ben Haddou", desc: "Visit Aït Ben Haddou." },
          { title: "Ouarzazate & southern valleys", desc: "Continue through Ouarzazate and the southern valleys." },
          { title: "Overnight: Dades Valley", desc: "The first overnight stay." },
        ] },
      { day: 2, title: "Dades → Todra Gorge → Erfoud → Merzouga", desc: "Explore the Dades landscape, continue to Todra Gorge and travel east through the pre-Sahara to Merzouga. Reach the Erg Chebbi area for the confirmed desert experience.", stops: ["Dades Valley", "Todra Gorge", "Erfoud", "Merzouga", "Erg Chebbi"],
        stopDetails: [
          { title: "Dades Valley & Todra Gorge", desc: "Explore the Dades landscape and continue to Todra Gorge." },
          { title: "Erfoud → Merzouga", desc: "Travel east through the pre-Sahara to Merzouga." },
          { title: "Erg Chebbi", desc: "Reach the Erg Chebbi area for the confirmed desert experience." },
        ] },
      { day: 3, title: "Merzouga → Erg Chebbi → Rissani and desert surroundings", desc: "Keep a slower Sahara day around Merzouga. Depending on the agreed plan, include dune viewpoints, local communities, Rissani and time for the desert at sunrise or sunset.", stops: ["Merzouga", "Erg Chebbi", "Rissani", "Desert surroundings", "Overnight: Merzouga area"] },
      { day: 4, title: "Merzouga → Alnif → Nkob → Draa Valley → Ouarzazate", desc: "Leave the dunes and travel west through the landscapes around Alnif and Nkob, then follow the Draa Valley with its palm groves and kasbah country before continuing to Ouarzazate.", stops: ["Merzouga", "Alnif", "Nkob", "Draa Valley", "Ouarzazate"],
        stopDetails: [
          { title: "Alnif & Nkob", desc: "Travel west through the landscapes around Alnif and Nkob." },
          { title: "Draa Valley", desc: "Follow the Draa Valley with its palm groves and kasbah country." },
          { title: "Ouarzazate", desc: "Continue to Ouarzazate." },
        ] },
      { day: 5, title: "Ouarzazate → Aït Ben Haddou → High Atlas → Marrakech", desc: "Return toward Marrakech via Aït Ben Haddou and the High Atlas. The final day is paced around the road and your preferred stops before arrival in Marrakech.", stops: ["Ouarzazate", "Aït Ben Haddou", "High Atlas", "Marrakech"],
        stopDetails: [
          { title: "Aït Ben Haddou", desc: "Return toward Marrakech via Aït Ben Haddou." },
          { title: "High Atlas → Marrakech", desc: "Cross the High Atlas, with the final day paced around the road and your preferred stops before arrival in Marrakech." },
        ] },
    ],
    included: ["Private air-conditioned vehicle", "Professional English-speaking driver", "Fuel", "Accommodation according to selected package", "Desert experience according to confirmed itinerary", "Camel experience when specified", "Hotel pick-up & drop-off"],
    excluded: ["International flights", "Lunches", "Drinks", "Entrance fees", "Optional activities", "Tips & gratuities", "Personal expenses"],
    gallery: [
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou" },
      { src: "/images/dest/dades-valley.webp", caption: "Dades Valley" },
      { src: "/images/dest/merzouga.webp", caption: "Merzouga and Erg Chebbi" },
      { src: "/images/dest/draa-valley.webp", caption: "Draa Valley palm groves" },
    ],
    faq: [
      { question: "What makes this a Great South itinerary?", answer: "The route focuses on the landscapes and cultural corridors south of the High Atlas: Aït Ben Haddou, Dades, Todra, Merzouga and the Draa Valley." },
      { question: "Is Merzouga included?", answer: "Yes. The route reaches Merzouga and the Erg Chebbi area, with the exact desert experience confirmed as part of your booking." },
      { question: "Is this private?", answer: "Yes. It is structured as a private journey for your party." },
      { question: "Can we spend more time in the Sahara?", answer: "Yes. The route can be adjusted, and a longer Merzouga format may suit you better if desert time is the priority." },
      { question: "Are meals included?", answer: "Meals depend on the confirmed accommodation package. The final itinerary will state which breakfasts and dinners are included." },
      { question: "How is the price confirmed?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    ],
  },
  {
    id: "3-day-fes-merzouga-sahara",
    name: "3-Day Fes to Merzouga Sahara Desert Tour",
    duration: "3 Days / 2 Nights",
    category: "Sahara & Culture",
    highlights: ["Fes departure", "Middle Atlas and cedar forests", "Ziz Valley", "Merzouga and Erg Chebbi", "Sunset desert experience", "Desert camp night"],
    price: "425",
    pricingTiers: { 1: 600, 2: 425, 3: 410, 4: 395, 5: 380 },
    quoteOnly: false,
    image: "/images/catalog/sahara-bivouac-stars-merzouga.webp",
    aliases: ["3-days-fes-to-merzouga-sahara-tour", "3-day-fes-merzouga-desert-tour"],
    description: "A focused private journey from Fes to the Sahara at Merzouga. Travel south through the Middle Atlas and Ziz Valley, reach Erg Chebbi for the desert experience, then continue or return according to the confirmed plan. The route is intentionally compact; travellers wanting more time around the dunes should extend it.",
    routeIds: ["fes", "ifrane", "merzouga", "erg-chebbi"],
    routeCaption: "Fes → Ifrane and Middle Atlas → Ziz Valley → Merzouga → Erg Chebbi.",
    itineraryDays: [
      { day: 1, title: "Fes → Ifrane → Cedar Forest → Midelt → Ziz Valley", desc: "Leave Fes and cross the Middle Atlas through Ifrane and the cedar-forest landscapes. Continue toward Midelt and the Ziz Valley, with the road itself providing the changing scenery from northern Morocco to the pre-Sahara.", stops: ["Fes", "Ifrane", "Cedar Forest", "Midelt", "Ziz Valley"],
        stopDetails: [
          { title: "Ifrane & Cedar Forest", desc: "Leave Fes and cross the Middle Atlas through Ifrane and the cedar-forest landscapes." },
          { title: "Midelt & Ziz Valley", desc: "Continue toward Midelt and the Ziz Valley, with the road itself providing the changing scenery from northern Morocco to the pre-Sahara." },
        ] },
      { day: 2, title: "Ziz Valley → Erfoud → Merzouga → Erg Chebbi", desc: "Continue toward Erfoud and Merzouga. Arrive at the dunes for the confirmed desert experience, such as a sunset camel transfer when included, followed by the night at the confirmed accommodation.", stops: ["Ziz Valley", "Erfoud", "Merzouga", "Erg Chebbi", "Sunset desert experience"] },
      { day: 3, title: "Merzouga → onward journey", desc: "Begin with the desert morning, then continue to the destination agreed in your quote. A return to Fes or a one-way finish can be discussed; no fixed ending is claimed until confirmed.", stops: ["Merzouga sunrise", "Erg Chebbi", "Confirmed onward destination"] },
    ],
    included: ["Private itinerary planning", "Route confirmed around your dates", "Private transport when included in the confirmed quote", "Desert experience when included in the confirmed itinerary"],
    excluded: ["International flights", "Anything not explicitly included in the confirmed quote", "Personal expenses and gratuities unless agreed"],
    gallery: [
      { src: "/images/dest/fes.webp", caption: "Fes, the starting point for the southern journey" },
      { src: "/images/dest/merzouga.webp", caption: "Merzouga at the edge of Erg Chebbi" },
    ],
    faq: [
      { question: "Is this route possible in three days?", answer: "Yes, but it is a compact overland itinerary with substantial driving. If you want a slower Sahara experience, ask for a longer version." },
      { question: "Is camel trekking included?", answer: "The desert experience can include a camel transfer when that option is selected and confirmed. We do not assume optional activities before booking." },
      { question: "Where do we sleep?", answer: "Accommodation is selected according to the chosen package and availability, with the desert night confirmed before booking." },
      { question: "Can we finish somewhere other than Fes?", answer: "Yes. As a private journey, the finish point can be discussed when you request your quote." },
      { question: "Are lunches included?", answer: "Not unless explicitly included in the confirmed itinerary." },
      { question: "How is the price confirmed?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    ],
    practicalInfo: [
      "This is a compact overland itinerary with substantial driving — if you want a slower Sahara experience, ask for a longer version.",
    ],
  },
  {
    id: "4-day-fes-marrakech-via-merzouga",
    name: "4-Day Fes to Marrakech via Merzouga",
    duration: "4 Days / 3 Nights",
    category: "Sahara & Grand Tour",
    highlights: ["Fes departure", "Middle Atlas and Ziz Valley", "Erg Chebbi Sahara experience", "Todra Gorge", "Dades Valley", "Aït Ben Haddou", "Marrakech finish"],
    price: "530",
    pricingTiers: { 1: 750, 2: 530, 3: 515, 4: 500, 5: 485 },
    quoteOnly: false,
    image: "/images/tours/land-cruiser-todra-gorge.webp",
    aliases: ["4-days-fes-to-marrakech-via-merzouga", "4-day-fes-marrakech-merzouga-tour"],
    description: "A one-way private route linking Fes and Marrakech through the Sahara. Travel from the Middle Atlas to Merzouga and Erg Chebbi, then cross the Todra and Dades landscapes before Aït Ben Haddou and the High Atlas finish in Marrakech.",
    routeIds: ["fes", "ifrane", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "marrakech"],
    routeCaption: "Fes → Middle Atlas → Merzouga & Erg Chebbi → Todra Gorge → Dades Valley → Aït Ben Haddou → High Atlas → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Fes → Ifrane → Midelt → Ziz Valley → Merzouga", desc: "Leave Fes and cross the Middle Atlas through Ifrane and the cedar forests, continuing via Midelt and the Ziz Valley to Merzouga. The desert landscape appears at the end of the road south.", stops: ["Fes", "Ifrane", "Cedar Forest", "Midelt", "Ziz Valley", "Merzouga"],
        stopDetails: [
          { title: "Ifrane & Cedar Forest", desc: "Leave Fes and cross the Middle Atlas through Ifrane and the cedar forests." },
          { title: "Midelt & Ziz Valley", desc: "Continue via Midelt and the Ziz Valley to Merzouga." },
          { title: "Merzouga", desc: "The desert landscape appears at the end of the road south." },
        ] },
      { day: 2, title: "Merzouga → Erg Chebbi → Todra Gorge → Dades Valley", desc: "Enjoy the desert in the morning before travelling west through the pre-Sahara. Continue to Todra Gorge and the Dades Valley for the overnight stay, keeping the route focused on the major landscapes.", stops: ["Merzouga", "Erg Chebbi", "Todra Gorge", "Dades Valley"],
        stopDetails: [
          { title: "Erg Chebbi", time: "Morning", desc: "Enjoy the desert in the morning before travelling west through the pre-Sahara." },
          { title: "Todra Gorge & Dades Valley", desc: "Continue to Todra Gorge and the Dades Valley for the overnight stay, keeping the route focused on the major landscapes." },
        ] },
      { day: 3, title: "Dades Valley → Ouarzazate → Aït Ben Haddou", desc: "Follow the southern road through Ouarzazate and continue to Aït Ben Haddou. Take time to explore the historic ksar before the overnight stay in the surrounding area.", stops: ["Dades Valley", "Ouarzazate", "Aït Ben Haddou (UNESCO)"],
        stopDetails: [
          { title: "Ouarzazate", desc: "Follow the southern road through Ouarzazate." },
          { title: "Aït Ben Haddou (UNESCO)", desc: "Continue to Aït Ben Haddou. Take time to explore the historic ksar before the overnight stay in the surrounding area." },
        ] },
      { day: 4, title: "Aït Ben Haddou → High Atlas → Marrakech", desc: "Cross the High Atlas on the final leg to Marrakech. The finish is in the Red City, with the arrival point and timing confirmed around your plans.", stops: ["Aït Ben Haddou", "High Atlas", "Marrakech"],
        stopDetails: [
          { title: "High Atlas crossing", desc: "Cross the High Atlas on the final leg to Marrakech." },
          { title: "Marrakech", desc: "The finish is in the Red City." },
        ] },
    ],
    included: [
      "Private air-conditioned vehicle",
      "Professional English-speaking driver",
      "Fuel",
      "3 nights' accommodation: Merzouga/Erg Chebbi, Dades Valley, and the Aït Ben Haddou area",
      "3 breakfasts and 3 dinners, as set out in the itinerary",
      "Hotel pick-up and drop-off",
    ],
    excluded: ["International flights", "Lunches", "Drinks", "Entrance fees", "Optional activities", "Tips & gratuities", "Personal expenses"],
    gallery: [
      { src: "/images/dest/fes.webp", caption: "Fes medina" },
      { src: "/images/dest/merzouga.webp", caption: "Merzouga and the Sahara" },
      { src: "/images/dest/todra-gorge.webp", caption: "Todra Gorge" },
      { src: "/images/dest/ait-ben-haddou.webp", caption: "Aït Ben Haddou" },
    ],
    faq: [
      { question: "Does this tour finish in Marrakech?", answer: "Yes. It is designed as a one-way private route from Fes to Marrakech through Merzouga and southern Morocco." },
      { question: "Is Erg Chebbi included?", answer: "Yes. The route reaches Merzouga and the Erg Chebbi dune area. The exact camp and camel arrangements are confirmed before booking." },
      { question: "Why is the route four days?", answer: "Four days gives the one-way journey enough room for the Middle Atlas, Sahara and southern valleys without trying to force the entire route into a single rushed transfer." },
      { question: "Can we add nights?", answer: "Yes. Additional nights or a slower itinerary can be discussed as part of the private trip plan." },
      { question: "Are entrance fees included?", answer: "Monument and museum entrance fees are excluded unless specifically stated in the confirmed itinerary." },
      { question: "How is the price confirmed?", answer: "We provide a personalised quote for this route rather than a fixed published price. Your total depends on how many of you travel, your preferred accommodation and the exact itinerary, so we confirm the final figure with your dates before any payment. You are welcome to ask us to adjust the itinerary first." },
    ],
    practicalInfo: [
      "Four days gives this one-way journey enough room for the Middle Atlas, Sahara and southern valleys, rather than forcing the entire route into a single rushed transfer.",
    ],
  },
  // MGA_MISSING_TOURS_V1
  // ── Catalog expansion: Tangier / North Morocco, coastal escape, grand journey ──
  {
    id: "tangier-3-day",
    name: "3-Day North Morocco: Tangier, Chefchaouen & Tétouan",
    duration: "3 Days / 2 Nights",
    category: "Northern Morocco Route",
    highlights: ["Tangier's Kasbah and Strait of Gibraltar views", "Tétouan's UNESCO Andalusian medina", "Chefchaouen, the blue city", "Akchour gorges and God's Bridge", "A compact loop back to Tangier"],
    price: "425",
    pricingTiers: { 1: 600, 2: 425, 3: 410, 4: 395, 5: 380 },
    quoteOnly: false,
    image: "/images/dest/chefchaouen.webp",
    description: "A private three-day loop through Morocco's north, starting and finishing in Tangier. The route runs to the whitewashed Andalusian medina of Tétouan, then to Chefchaouen for two nights, with a day into the Akchour valley for its waterfalls and the natural stone arch known as God's Bridge. This is a different Morocco from the desert routes: green Rif mountains, Spanish-inflected architecture, and a slower, cooler pace.",
    routeIds: ["tangier", "tetouan", "chefchaouen", "akchour"],
    routeCaption: "Tangier → Tétouan → Chefchaouen → Akchour → Chefchaouen → Tangier. A round-trip loop through the Rif and the north, back to your point of arrival.",
    itineraryDays: [
      { day: 1, title: "Tangier → Tétouan → Chefchaouen", desc: "Leave Tangier and drive south to Tétouan, whose UNESCO-listed medina was built by refugees from Granada — one of the best-preserved Andalusian old towns in Morocco. Continue into the Rif mountains to Chefchaouen for the first night among its blue-washed lanes.", stops: ["Tangier", "Tétouan (UNESCO medina)", "Rif Mountains", "Overnight: Chefchaouen (Breakfast)"],
        stopDetails: [
          { title: "Tétouan (UNESCO medina)", desc: "Drive south to Tétouan, whose UNESCO-listed medina was built by refugees from Granada — one of the best-preserved Andalusian old towns in Morocco." },
          { title: "Rif Mountains → Chefchaouen", desc: "Continue into the Rif mountains to Chefchaouen for the first night among its blue-washed lanes." },
        ] },
      { day: 2, title: "Chefchaouen → Akchour valley → Chefchaouen", desc: "A full day into the Akchour valley, Chefchaouen's wild counterpart: turquoise river pools, forested gorges, and a choice of hikes to the small waterfall or the larger one past the natural limestone arch known as God's Bridge. Return to Chefchaouen for a second night in the same medina.", stops: ["Akchour waterfalls", "God's Bridge natural arch", "Rif forest trail", "Overnight: Chefchaouen (Breakfast)"],
        stopDetails: [
          { title: "Akchour valley", desc: "Turquoise river pools and forested gorges, with a choice of hikes to the small waterfall or the larger one past the natural limestone arch known as God's Bridge." },
          { title: "Overnight: Chefchaouen", desc: "Return to Chefchaouen for a second night in the same medina." },
        ] },
      { day: 3, title: "Chefchaouen → Tangier", desc: "A free morning to walk Chefchaouen's medina before the drive back to Tangier. Depending on timing, the route can pause at Cap Spartel or the Caves of Hercules, where the Atlantic meets the Mediterranean, before the tour ends in Tangier.", stops: ["Chefchaouen medina", "Cap Spartel (optional stop)", "Hercules Caves (optional stop)", "End: Tangier"],
        stopDetails: [
          { title: "Chefchaouen medina", time: "Morning", desc: "A free morning to walk Chefchaouen's medina before the drive back to Tangier." },
          { title: "Cap Spartel / Hercules Caves (optional)", desc: "Depending on timing, the route can pause here, where the Atlantic meets the Mediterranean." },
          { title: "End: Tangier" },
        ] },
    ],
    included: ["Private air-conditioned vehicle for the full route", "Professional English-speaking driver", "Fuel", "Accommodation for two nights in Chefchaouen, according to the selected package", "Hotel pick-up and drop-off in Tangier"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Tips and personal expenses"],
    faq: [
      { question: "Is this route different from the Sahara tours?", answer: "Yes. This loop stays entirely in northern Morocco — the Rif mountains, Chefchaouen and Tétouan — and does not travel to the Sahara. If you want the desert as well, ask us about combining this with a longer itinerary, or see the 5-day Tangier to Fes route." },
      { question: "How difficult is the Akchour hike?", answer: "There are two options: a shorter walk to the small waterfall, manageable for most fitness levels, and a longer route to God's Bridge and the large waterfall, which involves more scrambling over rock. We confirm which suits your group before the day." },
      { question: "Can this tour start somewhere other than Tangier?", answer: "It's designed as a Tangier loop, since most travelers reach northern Morocco by ferry from Spain or by flying into Tangier. A pickup from Tétouan airport can be discussed if that fits your arrival better." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The Akchour valley offers two hike options: a shorter walk to the small waterfall, manageable for most fitness levels, and a longer route to God's Bridge and the large waterfall involving more scrambling over rock.",
    ],
  },
  {
    id: "tangier-5-day",
    name: "5-Day Tangier to Fes via the Rif & North Morocco",
    duration: "5 Days / 4 Nights",
    category: "Northern Morocco Route",
    highlights: ["Tangier departure, Strait of Gibraltar", "Tétouan's Andalusian medina", "Two nights in Chefchaouen with a full Akchour day", "Middle Atlas cedar forest and Ifrane", "One-way finish in Fes"],
    price: "625",
    pricingTiers: { 1: 880, 2: 625, 3: 610, 4: 595, 5: 580 },
    quoteOnly: false,
    image: "/images/dest/akchour.webp",
    description: "A one-way private route from Tangier to Fes, crossing the Rif mountains and the Middle Atlas rather than the southern desert road. Two nights in Chefchaouen give real time for the Akchour valley, then the route climbs through cedar forest to Ifrane before finishing in the imperial city of Fes — a north-to-south introduction to Morocco for travelers arriving by ferry or flight into Tangier.",
    routeIds: ["tangier", "tetouan", "akchour", "chefchaouen", "ifrane", "fes"],
    routeCaption: "Tangier → Tétouan → Chefchaouen → Akchour & the Rif → Middle Atlas & Ifrane → Fes. A one-way private route from the northern coast to the imperial city of Fes.",
    itineraryDays: [
      { day: 1, title: "Tangier → Tétouan → Chefchaouen", desc: "Depart Tangier for Tétouan and its UNESCO-listed Andalusian medina, then continue into the Rif to Chefchaouen for the first of two nights.", stops: ["Tangier", "Tétouan (UNESCO medina)", "Overnight: Chefchaouen (Breakfast)"],
        stopDetails: [
          { title: "Tétouan (UNESCO medina)", desc: "Depart Tangier for Tétouan and its UNESCO-listed Andalusian medina." },
          { title: "Overnight: Chefchaouen", desc: "Continue into the Rif to Chefchaouen for the first of two nights." },
        ] },
      { day: 2, title: "Akchour valley — waterfalls and God's Bridge", desc: "A full day in the Akchour valley: river pools, forest trails, and the natural stone arch known as God's Bridge. Return to the same accommodation in Chefchaouen for the second night.", stops: ["Akchour waterfalls", "God's Bridge natural arch", "Overnight: Chefchaouen (Breakfast)"],
        stopDetails: [
          { title: "Akchour valley", desc: "River pools, forest trails, and the natural stone arch known as God's Bridge." },
          { title: "Overnight: Chefchaouen", desc: "Return to the same accommodation for the second night." },
        ] },
      { day: 3, title: "Chefchaouen → Middle Atlas → Ifrane", desc: "Leave the blue city and climb into the Middle Atlas. The cedar forests around Ifrane and Azrou shelter wild Barbary macaques, and the town itself — alpine-style architecture built in the 1930s — is a cool contrast to the coast and the Rif.", stops: ["Chefchaouen medina", "Middle Atlas", "Overnight: Ifrane (Breakfast)"],
        stopDetails: [
          { title: "Middle Atlas — cedar forests", desc: "Leave the blue city and climb into the Middle Atlas. The cedar forests around Ifrane and Azrou shelter wild Barbary macaques." },
          { title: "Overnight: Ifrane", desc: "The town itself — alpine-style architecture built in the 1930s — is a cool contrast to the coast and the Rif." },
        ] },
      { day: 4, title: "Ifrane → Fes", desc: "A shorter driving day into Fes, Morocco's cultural and spiritual capital. The afternoon and evening are free to settle in before the guided day ahead.", stops: ["Ifrane cedar forest", "Overnight: Fes (Breakfast)"],
        stopDetails: [
          { title: "Overnight: Fes", time: "Afternoon & evening free", desc: "A shorter driving day into Fes, Morocco's cultural and spiritual capital. Free to settle in before the guided day ahead." },
        ] },
      { day: 5, title: "Guided day in Fes → tour ends", desc: "An official local guide leads the medina of Fes el-Bali — the Royal Palace gates, the Chouara Tannery, Al Quaraouiyine University and the souks. The tour ends with transfer to your Fes hotel or the airport.", stops: ["Fes el-Bali medina", "Chouara Tannery", "Al Quaraouiyine University", "End: Fes"],
        stopDetails: [
          { title: "Fes el-Bali medina", desc: "An official local guide leads the medina — the Royal Palace gates, the Chouara Tannery, Al Quaraouiyine University and the souks." },
          { title: "End: Fes", desc: "The tour ends with transfer to your Fes hotel or the airport." },
        ] },
    ],
    included: ["Private air-conditioned vehicle for the full route", "Professional English-speaking driver", "Fuel", "Accommodation for four nights, according to the selected package", "Official local guide for the Fes medina day", "Hotel pick-up in Tangier and drop-off in Fes"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Tips and personal expenses"],
    faq: [
      { question: "Why travel from Tangier to Fes through the north instead of the desert route?", answer: "This itinerary is built around the Rif and northern Morocco rather than the Sahara — Chefchaouen, Tétouan and Akchour, then the Middle Atlas cedar forests. If you want the Sahara as well, our Fes-based desert routes pick up from where this one finishes." },
      { question: "Does this tour finish in Fes?", answer: "Yes, it's a one-way private route ending in Fes. Onward travel — south to Merzouga, or elsewhere — can be discussed as a separate leg once you're there." },
      { question: "Is two nights enough in Chefchaouen?", answer: "It gives a full day for Akchour without rushing, plus the evening to walk the medina — more time than a one-night stop allows. Groups who want longer in the north can ask about extending it." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
  },
  {
    id: "marrakech-essaouira-2-day",
    name: "2-Day Marrakech to Essaouira: Atlantic Coast Escape",
    duration: "2 Days / 1 Night",
    category: "Coastal Escape",
    highlights: ["Three-hour private transfer to the Atlantic coast", "Essaouira's UNESCO-listed medina", "Sqala du Port ramparts and the fishing harbour", "A genuine change of pace from Marrakech", "Round trip back to Marrakech"],
    price: "300",
    pricingTiers: { 1: 425, 2: 300, 3: 285, 4: 270, 5: 255 },
    quoteOnly: false,
    image: "/images/catalog/essaouira-sqala-du-port-atlantic.webp",
    description: "A short private escape from Marrakech to Essaouira, the windswept Atlantic port the Moroccan National Tourist Office lists among the country's classic coastal towns. Three hours from the Red City, Essaouira trades souks and heat for sea air, a UNESCO-listed medina of blue-shuttered lanes, and the Sqala du Port ramparts facing the swell. This is a coast-and-culture pairing rather than a desert route — the shortest way to see a genuinely different side of Morocco from Marrakech.",
    routeIds: ["marrakech", "essaouira"],
    routeCaption: "Marrakech → Essaouira → Marrakech. A short private escape to the Atlantic coast, three hours from the Red City.",
    itineraryDays: [
      { day: 1, title: "Marrakech → Essaouira", desc: "Leave Marrakech in the morning for the three-hour drive to the coast. The afternoon is free to walk the medina, the Sqala du Port ramparts and the fishing harbour, or simply watch the Atlantic from a port-side terrace.", stops: ["Marrakech", "Essaouira medina", "Sqala du Port", "Overnight: Essaouira (Breakfast)"],
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "The three-hour drive to the coast." },
          { title: "Essaouira medina & Sqala du Port", time: "Afternoon free", desc: "Walk the medina, the Sqala du Port ramparts and the fishing harbour, or simply watch the Atlantic from a port-side terrace." },
        ] },
      { day: 2, title: "Essaouira → Marrakech", desc: "A free morning in Essaouira — the port, the beach, or the ramparts in the morning light — before the drive back to Marrakech, arriving early afternoon.", stops: ["Essaouira port", "Return to Marrakech", "End: Marrakech"],
        stopDetails: [
          { title: "Essaouira — free morning", time: "Morning", desc: "The port, the beach, or the ramparts in the morning light." },
          { title: "Return to Marrakech", time: "Early afternoon", desc: "The drive back to Marrakech." },
        ] },
    ],
    included: ["Private air-conditioned vehicle for the full route", "Professional English-speaking driver", "Fuel", "One night's accommodation in Essaouira, according to the selected package", "Hotel pick-up and drop-off in Marrakech"],
    excluded: ["International flights", "Lunches and drinks", "Kitesurfing, surfing or other water-sport lessons (available locally, not included)", "Monument and museum entrance fees", "Tips and personal expenses"],
    faq: [
      { question: "Is this tour part of a Sahara itinerary?", answer: "No — this is a coastal route only, with no desert leg. Travelers who want both the coast and the Sahara in one trip should look at our 8-day Marrakech, Essaouira, Agadir & Sahara journey instead." },
      { question: "Is one night enough in Essaouira?", answer: "It's a genuine but compact escape — enough for the medina, the ramparts and the port. If you'd rather have a full free day on the coast, ask us about extending to three days." },
      { question: "How long is the drive?", answer: "About three hours each way on a paved road, with a stop possible along the way if you'd like one." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The drive between Marrakech and Essaouira is about three hours each way on a paved road, with a stop possible along the way if you'd like one.",
    ],
  },
  {
    id: "14-day-grand-morocco-journey",
    name: "14-Day Grand Morocco: Imperial Cities, Atlantic Coast, Sahara & the North",
    duration: "14 Days / 13 Nights",
    category: "Grand Journey",
    highlights: ["Marrakech, the Atlantic coast, the south, the Sahara, the imperial cities and the north in one private route", "Two full nights at Erg Chebbi, including a full desert day", "Aït Ben Haddou, Dades Valley and Todra Gorge", "Fes el-Bali with an official local guide", "Chefchaouen and a finish in Casablanca"],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/curated/panoramic-view-chefchaouen-rif-mountains.webp",
    description: "The complete private Morocco circuit for travelers with two weeks to give it: Marrakech, the Atlantic coast at Essaouira and Agadir, the southern kasbah road through Ouarzazate and Aït Ben Haddou, the Dades and Todra valleys, two full nights at the Erg Chebbi dunes, the imperial cities of Fes and Meknès, the Rif town of Chefchaouen, and a finish in Casablanca. Fourteen days is long enough to cover the country's major regions without turning every day into a transfer — every leg of this route already exists as one of our shorter itineraries, joined into a single journey. Because a route this long varies enormously by pace, season and accommodation choice, it is quoted individually rather than sold at a fixed per-person price.",
    routeIds: ["marrakech", "essaouira", "agadir", "ouarzazate", "ait-ben-haddou", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi", "ifrane", "fes", "meknes", "chefchaouen", "rabat", "casablanca"],
    routeCaption: "Marrakech → Essaouira → Agadir → Ouarzazate & Aït Ben Haddou → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → Ifrane → Fes & Meknès → Chefchaouen → Rabat → Casablanca.",
    itineraryDays: [
      { day: 1, title: "Arrival in Marrakech", desc: "Settle in and take a first, unhurried walk through the medina and Jemaa el-Fna in the evening.", stops: ["Overnight: Marrakech (Breakfast)"] },
      { day: 2, title: "Marrakech → Essaouira", desc: "Drive three hours to the Atlantic coast. The afternoon is free for Essaouira's UNESCO-listed medina and the Sqala du Port ramparts.", stops: ["Essaouira medina", "Overnight: Essaouira (Breakfast)"] },
      { day: 3, title: "Essaouira → Agadir", desc: "Continue down the coast to Agadir, Morocco's purpose-built beach resort, with time for the promenade or the Kasbah Oufella at sunset.", stops: ["Agadir beach", "Overnight: Agadir (Breakfast)"] },
      { day: 4, title: "Agadir → Ouarzazate", desc: "Head inland toward Ouarzazate, gateway to the pre-Sahara, through the changing landscape of southern Morocco.", stops: ["Ouarzazate area", "Overnight: Ouarzazate (Breakfast)"] },
      { day: 5, title: "Ouarzazate → Aït Ben Haddou → Dades Valley", desc: "Visit the UNESCO-listed ksar of Aït Ben Haddou before continuing to the Dades Valley for the night.", stops: ["Aït Ben Haddou (UNESCO)", "Overnight: Dades Valley (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Aït Ben Haddou (UNESCO)", desc: "Visit the UNESCO-listed ksar." },
          { title: "Overnight: Dades Valley", desc: "Continue to the Dades Valley for the night." },
        ] },
      { day: 6, title: "Dades Valley → Todra Gorge → Merzouga", desc: "Drive through Todra Gorge before reaching Merzouga in the late afternoon for a sunset camel trek into Erg Chebbi and the first night at the desert camp.", stops: ["Todra Gorge", "Sunset camel trek", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Todra Gorge", desc: "Drive through Todra Gorge." },
          { title: "Sunset camel trek — Erg Chebbi", time: "Late afternoon / sunset", desc: "Reach Merzouga for a sunset camel trek into Erg Chebbi and the first night at the desert camp." },
        ] },
      { day: 7, title: "A full day at Erg Chebbi", desc: "Sunrise over the dunes, then a full day around Merzouga rather than a rushed departure — time with the desert communities, and the dunes again in the cooler late afternoon. Second night at the camp.", stops: ["Sunrise over the dunes", "Merzouga", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Sunrise over the dunes", time: "Sunrise", desc: "A full day around Merzouga rather than a rushed departure — time with the desert communities." },
          { title: "Dunes — late afternoon", time: "Cooler late afternoon", desc: "The dunes again in the cooler late afternoon. Second night at the camp." },
        ] },
      { day: 8, title: "Merzouga → Ziz Valley → Ifrane → Fes", desc: "Head north through the Ziz Valley's palm oases and the Middle Atlas cedar forests around Ifrane, arriving in Fes by evening.", stops: ["Ziz Valley", "Ifrane", "Overnight: Fes (Breakfast)"] },
      { day: 9, title: "Guided day in Fes", desc: "An official local guide leads Fes el-Bali — the Royal Palace gates, the Chouara Tannery, Al Quaraouiyine University and the souks.", stops: ["Fes el-Bali medina", "Chouara Tannery", "Overnight: Fes (Breakfast)"] },
      { day: 10, title: "Fes → Meknès → Chefchaouen", desc: "A stop in Meknès, one of Morocco's historic imperial cities, on the way north to the blue-washed lanes of Chefchaouen.", stops: ["Meknès", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 11, title: "Chefchaouen", desc: "A full day in and around the blue city — the medina, Plaza Uta el-Hammam, and the viewpoint above town — at a deliberately slower pace after nine days on the road.", stops: ["Chefchaouen medina", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 12, title: "Chefchaouen → Rabat", desc: "Head south to Rabat, Morocco's capital, for the Kasbah of the Udayas and the Hassan Tower.", stops: ["Rabat", "Overnight: Rabat (Breakfast)"] },
      { day: 13, title: "Rabat → Casablanca", desc: "A short final drive to Casablanca, with time for the Hassan II Mosque on the Atlantic and the art-deco streets of the city centre.", stops: ["Hassan II Mosque", "Overnight: Casablanca (Breakfast)"] },
      { day: 14, title: "Departure from Casablanca", desc: "Transfer to Casablanca airport, or onward as agreed in your confirmed itinerary.", stops: ["End: Casablanca"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "Accommodation for 13 nights, according to the selected package, including two nights at a desert camp near Merzouga", "Official local guide for the Fes medina day", "The desert experience at Erg Chebbi — sunset camel trek — when included in the confirmed itinerary", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Optional activities such as 4x4 excursions, quad biking or a hot air balloon flight", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Why is this tour quote-only rather than a fixed price?", answer: "A fourteen-day private route varies a great deal by season, pace and the accommodation standard you choose, in a way a single headline price can't represent honestly. We confirm the real figure once we know your dates, party size and preferences." },
      { question: "Is fourteen days too long, or too much driving?", answer: "It's built from the same legs as our shorter tours, joined together rather than compressed — two full nights at the dunes instead of one, and multi-night stops in Fes and Chefchaouen so it isn't a different city every day. If two weeks is more than you want, ask us about the 7-day or 10-day versions of this same route." },
      { question: "Can the route be shortened or reordered?", answer: "Yes. This itinerary is a starting point — cities and regions can be added, dropped or reordered once we know what matters most to you and how many days you actually have." },
      { question: "Does the desert portion include two nights?", answer: "Yes, this itinerary gives Merzouga a full day rather than a sunset-and-leave visit — arrival with a camel trek on day one, then a complete day around Erg Chebbi before continuing north." },
      { question: "Can I book now and pay later?", answer: "Request the itinerary first. We confirm the route, inclusions and applicable payment terms before any payment is made." },
    ],
    practicalInfo: [
      "This fourteen-day route is built from the same legs as the shorter tours joined together rather than compressed — two full nights at Erg Chebbi instead of one, and multi-night stops in Fes and Chefchaouen, so it isn't a different city every day.",
    ],
  },
  // ── Premium Long-Duration Collection (10/12/15 days) ──────────────────────────
  // Three original products, market-researched against generic Morocco tour
  // route patterns (no operator text, photography or itinerary wording reused).
  // Each is deliberately differentiated from honeymoon-morocco (10d, couples-only,
  // Marrakech loop) and 14-day-grand-morocco-journey (14d, Marrakech-to-Casablanca,
  // single desert region) — see each tour's own FAQ for the explicit distinction.
  {
    id: "10-day-morocco-highlights-sahara",
    name: "10 Days Morocco Highlights & Sahara Adventure",
    duration: "10 Days / 9 Nights",
    category: "Grand Journey",
    highlights: ["Casablanca's Hassan II Mosque and Rabat's Hassan Tower", "Chefchaouen, the blue city", "Fes el-Bali with an official local guide", "Two full nights at a luxury desert camp near Merzouga", "Todra Gorge and the Dades Valley", "Aït Ben Haddou (UNESCO) and the Tizi n'Tichka Pass", "Finishes in Marrakech"],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/dest/merzouga.webp",
    description: "A private ten-day crossing of Morocco's best-known regions, for travelers who want the country's highlights without a honeymoon theme or a two-week commitment: the Atlantic coast at Casablanca and Rabat, the blue city of Chefchaouen, the imperial city of Fes, two full nights at a desert camp near Merzouga, the Dades Valley and Todra Gorge, the UNESCO ksar of Aït Ben Haddou, and a finish in Marrakech. Built as the shorter sibling of our longer grand journeys — every leg already exists as part of a longer or shorter itinerary, joined into a route sized for ten days.",
    routeIds: ["casablanca", "rabat", "chefchaouen", "fes", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "ouarzazate", "marrakech"],
    routeCaption: "Casablanca → Rabat → Chefchaouen → Fes → Merzouga & Erg Chebbi → Todra Gorge → Dades Valley → Aït Ben Haddou → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Arrival in Casablanca", desc: "Your private driver meets you at Casablanca airport for the transfer into the city. Depending on your arrival time, visit the Hassan II Mosque — one of the largest mosques in the world, built on a platform over the Atlantic — before settling in for the night.", stops: ["Airport pick-up", "Hassan II Mosque", "Overnight: Casablanca (Breakfast)"],
        stopDetails: [
          { title: "Private airport transfer", desc: "Your driver meets you at Casablanca airport for the transfer into the city." },
          { title: "Hassan II Mosque", desc: "One of the largest mosques in the world, built on a platform over the Atlantic." },
        ] },
      { day: 2, title: "Casablanca → Rabat → Chefchaouen", desc: "Head north to Rabat for a stop at the Hassan Tower and the cliff-top Kasbah of the Oudayas, then continue into the Rif Mountains. By late afternoon the blue lanes of Chefchaouen's medina come into view.", stops: ["Hassan Tower, Rabat", "Kasbah of the Oudayas", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 3, title: "A full day in Chefchaouen", desc: "A full day to wander Chefchaouen at an easy pace — the blue-washed lanes of the medina, the kasbah museum, Plaza Uta el-Hammam, and the hillside viewpoint above town.", stops: ["Chefchaouen medina", "Plaza Uta el-Hammam", "Hillside viewpoint", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 4, title: "Chefchaouen → Fes", desc: "South across the Rif foothills to the Roman ruins of Volubilis, Morocco's best-preserved archaeological site, then on to the imperial city of Meknès for a short stop before arriving in Fes by early evening.", stops: ["Volubilis Roman ruins", "Meknès", "Overnight: Fes (Breakfast)"] },
      { day: 5, title: "Guided day in Fes", desc: "An official local guide leads you through Fes el-Bali, the world's largest car-free urban zone — the Royal Palace gates, the Chouara Tannery's dye pits seen from the terraces above, Al Quaraouiyine, and the medina's souks.", stops: ["Fes el-Bali medina", "Chouara Tannery", "Overnight: Fes (Breakfast)"] },
      { day: 6, title: "Fes → Merzouga — sunset camel trek", desc: "The longest drive of the trip, and one of its most scenic — south through the cedar forests of Ifrane and the Middle Atlas, down into the Ziz Valley's palm oases, and on to Merzouga as the dunes of Erg Chebbi rise on the horizon. Transfer by 4x4 to your luxury desert camp in time for a sunset camel trek into the dunes.", stops: ["Ifrane & the Middle Atlas", "Ziz Valley", "Sunset camel trek", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Ifrane & the Middle Atlas", desc: "South through the cedar forests of Ifrane and the Middle Atlas." },
          { title: "Ziz Valley", desc: "Down into the Ziz Valley's palm oases, following the river south toward the desert." },
          { title: "Sunset camel trek — Erg Chebbi", time: "Late afternoon", desc: "Transfer by 4x4 to your luxury desert camp in time for a sunset camel trek into the dunes." },
        ] },
      { day: 7, title: "A full day at Erg Chebbi", desc: "Wake before dawn for sunrise over the dunes, then spend the day around Merzouga rather than rushing straight back out — a 4x4 excursion into the wider desert, time with the camp's Berber hosts, and the dunes again in the cooler late afternoon before a second night under the stars.", stops: ["Sunrise over the dunes", "4x4 desert excursion", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"] },
      { day: 8, title: "Merzouga → Todra Gorge → Dades Valley", desc: "West through Tinghir to Todra Gorge, where the road narrows beneath 300-metre canyon walls, before continuing to the Dades Valley for the night, amid red-rock formations and winding switchbacks known locally as the Valley of a Thousand Kasbahs.", stops: ["Todra Gorge", "Dades Valley viewpoints", "Overnight: Dades Valley (Dinner & Breakfast)"] },
      { day: 9, title: "Dades Valley → Aït Ben Haddou → Marrakech", desc: "Continue through Ouarzazate, Morocco's former film-industry hub, to the UNESCO-listed ksar of Aït Ben Haddou — its fortified earthen towers have featured in more productions than almost any other location in the country. From there, cross the High Atlas over the Tizi n'Tichka Pass, the highest road pass in North Africa, and descend into Marrakech by evening.", stops: ["Ouarzazate", "Aït Ben Haddou (UNESCO)", "Tizi n'Tichka Pass", "Overnight: Marrakech (Breakfast)"] },
      { day: 10, title: "Marrakech & departure", desc: "Depending on your flight time, enjoy a final morning in the Red City — perhaps the cobalt-blue Majorelle Garden, Bahia Palace, or a last walk through the souks — before your private transfer to Marrakech airport, or onward as agreed in your confirmed itinerary.", stops: ["Majorelle Garden (optional)", "Bahia Palace (optional)", "End: Marrakech"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route", "Accommodation for 9 nights, including two nights at a desert camp near Merzouga", "Official local guide for the Fes medina day", "The desert experience at Erg Chebbi — sunset camel trek — when included in the confirmed itinerary", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Optional activities such as 4x4 excursions, quad biking or a hot air balloon flight", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Why is this tour quote-only rather than a fixed price?", answer: "A ten-day private route varies by season, pace and the accommodation standard you choose, in a way a single headline price can't represent honestly. We confirm the real figure once we know your dates, party size and preferences." },
      { question: "Is ten days enough to see Morocco's highlights?", answer: "Yes — this route covers the country's best-known regions, the north, the imperial cities, the Sahara and Marrakech, without turning every day into a transfer, including two full nights at the desert camp rather than one. If you have more time, ask us about the 12-day or 15-day versions of a similar route." },
      { question: "How is this different from the 14-day Grand Morocco tour?", answer: "This route is sized for ten days rather than fourteen, skips the Atlantic-coast leg to Essaouira and Agadir, and finishes in Marrakech rather than looping back to Casablanca — a shorter, more direct version for travelers who want the highlights without two weeks to spare." },
      { question: "Can the route be shortened or reordered?", answer: "Yes. This itinerary is a starting point — cities and regions can be added, dropped or reordered once we know what matters most to you and how many days you actually have." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights; summer is hot inland, and winter nights in the desert are cold, so warm layers matter even in a heated tent.",
    ],
    gallery: [
      { src: "/images/curated/hassan-ii-mosque-minaret-casablanca.webp", caption: "The minaret of the Hassan II Mosque rises above Casablanca." },
      { src: "/images/curated/hassan-tower-mohammed-v-mausoleum-rabat.webp", caption: "Hassan Tower and the Mohammed V Mausoleum in Rabat." },
      { src: "/images/curated/blue-stairway-craft-shops-chefchaouen.webp", caption: "A blue stairway between craft shops in Chefchaouen." },
      { src: "/images/stock/fes-medina-rug-display-morocco.webp", caption: "Hand-woven rugs on display in the Fes medina.", width: 1600, height: 1063 },
      { src: "/images/tours/camel-trek-sunset-erg-chebbi.webp", caption: "A sunset camel trek across the dunes of Erg Chebbi." },
      { src: "/images/curated/todra-gorge-river-canyon-high-atlas.webp", caption: "The canyon walls of Todra Gorge in the High Atlas." },
      { src: "/images/library/dades-valley-village-atlas-morocco-mga-036.jpg", caption: "A kasbah village in the Dades Valley." },
      { src: "/images/curated/ait-ben-haddou-footbridge-ounila-river.webp", caption: "The footbridge across the Ounila River to Aït Ben Haddou." },
      { src: "/images/catalog/menara-gardens-pavilion-marrakech.webp", caption: "The Menara pavilion reflected in its basin, Marrakech." },
    ],
  },
  {
    id: "12-day-northern-morocco-imperial-cities-sahara",
    name: "12 Days Northern Morocco, Imperial Cities & Sahara",
    duration: "12 Days / 11 Nights",
    category: "Grand Journey",
    highlights: ["Tangier, where Africa meets Europe", "Two full days in Chefchaouen, the blue city", "Fes el-Bali with an official local guide", "Two full nights at a luxury desert camp near Merzouga", "Todra Gorge and the Dades Valley", "Aït Ben Haddou (UNESCO) and the Tizi n'Tichka Pass", "A day in the Atlas Mountains at Imlil", "Finishes in Marrakech"],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/stock/ait-ben-haddou-ksar-palm-oasis-morocco.webp",
    description: "A private twelve-day journey that starts where most Morocco itineraries don't: Tangier, at the meeting point of the Mediterranean, the Atlantic and two continents. From there south through the Rif to Chefchaouen with a genuine two-night stay, the imperial city of Fes, two full nights at a desert camp near Merzouga, the Dades Valley and Todra Gorge, Aït Ben Haddou, and a day in the High Atlas foothills at Imlil before finishing in Marrakech. No existing shorter tour from Tangier reaches the Sahara or Marrakech — this is genuinely new ground, not a repeated route at a different length.",
    routeIds: ["tangier", "chefchaouen", "fes", "merzouga", "erg-chebbi", "todra-gorge", "dades-valley", "ait-ben-haddou", "ouarzazate", "imlil", "marrakech"],
    routeCaption: "Tangier → Chefchaouen → Fes → Merzouga & Erg Chebbi → Todra Gorge → Dades Valley → Aït Ben Haddou → Marrakech → Imlil & the Atlas Mountains.",
    itineraryDays: [
      { day: 1, title: "Arrival in Tangier", desc: "Your private driver meets you at Tangier airport or the ferry port. See the city where Africa meets Europe across the Strait of Gibraltar — the Kasbah, the old medina, and a viewpoint over the strait — before settling in for the night.", stops: ["Airport/port pick-up", "Tangier Kasbah", "Strait of Gibraltar viewpoint", "Overnight: Tangier (Breakfast)"] },
      { day: 2, title: "Tangier → Chefchaouen", desc: "A short, scenic drive south into the Rif Mountains. The blue-washed lanes of Chefchaouen's medina appear by early afternoon, leaving time to settle in and explore before dinner.", stops: ["Rif Mountains", "Chefchaouen medina (afternoon)", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 3, title: "A full day in Chefchaouen", desc: "A full day at a deliberately slower pace — the medina's blue stairways and craft shops, Plaza Uta el-Hammam, the kasbah museum, and the hillside viewpoint above town.", stops: ["Chefchaouen medina", "Plaza Uta el-Hammam", "Hillside viewpoint", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 4, title: "Chefchaouen → Fes", desc: "South through the Rif foothills to the Roman ruins of Volubilis, then the imperial city of Meknès for a stop at its monumental Bab Mansour gate, before arriving in Fes by evening.", stops: ["Volubilis Roman ruins", "Meknès — Bab Mansour", "Overnight: Fes (Breakfast)"] },
      { day: 5, title: "Guided day in Fes", desc: "An official local guide leads a full day through Fes el-Bali — the Royal Palace gates, the Chouara Tannery, Al Quaraouiyine, and the souks of the world's largest car-free urban zone.", stops: ["Fes el-Bali medina", "Chouara Tannery", "Overnight: Fes (Breakfast)"] },
      { day: 6, title: "Fes → Merzouga — sunset camel trek", desc: "South through the cedar forests around Ifrane, Morocco's 'Little Switzerland', with a real chance of spotting Barbary macaques in the trees, then down through Azrou, Midelt and the Ziz Valley's palm oases to Merzouga. Transfer by 4x4 to your luxury desert camp for a sunset camel trek into the dunes of Erg Chebbi.", stops: ["Ifrane cedar forest", "Ziz Valley", "Sunset camel trek", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"] },
      { day: 7, title: "A full day at Erg Chebbi", desc: "Sunrise over the dunes, then a full day around Merzouga instead of a rushed departure — a 4x4 excursion across the wider desert, time with the camp's Berber hosts, and the dunes again in the cooler late afternoon before a second night under the stars.", stops: ["Sunrise over the dunes", "4x4 desert excursion", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"] },
      { day: 8, title: "Merzouga → Todra Gorge → Dades Valley", desc: "West through Tinghir to Todra Gorge, where the road narrows beneath 300-metre canyon walls, then on to the Dades Valley for the night, through a landscape of red-rock formations and kasbah villages known as the Valley of a Thousand Kasbahs.", stops: ["Todra Gorge", "Dades Valley viewpoints", "Overnight: Dades Valley (Dinner & Breakfast)"] },
      { day: 9, title: "Dades Valley → Aït Ben Haddou → Marrakech", desc: "Continue through Ouarzazate to the UNESCO-listed ksar of Aït Ben Haddou, then cross the High Atlas over the Tizi n'Tichka Pass into Marrakech.", stops: ["Ouarzazate", "Aït Ben Haddou (UNESCO)", "Tizi n'Tichka Pass", "Overnight: Marrakech (Breakfast)"] },
      { day: 10, title: "A full day in Marrakech", desc: "A full day in the Red City — the cobalt-blue Majorelle Garden, the carved stucco of Bahia Palace, and the medina's souks around Jemaa el-Fna.", stops: ["Majorelle Garden", "Bahia Palace", "Medina & souks", "Overnight: Marrakech (Breakfast)"] },
      { day: 11, title: "Day trip — Atlas Mountains & Imlil", desc: "A day away from the city into the High Atlas foothills — the Berber village of Imlil, trailhead for Mount Toubkal, North Africa's highest peak. A gentle walk through walnut groves and terraced villages, lunch with mountain views, and back to Marrakech by evening.", stops: ["Imlil village", "High Atlas foothills walk", "Overnight: Marrakech (Breakfast)"] },
      { day: 12, title: "Departure from Marrakech", desc: "Transfer to Marrakech airport, or onward as agreed in your confirmed itinerary.", stops: ["End: Marrakech"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route", "Accommodation for 11 nights, including two nights at a desert camp near Merzouga", "Official local guide for the Fes medina day", "The desert experience at Erg Chebbi — sunset camel trek — when included in the confirmed itinerary", "The Atlas Mountains day trip to Imlil", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Optional activities such as 4x4 excursions, quad biking or a hot air balloon flight", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Why start in Tangier instead of Marrakech or Casablanca?", answer: "Tangier puts the Rif Mountains and Chefchaouen at the very start of the trip rather than the end, and lets you see the Strait of Gibraltar and the meeting point of two continents before heading south — a genuinely different first impression of Morocco from the usual Marrakech or Casablanca start." },
      { question: "Does the Imlil day include climbing Mount Toubkal?", answer: "No — Toubkal's summit is a technical, multi-day trek on its own. This is a gentle day walk through the walnut groves and terraced villages around Imlil, with mountain views and a look at the start of the Toubkal trail, not a summit attempt." },
      { question: "Why is this tour quote-only rather than a fixed price?", answer: "A twelve-day private route varies by season, pace and the accommodation standard you choose, in a way a single headline price can't represent honestly. We confirm the real figure once we know your dates, party size and preferences." },
      { question: "Can the route be shortened or reordered?", answer: "Yes. This itinerary is a starting point — cities and regions can be added, dropped or reordered once we know what matters most to you and how many days you actually have." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal; the Imlil day involves walking at moderate elevation, so comfortable walking shoes are worth packing.",
    ],
    gallery: [
      {
        src: "/images/stock/tangier-medina-rooftops-clocktower-morocco.webp",
        caption: "Rooftops and a clock tower in Tangier, where Africa meets Europe.",
        width: 1400, height: 2098,
        credit: { photographer: "Aabouden Yassir", source: "Pexels", sourceUrl: "https://www.pexels.com/photo/scenic-view-of-tangier-rooftops-with-clock-tower-39536307/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
      },
      { src: "/images/curated/handmade-baskets-blue-city-chefchaouen.webp", caption: "Handwoven baskets outside a blue shopfront in Chefchaouen." },
      { src: "/images/curated/tannery-workers-dyeing-pits-fes.webp", caption: "Workers among the dye pits of the Fes tannery." },
      { src: "/images/tours/couple-sunset-erg-chebbi.webp", caption: "Watching the sunset from the dunes of Erg Chebbi." },
      { src: "/images/curated/cascading-waterfall-todra-gorge.webp", caption: "A cascade beneath the orange cliffs of Todra Gorge." },
      { src: "/images/library/dades-valley-oasis-overlook-morocco-mga-040.jpg", caption: "A viewpoint over the Dades Valley." },
      { src: "/images/curated/ait-ben-haddou-bridge-town-unesco-morocco.webp", caption: "The ksar towers of Aït Ben Haddou seen from above." },
      { src: "/images/curated/marrakech-medina-street-life-locals-morocco.webp", caption: "Street life in the narrow alleys of the Marrakech medina." },
      {
        src: "/images/stock/imlil-atlas-mountains-valley-morocco.webp",
        caption: "The High Atlas valley around Imlil, gateway to Mount Toubkal.",
        width: 1600, height: 2133,
        credit: { photographer: "Rachid Elmansouri", source: "Pexels", sourceUrl: "https://www.pexels.com/photo/stunning-valley-landscape-in-imlil-morocco-29601658/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
      },
    ],
  },
  {
    id: "15-day-ultimate-morocco-grand-adventure",
    name: "15 Days The Ultimate Morocco Grand Adventure",
    duration: "15 Days / 14 Nights",
    category: "Grand Journey",
    highlights: ["Tangier, where Africa meets Europe", "Two full days in Chefchaouen, the blue city", "Fes el-Bali with an official local guide", "Two desert regions: Erg Chebbi at Merzouga and Erg Chigaga near M'Hamid", "The pre-Saharan corridor through Rissani, Alnif and Tazzarine", "Aït Ben Haddou (UNESCO) and the Tizi n'Tichka Pass", "A full day on the Atlantic coast at Essaouira"],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/stock/mhamid-erg-chigaga-desert-camp-morocco.webp",
    description: "Our longest and most complete private route: fifteen days from Tangier in the north to Essaouira on the Atlantic coast, taking in two entirely different Sahara desert regions along the way. Where our 14-day Grand Morocco tour covers one desert region and the Atlantic coast near Agadir, this route visits both Erg Chebbi at Merzouga and the wilder, more remote dunes of Erg Chigaga near M'Hamid — a genuine double-desert itinerary most Morocco trips never attempt — plus the north, the imperial cities, Aït Ben Haddou, Marrakech and a full, unhurried day in Essaouira.",
    routeIds: ["tangier", "chefchaouen", "fes", "merzouga", "erg-chebbi", "zagora", "ouarzazate", "ait-ben-haddou", "marrakech", "essaouira"],
    routeCaption: "Tangier → Chefchaouen → Fes → Merzouga & Erg Chebbi → Zagora & Erg Chigaga → Ouarzazate → Aït Ben Haddou → Marrakech → Essaouira.",
    itineraryDays: [
      { day: 1, title: "Arrival in Tangier", desc: "Your private driver meets you at Tangier airport or the ferry port. See where Africa meets Europe across the Strait of Gibraltar — the Kasbah, the old medina, and a viewpoint over the strait — before settling in for the night.", stops: ["Airport/port pick-up", "Tangier Kasbah", "Strait of Gibraltar viewpoint", "Overnight: Tangier (Breakfast)"] },
      { day: 2, title: "Tangier → Chefchaouen", desc: "South into the Rif Mountains. Chefchaouen's blue-washed medina appears by early afternoon, leaving the rest of the day free to explore.", stops: ["Rif Mountains", "Chefchaouen medina (afternoon)", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 3, title: "A full day in Chefchaouen", desc: "A full day at an easy pace — the medina's blue stairways, Plaza Uta el-Hammam, the kasbah museum, and the hillside viewpoint above town.", stops: ["Chefchaouen medina", "Plaza Uta el-Hammam", "Hillside viewpoint", "Overnight: Chefchaouen (Breakfast)"] },
      { day: 4, title: "Chefchaouen → Fes", desc: "South through the Rif foothills to the Roman ruins of Volubilis, then Meknès, before arriving in Fes by evening.", stops: ["Volubilis Roman ruins", "Meknès", "Overnight: Fes (Breakfast)"] },
      { day: 5, title: "Guided day in Fes", desc: "An official local guide leads a full day through Fes el-Bali — the Royal Palace gates, the Chouara Tannery, Al Quaraouiyine, and the souks.", stops: ["Fes el-Bali medina", "Chouara Tannery", "Overnight: Fes (Breakfast)"] },
      { day: 6, title: "Fes → Merzouga — sunset camel trek", desc: "South through the cedar forests of Ifrane and the Middle Atlas, down through Midelt and the Ziz Valley's palm oases to Merzouga. Transfer by 4x4 to your luxury desert camp for a sunset camel trek into the dunes of Erg Chebbi.", stops: ["Ifrane & the Middle Atlas", "Ziz Valley", "Sunset camel trek", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"] },
      { day: 7, title: "A full day at Erg Chebbi", desc: "Sunrise over the dunes, then a full day around Merzouga — a 4x4 excursion across the wider desert, time with the camp's Berber hosts, and the dunes again in the cooler late afternoon before a second night under the stars.", stops: ["Sunrise over the dunes", "4x4 desert excursion", "Overnight: Erg Chebbi desert camp (Dinner & Breakfast)"] },
      { day: 8, title: "Merzouga → Zagora — the pre-Saharan corridor", desc: "A long but rewarding paved-road crossing well south of the Atlas: through Rissani, where roadside workshops cut and polish the region's fossils, and the small desert towns of Alnif and Tazzarine, before reaching Zagora and the palm-lined Draa Valley by evening. This is the one long transfer day of the whole trip — the reward is a second, quieter desert region most Morocco itineraries never reach.", stops: ["Rissani fossil workshops", "Alnif & Tazzarine", "Overnight: Zagora / Draa Valley (Dinner & Breakfast)"],
        stopDetails: [
          { title: "Rissani fossil workshops", desc: "Roadside workshops where craftsmen cut and polish fossils and minerals from the surrounding desert." },
          { title: "Alnif & Tazzarine", desc: "Small desert towns along the pre-Saharan corridor, well south of the Atlas Mountains — the whole drive is on a paved road." },
          { title: "Overnight: Zagora / Draa Valley", desc: "Arrive in Zagora and the palm-lined Draa Valley by evening." },
        ] },
      { day: 9, title: "Zagora → M'Hamid → Erg Chigaga", desc: "A paved road south to M'Hamid, the last village before the open desert — then a 4x4 transfer across the sand track into Erg Chigaga, a wilder and more remote dune field than Erg Chebbi, with some of the tallest dunes in Morocco. A second sunset camel trek, and a night at a private luxury desert camp.", stops: ["M'Hamid (paved road ends)", "4x4 transfer into the dunes", "Sunset camel trek — Erg Chigaga", "Overnight: Erg Chigaga desert camp (Dinner & Breakfast)"],
        stopDetails: [
          { title: "M'Hamid", desc: "The last village before the open desert — the paved road ends here." },
          { title: "4x4 transfer into the dunes", desc: "A 4x4 transfer across the sand track into Erg Chigaga, a wilder and more remote dune field than Erg Chebbi." },
          { title: "Sunset camel trek — Erg Chigaga", time: "Sunset", desc: "A second sunset camel trek, among some of the tallest dunes in Morocco." },
        ] },
      { day: 10, title: "Erg Chigaga → Ouarzazate", desc: "Wake for sunrise over the Erg Chigaga dunes — quieter and further from any town than the sunrise at Erg Chebbi — before the 4x4 transfer back to M'Hamid and the paved drive north through Zagora and the Draa Valley to Ouarzazate.", stops: ["Sunrise over the dunes — Erg Chigaga", "4x4 transfer to M'Hamid", "Draa Valley", "Overnight: Ouarzazate (Breakfast)"] },
      { day: 11, title: "Ouarzazate → Aït Ben Haddou → Marrakech", desc: "A visit to the UNESCO-listed ksar of Aït Ben Haddou — its fortified earthen towers have featured in more film and television productions than almost any other location in Morocco — then the crossing of the High Atlas over the Tizi n'Tichka Pass, the highest road pass in North Africa, into Marrakech.", stops: ["Aït Ben Haddou (UNESCO)", "Tizi n'Tichka Pass", "Overnight: Marrakech (Breakfast)"] },
      { day: 12, title: "A full day in Marrakech", desc: "A full day in the Red City — the cobalt-blue Majorelle Garden, the carved stucco of Bahia Palace, and the medina's souks around Jemaa el-Fna.", stops: ["Majorelle Garden", "Bahia Palace", "Medina & souks", "Overnight: Marrakech (Breakfast)"] },
      { day: 13, title: "Marrakech → Essaouira", desc: "A change of pace for the final stretch: west to the Atlantic coast. The afternoon is free for Essaouira's UNESCO-listed medina, the Sqala du Port ramparts, and the fishing harbour.", stops: ["Essaouira medina", "Sqala du Port", "Overnight: Essaouira (Breakfast)"] },
      { day: 14, title: "A full day in Essaouira", desc: "A full, unhurried day on the coast after thirteen days on the road — the medina's art galleries and spice shops, the long sweep of beach, or a visit to a women's argan oil cooperative just outside town.", stops: ["Essaouira medina & beach", "Argan oil cooperative (optional)", "Overnight: Essaouira (Breakfast)"] },
      { day: 15, title: "Essaouira → Marrakech, departure", desc: "The drive back to Marrakech for your onward flight, or transfer as agreed in your confirmed itinerary.", stops: ["End: Marrakech"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route", "Accommodation for 14 nights, including two nights at a desert camp near Merzouga (Erg Chebbi) and one night at a desert camp at Erg Chigaga", "Official local guide for the Fes medina day", "4x4 transfer between M'Hamid and the Erg Chigaga dunes", "The desert experience at both Erg Chebbi and Erg Chigaga — sunset camel trek at each — when included in the confirmed itinerary", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Monument and museum entrance fees", "Optional activities such as 4x4 excursions, quad biking or a hot air balloon flight", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Why visit two different desert regions?", answer: "Erg Chebbi at Merzouga and Erg Chigaga near M'Hamid are genuinely different experiences — Erg Chebbi is more easily reached and has the area's best-developed camp infrastructure, while Erg Chigaga is wilder, quieter and further from any town, with some of the tallest dunes in the south. Most Morocco itineraries only visit one; this is the one that visits both." },
      { question: "Is the drive from Merzouga to Zagora very long?", answer: "Yes — at roughly six to seven hours on a paved road, it's the one genuinely long transfer day of the trip. It follows the pre-Saharan corridor through Rissani, Alnif and Tazzarine, with real stops along the way, rather than a non-stop drive. If you'd rather avoid it, ask us about a version of this route that visits only one desert region." },
      { question: "What's the difference between the paved roads and the desert transfers?", answer: "Every leg between cities and towns — including the long Merzouga-to-Zagora crossing — is on a paved road in your private vehicle. Only the final stretch from M'Hamid into the Erg Chigaga dunes is a genuine 4x4 transfer across sand, not a paved road." },
      { question: "How is this different from the 14-day Grand Morocco tour?", answer: "The 14-day tour starts in Marrakech, visits one desert region, and finishes along the Atlantic coast near Agadir before ending in Casablanca. This route starts in Tangier, visits two desert regions — Erg Chebbi and Erg Chigaga — and finishes with a full day in Essaouira rather than a longer coastal stretch." },
      { question: "Can the route be shortened or reordered?", answer: "Yes. This itinerary is a starting point — cities and regions can be added, dropped or reordered once we know what matters most to you and how many days you actually have." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "Best travel season: spring (March–May) and autumn (September–November) are ideal, with warm days and comfortable desert nights.",
      "The drive from Merzouga to Zagora (via Rissani, Alnif and Tazzarine) is around six to seven hours on a paved road — the longest single drive in this itinerary. The final approach to the Erg Chigaga camp from M'Hamid is by 4x4 across sand, not a paved road.",
    ],
    gallery: [
      {
        src: "/images/stock/tangier-medina-whitewashed-rooftops-morocco.webp",
        caption: "Whitewashed rooftops in the Tangier medina.",
        width: 1920, height: 2880,
        credit: { photographer: "بشرى (Bxsra)", source: "Pexels", sourceUrl: "https://www.pexels.com/photo/rooftop-view-of-whitewashed-houses-in-tangier-37574726/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
      },
      { src: "/images/curated/couple-blue-steps-chefchaouen-medina.webp", caption: "Blue steps in the Chefchaouen medina." },
      { src: "/images/curated/leather-tanning-vats-fes-medina.webp", caption: "The dye vats of the Fes tannery, seen from above." },
      { src: "/images/tours/dune-walk-erg-chebbi.webp", caption: "Walking the rippled dunes of Erg Chebbi at golden hour." },
      { src: "/images/stock/draa-valley-oasis-kasbah-village.webp", caption: "A date-palm oasis and kasbah village in the Draa Valley, on the road to Zagora." },
      {
        src: "/images/stock/ouarzazate-taourirt-kasbah-morocco.webp",
        caption: "The mud-brick walls of Kasbah Taourirt in Ouarzazate.",
        width: 1920, height: 1280,
        credit: { photographer: "Pablo RAMON", source: "Pexels", sourceUrl: "https://www.pexels.com/photo/adobe-buildings-of-taourirt-kasbah-fortress-ouarzazate-morocco-17399231/", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/" },
      },
      { src: "/images/dest/ait-ben-haddou.webp", caption: "The fortified ksar of Aït Ben Haddou." },
      { src: "/images/curated/marrakech-medina-motorbike-archway-local-life.webp", caption: "A rider passes beneath a stone archway in the Marrakech medina." },
      { src: "/images/dest/essaouira.webp", caption: "The Atlantic ramparts of Essaouira." },
    ],
  },
  // ── Day Trips (first batch — 2026, Product Expansion Audit) ──────────────────
  // Private, single-day, no-overnight products. Each reuses the same Tour
  // architecture and tour-detail rendering as every multi-day tour above —
  // there is no separate Day Trip system. Facts are grounded only in the
  // verified destination data in this file; prices are not yet confirmed, so
  // every product here carries the standard quote-only sentinel rather than
  // an invented figure.
  {
    id: "marrakech-ourika-valley-day-trip",
    name: "Marrakech to Ourika Valley Day Trip",
    duration: "1 Day",
    category: "Day Trip · Quote Only",
    highlights: [
      "Green Atlas valley scenery, under an hour from Marrakech",
      "Berber villages along the Ourika river",
      "A guided walk to the Setti Fatma waterfalls",
      "Riverside mint tea and an argan oil cooperative",
    ],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/dest/ourika-valley.webp",
    description: "A private day trip from Marrakech into the Ourika Valley — the city's closest mountain escape, under an hour away. The day follows the valley road past Berber villages and riverside restaurants to the Setti Fatma waterfalls, with a stop at a local argan oil cooperative along the way. A private vehicle and driver take you there and back the same day — no overnight stay required.",
    routeIds: ["marrakech", "ourika-valley"],
    routeCaption: "Marrakech → Ourika Valley → Marrakech. A private day trip into the Atlas foothills, under an hour from the city.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech → Ourika Valley → Marrakech",
        desc: "A full day from Marrakech into the Ourika Valley and back, with a guided walk to the Setti Fatma waterfalls and a stop at a local argan oil cooperative.",
        stops: ["Marrakech", "Ourika Valley", "Setti Fatma waterfalls", "Return to Marrakech"],
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "The drive south into the Ourika Valley, under an hour from the city." },
          { title: "Ourika Valley", time: "Late Morning", desc: "Follow the valley road past Berber villages and riverside restaurants, with the High Atlas rising ahead." },
          { title: "Setti Fatma & the waterfalls", time: "Midday", desc: "A guided walk toward the Setti Fatma waterfalls.", lunch: 'not_included' },
          { title: "Argan oil cooperative", time: "Afternoon", desc: "A stop at a local argan oil cooperative, with time for mint tea on a riverside terrace." },
          { title: "Return to Marrakech", time: "Late Afternoon", desc: "The drive back to Marrakech." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle for the full day",
      "Professional English-speaking driver",
      "Fuel",
      "Hotel pick-up and drop-off in Marrakech",
    ],
    excluded: [
      "International flights",
      "Lunch and drinks",
      "Cooperative, monument or activity entrance fees",
      "Tips and personal expenses",
    ],
    faq: [
      { question: "Is this a private trip?", answer: "Yes — a private vehicle and driver for your group only, not a shared group tour." },
      { question: "What time do we leave and return?", answer: "Departure and return times are arranged around your schedule when you book — send us your dates and we'll confirm timing." },
      { question: "Is lunch included?", answer: "No — lunch isn't included, but the valley has riverside restaurants where you can stop." },
      { question: "Can the itinerary be customized?", answer: "Yes — every MGA trip is private, so the pace and stops can be adjusted around your interests. Tell us what you'd like when you send your request." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The drive from Marrakech into the Ourika Valley is under an hour each way.",
      "Comfortable walking shoes are useful for the walk to the Setti Fatma waterfalls.",
    ],
    suitableFor: [
      "Travelers looking for a nature-focused day outside Marrakech",
      "Those who want mountain and valley scenery without an overnight stay",
      "A relaxed day trip that pairs well with a Marrakech city stay",
    ],
    gallery: [
      { src: "/images/dest/ourika-valley.webp", caption: "The green Ourika Valley below the Atlas." },
    ],
  },
  {
    id: "marrakech-ouzoud-waterfalls-day-trip",
    name: "Marrakech to Ouzoud Waterfalls Day Trip",
    duration: "1 Day",
    category: "Day Trip · Quote Only",
    highlights: [
      "Morocco's best-known waterfalls, about 150 km from Marrakech",
      "110-metre tiered cascades and riverside viewpoints",
      "Barbary macaques in the olive groves above the falls",
      "A full day away from the city",
    ],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/dest/ouzoud.webp",
    description: "A private day trip from Marrakech to the Ouzoud Falls, Morocco's best-known waterfalls, about 150 km from the city. The 110-metre tiered cascades, riverside paths and viewpoints reward a full day away from Marrakech, and the olive groves above the falls are home to Barbary macaques. A private vehicle and driver take you there and back the same day.",
    routeIds: ["marrakech", "ouzoud"],
    routeCaption: "Marrakech → Ouzoud Falls → Marrakech. A private day trip to Morocco's best-known waterfalls, about 150 km from the city.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech → Ouzoud Falls → Marrakech",
        desc: "A full day from Marrakech to the Ouzoud Falls and back, with time at the falls' viewpoints and riverside paths.",
        stops: ["Marrakech", "Ouzoud Falls", "Return to Marrakech"],
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "The drive north, about 150 km, toward the Ouzoud Falls." },
          { title: "Arrival at Ouzoud", time: "Midday", desc: "Arrive at the 110-metre tiered cascades of the Ouzoud Falls." },
          { title: "The falls and viewpoints", time: "Afternoon", desc: "Walk the riverside paths and viewpoints around the falls; the olive groves above are home to Barbary macaques.", lunch: 'not_included' },
          { title: "Return to Marrakech", time: "Late Afternoon", desc: "The drive back to Marrakech." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle for the full day",
      "Professional English-speaking driver",
      "Fuel",
      "Hotel pick-up and drop-off in Marrakech",
    ],
    excluded: [
      "International flights",
      "Lunch and drinks",
      "Boat rides, hammam or other optional local activities at Ouzoud (available locally, not included)",
      "Tips and personal expenses",
    ],
    faq: [
      { question: "Is this a private trip?", answer: "Yes — a private vehicle and driver for your group only, not a shared group tour." },
      { question: "What time do we leave and return?", answer: "Departure and return times are arranged around your schedule when you book — send us your dates and we'll confirm timing." },
      { question: "Is lunch included?", answer: "No — lunch isn't included, so you're free to stop along the way or near the falls." },
      { question: "Can the itinerary be customized?", answer: "Yes — every MGA trip is private, so the pace and stops can be adjusted around your interests. Tell us what you'd like when you send your request." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The drive from Marrakech to the Ouzoud Falls is about 150 km each way.",
      "Comfortable shoes are useful for the riverside paths and viewpoints around the falls.",
    ],
    suitableFor: [
      "Travelers who want to see Morocco's best-known waterfalls in a single day",
      "Those who enjoy riverside walks and viewpoints",
      "A nature-focused break from Marrakech's medina and souks",
    ],
    gallery: [
      { src: "/images/dest/ouzoud.webp", caption: "The Ouzoud waterfalls in full flow." },
    ],
  },
  {
    id: "marrakech-imlil-day-trip",
    name: "Marrakech to Imlil Day Trip",
    duration: "1 Day",
    category: "Day Trip · Quote Only",
    highlights: [
      "High Atlas mountain village, 90 minutes from Marrakech",
      "Toubkal trailhead views and the Mizane valley",
      "Walnut groves, mule tracks and Berber villages",
      "A cooler mountain contrast to Marrakech",
    ],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/dest/imlil.webp",
    description: "A private day trip from Marrakech into the High Atlas to Imlil, the trailhead village for Mount Toubkal, about 90 minutes from the city. The day moves at a walking pace through walnut groves, mule tracks and Berber villages in the Mizane valley, for travelers who want a mountain experience without changing hotels. A private vehicle and driver take you there and back the same day.",
    routeIds: ["marrakech", "imlil"],
    routeCaption: "Marrakech → Imlil → Marrakech. A private day trip into the High Atlas, about 90 minutes from the city.",
    itineraryDays: [
      {
        day: 1,
        title: "Marrakech → Imlil → Marrakech",
        desc: "A full day from Marrakech into the High Atlas, with time to walk around Imlil and the Mizane valley before returning.",
        stops: ["Marrakech", "Imlil", "Mizane Valley", "Return to Marrakech"],
        stopDetails: [
          { title: "Depart Marrakech", time: "Morning", desc: "The drive into the High Atlas to Imlil, about 90 minutes from Marrakech." },
          { title: "Arrival in Imlil", time: "Midday", desc: "Arrive in the mountain village at the foot of Toubkal, North Africa's highest peak." },
          { title: "Walking in the Mizane valley", time: "Afternoon", desc: "Time to walk through walnut groves and mule tracks around the Mizane valley, with views up toward Toubkal.", lunch: 'not_included' },
          { title: "Return to Marrakech", time: "Late Afternoon", desc: "The drive back to Marrakech." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle for the full day",
      "Professional English-speaking driver",
      "Fuel",
      "Hotel pick-up and drop-off in Marrakech",
    ],
    excluded: [
      "International flights",
      "Lunch and drinks",
      "Guided mountain trekking beyond the day's walk (available locally, not included)",
      "Tips and personal expenses",
    ],
    faq: [
      { question: "Is this a private trip?", answer: "Yes — a private vehicle and driver for your group only, not a shared group tour." },
      { question: "What time do we leave and return?", answer: "Departure and return times are arranged around your schedule when you book — send us your dates and we'll confirm timing." },
      { question: "Is lunch included?", answer: "No — lunch isn't included, so you're free to stop in the village." },
      { question: "Can the itinerary be customized?", answer: "Yes — every MGA trip is private, so the pace and stops can be adjusted around your interests. Tell us what you'd like when you send your request." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The drive from Marrakech to Imlil is about 90 minutes each way.",
      "Comfortable walking shoes are useful for walking around Imlil.",
      "Winter can bring snow to the High Atlas; spring and autumn are ideal for walking.",
    ],
    suitableFor: [
      "Travelers who want a High Atlas mountain experience without changing hotels",
      "Those interested in walking, or simply mountain air and views",
      "A quieter, cooler contrast to Marrakech",
    ],
    gallery: [
      { src: "/images/dest/imlil.webp", caption: "Imlil village in the High Atlas foothills." },
    ],
  },
  {
    id: "agadir-taghazout-day-trip",
    name: "Agadir to Taghazout Day Trip",
    duration: "1 Day",
    category: "Day Trip · Quote Only",
    highlights: [
      "Atlantic surf village, 20 minutes from Agadir",
      "Anchor Point's well-known surf break",
      "A working fishing harbour and laid-back village atmosphere",
      "A short, relaxed coastal escape from Agadir",
    ],
    price: "",
    pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    quoteOnly: true,
    image: "/images/dest/taghazout.webp",
    description: "A private day trip from Agadir to Taghazout, the Atlantic surf village 20 minutes up the coast. Once a fishing village, Taghazout now mixes a working harbour with surf schools, yoga studios and seafront cafés — a relaxed coastal escape from Agadir for a day. A private vehicle and driver take you there and back the same day.",
    routeIds: ["agadir", "taghazout"],
    routeCaption: "Agadir → Taghazout → Agadir. A private day trip to the Atlantic surf coast, about 20 minutes from the city.",
    itineraryDays: [
      {
        day: 1,
        title: "Agadir → Taghazout → Agadir",
        desc: "A relaxed day from Agadir to the surf village of Taghazout and back, with time by the harbour and beaches.",
        stops: ["Agadir", "Taghazout", "Return to Agadir"],
        stopDetails: [
          { title: "Depart Agadir", time: "Morning", desc: "The short coastal drive to Taghazout, about 20 minutes from Agadir." },
          { title: "Arrival in Taghazout", time: "Midday", desc: "Arrive in the former fishing village, now Morocco's best-known surf town." },
          { title: "The village and the coast", time: "Afternoon", desc: "Time by the harbour and beaches, with the chance to watch surfers at Anchor Point.", lunch: 'not_included' },
          { title: "Return to Agadir", time: "Late Afternoon", desc: "The drive back to Agadir." },
        ],
      },
    ],
    included: [
      "Private air-conditioned vehicle for the full day",
      "Professional English-speaking driver",
      "Fuel",
      "Hotel pick-up and drop-off in Agadir",
    ],
    excluded: [
      "International flights",
      "Lunch and drinks",
      "Surfing or yoga lessons (available locally, not included)",
      "Tips and personal expenses",
    ],
    faq: [
      { question: "Is this a private trip?", answer: "Yes — a private vehicle and driver for your group only, not a shared group tour." },
      { question: "What time do we leave and return?", answer: "Departure and return times are arranged around your schedule when you book — send us your dates and we'll confirm timing." },
      { question: "Is lunch included?", answer: "No — lunch isn't included, but Taghazout has seafood grills and cafés by the harbour." },
      { question: "Can the itinerary be customized?", answer: "Yes — every MGA trip is private, so the pace and stops can be adjusted around your interests. Tell us what you'd like when you send your request." },
      { question: "Can I book now and pay later?", answer: "Yes. Sending a request is free and commits you to nothing. We confirm your dates, itinerary and final price with you first; a 20% deposit then secures the booking, and the remaining 80% is paid on arrival in Morocco." },
    ],
    practicalInfo: [
      "The drive from Agadir to Taghazout is about 20 minutes each way.",
      "Swimwear and sun protection are useful for a day by the coast.",
    ],
    suitableFor: [
      "Travelers looking for an Atlantic coastal escape from Agadir",
      "Those who enjoy watching surfers or spending time by the sea",
      "A short, relaxed day away from the resort strip",
    ],
    gallery: [
      { src: "/images/dest/taghazout.webp", caption: "Taghazout, surf village on the Atlantic." },
    ],
  },
  {
    id: "3-day-ouarzazate-merzouga-fes",
    name: "3-Day Ouarzazate to Fes via the Sahara",
    duration: "3 Days / 2 Nights",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Dades Valley and Todra Gorge", "Two nights at a Merzouga desert camp", "Sunset and sunrise camel trek at Erg Chebbi", "Rissani market and Erfoud on the return", "Ziz Valley and the Middle Atlas cedar forest", "One-way route ending in Fes"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/dest/dades-valley.webp",
    description: "A private one-way crossing from the film-set town of Ouarzazate to the Sahara and on to Fes. The road east follows the Dades Valley and the Todra Gorge before reaching Merzouga for two nights at a desert camp, then returns north through Rissani, Erfoud and the Ziz Valley to the Middle Atlas cedar forest and imperial Fes. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi", "ifrane", "fes"],
    routeCaption: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → Rissani & Erfoud → Ziz Valley → Ifrane → Fes.",
    itineraryDays: [
      { day: 1, title: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga", desc: "Leave Ouarzazate and drive east along the Dades Valley, known locally as the Road of a Thousand Kasbahs, with a stop to see the valley's folded rock formations. Continue through the Todra Gorge, where 300-metre limestone walls narrow over the riverbed, before the final stretch to Merzouga. In the late afternoon a camel leads you into the dunes of Erg Chebbi for sunset and the first night at a desert camp.", stops: ["Ouarzazate", "Dades Valley", "Todra Gorge", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Merzouga and Erg Chebbi, at your own pace", desc: "A full day around Merzouga with no further driving. Options on request include a sunrise walk onto the dunes, a visit to Khamlia village to hear Gnaoua music, or simply time at the camp to rest before a second night under the stars.", stops: ["Erg Chebbi dunes", "Khamlia village (optional)", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 3, title: "Sunrise → Rissani → Erfoud → Ziz Valley → Ifrane → Fes", desc: "Rise before dawn for a last look at the dunes, then start the drive north. The route passes Rissani's old market town and Erfoud, known for its fossil workshops, before following the palm-lined Ziz Valley — a route the Moroccan National Tourist Office documents as the main road toward Fes. The road climbs into the Middle Atlas cedar forest around Ifrane, home to Barbary macaques, before the final descent into Fes. This is a long driving day; the exact arrival time depends on stops made along the way.", stops: ["Rissani", "Erfoud", "Ziz Valley", "Ifrane cedar forest", "Fes"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "Two nights at a Merzouga desert camp, according to the selected package", "Sunset and sunrise camel trek at Erg Chebbi", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "How long is the drive each day?", answer: "Day one from Ouarzazate to Merzouga is around 6 hours of driving via the Dades Valley and Todra Gorge, with stops. Day three to Fes is the longest driving day, around 7 hours via the Ziz Valley and the Middle Atlas — we build in rest stops rather than rushing." },
      { question: "Why two nights in Merzouga instead of one?", answer: "A second night means a full day around Erg Chebbi without being on the road, and both a sunset and a sunrise over the dunes rather than just one." },
      { question: "What is the desert camp like?", answer: "Accommodation is selected according to the confirmed package and availability — we'll describe the exact camp and confirm amenities with your quote rather than assume a standard here." },
      { question: "Can this tour start from Marrakech or another city instead?", answer: "This itinerary is built around an Ouarzazate start. If you're arriving via Marrakech, Fes or another city, ask us about our other Sahara routes or a custom journey that includes the transfer to Ouarzazate." },
      { question: "Is this a private tour?", answer: "Yes. It is structured as a private journey for your party, with the route and pace confirmed around your dates." },
    ],
    practicalInfo: [
      "This is a one-way route — flights or onward travel should be arranged from Fes, not Ouarzazate.",
      "Desert nights are cold outside the warmer months; warm layers are worth packing even in spring and autumn.",
      "The Ziz Valley and Ifrane sections add real scenic variety to the return leg compared with retracing the outbound road.",
    ],
    suitableFor: [
      "Travelers starting in Ouarzazate who want to continue north rather than loop back",
      "Those who want two nights in the desert rather than a single overnight stop",
      "Travelers interested in the Rissani–Erfoud–Ziz Valley corridor, not just the dunes",
    ],
    gallery: [
      { src: "/images/dest/dades-valley.webp", caption: "The Dades Valley, known locally as the Road of a Thousand Kasbahs." },
      { src: "/images/dest/todra-gorge.webp", caption: "The Todra Gorge's 300-metre limestone walls." },
      { src: "/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg", caption: "A Berber guide leading a camel caravan across Erg Chebbi at dusk." },
      { src: "/images/dest/rissani.webp", caption: "The ornate gateway into Rissani's old market town.", width: 1600, height: 989, credit: { photographer: "Bjørn Christian Tørrissen", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rissani_City_Gate_2011.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
      { src: "/images/dest/erfoud.webp", caption: "Traditional earthen Berber architecture near Erfoud.", width: 1152, height: 679, credit: { photographer: "Anderson sady", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Berber_architecture_south_of_the_town_of_Erfoud,_Morocco.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
      { src: "/images/dest/ziz-valley.webp", caption: "The palm-filled Ziz Valley, cut into the desert plateau.", width: 1600, height: 874, credit: { photographer: "Melissa Minucci", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ziz_Valley_in_the_desert_of_Morocco.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" } },
      { src: "/images/dest/ifrane.webp", caption: "Ifrane, in the cedar forests of the Middle Atlas." },
    ],
  },
  {
    id: "3-day-ouarzazate-merzouga-marrakech",
    name: "3-Day Ouarzazate to Marrakech via the Sahara",
    duration: "3 Days / 2 Nights",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Dades Valley and Todra Gorge", "Two nights at a Merzouga desert camp", "Sunset and sunrise camel trek at Erg Chebbi", "Aït Ben Haddou on the return", "Tizi n'Tichka pass through the High Atlas", "Loop finishing in Marrakech"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/dest/merzouga.webp",
    description: "A private loop from Ouarzazate to the Sahara and on to Marrakech. The outbound road follows the Dades Valley and Todra Gorge to Merzouga for two nights at a desert camp, then the return crosses back through Ouarzazate, the UNESCO kasbah of Aït Ben Haddou and the Tizi n'Tichka pass over the High Atlas to finish in Marrakech. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi", "ait-ben-haddou", "marrakech"],
    routeCaption: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → Ouarzazate → Aït Ben Haddou → Tizi n'Tichka → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga", desc: "Leave Ouarzazate heading east along the Dades Valley, stopping to see its folded kasbah-dotted landscape, then continue through the narrow limestone walls of the Todra Gorge. Arrive in Merzouga in the late afternoon for a camel ride into the dunes of Erg Chebbi at sunset and the first night at a desert camp.", stops: ["Ouarzazate", "Dades Valley", "Todra Gorge", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Merzouga and Erg Chebbi, at your own pace", desc: "A full day based in Merzouga with no further driving. Options on request include a sunrise dune walk, a visit to the Gnaoua-music village of Khamlia, or simply resting at the camp before a second night under the stars.", stops: ["Erg Chebbi dunes", "Khamlia village (optional)", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 3, title: "Sunrise → Ouarzazate → Aït Ben Haddou → Tizi n'Tichka → Marrakech", desc: "An early start for a final look at the dunes, then the return drive west back through Ouarzazate. Stop at Aït Ben Haddou, the UNESCO-listed fortified ksar used in numerous film and television productions, before crossing the High Atlas over the Tizi n'Tichka pass — Morocco's highest paved mountain road — and descending into Marrakech. This is a long driving day; the exact arrival time depends on stops made en route.", stops: ["Ouarzazate", "Aït Ben Haddou", "Tizi n'Tichka pass", "Marrakech"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "Two nights at a Merzouga desert camp, according to the selected package", "Sunset and sunrise camel trek at Erg Chebbi", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "How long is the drive each day?", answer: "Day one from Ouarzazate to Merzouga is around 6 hours via the Dades Valley and Todra Gorge. Day three back to Marrakech is the longest day, around 7–8 hours via Ouarzazate, Aït Ben Haddou and the Tizi n'Tichka pass, with stops along the way." },
      { question: "Is Aït Ben Haddou really worth the stop?", answer: "Yes — it's one of Morocco's most recognisable UNESCO sites and sits directly on this return route, so visiting it adds very little extra driving." },
      { question: "Why two nights in Merzouga instead of one?", answer: "A second night gives you a full day around Erg Chebbi without travel, plus both a sunset and a sunrise over the dunes." },
      { question: "Can we start this tour from Marrakech instead of Ouarzazate?", answer: "This specific itinerary is built around an Ouarzazate start. If you'd rather begin and end in Marrakech, ask us about our Marrakech-departure Sahara tours." },
      { question: "Is this a private tour?", answer: "Yes. It is structured as a private journey for your party, with the route and pace confirmed around your dates." },
    ],
    practicalInfo: [
      "This is a loop route, so it suits travelers flying in and out of Marrakech.",
      "The Tizi n'Tichka pass can be cold and occasionally affected by winter weather — warm layers are worth packing outside summer.",
      "Desert nights are cold outside the warmer months even when days are hot.",
    ],
    suitableFor: [
      "Travelers starting in Ouarzazate who plan to fly out of Marrakech",
      "Those who want two nights in the desert rather than a single overnight stop",
      "Travelers who want Aït Ben Haddou and the High Atlas crossing included on the return",
    ],
    gallery: [
      { src: "/images/dest/dades-valley.webp", caption: "The Dades Valley on the road east from Ouarzazate." },
      { src: "/images/dest/todra-gorge.webp", caption: "The Todra Gorge's limestone walls." },
      { src: "/images/dest/merzouga.webp", caption: "The dunes of Erg Chebbi near Merzouga." },
      { src: "/images/tours/ait-ben-haddou-ounila-reflection.webp", caption: "Aït Ben Haddou, the UNESCO-listed fortified ksar." },
    ],
  },
  {
    id: "2-day-ouarzazate-merzouga-sahara",
    name: "2-Day Ouarzazate to Merzouga Desert Express",
    duration: "2 Days / 1 Night",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Dades Valley and Todra Gorge en route", "One night at a Merzouga desert camp", "Sunset camel trek into Erg Chebbi", "Sunrise over the dunes", "Round trip returning to Ouarzazate", "A compact option for limited time"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/dest/erg-chebbi.webp",
    description: "A compact private round trip from Ouarzazate into the Sahara for travelers with limited time. The drive east follows the Dades Valley and Todra Gorge to Merzouga for a sunset camel trek, one night at a desert camp, and a sunrise over Erg Chebbi before returning to Ouarzazate the same route. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["ouarzazate", "dades-valley", "todra-gorge", "merzouga", "erg-chebbi"],
    routeCaption: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga & Erg Chebbi → return to Ouarzazate.",
    itineraryDays: [
      { day: 1, title: "Ouarzazate → Dades Valley → Todra Gorge → Merzouga", desc: "An early departure from Ouarzazate along the Dades Valley, with a brief stop to see its kasbah-studded landscape, then on through the Todra Gorge. The drive continues to Merzouga, arriving in time for a camel ride into the dunes of Erg Chebbi at sunset and a night at a desert camp.", stops: ["Ouarzazate", "Dades Valley", "Todra Gorge", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Sunrise over Erg Chebbi → return to Ouarzazate", desc: "Wake before dawn to watch the sunrise over the dunes, then return to camp for breakfast before the drive back to Ouarzazate along the same route.", stops: ["Erg Chebbi sunrise", "Todra Gorge", "Dades Valley", "Ouarzazate"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "One night at a Merzouga desert camp, according to the selected package", "Sunset camel trek into Erg Chebbi", "Hotel pick-up and drop-off in Ouarzazate"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Is two days really enough to see the Sahara?", answer: "It's enough for a genuine night in the dunes with a sunset and sunrise camel trek, though it means two fairly long driving days either side. If you have a third day available, our 3-day Ouarzazate itineraries give you a full day in Merzouga without travel." },
      { question: "How long is the drive each way?", answer: "Around 6 hours of driving each way between Ouarzazate and Merzouga via the Dades Valley and Todra Gorge, with stops." },
      { question: "Can this tour end somewhere other than Ouarzazate?", answer: "This specific itinerary is a round trip back to Ouarzazate to keep the schedule realistic in two days. For a one-way finish in Fes or Marrakech, see our 3-day Ouarzazate itineraries instead." },
      { question: "Is this a private tour?", answer: "Yes, a private vehicle and driver for your party, with pace and timing confirmed around your dates." },
    ],
    practicalInfo: [
      "This is the shortest realistic way to add a genuine Sahara night to an Ouarzazate-based trip — expect two substantial driving days.",
      "Desert nights are cold outside the warmer months; pack warm layers even in spring and autumn.",
    ],
    suitableFor: [
      "Travelers based in or near Ouarzazate with only two days to spare",
      "Those who want one real night in the dunes without committing to a longer route",
      "Travelers who will continue their trip from Ouarzazate afterward",
    ],
    gallery: [
      { src: "/images/dest/erg-chebbi.webp", caption: "Erg Chebbi's dunes near Merzouga." },
      { src: "/images/dest/todra-gorge.webp", caption: "The Todra Gorge, en route between Ouarzazate and Merzouga." },
      { src: "/images/catalog/luxury-desert-camp-sunset-merzouga.webp", caption: "A desert camp at sunset near Merzouga." },
    ],
  },
  {
    id: "3-day-errachidia-merzouga-marrakech",
    name: "3-Day Errachidia to Marrakech via the Sahara",
    duration: "3 Days / 2 Nights",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Short transfer from Errachidia to Merzouga", "Two nights at a Merzouga desert camp", "Sunset and sunrise camel trek at Erg Chebbi", "Aït Ben Haddou and Ouarzazate on the return", "Tizi n'Tichka pass through the High Atlas", "One-way route ending in Marrakech"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/dest/merzouga.webp",
    description: "A private one-way route from Errachidia to the Sahara and on to Marrakech. Errachidia sits close to Merzouga, so the first day is a short transfer rather than a long drive, leaving two full nights at a desert camp. The return crosses back through Ouarzazate, the UNESCO kasbah of Aït Ben Haddou and the Tizi n'Tichka pass to finish in Marrakech. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["merzouga", "erg-chebbi", "ouarzazate", "ait-ben-haddou", "marrakech"],
    routeCaption: "Errachidia → Merzouga & Erg Chebbi → Ouarzazate → Aït Ben Haddou → Tizi n'Tichka → Marrakech.",
    itineraryDays: [
      { day: 1, title: "Errachidia → Merzouga", desc: "A short private transfer from Errachidia to Merzouga — the Moroccan National Tourist Office documents this stretch as part of the Errachidia–Midelt–Merzouga corridor. With most of the day free, there's time to settle in before a camel ride into the dunes of Erg Chebbi for sunset and the first night at a desert camp.", stops: ["Errachidia", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Merzouga and Erg Chebbi, at your own pace", desc: "A full day around Merzouga with no further driving. Options on request include a sunrise dune walk, a visit to Khamlia village for Gnaoua music, or resting at the camp before a second night under the stars.", stops: ["Erg Chebbi dunes", "Khamlia village (optional)", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 3, title: "Sunrise → Ouarzazate → Aït Ben Haddou → Tizi n'Tichka → Marrakech", desc: "An early start for a last look at the dunes, then the long drive west through Ouarzazate. Stop at Aït Ben Haddou, the UNESCO-listed fortified ksar, before crossing the High Atlas over the Tizi n'Tichka pass and descending into Marrakech. This is the longest driving day of the trip; the exact arrival time depends on stops made en route.", stops: ["Ouarzazate", "Aït Ben Haddou", "Tizi n'Tichka pass", "Marrakech"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "Two nights at a Merzouga desert camp, according to the selected package", "Sunset and sunrise camel trek at Erg Chebbi", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "How far is Errachidia from Merzouga?", answer: "It's a short transfer, roughly 1.5–2 hours of driving — much shorter than starting from Marrakech or Fes, which is why day one leaves time to rest before the evening camel trek." },
      { question: "How long is the final day's drive to Marrakech?", answer: "It's the longest day of the trip, around 8–9 hours via Ouarzazate, Aït Ben Haddou and the Tizi n'Tichka pass, with stops along the way rather than driven straight through." },
      { question: "Why two nights in Merzouga instead of one?", answer: "Since the transfer from Errachidia is short, a second night gives you a full free day around Erg Chebbi rather than spending most of the trip in the vehicle." },
      { question: "Is this a private tour?", answer: "Yes. It is structured as a private journey for your party, with the route and pace confirmed around your dates." },
      { question: "Can this tour start from Marrakech instead?", answer: "This itinerary is built around an Errachidia start. If you're beginning your trip in Marrakech, ask us about our Marrakech-departure Sahara tours instead." },
    ],
    practicalInfo: [
      "This is a one-way route — onward travel or flights should be arranged from Marrakech, not Errachidia.",
      "Because the outbound transfer is short, this route suits travelers who are already in the Errachidia area rather than passing through.",
      "Desert nights are cold outside the warmer months; warm layers are worth packing even in spring and autumn.",
    ],
    suitableFor: [
      "Travelers already near Errachidia who want to continue on to Marrakech",
      "Those who want two nights in the desert rather than a single overnight stop",
      "Travelers who want Aït Ben Haddou and the High Atlas crossing included on the return",
    ],
    gallery: [
      { src: "/images/dest/merzouga.webp", caption: "Merzouga, a short transfer from Errachidia." },
      { src: "/images/library/erg-chebbi-dune-sea-morocco-mga-028.jpg", caption: "The dune sea of Erg Chebbi." },
      { src: "/images/tours/ait-ben-haddou-ounila-reflection.webp", caption: "Aït Ben Haddou, visited on the return to Marrakech." },
    ],
  },
  {
    id: "3-day-errachidia-merzouga-fes",
    name: "3-Day Errachidia to Fes via the Sahara",
    duration: "3 Days / 2 Nights",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Short transfer from Errachidia to Merzouga", "Two nights at a Merzouga desert camp", "Sunset and sunrise camel trek at Erg Chebbi", "Rissani market and Erfoud on the return", "Ziz Valley and the Middle Atlas cedar forest", "One-way route ending in Fes"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/dest/erg-chebbi.webp",
    description: "A private one-way route from Errachidia to the Sahara and on to Fes. The short transfer to Merzouga leaves two full nights at a desert camp, and the return follows the Ziz Valley north through Rissani, Erfoud and the Middle Atlas cedar forest — the corridor the Moroccan National Tourist Office documents as the main road between Fes and Merzouga — to imperial Fes. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["merzouga", "erg-chebbi", "ifrane", "fes"],
    routeCaption: "Errachidia → Merzouga & Erg Chebbi → Rissani & Erfoud → Ziz Valley → Ifrane → Fes.",
    itineraryDays: [
      { day: 1, title: "Errachidia → Merzouga", desc: "A short private transfer from Errachidia to Merzouga, part of the route the Moroccan National Tourist Office documents as the Errachidia–Midelt–Merzouga corridor. With the afternoon free, settle in before a camel ride into the dunes of Erg Chebbi for sunset and the first night at a desert camp.", stops: ["Errachidia", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Merzouga and Erg Chebbi, at your own pace", desc: "A full day around Merzouga with no further driving. Options on request include a sunrise dune walk, a visit to Khamlia village for Gnaoua music, or resting at the camp before a second night under the stars.", stops: ["Erg Chebbi dunes", "Khamlia village (optional)", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 3, title: "Sunrise → Rissani → Erfoud → Ziz Valley → Ifrane → Fes", desc: "Rise before dawn for a final look at the dunes, then head north. The route passes Rissani's old market town and Erfoud, known for its fossil workshops, before following the palm-lined Ziz Valley toward the Middle Atlas. The road climbs into the cedar forest around Ifrane, home to Barbary macaques, before the final descent into Fes.", stops: ["Rissani", "Erfoud", "Ziz Valley", "Ifrane cedar forest", "Fes"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "Two nights at a Merzouga desert camp, according to the selected package", "Sunset and sunrise camel trek at Erg Chebbi", "Hotel and airport pick-up and drop-off"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "How far is Errachidia from Merzouga?", answer: "A short transfer, roughly 1.5–2 hours of driving, which is why there's time to rest before the evening camel trek on day one." },
      { question: "How long is the drive to Fes on the last day?", answer: "Around 5–6 hours via Rissani, Erfoud, the Ziz Valley and the Middle Atlas cedar forest, with stops along the way." },
      { question: "Why two nights in Merzouga instead of one?", answer: "Since the transfer in is short, a second night gives you a full free day around Erg Chebbi instead of most of the trip being spent driving." },
      { question: "What's at Rissani and Erfoud?", answer: "Rissani has one of the region's oldest market towns; Erfoud is known for its fossil workshops, a reminder that this part of the Sahara was once a seabed." },
      { question: "Is this a private tour?", answer: "Yes. It is structured as a private journey for your party, with the route and pace confirmed around your dates." },
    ],
    practicalInfo: [
      "This is a one-way route — onward travel or flights should be arranged from Fes, not Errachidia.",
      "The Ziz Valley and Ifrane sections add genuine scenic variety compared with retracing the outbound road.",
      "Desert nights are cold outside the warmer months; warm layers are worth packing even in spring and autumn.",
    ],
    suitableFor: [
      "Travelers already near Errachidia who want to continue on to Fes",
      "Those who want two nights in the desert rather than a single overnight stop",
      "Travelers interested in the Rissani–Erfoud–Ziz Valley corridor, not just the dunes",
    ],
    gallery: [
      { src: "/images/dest/erg-chebbi.webp", caption: "Erg Chebbi's dunes near Merzouga." },
      { src: "/images/library/erg-chebbi-camel-trekking-sunset-morocco-mga-001.jpg", caption: "A camel caravan crossing Erg Chebbi at dusk." },
      { src: "/images/dest/rissani.webp", caption: "The ornate gateway into Rissani's old market town.", width: 1600, height: 989, credit: { photographer: "Bjørn Christian Tørrissen", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rissani_City_Gate_2011.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
      { src: "/images/dest/erfoud.webp", caption: "Traditional earthen Berber architecture near Erfoud.", width: 1152, height: 679, credit: { photographer: "Anderson sady", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Berber_architecture_south_of_the_town_of_Erfoud,_Morocco.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
      { src: "/images/dest/ziz-valley.webp", caption: "The palm-filled Ziz Valley, cut into the desert plateau.", width: 1600, height: 874, credit: { photographer: "Melissa Minucci", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ziz_Valley_in_the_desert_of_Morocco.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" } },
      { src: "/images/dest/ifrane.webp", caption: "Ifrane, in the cedar forests of the Middle Atlas, en route to Fes." },
    ],
  },
  {
    id: "2-day-errachidia-merzouga",
    name: "2-Day Errachidia to Merzouga Desert Tour",
    duration: "2 Days / 1 Night",
    category: "Sahara Crossing · Quote Only",
    highlights: ["Short transfer from Errachidia to Merzouga", "One night at a Merzouga desert camp", "Sunset camel trek into Erg Chebbi", "Sunrise over the dunes", "Round trip returning to Errachidia", "A realistic option for a single night in the Sahara"],
    price: "", pricingTiers: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, quoteOnly: true,
    image: "/images/catalog/luxury-desert-camp-sunset-merzouga.webp",
    description: "A private round trip from Errachidia to Merzouga for travelers who want a genuine Sahara night without a long detour. Because Errachidia sits close to Merzouga, the transfer each way is short, leaving real time for a sunset camel trek, one night at a desert camp, and a sunrise over Erg Chebbi before returning to Errachidia. A personalised price is quoted for this route rather than published in advance; the exact total depends on your party size and the accommodation you choose, and is confirmed around your dates before booking.",
    routeIds: ["merzouga", "erg-chebbi"],
    routeCaption: "Errachidia → Merzouga & Erg Chebbi → return to Errachidia.",
    itineraryDays: [
      { day: 1, title: "Errachidia → Merzouga", desc: "A short private transfer from Errachidia to Merzouga, documented by the Moroccan National Tourist Office as part of the Errachidia–Midelt–Merzouga corridor. Arrive with time to spare before a camel ride into the dunes of Erg Chebbi for sunset and a night at a desert camp.", stops: ["Errachidia", "Merzouga", "Overnight: Desert camp, Erg Chebbi"] },
      { day: 2, title: "Sunrise over Erg Chebbi → return to Errachidia", desc: "Wake before dawn for the sunrise over the dunes, then return to camp for breakfast before the short drive back to Errachidia.", stops: ["Erg Chebbi sunrise", "Merzouga", "Errachidia"] },
    ],
    included: ["Private air-conditioned vehicle and driver-guide for the full route, when included in the confirmed quote", "One night at a Merzouga desert camp, according to the selected package", "Sunset camel trek into Erg Chebbi", "Hotel pick-up and drop-off in Errachidia"],
    excluded: ["International flights", "Lunches and drinks", "Entrance fees not listed as included", "Tips and personal expenses", "Anything not written into your confirmed quote"],
    faq: [
      { question: "Is a two-day trip from Errachidia worth it?", answer: "Because the transfer each way is short, around 1.5–2 hours, this is one of the most realistic ways to fit a genuine Sahara night into a short schedule — you aren't spending most of the trip driving." },
      { question: "How long is the drive each way?", answer: "Roughly 1.5–2 hours of driving between Errachidia and Merzouga, each way." },
      { question: "Can this tour end somewhere other than Errachidia?", answer: "This specific itinerary is a round trip back to Errachidia. For a one-way finish in Marrakech or Fes, see our 3-day Errachidia itineraries instead." },
      { question: "Is this a private tour?", answer: "Yes, a private vehicle and driver for your party, with timing confirmed around your dates." },
    ],
    practicalInfo: [
      "The short transfer distance makes this one of our more flexible Sahara options for a tight schedule.",
      "Desert nights are cold outside the warmer months; warm layers are worth packing even in spring and autumn.",
    ],
    suitableFor: [
      "Travelers based in or near Errachidia with limited time",
      "Those who want one genuine night in the dunes without a long detour",
      "Travelers who will continue their trip from Errachidia afterward",
    ],
    gallery: [
      { src: "/images/catalog/luxury-desert-camp-sunset-merzouga.webp", caption: "A desert camp at sunset near Merzouga." },
      { src: "/images/dest/merzouga.webp", caption: "Merzouga, a short transfer from Errachidia." },
    ],
  },
];
// ─────────────────────────────────────────────────────────────────────────────
// Experiences (used on homepage grid)
// ─────────────────────────────────────────────────────────────────────────────
export const experiences = [
  "Sahara Desert Tours", "Luxury Desert Camps", "4×4 Adventures",
  "Camel Trekking", "Atlas Mountains", "Chefchaouen Blue City",
  "Imperial Cities", "Atlantic Surf Trips", "Surfing & Kitesurfing",
  "Moroccan Cuisine", "Cultural & Berber Experiences",
  "Photography Tours", "Honeymoon Packages", "Family Holidays"
];
// ─────────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────────
export const faqData = [
  {
    question: "When is the best time to visit Morocco?",
    answer: "Spring (March–May) and autumn (September–November) offer the most pleasant temperatures. For the Sahara, October to April is ideal — less extreme heat. Coastal areas are pleasant year-round."
  },
  {
    question: "Do I need a visa to enter Morocco?",
    answer: "Citizens of the US, Canada, UK, Australia, EU, and most Western countries do not need a visa for stays up to 90 days. Please ensure your passport is valid for at least 6 months from arrival."
  },
  {
    question: "Is Morocco safe to travel?",
    answer: "Morocco is one of the safest destinations in Africa and the Arab world. Our local guides ensure you navigate the souks and desert routes with complete confidence and total peace of mind."
  },
  {
    question: "What should I pack for a desert tour?",
    answer: "Light layers (desert days are hot, nights are cold), a scarf for wind and sun, quality sunscreen, sunglasses, a torch, comfortable walking shoes, and a power bank. We supply sleeping bags for desert camps."
  },
  {
    question: "Are your tours private or group tours?",
    answer: "We specialise in private, bespoke tours tailored entirely to your schedule and preferences. We also offer small luxury group tours on select dates. Everything is negotiable."
  },
  {
    question: "What languages do your guides speak?",
    answer: "Our professional guides speak English, French, Spanish, Arabic, Berber, Italian, and Portuguese. Request your preferred language when booking."
  },
  {
    question: "How can I pay?",
    answer: "We accept bank transfer, PayPal, and cash (MAD/EUR/USD). Sending a request is free — once we have confirmed your trip, a 20% deposit secures the booking and the remaining 80% is paid on arrival in Morocco."
  },
  {
    question: "Can you accommodate dietary restrictions?",
    answer: "Absolutely — vegetarian, vegan, gluten-free, halal, and allergy-specific menus are all catered for. Please inform us at the time of booking."
  },
  {
    question: "What is included in your desert tours?",
    answer: "All our desert tours include private air-conditioned transportation, an English-speaking driver, luxury accommodation, daily breakfast and dinner, camel trekking in Erg Chebbi, one night in a luxury desert camp, and hotel pickup/drop-off. International flights, lunches, and optional activities are typically excluded."
  },
  {
    question: "What should travelers bring to the Sahara desert camp?",
    answer: "Bring warm layers for cold desert nights, a scarf, sunscreen, sunglasses, a torch/flashlight, comfortable shoes, and a power bank. We provide sleeping bags for the desert camp. Swimwear is useful for some luxury camps with pools."
  },
  {
    question: "How do I get to Merzouga and the Sahara Desert?",
    answer: "The drive from Marrakech to Merzouga takes about 9–10 hours via the High Atlas Mountains. From Fes, it is roughly 7–8 hours. We arrange private transfers with comfortable stops. Flying into Marrakech or Fes is most common."
  },
  {
    question: "Is camel trekking suitable for beginners?",
    answer: "Yes — our camel treks are gentle and suitable for all abilities. The camels are well-trained and the treks are typically 1–2 hours at sunset. For those who prefer not to ride, 4x4 transfers to the camp can be arranged."
  },
  {
    question: "What are the desert camps like?",
    answer: "Our luxury desert camps feature real beds, en-suite bathrooms, and elegant Berber-style tents under the stars. Dinner is served around a campfire with live Berber music. It is a comfortable, authentic, and unforgettable experience."
  },
  {
    question: "Can you arrange a trip during Ramadan?",
    answer: "Yes — Morocco during Ramadan is a special cultural experience. Some restaurants may be closed during the day, but our guides navigate this gracefully. Evening feasts and vibrant night markets make it a unique time to visit."
  },
  {
    question: "What is the cancellation policy?",
    answer: "Free cancellation up to 7 days before your tour for a full refund. Cancellations within 7 days may incur a 50% charge. No-shows are non-refundable. We recommend travel insurance for complete peace of mind."
  },
  {
    question: "Do I need travel insurance?",
    answer: "Travel insurance is strongly recommended for all Morocco trips. It should cover medical emergencies, trip cancellation, and lost luggage. We can help advise on suitable policies if needed."
  },
  {
    question: "Are the tours suitable for children and older travelers?",
    answer: "Absolutely. Our private tours are fully adaptable for families and older guests. The pace is flexible, camel treks are optional, and 4x4 transfers can replace walking sections. We have experience with all ages."
  },
  {
    question: "How far in advance should I book?",
    answer: "For peak seasons (March–May and September–November), we recommend booking at least 4–6 weeks in advance. For winter desert trips or special dates, 2–3 months ahead is ideal. Last-minute bookings are sometimes possible — just ask."
  },
  {
    question: "What type of vehicles do you use?",
    answer: "We use modern, air-conditioned vehicles ranging from sedans for 2–4 guests to spacious minivans for larger groups. All vehicles are well-maintained and driven by professional, licensed drivers."
  },
  {
    question: "Do you provide airport pickup and drop-off?",
    answer: "Yes — all our tours include complimentary airport or hotel pickup and drop-off in Marrakech, Fes, and other major cities. Your driver will meet you with a named sign and assist with luggage."
  },
];
 
