import { ReactNode, useEffect, useState, lazy, Suspense } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
// WhatsAppButton is imported eagerly (not lazy) deliberately: Footer and
// Navbar — both already part of the critical path — import
// `contextualWhatsAppMessage` from the same module, so lazy-loading it here
// would not actually remove its bytes from the eager bundle, only add
// Suspense indirection for no benefit.
import { WhatsAppButton, type WhatsAppButtonContext } from '../ui/WhatsAppButton';
import { ScrollToTop } from '../ui/ScrollToTop';
import { trackEvent } from '@/lib/analytics';
import { TopicalLinks } from '../seo/TopicalLinks';
import { useLocation } from 'wouter';
import { getLocalizedTours, getLocalizedDestinations } from '@/i18n/content';

// Lazy: ConciergeChat and StickyBookingCTA only ever render after `idle`
// turns true (see below), and — unlike WhatsAppButton — neither is imported
// anywhere else in the eager critical path, so deferring them here actually
// removes their UI/icon/logic bytes from the bundle every page pays for.
const ConciergeChat = lazy(() => import('../ui/ConciergeChat').then((m) => ({ default: m.ConciergeChat })));
const StickyBookingCTA = lazy(() => import('../ui/StickyBookingCTA').then((m) => ({ default: m.StickyBookingCTA })));

interface LayoutProps {
  children: ReactNode;
}

function getTourContext(pathname: string): { tourId?: string } {
  const match = pathname.match(/^\/[^/]+\/tours\/([^/?#]+)/);
  return match ? { tourId: decodeURIComponent(match[1]) } : {};
}

export function Layout({ children }: LayoutProps) {
  const { t, lang } = useLanguage();
  const [location] = useLocation();
  // Floating conversion widgets (AI chat, WhatsApp, sticky CTA) are interactive
  // and mount framer-motion spring animations. Defer them until the browser is
  // idle so their mount work never competes with the LCP / first meaningful
  // paint. They still appear promptly for real users (idle usually fires in ~1s).
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const show = () => !cancelled && setIdle(true);
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(show, { timeout: 2500 });
    } else {
      window.setTimeout(show, 1800);
    }
    return () => { cancelled = true; };
  }, []);
  const destinationMatch = location.match(/^\/destinations\/([^/?#]+)$/);
  const tourMatch = location.match(/^\/tours\/([^/?#]+)$/);
  const isDestinationsHub = location === '/destinations' || location === '/destinations/';
  const isTripBuilder = location === '/trip-builder' || location === '/trip-builder/';

  // The current tour/destination's real name, so the persistent WhatsApp
  // widgets (floating button + mobile sticky bar) say the specific tour or
  // place rather than a generic line — same lookup TopicalLinks above
  // already does for the same route, just resolving a name instead of
  // rendering links.
  const whatsAppContext: WhatsAppButtonContext | undefined = tourMatch
    ? (() => {
        const tour = getLocalizedTours(lang).find((t) => t.id === tourMatch[1]);
        return tour ? { tour: { name: tour.name, slug: tour.id } } : undefined;
      })()
    : destinationMatch
    ? (() => {
        const destination = getLocalizedDestinations(lang).find((d) => d.id === destinationMatch[1]);
        return destination ? { destination: { name: destination.name } } : undefined;
      })()
    : undefined;

  useEffect(() => {
    const pathname = window.location.pathname;
    const { tourId } = getTourContext(pathname);

    if (tourId) {
      trackEvent('view_tour', {
        tour_id: tourId,
        tour: tourId,
        language: lang,
      });
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;

      const href = link.href;
      const label = (link.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 100);

      if (href.includes('wa.me/')) {
        trackEvent('whatsapp_click', {
          link_url: href,
          link_text: label,
          tour_id: tourId,
          language: lang,
        });
      } else if (href.startsWith('tel:')) {
        trackEvent('phone_click', { link_text: label, language: lang });
      } else if (href.startsWith('mailto:')) {
        trackEvent('email_click', { link_text: label, language: lang });
      } else if (link.pathname.includes('/tours/')) {
        const destinationTourId = link.pathname.split('/tours/')[1]?.split('/')[0];
        trackEvent('select_tour', {
          tour_id: destinationTourId,
          tour: destinationTourId,
          link_text: label,
          language: lang,
        });
      } else if (link.pathname.includes('/contact') || link.pathname.includes('/trip-builder')) {
        trackEvent('start_booking', {
          destination: link.pathname.includes('/trip-builder') ? 'trip_builder' : 'contact',
          language: lang,
        });
      }
    };

    const onSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;
      trackEvent('submit_inquiry', {
        form_id: form.id || 'contact-form',
        language: lang,
      });
    };

    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('submit', onSubmit);
    };
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Brand Organization/TravelAgency JSON-LD comes from the static head
          (index.html) — emitting it again here would duplicate the entity. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-bold focus:shadow-lg"
      >
        {t('layout_skip_content')}
      </a>
      <header>
        <Navbar whatsAppContext={whatsAppContext} />
      </header>
      <main id="main-content" className="flex-grow flex flex-col relative" tabIndex={-1}>{children}</main>
      {destinationMatch && <TopicalLinks destinationId={destinationMatch[1]} />}
      {tourMatch && <TopicalLinks tourId={tourMatch[1]} />}
      {isDestinationsHub && <TopicalLinks context="destinations-hub" />}
      {isTripBuilder && <TopicalLinks context="trip-builder" />}
      <Footer whatsAppContext={whatsAppContext} />
      {idle && <WhatsAppButton tour={whatsAppContext?.tour} destination={whatsAppContext?.destination} />}
      {idle && <Suspense fallback={null}><ConciergeChat /></Suspense>}
      <ScrollToTop />
      {idle && <Suspense fallback={null}><StickyBookingCTA context={whatsAppContext} /></Suspense>}
    </div>
  );
}
