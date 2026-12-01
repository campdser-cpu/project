import { motion } from 'framer-motion';
import { SiWhatsapp } from 'react-icons/si';
import { contactInfo } from '@/data/contactInfo';
import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { absoluteUrl } from '@/lib/shareUrl';
import type { Lang } from '@/i18n';

export type WhatsAppButtonContext = {
  tour?: {
    name: string;
    slug?: string;
  };
  destination?: {
    name: string;
  };
  article?: {
    title: string;
  };
  message?: string;
};

/**
 * Build a contextual WhatsApp intro message based on the current route
 * so travelers get a page-relevant message instead of a generic one.
 */
export function defaultMessageForRoute(path: string): string {
  const base = (msg: string) =>
    `Hello Morocco Grand Adventure, ${msg} I'd like to travel around available dates for my group. Could you please send me the available options and details?`;

  if (path === '/' || path === '') {
    return 'Hello Morocco Grand Adventure, I’m interested in planning a Morocco trip with you. I’d like to travel around available dates for my group. Could you please send me the available options and details?';
  }
  if (/^\/desert-tours/.test(path)) return base('I’m interested in a Sahara desert trip.');
  if (/^\/camel-trekking/.test(path)) return base('I’m interested in camel trekking.');
  if (/^\/4x4-tours/.test(path)) return base('I’m interested in a 4x4 desert tour.');
  // More specific city/duration hub first, so it doesn't fall into the
  // generic single-tour line below (e.g. /tours/from-marrakech/3-days).
  if (/^\/tours\/from-/.test(path)) return base('I’m interested in a private Morocco tour from this city — could you help me choose an itinerary?');
  if (/^\/tours\/.+/.test(path)) return base('I’m interested in this tour — could you check availability for me?');
  if (/^\/tours$/.test(path)) return base('I’m interested in a private Morocco tour — I’d like help choosing an itinerary.');
  if (/^\/blog\/.+/.test(path)) return base('I’m interested in this Morocco itinerary from your blog.');
  if (/^\/luxury-camp/.test(path)) return base('I’m interested in your luxury desert camp.');
  if (/^\/marrakech-tours/.test(path)) return base('I’m interested in a Marrakech tour.');
  if (/^\/fes-tours/.test(path)) return base('I’m interested in a Fès tour.');
  if (/^\/agadir-tours/.test(path)) return base('I’m interested in an Agadir tour.');
  if (/^\/casablanca-tours/.test(path)) return base('I’m interested in a Casablanca tour.');
  if (/^\/day-trips/.test(path)) return base('I’m interested in a day trip.');
  if (/^\/merzouga-guide/.test(path)) return base('I’m interested in a Merzouga desert trip.');
  if (/^\/destinations\/.+/.test(path)) return base('I’m interested in this destination.');
  if (/^\/destinations/.test(path)) return base('I’m interested in visiting Morocco.');
  if (/^\/trip-builder/.test(path)) return base('I’d like help building a custom Morocco trip.');
  if (/^\/about/.test(path)) return base('I’d like to learn more and plan a trip.');
  return base('I’m interested in your Morocco tours.');
}

/**
 * Shared by WhatsAppButton and StickyBookingCTA so both the desktop floating
 * button and the mobile sticky bar say the same thing for the same page —
 * priority: explicit message → tour/destination/article context → generic
 * route-derived default. Keeping this in one place means a tour/destination
 * page is never "contextual on desktop, generic on mobile" by accident.
 *
 * Always ends with the exact page the visitor messaged us from (reusing the
 * same absoluteUrl() the site's own ShareButton already uses to build real,
 * canonical links), so a reply never has to ask "which tour/page is this?".
 */
export function contextualWhatsAppMessage(path: string, lang: Lang, ctx?: WhatsAppButtonContext): string {
  const base = (() => {
    if (ctx?.message) return ctx.message;
    if (ctx?.tour?.name) {
      return `Hello Morocco Grand Adventure, I'm interested in ${ctx.tour.name}. I'd like to travel around available dates for my group. Could you please send me the available options and details?`;
    }
    if (ctx?.destination?.name) {
      return `Hello Morocco Grand Adventure, I'm interested in a ${ctx.destination.name} desert trip. I'd like to travel around available dates for my group. Could you please send me the available options and details?`;
    }
    if (ctx?.article?.title) {
      return `Hello Morocco Grand Adventure, I'm interested in "${ctx.article.title}". I'd like to travel around available dates for my group. Could you please send me the available options and details?`;
    }
    return defaultMessageForRoute(path);
  })();
  return `${base}\n\nPage visited:\n${absoluteUrl(lang, path)}`;
}

export function WhatsAppButton({ tour, destination, article, message }: WhatsAppButtonContext = {}) {
  const { t, lang } = useLanguage();
  const [location] = useLocation();
  const whatsappMessage = contextualWhatsAppMessage(location, lang, { tour, destination, article, message });

  return (
    // Hidden below lg: on phones, StickyBookingCTA already surfaces a WhatsApp
    // button in its bottom bar once the visitor scrolls. Showing both at once
    // stacks a floating circle directly over that bar's own WhatsApp/Call
    // buttons at the same bottom-6 offset — this avoids the overlap rather
    // than duplicating the contact path on a screen with no room for both.
    <div className="fixed bottom-6 right-6 z-50 hidden items-center group lg:flex">
      <div className="hidden md:block mr-4 bg-white text-foreground px-4 py-2 rounded-xl shadow-lg border border-border opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none font-bold text-sm">
        {t('wa_book_now')}
      </div>
      <motion.a
        href={contactInfo.whatsapp + (whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : '')}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative bg-[#25D366] text-[#0d2b1d] w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:shadow-2xl hover:shadow-[#25D366]/40 transition-shadow"
        aria-label={t('wa_book_now')}
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
        <SiWhatsapp className="w-7 h-7 relative z-10" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
