import { Layout } from '../components/layout/Layout';
import PremiumAboutSection from '../components/sections/PremiumAboutSection';
import { StructuredData, buildAboutPageSchema } from '../components/seo/StructuredData';
import { useLanguage } from '@/contexts/LanguageContext';

const GUIDES = [
  { name: 'Mohamed Boughrara', role: 'Founder', image: '/images/guide/mohamed-boughrara-founder-kasbah-portrait.webp' },
  { name: 'Mustapha Ouargaga', role: 'Desert Guide', image: '/images/guide/mostapha-wargaga-senior-desert-guide-sahara-sunset.webp' },
  { name: 'Mohamed Amraoui', role: 'Desert Guide', image: '/images/guide/mohamed-amraoui-desert-guide-portrait.webp' },
];

export default function About() {
  const { lang } = useLanguage();
  return (
    <Layout>
      <PremiumAboutSection />
      <StructuredData id="about" data={buildAboutPageSchema(GUIDES, lang)} />
    </Layout>
  );
}
