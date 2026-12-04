import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { CheckCircle2, Star, MapPin, Clock, Users, ChevronRight, Plus, Minus } from 'lucide-react';
import { defaultTrustBadges } from '../components/ExperiencePage';
import { getLocalizedTours } from '@/i18n/content';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '../components/layout/Layout';
import { SiWhatsapp } from 'react-icons/si';
import { contactInfo } from '@/data/content';
import { contextualWhatsAppMessage } from '../components/ui/WhatsAppButton';
import { CinematicVideo } from '../components/ui/CinematicVideo';
import { StructuredData, buildFaqSchema, buildImageObjectSchema } from '../components/seo/StructuredData';
import { ShareButton } from '../components/ui/ShareButton';

// Official photo-library photographs (src/data/photoLibrary.ts), one per caption.
const LIB = '/images/library/srcset/';
const DESERT_MOMENTS = [
  { name: 'erg-chebbi-dune-sea-morocco-mga-028', width: 1920, height: 1299, alt: 'Tourist in a colourful Moroccan djellaba facing the Erg Chebbi dune sea near Merzouga', caption: 'dt2_moments_cap1' },
  { name: 'erg-chebbi-camel-trekking-sunset-morocco-mga-001', width: 1920, height: 1280, alt: 'Berber guide leading a camel caravan across Erg Chebbi at dusk', caption: 'dt2_moments_cap2' },
  { name: 'couple-sunset-erg-chebbi-morocco-mga-031', width: 1920, height: 1280, alt: 'Silhouette of a couple watching sunset from an Erg Chebbi dune', caption: 'dt2_moments_cap3' },
] as const;

export default function DesertTours() {
  const { t, lang } = useLanguage();
  const [location] = useLocation();
  const tours = getLocalizedTours(lang);
  const desertTours = tours.filter(tour =>
    tour.name.toLowerCase().includes('sahara') ||
    tour.name.toLowerCase().includes('desert') ||
    tour.highlights.some(h => h.toLowerCase().includes('dune') || h.toLowerCase().includes('sahara') || h.toLowerCase().includes('desert'))
  );
  const trustBadges = defaultTrustBadges();

  // Real, factually-supported desert-booking questions — private format, the
  // real desert-route departure cities and duration range, and the confirmed
  // camel-trek/desert-camp pattern already used elsewhere on this page.
  // Distinct from the /tours FAQ to avoid duplicating the same Q&As.
  const faqs = [1, 2, 3, 4].map((n) => ({ question: t(`dt2_faq_q${n}`), answer: t(`dt2_faq_a${n}`) }));
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <Layout>
      <StructuredData id="desert-tours-faq" data={buildFaqSchema(faqs)} />
      <StructuredData
        id="desert-tours-hero-image"
        data={buildImageObjectSchema({
          url: '/images/dest/merzouga.webp',
          width: 1600,
          height: 1067,
          caption: t('dt2_hero_alt'),
        })}
      />
      {/* Hero */}
      <section className="relative h-[70vh] w-full flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            src="/images/dest/merzouga.webp"
            alt={t('dt2_hero_alt')}
            width={1600}
            height={1067}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary font-bold tracking-[0.25em] uppercase text-xs md:text-sm mb-6 block drop-shadow-md">Morocco Grand Adventure</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white mb-6 leading-[1.1] drop-shadow-2xl">{t('dt2_title')}</h1>
            <p className="text-white/80 text-base md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
              {t('dt2_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8">
              <Link href="/tours" className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(201,168,76,0.5)]">
                {t('dt2_cta_explore')}
              </Link>
              <a href={`${contactInfo.whatsapp}?text=${encodeURIComponent(contextualWhatsAppMessage(location, lang))}`} target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/40 px-8 py-3.5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                <SiWhatsapp className="w-4 h-4" aria-hidden="true" /> {t('dt2_whatsapp')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-background py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <span className="text-primary">{badge.icon}</span><span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg dark:prose-invert prose-headings:font-serif mx-auto max-w-none">
            <h2 className="text-4xl mb-6">{t('dt2_intro_heading')}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t('dt2_intro_p1')}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t('dt2_intro_p2')}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {(() => {
                const [before, after] = t('jx_sahara_guide_cta').split('{link}');
                return (
                  <>
                    {before}
                    <Link
                      href="/merzouga-guide/sahara-desert-guide"
                      className="text-primary font-semibold underline decoration-dotted underline-offset-2 hover:text-primary/80"
                    >
                      {t('jx_sahara_guide_link')}
                    </Link>
                    {after}
                  </>
                );
              })()}
            </p>
          </div>
        </div>
      </section>

      {/* Desert moments — curated imagery from the Image-SEO pack */}
      <section className="py-16 md:py-20 bg-background border-t border-border" aria-label="Desert moments in the Sahara">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">{t('dt2_moments_title')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('dt2_moments_sub')}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {DESERT_MOMENTS.map((m) => (
              <figure key={m.name} className="rounded-3xl overflow-hidden shadow-lg border border-border bg-card">
                <img
                  src={`${LIB}${m.name}-768w.webp`}
                  srcSet={`${LIB}${m.name}-480w.webp 480w, ${LIB}${m.name}-768w.webp 768w, ${LIB}${m.name}-1280w.webp 1280w`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  width={m.width}
                  height={m.height}
                  alt={m.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-72 md:h-80 object-cover"
                />
                <figcaption className="px-5 py-4 text-sm text-muted-foreground">{t(m.caption)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Sahara Camel Trek — Cinematic Video */}
      <section className="py-16 md:py-20 bg-card border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-8 md:mb-10">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">{t('desert_camel_eyebrow')}</span>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">{t('desert_camel_heading')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
              {t('desert_camel_sub')}
            </p>
          </div>
          <CinematicVideo
            src="/videos/sahara-desert-camel-trek-atlas-mountains-morocco.mp4"
            poster="/images/personal/dunes-camels-poster.webp"
            alt={t('desert_camel_alt')}
            title={t('desert_camel_title')}
            subtitle={t('desert_camel_subtitle')}
          />
        </div>
      </section>

      {/* Featured Desert Tours */}
      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">{t('dt2_featured')}</span>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground">{t('dt2_featured_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {desertTours.map((tour, i) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/tours/${tour.id}`}
                  className="group block bg-background rounded-3xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                >
                  <div className="h-56 relative overflow-hidden">
                    <img
                      src={tour.image}
                      srcSet={`${tour.image.replace(/\.webp$/, '-480w.webp')} 480w, ${tour.image.replace(/\.webp$/, '-768w.webp')} 768w, ${tour.image} 1200w`}
                      sizes="(max-width: 767px) 100vw, 50vw"
                      alt={tour.name}
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <ShareButton
                      title={tour.name}
                      path={`/tours/${tour.id}`}
                      tone="light"
                      size="sm"
                      className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary mb-3">
                      <Clock className="w-4 h-4" /> {tour.duration}
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-primary transition-colors">{tour.name}</h3>
                    <ul className="space-y-2 mb-4">
                      {tour.highlights.slice(0, 3).map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1 text-primary font-bold text-sm group-hover:underline">
                      {t('dt2_view_details')} <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/tours" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all">
              {t('dt2_view_all')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-5xl text-foreground">{t('dt2_why_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: t('dt2_why1_title'), desc: t('dt2_why1_desc') },
              { icon: Star, title: t('dt2_why2_title'), desc: t('dt2_why2_desc') },
              { icon: Users, title: t('dt2_why3_title'), desc: t('dt2_why3_desc') },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-3xl p-8 border border-border text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — same accordion pattern as tour-detail.tsx */}
      <section className="py-16 md:py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 text-center">{t('td_faq_title')}</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-background border border-border rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-bold text-foreground">{f.question}</span>
                  <span className="shrink-0 text-primary">{openFaq === i ? <Minus className="w-5 h-5" aria-hidden="true" /> : <Plus className="w-5 h-5" aria-hidden="true" />}</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 -mt-1 text-muted-foreground text-sm leading-relaxed">{f.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-muted border-t border-border">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">{t('dt2_ready')}</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">{t('dt2_ready_sub')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/trip-builder" className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold tracking-wide hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-lg">
              {t('dt2_build')}
            </Link>
            <a href={`${contactInfo.whatsapp}?text=${encodeURIComponent(contextualWhatsAppMessage(location, lang))}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-[#0d2b1d] px-8 py-4 rounded-full font-bold tracking-wide hover:bg-[#1fb959] transition-all hover:-translate-y-1 shadow-lg flex items-center gap-2">
              <SiWhatsapp className="w-5 h-5" aria-hidden="true" /> {t('dt2_chat')}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}