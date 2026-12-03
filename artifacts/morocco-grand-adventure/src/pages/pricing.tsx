// ─────────────────────────────────────────────────────────────────────────────
// Pricing Transparency page (/pricing).
//
// Morocco Grand Adventure prices every trip individually — there is no fixed
// price or published range on this page, by explicit business rule. This page
// explains the real factors that shape a quote and the real policy every
// quote follows (meals, the booking/deposit sequence), reusing the already-
// confirmed MGA policy from src/data/tour-inclusions.ts and HowBookingWorks
// rather than inventing anything new. Copy lives in
// src/i18n/gaps/price-guide.ts for all eleven languages.
// ─────────────────────────────────────────────────────────────────────────────
import { CalendarDays, Users, Sun, Car, ListChecks, UtensilsCrossed, XCircle, Tent, Sparkles } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { ExperiencePage } from '../components/ExperiencePage';
import { HowBookingWorks } from '../components/tours/HowBookingWorks';
import { useLanguage } from '@/contexts/LanguageContext';
import { contactInfo } from '@/data/content';
import { absoluteUrl } from '@/lib/shareUrl';
import { getLocalizedTour } from '@/i18n/content';
import { Link } from 'wouter';
import { trackEvent } from '@/lib/analytics';

const FEATURED_TOUR_IDS = ['7-day-imperial-cities-sahara-escape', '3-day-sahara-marrakech', 'family-morocco-adventure'];

export default function Pricing() {
  const { t, lang } = useLanguage();

  const quoteMessage = "Hello Morocco Grand Adventure, I'd like a personalized quote for a private Morocco trip.";
  const whatsappHref = `${contactInfo.whatsapp}?text=${encodeURIComponent(`${quoteMessage}\n\nPage visited:\n${absoluteUrl(lang, '/pricing')}`)}`;

  const factors = [
    { icon: Tent, title: t('pg_factor_accom_t'), desc: t('pg_factor_accom_d') },
    { icon: Users, title: t('pg_factor_group_t'), desc: t('pg_factor_group_d') },
    { icon: Sun, title: t('pg_factor_season_t'), desc: t('pg_factor_season_d') },
    { icon: Car, title: t('pg_factor_vehicle_t'), desc: t('pg_factor_vehicle_d') },
    { icon: CalendarDays, title: t('pg_factor_days_t'), desc: t('pg_factor_days_d') },
  ];

  const featuredTours = FEATURED_TOUR_IDS.map((id) => getLocalizedTour(id, lang)).filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));

  return (
    <ExperiencePage
      id="pricing"
      heroImage="/images/catalog/luxury-desert-camp-sunset-merzouga.webp"
      heroAlt={t('pg_hero_title')}
      breadcrumbName={t('pg_nav_label')}
      title={t('pg_hero_title')}
      subtitle={t('pg_hero_sub')}
      ctaText={t('pg_custom_cta')}
      ctaLink="/trip-builder"
    >
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-muted-foreground">{t('pg_intro_p1')}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-3xl md:text-5xl text-foreground">{t('pg_factors_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {factors.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="rounded-2xl border border-border bg-background p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground leading-snug">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ListChecks className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl text-foreground mb-3">{t('pg_incl_title')}</h2>
            <p className="text-muted-foreground leading-relaxed">{t('pg_incl_p')}</p>
            <div className="mt-5 flex items-start gap-3 rounded-2xl bg-muted/50 p-4">
              <UtensilsCrossed className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-foreground">{t('pg_meals_t')}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t('pg_meals_p')}</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <XCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl text-foreground mb-3">{t('pg_excl_title')}</h2>
            <p className="text-muted-foreground leading-relaxed">{t('pg_excl_p')}</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Tent className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{t('pg_camp_title')}</h2>
          <p className="text-muted-foreground leading-relaxed">{t('pg_camp_p')}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{t('pg_custom_title')}</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{t('pg_custom_p')}</p>
          <Link
            href="/trip-builder"
            onClick={() => trackEvent('experience_cta_click', { experience: 'pricing', cta: 'custom_itinerary', destination: '/trip-builder' })}
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-7 py-3.5 rounded-full font-bold hover:bg-primary transition-colors"
          >
            {t('pg_custom_cta')}
          </Link>
        </div>

        {featuredTours.length > 0 && (
          <div className="container mx-auto px-4 max-w-5xl mt-14">
            <div className="grid gap-4 sm:grid-cols-3">
              {featuredTours.map((tour) => (
                <Link
                  key={tour.id}
                  href={`/tours/${tour.id}`}
                  onClick={() => trackEvent('trip_finder_result_click', { tour_id: tour.id, source_page: 'pricing' })}
                  className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{tour.duration}</p>
                  <h3 className="font-serif text-lg text-foreground leading-snug">{tour.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-5xl text-foreground">{t('pg_quote_title')}</h2>
          </div>
          <HowBookingWorks t={t} />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{t('pg_cta_title')}</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">{t('pg_cta_sub')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source_page: 'pricing', placement: 'quote_cta' })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-[#0d2b1d] px-7 py-3.5 rounded-full font-bold hover:bg-[#1fb959] transition-all"
            >
              <SiWhatsapp className="w-5 h-5" aria-hidden="true" /> {t('pg_cta_whatsapp')}
            </a>
            <Link
              href="/contact"
              onClick={() => trackEvent('experience_cta_click', { experience: 'pricing', cta: 'contact', destination: '/contact' })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-foreground text-foreground px-7 py-3.5 rounded-full font-bold hover:bg-foreground hover:text-background transition-all"
            >
              {t('pg_cta_contact')}
            </Link>
          </div>
        </div>
      </section>
    </ExperiencePage>
  );
}
