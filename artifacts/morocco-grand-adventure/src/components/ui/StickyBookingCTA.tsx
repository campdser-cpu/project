import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import { contactInfo } from '@/data/contactInfo';
import { SiWhatsapp } from 'react-icons/si';
import { useLanguage } from '@/contexts/LanguageContext';
import { contextualWhatsAppMessage, type WhatsAppButtonContext } from './WhatsAppButton';

const BOOK_LABELS: Record<string, string> = {
  en: 'Book Now — Pay Later', fr: 'Réserver — Payer plus tard', es: 'Reserva — Paga después', it: 'Prenota — Paga dopo', de: 'Jetzt buchen — später zahlen', nl: 'Boek nu — betaal later', pt: 'Reserve — pague depois', zh: '立即预订 — 稍后付款', ja: '今すぐ予約 — 後払い', ko: '지금 예약 — 나중에 결제', ar: 'احجز الآن — ادفع لاحقًا',
};

export function StickyBookingCTA({ context }: { context?: WhatsAppButtonContext } = {}) {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    // Was 600px — on mobile, where the floating WhatsAppButton is hidden (see
    // its own comment) and this bar is the only persistent WhatsApp/Call/Book
    // access point, that meant scrolling through most or all of a typical
    // hero before any one-tap contact option appeared. 300px still clears the
    // very top of the page (avoids clutter on first paint) but surfaces the
    // bar much sooner for a visitor who doesn't tap one of the hero's own CTAs.
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the dedicated booking/contact flows clean, but make the CTA available on tours and content pages.
  if (location === '/contact' || location === '/trip-builder' || location === '/build-your-day-trip') return null;

  const bookLabel = BOOK_LABELS[lang] ?? BOOK_LABELS.en;
  // This is the primary WhatsApp CTA on mobile — the floating WhatsAppButton
  // hides below lg specifically to defer to this bar. It was previously a
  // bare link with no message at all, so a tap opened an empty chat with no
  // context on the busiest device for this site. Reuses the same
  // tour/destination-aware message builder as the desktop button (via the
  // optional `context` prop Layout.tsx supplies) so mobile and desktop
  // travelers land in an equally well-primed, equally specific conversation.
  const whatsappHref = `${contactInfo.whatsapp}?text=${encodeURIComponent(contextualWhatsAppMessage(location, lang, context))}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-background/95 backdrop-blur-md border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
        >
          <div className="grid grid-cols-3 gap-2 p-3">
            <Link
              href="/contact?mode=booking"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-3 py-3 rounded-xl font-bold text-xs tracking-wide"
            >
              <Calendar className="w-4 h-4 shrink-0" /> {bookLabel}
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-[#0d2b1d] px-3 py-3 rounded-xl font-bold text-xs tracking-wide"
            >
              <SiWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" /> {t('sticky_whatsapp')}
            </a>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 bg-foreground text-background px-3 py-3 rounded-xl font-bold text-xs tracking-wide"
            >
              <Phone className="w-4 h-4 shrink-0" /> {t('sticky_call_now')}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
