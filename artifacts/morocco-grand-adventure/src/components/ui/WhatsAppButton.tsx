import { motion } from 'framer-motion';
import { SiWhatsapp } from 'react-icons/si';
import { contactInfo } from '@/data/contactInfo';
import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';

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
  /** Generic "this {name}" fallback for any page type that isn't a tour,
   * destination or blog article (experience/city-hub/duration-hub/guide/
   * student-tours pages, etc.) — the real page title, supplied by the page
   * itself so the message names the exact thing the visitor is looking at. */
  pageName?: string;
  /** Fully pre-built message, used as-is (escape hatch for flows — Trip
   * Builder, TailorJourney, booking forms — that already construct their own
   * structured, business-specific summary). */
  message?: string;
};

/**
 * The exact absolute URL of the given in-app path, in the given language —
 * matches this site's own canonical convention (home has no trailing slash;
 * see normalizeHomeHref in lib/i18n-routing.ts) so a pasted link always
 * resolves to the real page.
 */
export function absolutePageUrl(lang: string, path: string): string {
  const base = `${contactInfo.website}/${lang}`;
  return path === '/' || path === '' ? base : `${base}${path}`;
}

type TFunction = (key: string) => string;

/**
 * Build a localized, contextual WhatsApp intro message so travelers get a
 * page-relevant message (naming the real tour/page and linking back to the
 * exact page they were on) instead of a generic one, in the language of the
 * page they're browsing. Shared by every WhatsApp entry point on the site —
 * priority: explicit message → tour → destination/article/page name →
 * home/contact → generic fallback. Keeping this in one place means a tour
 * page is never "contextual on desktop, generic on mobile" by accident, and
 * every entry point gains new context types for free.
 */
export function contextualWhatsAppMessage(
  path: string,
  lang: string,
  t: TFunction,
  ctx?: WhatsAppButtonContext,
): string {
  if (ctx?.message) return ctx.message;
  const url = absolutePageUrl(lang, path);
  if (ctx?.tour?.name) {
    return t('wa_msg_tour').replace('{tour}', ctx.tour.name).replace('{url}', url);
  }
  const name = ctx?.destination?.name ?? ctx?.article?.title ?? ctx?.pageName;
  if (name) {
    return t('wa_msg_page').replace('{name}', name).replace('{url}', url);
  }
  if (path === '/' || path === '') return t('wa_msg_home');
  if (/^\/contact/.test(path)) return t('wa_msg_contact');
  return t('wa_msg_generic').replace('{url}', url);
}

export function WhatsAppButton({ tour, destination, article, pageName, message }: WhatsAppButtonContext = {}) {
  const { t, lang } = useLanguage();
  const [location] = useLocation();
  const whatsappMessage = contextualWhatsAppMessage(location, lang, t, { tour, destination, article, pageName, message });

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
