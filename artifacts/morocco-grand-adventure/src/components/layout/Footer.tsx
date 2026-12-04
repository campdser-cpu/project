import { Logo } from './Logo';
import { Link, useLocation } from 'wouter';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo } from '@/data/contactInfo';
import { CITY_HUBS } from '@/data/tour-hierarchy';
import { getNavDestinationNames, getNavTourNames } from '@/data/nav-names';
import { SiWhatsapp, SiYoutube, SiTiktok, SiFacebook, SiTripadvisor } from 'react-icons/si';
import { useLanguage } from '@/contexts/LanguageContext';
import { contextualWhatsAppMessage } from '../ui/WhatsAppButton';

const AUTHORITY_DESTINATION_IDS = ['marrakech', 'fes', 'ait-ben-haddou', 'dades-valley', 'merzouga', 'erg-chebbi'];
// '14-day-grand-morocco-journey' added per GSC evidence (Dec 2026 export):
// real demand for long/"grand tour" Morocco itineraries exists (e.g.
// "marrakech itinerary 14 days" — 338 impressions, page-1 position, ~0
// clicks), but no 10+ day product previously had a single curated link
// anywhere site-wide (Footer, hub pages, /pricing) — only incidental
// routeIds-overlap links from a couple of short tours' "You May Also Like".
const AUTHORITY_TOUR_IDS = ['3-day-sahara-marrakech', '5-day-imperial-cities', '7-day-imperial-cities-sahara-escape', '14-day-grand-morocco-journey'];

export function Footer() {
  const { t, lang } = useLanguage();
  const [location] = useLocation();
  // Only id+name are ever used below, so this reads from the lightweight
  // nav-names dataset rather than the full tour/destination catalog — see
  // scripts/generate-nav-names.mjs.
  const destinations = getNavDestinationNames(lang);
  const authorityDestinations = AUTHORITY_DESTINATION_IDS.map(id => destinations.find(d => d.id === id)).filter(Boolean);
  const tours = getNavTourNames(lang);
  const authorityTours = AUTHORITY_TOUR_IDS.map(id => tours.find(tour => tour.id === id)).filter(Boolean);
  // Same route-aware message builder used by StickyBookingCTA, WhatsAppButton
  // and now the nav bar — the footer's WhatsApp link previously carried no
  // ?text= at all, opening a blank chat unlike every other WhatsApp CTA.
  const footerWhatsappHref = `${contactInfo.whatsapp}?text=${encodeURIComponent(contextualWhatsAppMessage(location, lang))}`;

  return (
    <footer className="bg-[#102a1e] text-white pt-16 sm:pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="space-y-6">
            <Logo
              variant="light"
              className="h-16 sm:h-[72px] md:h-[82px]"
              sizes="(min-width: 768px) 105px, (min-width: 640px) 93px, 82px"
              loading="lazy"
            />
            <p className="text-white/70 text-sm leading-relaxed">{t('footer_tagline')}</p>
            <div className="flex items-center gap-2">
              <a href="https://www.instagram.com/morocco_grand_adventure/" target="_blank" rel="noreferrer" aria-label={t('social_follow_instagram_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><Instagram className="w-5 h-5" aria-hidden="true" /></a>
              <a href={footerWhatsappHref} target="_blank" rel="noreferrer" aria-label={t('social_whatsapp_contact_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><SiWhatsapp className="w-5 h-5" aria-hidden="true" /></a>
              <a href="https://youtube.com/@moroccograndadventure" target="_blank" rel="noreferrer" aria-label={t('social_subscribe_youtube_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><SiYoutube className="w-5 h-5" aria-hidden="true" /></a>
              <a href="https://www.tiktok.com/@morocco.grand.adv" target="_blank" rel="noreferrer" aria-label={t('social_follow_tiktok_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><SiTiktok className="w-5 h-5" aria-hidden="true" /></a>
              <a href="https://www.facebook.com/share/1DFzDX72P3/" target="_blank" rel="noreferrer" aria-label={t('social_like_facebook_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><SiFacebook className="w-5 h-5" aria-hidden="true" /></a>
              <a href={contactInfo.tripadvisor} target="_blank" rel="noreferrer" aria-label={t('social_tripadvisor_aria')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><SiTripadvisor className="w-5 h-5" aria-hidden="true" /></a>
            </div>
          </div>
          <div>
            <h3 className="font-serif text-xl font-medium mb-4 sm:mb-6 text-primary">{t('footer_quick_links')}</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/70 hover:text-primary transition-colors">{t('nav_home')}</Link></li>
              <li><Link href="/desert-tours" className="text-white/70 hover:text-primary transition-colors">{t('footer_sahara_desert_tours')}</Link></li>
              <li><Link href="/luxury-camp" className="text-white/70 hover:text-primary transition-colors">{t('footer_luxury_desert_camp')}</Link></li>
              <li><Link href="/camel-trekking" className="text-white/70 hover:text-primary transition-colors">{t('footer_camel_trekking')}</Link></li>
              <li><Link href="/merzouga-guide" className="text-white/70 hover:text-primary transition-colors">{t('footer_merzouga_guide')}</Link></li>
              <li><Link href="/about" className="text-white/70 hover:text-primary transition-colors">{t('nav_about')}</Link></li>
              <li><Link href="/blog" className="text-white/70 hover:text-primary transition-colors">{t('footer_travel_blog')}</Link></li>
              <li><Link href="/pricing" className="text-white/70 hover:text-primary transition-colors">{t('pg_nav_label')}</Link></li>
              <li><Link href="/faq" className="text-white/70 hover:text-primary transition-colors">{t('footer_faq')}</Link></li>
              <li><Link href="/things-to-do-in-morocco" className="text-white/70 hover:text-primary transition-colors">{t('ttd_footer_link')}</Link></li>
              <li><Link href="/flights" className="text-white/70 hover:text-primary transition-colors">{t('fl_nav_link')}</Link></li>
              <li><Link href="/trip-builder" className="text-white/70 hover:text-primary transition-colors">{t('book_quote_title')}</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-primary transition-colors">{t('nav_contact')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl font-medium mb-4 sm:mb-6 text-primary">{t('footer_top_destinations')}</h3>
            <ul className="space-y-3">
              {destinations.slice(0, 5).map(dest => <li key={dest.id}><Link href={`/destinations/${dest.id}`} className="text-white/70 hover:text-primary transition-colors">{dest.name}</Link></li>)}
            </ul>
            <h3 className="font-serif text-xl font-medium mt-8 mb-4 text-primary">{t('footer_route_highlights')}</h3>
            <ul className="space-y-2">
              {authorityDestinations.map(dest => dest && <li key={dest.id}><Link href={`/destinations/${dest.id}`} className="text-white/70 hover:text-primary transition-colors text-sm">{dest.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl font-medium mb-4 sm:mb-6 text-primary">{t('footer_private_morocco_tours')}</h3>
            <ul className="space-y-3 mb-8">
              {authorityTours.map(tour => tour && <li key={tour.id}><Link href={`/tours/${tour.id}`} className="text-white/70 hover:text-primary transition-colors text-sm">{tour.name}</Link></li>)}
            </ul>
            <h3 className="font-serif text-xl font-medium mb-4 text-primary">{t('hub_by_departure_city')}</h3>
            <ul className="space-y-2">
              {CITY_HUBS.map(hub => (
                <li key={hub.id}>
                  <Link href={`/tours/from-${hub.slug}`} className="text-white/70 hover:text-primary transition-colors text-sm">{t(`hub_${hub.id}_title`)}</Link>
                </li>
              ))}
              <li>
                <Link href="/tours/from-marrakech/3-days" className="text-white/70 hover:text-primary transition-colors text-sm">{t('hub_dur_h1').replace('{days}', '3').replace('{city}', t('hub_marrakech_name'))}</Link>
              </li>
            </ul>
            <h3 className="font-serif text-xl font-medium mb-4 sm:mb-6 text-primary">{t('footer_contact')}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70"><MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" /><span>{t('footer_address')}<br/><a href="https://www.google.com/maps/search/?api=1&query=Morocco%20Grand%20Adventure%20Merzouga" target="_blank" rel="noreferrer" className="text-primary hover:underline text-xs mt-1 inline-block">{t('footer_view_google_maps')}</a></span></li>
              <li className="flex items-center gap-3 text-white/70"><Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" /><a href={`tel:${contactInfo.phone}`} className="hover:text-primary transition-colors break-all">{contactInfo.phone}</a></li>
              <li className="flex items-center gap-3 text-white/70"><SiWhatsapp className="w-5 h-5 text-primary shrink-0" aria-hidden="true" /><a href={footerWhatsappHref} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">{t('footer_whatsapp')}</a></li>
              <li className="flex items-center gap-3 text-white/70"><Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" /><a href={`mailto:${contactInfo.email}`} className="hover:text-primary transition-colors break-all">{contactInfo.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between text-white/70 text-sm text-center md:text-left"><p>&copy; {new Date().getFullYear()} Morocco Grand Adventure. {t('footer_rights')}</p></div>
      </div>
    </footer>
  );
}
