import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Mail } from 'lucide-react';
import { contactInfo } from '@/data/content';
import { SiWhatsapp } from 'react-icons/si';
import { useLanguage } from '@/contexts/LanguageContext';
import { contextualWhatsAppMessage, type WhatsAppButtonContext } from './WhatsAppButton';
import { buildMailtoHref } from '@/lib/inquiryChannels';

const BOOK_LABELS: Record<string, string> = {
  en: 'Book Now — Pay Later', fr: 'Réserver — Payer plus tard', es: 'Reserva — Paga después', it: 'Prenota — Paga dopo', de: 'Jetzt buchen — später zahlen', nl: 'Boek nu — betaal later', pt: 'Reserve — pague depois', zh: '立即预订 — 稍后付款', ja: '今すぐ予約 — 後払い', ko: '지금 예약 — 나중에 결제', ar: 'احجز الآن — ادفع لاحقًا',
};

export function StickyBookingCTA({ context }: { context?: WhatsAppButtonContext } = {}) {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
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
  const inquiryMessage = contextualWhatsAppMessage(location, lang, t, context);
  const whatsappHref = `${contactInfo.whatsapp}?text=${encodeURIComponent(inquiryMessage)}`;
  // Email reuses that exact same contextual message as the body (same real
  // tour/page name and page URL, just read once) instead of building a
  // second, separate message — one source of truth for "what is this
  // inquiry about" regardless of which channel the visitor picks. The
  // subject names the real tour/page too, matching contextualWhatsAppMessage's
  // own name-resolution order (tour -> destination -> article -> pageName).
  const contextName = context?.tour?.name ?? context?.destination?.name ?? context?.article?.title ?? context?.pageName;
  const emailSubject = contextName ? `${t('email_inquiry_subject')} — ${contextName}` : t('email_inquiry_subject');
  const emailHref = buildMailtoHref(emailSubject, inquiryMessage);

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
              className="flex items-center justify-center gap-1.5 bg-primary text-primary-foreground px-2 py-3 rounded-xl font-bold text-[11px] leading-tight text-center tracking-wide"
            >
              <Calendar className="w-4 h-4 shrink-0" /> <span>{bookLabel}</span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 bg-[#25D366] text-[#0d2b1d] px-2 py-3 rounded-xl font-bold text-[11px] leading-tight text-center tracking-wide"
            >
              <SiWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" /> <span>{t('sticky_whatsapp')}</span>
            </a>
            <a
              href={emailHref}
              className="flex items-center justify-center gap-1.5 bg-foreground text-background px-2 py-3 rounded-xl font-bold text-[11px] leading-tight text-center tracking-wide"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" /> <span>{t('sticky_email')}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
