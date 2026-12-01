import { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'wouter';
import { Star, MapPin, CheckCircle2, ChevronRight, Calendar, Users, Globe, Instagram, Phone, Search, Route, Compass, FileText, ShieldCheck, ExternalLink, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo, reviews as reviewData, destinationImageAlt, destinations, tours } from '@/data/content';
import { verifiedGoogleReviews } from '@/data/verifiedReviews';
import { getLocalizedTours, getLocalizedDestinations, getLocalizedFaq, categoryLabel } from '@/i18n/content';
import { SiWhatsapp, SiGoogle, SiTripadvisor } from 'react-icons/si';
import { PromoBanner } from '../components/promo/PromoBanner';
import { PromoBadge } from '../components/promo/PromoBadge';
import { PriceTag } from '../components/promo/PriceTag';
import { hasPublishedPrice } from '@/lib/promo';
import { CinematicVideo } from '../components/ui/CinematicVideo';
import { ReviewCard } from '../components/ui/ReviewCard';
import { TripadvisorWidget } from '../components/ui/TripadvisorWidget';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '../components/ui/carousel';
import { TourCard } from '../components/tours/TourCard';
import { HowBookingWorks } from '../components/tours/HowBookingWorks';
import { defaultMessageForRoute } from '../components/ui/WhatsAppButton';
import { absoluteUrl } from '@/lib/shareUrl';
import { fmtTemplate } from '../components/tours/intl';
import { trackEvent } from '@/lib/analytics';
import { CITY_HUBS, TOUR_DEPARTURE_CITY, FEATURED_TOUR_IDS, SAHARA_CROSSING_TOUR_IDS, DAY_TRIP_PRODUCT_IDS, type DepartureCity } from '@/data/tour-hierarchy';

/** Lazy-load the Leaflet map so its ~150 kB chunk (+ OpenStreetMap tiles) is
 *  only fetched once the map approaches the viewport — the homepage stays
 *  light for the all-important first paint. */
const MoroccoMap = lazy(() =>
  import('../components/MoroccoMap').then((m) => ({ default: m.MoroccoMap })),
);

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

/** Mounts the interactive map only when it nears the viewport, with a
 *  themed skeleton placeholder before that. */
function MapSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  const fallback = (
    <div
      className="h-[520px] md:h-[560px] rounded-3xl border border-border bg-muted animate-pulse"
      aria-hidden="true"
    />
  );

  return (
    <div ref={ref}>
      {inView ? (
        <Suspense fallback={fallback}>
          <MoroccoMap height={560} />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}

// The six-photo "Signature Morocco" tile grid this replaced carried zero
// links (verified: no <Link>/<a> wrapped any tile) and its 6 image paths are
// all reused elsewhere in the site (destinations gallery, IG grid, etc.), so
// nothing here — including src/data/content.ts and the image files
// themselves — needed to change to remove it. The trust/value row below
// (HOME_TRUST_CARDS) replaces it with genuinely useful, evidence-based
// reasons to book, per the same design-system conventions already used by
// the "Why Choose Us" and "Where to start" sections on this page.
type TrustCard = { titleKey: string; descKey: string; icon: LucideIcon; href: string; kind: 'internal' | 'hash' | 'external' };
const HOME_TRUST_CARDS: TrustCard[] = [
  { titleKey: 'home_trust_card1_title', descKey: 'home_trust_card1_desc', icon: Route, href: '/trip-builder', kind: 'internal' },
  { titleKey: 'home_trust_card2_title', descKey: 'home_trust_card2_desc', icon: MapPin, href: '/about', kind: 'internal' },
  { titleKey: 'home_trust_card3_title', descKey: 'home_trust_card3_desc', icon: Users, href: '/about', kind: 'internal' },
  { titleKey: 'home_trust_card4_title', descKey: 'home_trust_card4_desc', icon: Star, href: '#reviews', kind: 'hash' },
  { titleKey: 'home_trust_card5_title', descKey: 'home_trust_card5_desc', icon: MessageCircle, href: `${contactInfo.whatsapp}?text=${encodeURIComponent(defaultMessageForRoute('/'))}`, kind: 'external' },
];

// Trust signals. Each one is verifiable: the first two are counted from
// src/data/content.ts, the third is the business address in contactInfo, the
// fourth is what /trip-builder and the tour panels do, and the last links to
// the Google listing the reviews in src/data/verifiedReviews.ts were transcribed from.
type TrustSignal = { key: string; count?: number; icon: LucideIcon; href: string; external?: boolean };
const TRUST_SIGNALS: TrustSignal[] = [
  { key: 'trust_destinations', count: destinations.length, icon: MapPin, href: '/destinations' },
  { key: 'trust_itineraries', count: tours.length, icon: Route, href: '/tours' },
  { key: 'trust_based', icon: Compass, href: '/about' },
  { key: 'trust_quote', icon: FileText, href: '/trip-builder' },
  { key: 'trust_reviews', icon: Star, href: verifiedGoogleReviews[0]?.sourceUrl ?? 'https://www.google.com/maps/search/?api=1&query=Morocco%20Grand%20Adventure%20Merzouga', external: true },
];

/** Fill the one placeholder these labels use. */
function fmtTrust(label: string, count?: number): string {
  return count == null ? label : label.split('{n}').join(String(count));
}

// Primary paths for a visitor who is still deciding "what kind of Morocco
// trip am I looking for?" — every door is a real, already-built page; labels
// reuse existing navigation vocabulary, one-liners are authored per language.
// Positioned near the end of the page as secondary "more ways to explore"
// navigation — the sections above it now answer this question more
// concretely (Featured Tours, Sahara Itineraries, Departure City, Day Trips).
const DISCOVERY = [
  { href: '/tours', label: 'nav_tours', desc: 'home_start_tours' },
  { href: '/trip-finder', label: 'tf_badge', desc: 'home_start_finder' },
  { href: '/destinations', label: 'nav_destinations', desc: 'home_start_dest' },
  { href: '/day-trips', label: 'nav_day_trips', desc: 'home_start_day' },
  { href: '/desert-tours', label: 'nav_sahara_desert_tours', desc: 'home_start_sahara' },
  { href: '/trip-builder', label: 'nav_build_journey', desc: 'home_start_custom' },
  { href: '/student-tours', label: 'st_tours_label', desc: 'home_start_student' },
  { href: '/travel-info', label: 'dest_travel_info', desc: 'home_start_info' },
] as const;

// Fixed positions in the canonical English faqData order (src/data/content.ts)
// — picked by index, not by matching translated question text, so a
// locale's translated wording can never change which questions show up here.
// If faqData's own order ever changes, update these indices to match:
//   0 best time to visit · 2 is Morocco safe · 4 private vs group tours ·
//   6 how can I pay · 8 what's included in desert tours · 1 visa requirements
const HOME_FAQ_INDICES = [0, 2, 4, 6, 8, 1];

export default function Home() {
  const { t, lang } = useLanguage();
  const tours = getLocalizedTours(lang);
  const featuredTours = FEATURED_TOUR_IDS
    .map((id) => tours.find((tour) => tour.id === id))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));
  // Deliberately excludes any tour already shown in Featured Tours above
  // (see the SAHARA_CROSSING_TOUR_IDS comment in tour-hierarchy.ts), so this
  // section and Featured Tours never repeat the same card.
  const saharaTours = SAHARA_CROSSING_TOUR_IDS
    .map((id) => tours.find((tour) => tour.id === id))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));
  // The four real, bookable day-trip products — previously only visible on
  // /day-trips itself.
  const dayTripTours = DAY_TRIP_PRODUCT_IDS
    .map((id) => tours.find((tour) => tour.id === id))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));
  const destinations = getLocalizedDestinations(lang);
  const allFaqs = getLocalizedFaq(lang);
  const homeFaqs = HOME_FAQ_INDICES
    .map((i) => allFaqs[i])
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const igItems = [
  { src: "/images/personal/guests-sunset.webp", alt: t('home_ig_alt1') },
  { src: "/images/personal/group-atlas.webp", alt: t('home_ig_alt2') },
  { src: "/images/personal/sahara-dunes-golden.webp", alt: t('home_ig_alt3') },
  { src: "/images/personal/guests-van.webp", alt: t('home_ig_alt4') },
  ];

  // Tours by departure city — bridges the homepage to the city tour hubs so a
  // visitor can start from "where does this tour begin?" and reach the Sahara.
  // Data-driven from CITY_HUBS/TOUR_DEPARTURE_CITY (all 5 real departure
  // cities, including Tangier) rather than a separately maintained list —
  // tour counts are derived, never invented.
  const [departCity, setDepartCity] = useState<DepartureCity>('marrakech');
  const toursByCity = CITY_HUBS.map((hub) => ({
    hub,
    tours: tours.filter((tour) => TOUR_DEPARTURE_CITY[tour.id] === hub.id),
  }));
  const selectedDeparture = toursByCity.find((c) => c.hub.id === departCity) ?? toursByCity[0];

  const [heroVideoReady, setHeroVideoReady] = useState(false);

    // The poster is the LCP background image and is preloaded in the document
  // <head>. The decorative hero movie is deferred until the page is idle and
  // interactive — it must NEVER participate in the critical rendering path.
  // On mobile / data-constrained devices we keep the lightweight poster and only
  // start the video on the first genuine user interaction (preserving the full
  // cinematic experience for engaged visitors without ever taxing the first
  // meaningful paint).
  useEffect(() => {
    const startVideo = () => setHeroVideoReady(true);
    // On small screens we keep the lightweight poster and only start the movie
    // on genuine user interaction — this prevents the 3.6 MB hero video from
    // ever competing with first paint on mobile. On desktop we start it during
    // idle time to preserve the cinematic experience.
    // The footage is 720x1280. On a wide screen it would have to be blown up
    // and cropped, so desktop keeps the landscape photograph instead and never
    // downloads the movie at all.
    const isWideScreen =
      typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 1024px)').matches;
    if (isWideScreen) return;
    const prefersInteractionOnly =
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(max-width: 767px)').matches) ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches);
    // The movie is decorative motion: visitors who ask for reduced motion keep the still poster.
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onIdle = () => {
      if (prefersInteractionOnly || prefersReducedMotion) return;
      // Respect data-saver users: never force the 3.6 MB movie on them.
      const conn = (navigator as Navigator & {
        connection?: { saveData?: boolean };
      }).connection;
      if (conn?.saveData) return;
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => window.setTimeout(startVideo, 1800));
      } else {
        window.setTimeout(startVideo, 3500);
      }
      cleanup();
    };
    const onInteraction = () => {
      if (prefersReducedMotion) return cleanup();
      startVideo();
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener('load', onIdle);
      window.removeEventListener('pointerdown', onInteraction, { passive: true } as any);
      window.removeEventListener('keydown', onInteraction, { passive: true } as any);
    };
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      onIdle();
    } else {
      window.addEventListener('load', onIdle, { once: true });
    }
    // If the load event already fired before the listener attached, ensure idle
    // start still happens and that interaction still triggers the video.
    window.addEventListener('pointerdown', onInteraction, { passive: true } as any);
    window.addEventListener('keydown', onInteraction, { passive: true } as any);
    return cleanup;
  }, []);

  // Mobile: prefer the lightweight poster. The video only loads above the fold
  // on desktop; below a small breakpoint we never mount it unless the user
  // explicitly interacts (pointer/key), which the effect above already honors.

  return (
    <Layout>
      {/* Hero Section — Cinematic Video */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
                {/* Background: poster + optional video. Renders immediately on first paint;
            the video only mounts once the page is idle (see heroVideoReady). */}
        <div className="absolute inset-0 z-0 bg-black">
          {/* Two intentional compositions rather than one stretched frame: a
              landscape photograph from the official library on wide screens, and
              the portrait poster (the first frame of the hero footage) on phones,
              where the footage itself is native. */}
          <picture>
            <source
              media="(min-width: 1024px)"
              type="image/webp"
              srcSet="/images/hero/sahara-caravan-desktop-1280w.webp 1280w, /images/hero/sahara-caravan-desktop-1920w.webp 1920w"
              sizes="100vw"
              width={1920}
              height={1080}
            />
            <img
              src="/images/hero/sahara-camel-riders-poster.webp"
              width={720}
              height={1280}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </picture>
          {heroVideoReady && (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover"
              aria-hidden="true"
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          )}
          {/* Layered scrims. The desktop frame is a bright dusk sky, so the
              centre needs its own veil for the headline to stay legible — the
              phone poster is darker and needs less. */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
          <div className="absolute inset-0 bg-black/15 lg:bg-black/35" />
        </div>


                {/* Hero Content — the LCP heading renders immediately (no opacity
            /translate gate) so Largest Contentful Paint is not delayed by
            framer-motion hydration. Decorative tagline & CTA animations remain
            for the cinematic feel. */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <motion.span
            /* Animating letter-spacing re-ran layout on every frame for 1.4s
               starting 0.4s in — i.e. straight through the LCP window — which
               is the forced reflow PageSpeed attributed to the animation code.
               The final spacing is already applied by `tracking-[0.25em]` in
               className, so fading in on opacity alone renders the same end
               state on the compositor without touching layout. */
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.4 }}
            className="text-primary font-bold tracking-[0.25em] uppercase text-xs md:text-sm mb-8 block drop-shadow-md"
          >
            {t('hero_tagline')}
          </motion.span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-[6rem] xl:text-[7rem] text-white mb-5 md:mb-6 leading-[1.05] drop-shadow-2xl">
            {t('hero_heading1')}<br />{t('hero_heading2')}
                    </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="text-white/80 text-base md:text-lg lg:text-xl max-w-xl mx-auto mb-8 md:mb-12 font-light tracking-wide px-4"
          >
            {t('hero_subtext')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
          >
              <Link
                href="/tours"
                className="w-full sm:w-auto bg-primary text-primary-foreground px-6 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-primary/90 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(201,168,76,0.5)]"
              >
                {t('hero_cta_tours')}
              </Link>
              <Link
                href="/trip-builder"
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/40 px-6 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-white/20 hover:border-white/70 transition-all hover:-translate-y-1 flex items-center justify-center text-center"
              >
                {t('hero_cta_plan')}
              </Link>
                        </motion.div>
          </div>

          {/* Scroll Indicator */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2, repeat: Infinity, repeatType: "reverse" as const }}
          aria-label={t('hero_scroll')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-xs tracking-[0.3em] uppercase font-medium">{t('hero_scroll')}</span>
          <span aria-hidden="true" className="block w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.button>
      </section>

      {/* Trip Finder CTA — replaces the old desktop-only (hidden below "lg")
          select-based search bar, which left mobile visitors with no inline
          discovery tool at all. Links to the guided /trip-finder page, which
          works identically well on every screen size and shares its filter
          logic with /tours, so there is only one discovery tool to maintain
          rather than two that could silently drift apart. */}
      <section className="relative z-20 -mt-10 md:-mt-16 container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-background/90 backdrop-blur-xl border border-border shadow-2xl p-5 md:p-7 rounded-2xl flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        >
          <div className="flex items-center gap-3 flex-1 text-center sm:text-left">
            <Search className="hidden sm:block w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            <div>
              <p className="font-serif text-lg md:text-xl text-foreground">{t('tf_heading')}</p>
              <p className="text-sm text-muted-foreground">{t('tf_sub')}</p>
            </div>
          </div>
          <Link
            href="/trip-finder"
            className="w-full sm:w-auto shrink-0 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            {t('tf_badge')} <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </section>

      {/* Limited-time 2026 promotion */}
      <PromoBanner />

      {/* Featured Tours */}
      <section className="py-16 md:py-24 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_1600px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('section_tours_sub')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">{t('section_tours')}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
            {featuredTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col md:flex-row bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-border hover:border-primary/50"
              >
                <div className="md:w-2/5 h-56 md:h-auto relative overflow-hidden">
                  <img
                    src={tour.image}
                    srcSet={`${tour.image.replace(/\.webp$/, '-480w.webp')} 480w, ${tour.image.replace(/\.webp$/, '-768w.webp')} 768w, ${tour.image} 1200w`}
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 40vw, 20vw"
                    alt={fmtTemplate(t('home_tour_card_alt'), { name: tour.name, duration: tour.duration })}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 bg-background/90 backdrop-blur text-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm border border-border">
                    {tour.duration}
                  </div>
                  <div className="absolute top-3 right-3 md:top-4 md:right-4">
                    <PromoBadge />
                  </div>
                </div>
                <div className="md:w-3/5 p-5 md:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3 md:mb-4 group-hover:text-primary transition-colors">{tour.name}</h3>
                    <ul className="space-y-2 mb-4 md:mb-6">
                      {tour.highlights.slice(0, 4).map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <div>
                      {hasPublishedPrice(tour.price) && (
                        <span className="text-xs text-muted-foreground uppercase tracking-wider block">{t('from')}</span>
                      )}
                      <PriceTag price={tour.price} size="md" />
                    </div>
                    <Link href={`/tours/${tour.id}`} className="bg-foreground text-background hover:bg-primary hover:text-primary-foreground px-5 md:px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md group-hover:shadow-lg">
                      {t('tours_view')}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16">
            <Link href="/tours" className="inline-flex items-center gap-2 border-b-2 border-primary text-foreground font-bold pb-1 hover:text-primary transition-colors">
              {t('explore_tours')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Sahara Itineraries — the Marrakech-vs-Fes route choice, shown
          as real bookable products. Deliberately excludes any tour already
          shown in Featured Tours above (see SAHARA_CROSSING_TOUR_IDS in
          tour-hierarchy.ts) so the two sections never repeat a card. */}
      <section className="py-16 md:py-24 bg-muted/40 border-y border-border [content-visibility:auto] [contain-intrinsic-size:auto_900px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_sahara_sub')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">{t('home_sahara_heading')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {saharaTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16">
            <Link href="/desert-tours" className="inline-flex items-center gap-2 border-b-2 border-primary text-foreground font-bold pb-1 hover:text-primary transition-colors">
              {t('nav_sahara_desert_tours')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Experience the Sahara — Cinematic Video. Placed right after the
          itinerary cards above to reinforce the Sahara theme visually. */}
      <section className="relative py-20 md:py-32 lg:py-40 bg-card border-y border-border overflow-hidden [content-visibility:auto] [contain-intrinsic-size:auto_800px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_exp_sahara')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('home_exp_title')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              {t('home_exp_sub')}
            </p>
          </div>
          <CinematicVideo
            src="/videos/sahara-experience.mp4"
            poster="/images/personal/luxury-camp-dusk-768w.webp"
            alt={t('home_exp_video_alt')}
            autoPlay={false}
            aspectClass="aspect-video"
            className="max-w-5xl mx-auto"
          />
          <div className="text-center mt-8 md:mt-10">
            <Link href="/tours" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-lg">
              {t('hero_cta_tours')} <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tours by Departure City — where does your journey begin? Product
          discovery first: pick a city, see its real tours update below,
          without leaving the page. */}
      <section className="py-16 md:py-24 bg-muted/40 border-y border-border [content-visibility:auto] [contain-intrinsic-size:auto_1100px]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('section_tours_sub')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">{t('home_depart_heading')}</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-base md:text-lg">{t('home_depart_sub')}</p>
          </div>

          {/* City selector — swipeable/draggable on touch, arrow-key and
              prev/next-button accessible on desktop. No autoplay, so it never
              moves unless the visitor drags, swipes, clicks or presses a key. */}
          <Carousel opts={{ align: 'start', dragFree: true }} className="mb-10 md:mb-12">
            <CarouselContent>
              {toursByCity.map(({ hub, tours: cityTours }) => (
                <CarouselItem key={hub.id} className="basis-[42%] sm:basis-[30%] md:basis-1/5">
                  <button
                    type="button"
                    onClick={() => setDepartCity(hub.id)}
                    aria-pressed={departCity === hub.id}
                    className={`group block w-full text-left rounded-2xl overflow-hidden border transition-all duration-300 ${
                      departCity === hub.id
                        ? 'border-primary shadow-lg ring-2 ring-primary/30'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="h-28 md:h-32 relative overflow-hidden">
                      <img
                        src={hub.heroImage}
                        srcSet={`${hub.heroImage.replace(/\.webp$/, '-480w.webp')} 480w, ${hub.heroImage.replace(/\.webp$/, '-768w.webp')} 768w, ${hub.heroImage} 1200w`}
                        sizes="(max-width: 639px) 42vw, (max-width: 767px) 30vw, 20vw"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                    </div>
                    <div className="p-3 bg-card">
                      <span className="font-serif text-base md:text-lg text-foreground block truncate">
                        {t(`hub_${hub.id}_name`)}
                      </span>
                      {cityTours.length > 0 && (
                        <span className="text-xs text-muted-foreground">
                          {fmtTemplate(t('home_depart_tour_count'), { n: cityTours.length })}
                        </span>
                      )}
                    </div>
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>

          {/* Selected city's real tours — updates in place, no page reload. */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedDeparture.tours.slice(0, 6).map((tour) => (
              <TourCard key={tour.id} tour={tour} compact />
            ))}
          </div>

          <div className="text-center mt-10 md:mt-14">
            <Link
              href={`/tours/from-${selectedDeparture.hub.slug}`}
              className="inline-flex items-center gap-2 border-b-2 border-primary text-foreground font-bold pb-1 hover:text-primary transition-colors"
            >
              {fmtTemplate(t('home_depart_view_all'), { city: t(`hub_${selectedDeparture.hub.id}_name`) })} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Day Trips & Experiences — all four real day-trip products, shown as
          compact TourCards. Previously only visible on /day-trips itself. */}
      <section className="py-16 md:py-24 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_daytrips_sub')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">{t('home_daytrips_heading')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dayTripTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} compact />
            ))}
          </div>

          <div className="text-center mt-10 md:mt-14">
            <Link href="/day-trips" className="inline-flex items-center gap-2 border-b-2 border-primary text-foreground font-bold pb-1 hover:text-primary transition-colors">
              {t('nav_day_trips')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Student Tours teaser — poster image only, never the hero video, so the
          homepage keeps its weight. Full cinematic experience lives on /student-tours. */}
      <section className="bg-background border-b border-border [content-visibility:auto] [contain-intrinsic-size:auto_420px]">
        <div className="container mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-8 md:gap-14 items-center">
          <div className="aspect-[16/9] overflow-hidden order-2 md:order-1">
            <picture>
              {/* `sizes` must describe the real box, not the viewport: this image
                  lives in a `container px-4` grid that is 1 column below md and
                  2 columns (gap-14) above it, so it is never 100vw/50vw. The old
                  values overstated the width and pushed the browser onto a larger
                  candidate than the ~397px it actually paints on mobile. */}
              <source type="image/webp"
                sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) calc((100vw - 5.5rem) / 2), 596px"
                srcSet="/images/student-tours/student-group-atlas-flag-480w.webp 480w, /images/student-tours/student-group-atlas-flag-704w.webp 704w, /images/student-tours/student-group-atlas-flag-768w.webp 768w, /images/student-tours/student-group-atlas-flag-1280w.webp 1280w" />
              <img src="/images/student-tours/student-group-atlas-flag.jpg"
                alt={t('st_16_alt')} width={1600} height={863} loading="lazy" decoding="async"
                className="w-full h-full object-cover" />
            </picture>
          </div>
          <div className="order-1 md:order-2">
            {/* The hard-coded brand gold (#C9A84C) measured 2.16:1 against the
                light background at this 12px size. `text-primary-text` is the
                same hue at AA-compliant lightness (4.69:1). */}
            <span className="text-[12px] font-semibold uppercase block mb-4 text-primary-text" style={{ letterSpacing: '0.2em' }}>
              {t('st_home_eyebrow')}
            </span>
            <h2 className="font-serif text-2xl md:text-4xl text-foreground font-light leading-tight">{t('st_home_h2')}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t('st_home_body')}</p>
            <Link href="/student-tours"
              className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 bg-foreground text-background text-sm font-semibold hover:bg-primary transition">
              {t('st_home_cta')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-16 md:py-24 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_900px]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12 md:mb-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('section_destinations_sub')}</span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">{t('section_destinations')}</h2>
            </motion.div>
            <Link href="/destinations" className="hidden md:flex items-center gap-2 text-foreground font-semibold hover:text-primary transition-colors">
              {t('view_all')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            {destinations.slice(0, 6).map((dest) => (
              <motion.div key={dest.id} variants={fadeInUp} className="group relative h-72 md:h-[420px] rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:shadow-primary/20 transition-all duration-500 border border-transparent hover:border-primary/50">
                <Link href={`/destinations/${dest.id}`} className="absolute inset-0 z-10" aria-label={fmtTemplate(t('home_dest_explore_aria'), { name: dest.name })} />
                <img
                  src={dest.image}
                  srcSet={`${dest.image.replace(/\.webp$/, '-480w.webp')} 480w, ${dest.image.replace(/\.webp$/, '-768w.webp')} 768w, ${dest.image} 1200w`}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  alt={destinationImageAlt(dest, `${dest.name} — ${dest.shortDesc}`, t('dest_alt_unverified'))}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-5 md:p-6 z-20 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary-text text-xs font-bold tracking-wider uppercase mb-2 block drop-shadow-md">{categoryLabel(dest.category, lang)}</span>
                  <h3 className="font-serif text-xl md:text-2xl mb-1 drop-shadow-md">{dest.name}</h3>
                  <div className="flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2 text-primary">
                    {t('explore')} <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Morocco Map — real Leaflet + OpenStreetMap */}
      <section className="py-16 md:py-24 bg-card border-y border-border [content-visibility:auto] [contain-intrinsic-size:auto_800px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_map_eyebrow')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('section_map')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">{t('section_map_sub')}</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <MapSection />
          </div>
        </div>
      </section>

      {/* Luxury Desert Experience full width */}
      <section className="relative py-24 md:py-40 lg:py-48 overflow-hidden [content-visibility:auto] [contain-intrinsic-size:auto_700px]">
                <div className="absolute inset-0 z-0">
          <img src="/images/personal/luxury-camp-dusk.webp"
            srcSet="/images/personal/luxury-camp-dusk-480w.webp 480w, /images/personal/luxury-camp-dusk-768w.webp 768w, /images/personal/luxury-camp-dusk.webp 1200w"
            sizes="100vw"
            width={1200}
            height={1200} alt={t('home_luxury_camp_alt')} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4 flex justify-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-background/95 backdrop-blur-md p-6 md:p-14 rounded-3xl max-w-xl shadow-2xl border border-white/10"
          >
            <Star className="w-8 h-8 text-primary mb-4 md:mb-6" />
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4 md:mb-6">{t('section_luxury_camp')}</h2>
            <p className="text-muted-foreground text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              {t('section_luxury_camp_sub')}
            </p>
            <Link href="/contact" className="inline-block bg-primary text-primary-foreground px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.3)]">
              {t('book_experience')}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About teaser — the people behind the journeys */}
      <section className="py-20 md:py-32 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_600px]">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <figure className="rounded-3xl overflow-hidden border border-border max-w-xl w-full mx-auto lg:mx-0">
            <img
              src="/images/about/about-dune-960.webp"
              srcSet="/images/about/about-dune-640.webp 640w, /images/about/about-dune-960.webp 960w, /images/about/about-dune-1600.webp 1600w"
              sizes="(max-width: 1024px) 100vw, 50vw"
              width={1600}
              height={1067}
              alt={t('home_about_photo_alt')}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover"
            />
            <figcaption className="flex items-center gap-2.5 px-5 py-4 bg-card border-t border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span className="font-serif text-foreground">Mohamed Boughrara</span>
              <span aria-hidden="true" className="text-primary">·</span>
              <span className="text-muted-foreground text-sm">{t('home_about_caption_role')}</span>
            </figcaption>
          </figure>
          <div className="text-center lg:text-left">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_about_kicker')}</span>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6 leading-tight">{t('home_about_h2')}</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-4">{t('home_about_p')}</p>
            <p className="font-serif text-lg text-foreground mb-8">{t('home_about_sub')}</p>
            <Link href="/about" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:-translate-y-1">
              {t('home_about_cta')} <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 lg:py-40 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('section_why_us')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">{t('section_why_sub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {[
              { t: t('why_local_experts'), i: MapPin },
              { t: t('why_private_tours'), i: Star },
              { t: t('why_multilingual'), i: Users },
              { t: t('why_luxury_riads'), i: CheckCircle2 },
              { t: t('why_pricing'), i: ShieldCheck },
              { t: t('why_support'), i: Phone }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 md:p-8 bg-card rounded-3xl border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                  <feature.i className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                                                  <h3 className="font-bold text-foreground text-base md:text-lg mb-2">{feature.t}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we can actually show: counts from our own data, where we are,
          how booking works, and the reviews themselves. No awards, ratings or
          traveller counts are claimed — nothing in this project evidences them. */}
      <section className="bg-background py-8 md:py-10 border-b border-border z-10 relative [content-visibility:auto] [contain-intrinsic-size:auto_120px]">
        <div className="container mx-auto px-4">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center lg:gap-14">
            {TRUST_SIGNALS.map((signal) => {
              const label = fmtTrust(t(signal.key), signal.count);
              const inner = (
                <>
                  <signal.icon className="w-6 h-6 md:w-7 md:h-7 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-xs md:text-sm font-semibold text-foreground text-center leading-snug">{label}</span>
                </>
              );
              return (
                <li key={signal.key} className="flex flex-col items-center gap-2">
                  {signal.external ? (
                    <a href={signal.href} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 hover:text-primary transition-colors">{inner}</a>
                  ) : (
                    <Link href={signal.href} className="flex flex-col items-center gap-2 hover:text-primary transition-colors">{inner}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Book With Confidence — trust/value row. Replaces the former six-photo
          "Signature Morocco" decorative grid (no links, all six images reused
          elsewhere on the site — see the HOME_TRUST_CARDS comment above) with
          five evidence-based reasons to trust and book: every claim traces to
          existing, already-published content (Why Choose Us / About page
          stats / the real trip-builder, WhatsApp and reviews architecture),
          not invented years, counts, awards or certifications. */}
      <section className="py-16 md:py-24 bg-card border-y border-border [content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-14">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">
              {t('home_trust_kicker')}
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">
              {t('home_trust_title')}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              {t('home_trust_sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {HOME_TRUST_CARDS.map((card, index) => {
              // card5's href is built at module scope (no `lang` available
              // there), so its page URL is recomputed here with the real
              // current language instead of being baked in as English-only.
              const href = card.titleKey === 'home_trust_card5_title'
                ? `${contactInfo.whatsapp}?text=${encodeURIComponent(`${defaultMessageForRoute('/')}\n\nPage visited:\n${absoluteUrl(lang, '/')}`)}`
                : card.href;
              const inner = (
                <>
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0 w-fit">
                    <card.icon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-foreground text-base md:text-lg mt-4 mb-2 flex items-center gap-1.5 group-hover:text-primary transition-colors">
                    {t(card.titleKey)}
                    <ChevronRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(card.descKey)}</p>
                  {card.titleKey === 'home_trust_card4_title' && (
                    <div className="flex items-center gap-3 mt-4 text-muted-foreground">
                      <SiGoogle className="w-4 h-4" aria-hidden="true" />
                      <SiTripadvisor className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </>
              );
              const cardClass =
                'group flex h-full flex-col rounded-3xl border border-border bg-background p-6 md:p-7 transition-all duration-300 hover:shadow-lg hover:border-primary/30';
              return (
                <motion.div
                  key={card.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  {card.kind === 'internal' ? (
                    <Link href={href} className={cardClass}>{inner}</Link>
                  ) : (
                    <a
                      href={href}
                      target={card.kind === 'external' ? '_blank' : undefined}
                      rel={card.kind === 'external' ? 'noopener noreferrer' : undefined}
                      className={cardClass}
                    >
                      {inner}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="py-16 md:py-24 bg-card border-y border-border [content-visibility:auto] [contain-intrinsic-size:auto_900px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('section_reviews_sub')}</span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('section_reviews')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {reviewData.map((review, i) => (
              <ReviewCard
                key={review.id}
                index={i}
                name={t(review.nameKey)}
                country={review.country}
                quote={t(review.quoteKey)}
                tour={t(review.tourKey)}
                rating={review.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Also on Tripadvisor — deliberately its own section, visually and
          structurally separate from the Google reviews above: its own
          heading, its own source badge (Tripadvisor's own widget branding,
          not ours), its own outbound link. Nothing here is merged with
          verifiedGoogleReviews or Google's rating/review count.
          Mounted eagerly, NOT behind LazyMount: the official widget script
          only enhances the DOM via a `window.onload = window.taValidate`
          hook it registers itself once it finishes loading (confirmed by
          reading its actual response body). Gating the mount behind
          LazyMount's scroll-triggered IntersectionObserver reliably delayed
          that registration until after `window.onload` had already fired,
          so the hook was set but never invoked and the widget never
          progressed past its static logo fallback — confirmed via a real
          Chromium test. Mounting immediately (the external script itself
          stays `async`, so this costs nothing on the critical path) lets
          the registration happen before `load` fires. */}
      <section className="py-12 md:py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 max-w-xl text-center">
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">{t('tripadvisor_section_title')}</h2>
          <div className="flex justify-center mb-6">
            <TripadvisorWidget />
          </div>
          <a
            href={contactInfo.tripadvisor}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 text-primary-text font-bold hover:underline"
          >
            {t('tripadvisor_read_reviews')} <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* How Booking Works — same component used on /book and tour-detail, so
          the payment sequence shown here can never drift from the FAQ/book page. */}
      <section className="py-16 md:py-24 bg-muted/40 border-b border-border [content-visibility:auto] [contain-intrinsic-size:auto_500px]">
        <div className="container mx-auto px-4 max-w-5xl">
          <HowBookingWorks t={t} />
        </div>
      </section>

      {/* FAQ — a real six-question subset of the full /faq page, picked by
          fixed index into the canonical English faqData order (see
          HOME_FAQ_INDICES above), not by matching translated question text. */}
      {homeFaqs.length > 0 && (
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <span className="text-primary-text font-bold tracking-wider uppercase text-sm mb-3 block">{t('home_faq_sub')}</span>
              <h2 className="font-serif text-3xl md:text-5xl text-foreground">{t('home_faq_heading')}</h2>
            </div>
            <div className="space-y-4">
              {homeFaqs.map((faq, i) => (
                <details key={i} className="group bg-card border border-border rounded-2xl p-6 open:shadow-lg transition-all">
                  <summary
                    onClick={() => trackEvent('faq_open', { page: 'home', question: faq.question })}
                    className="flex items-center justify-between cursor-pointer font-semibold text-foreground text-lg"
                  >
                    {faq.question}
                    <ChevronRight className="w-5 h-5 text-primary group-open:rotate-90 transition-transform shrink-0 ml-4" />
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/faq" className="inline-flex items-center gap-2 border-b-2 border-primary text-foreground font-bold pb-1 hover:text-primary transition-colors">
                {t('view_all')} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Plan Your Journey — Elegant CTA. Two explicit paths to contact us:
          the trip builder, or a direct WhatsApp message. */}
      <section id="planner" className="py-20 md:py-32 lg:py-40 bg-muted border-b border-border [content-visibility:auto] [contain-intrinsic-size:auto_400px]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-background rounded-3xl p-6 md:p-16 shadow-xl border border-border relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('section_planner')}</h2>
              <p className="text-muted-foreground mb-8 md:mb-10 max-w-xl mx-auto text-base md:text-lg">{t('section_planner_sub')}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link href="/trip-builder" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 md:px-10 py-3.5 md:py-4 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:shadow-[0_8px_30px_rgba(201,168,76,0.4)] hover:-translate-y-1">
                  {t('section_planner_cta')} <ChevronRight className="w-5 h-5" />
                </Link>
                <a
                  href={`${contactInfo.whatsapp}?text=${encodeURIComponent(`${defaultMessageForRoute('/')}\n\nPage visited:\n${absoluteUrl(lang, '/')}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-background border border-border text-foreground px-6 md:px-10 py-3.5 md:py-4 rounded-full font-bold tracking-wide hover:border-primary/50 hover:text-primary transition-all hover:-translate-y-1"
                >
                  <SiWhatsapp className="w-5 h-5" aria-hidden="true" /> {t('contact_whatsapp_label')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where to start — the discovery band. Secondary "more ways to
          explore" navigation: the sections above already answer "what tour
          is right for me" more concretely, so this now serves visitors who
          have scrolled the whole page and still want more browsing options. */}
      <section className="py-16 md:py-24 bg-background border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-2xl mb-10 md:mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{t('home_start_title')}</h2>
            <p className="text-muted-foreground leading-relaxed">{t('home_start_sub')}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISCOVERY.map((door) => (
              <li key={door.href}>
                <Link
                  href={door.href}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
                >
                  <span className="flex items-center gap-2 font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                    {t(door.label)}
                    <ChevronRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-muted-foreground leading-relaxed">{t(door.desc)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* IG Gallery */}
      <section className="py-16 md:py-24 bg-background [content-visibility:auto] [contain-intrinsic-size:auto_800px]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground mb-4">{t('section_instagram')}</h2>
          <a href="https://www.instagram.com/morocco_grand_adventure/" target="_blank" rel="noreferrer" className="text-primary-text font-bold hover:underline mb-8 md:mb-12 inline-block">@morocco_grand_adventure</a>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {igItems.map((item, num) => (
              <div key={num} className="aspect-square relative group overflow-hidden rounded-xl border border-border">
                <img
                    src={item.src}
                    srcSet={`${item.src.replace(/\.webp$/, '-480w.webp')} 480w, ${item.src.replace(/\.webp$/, '-768w.webp')} 768w, ${item.src}`}
                    sizes="(max-width: 768px) 46vw, 23vw"
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    width={768}
                    height={768}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
}
