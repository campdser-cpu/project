// ─────────────────────────────────────────────────────────────────────────────
// Runtime multilingual SEO head manager.
// Keeps <title>, meta description, canonical, Open Graph/Twitter tags, and the
// full set of hreflang alternates in sync with the active language + route.
// The static English tags in index.html act as the no-JS baseline; this updates
// them in place (and adds hreflang links) once the SPA mounts.
//
// Per-page metadata (unique title + description for every route) is sourced
// from route-metadata.ts so that Google sees distinct, page-relevant tags
// instead of the homepage title on every page.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect } from 'react';
import { usePathname } from 'wouter/use-browser-location';
import { useLanguage, languages } from '@/contexts/LanguageContext';
import { parseLangPath, RAW_BASE } from '@/lib/i18n-routing';
import { getLocalizedRouteMeta, withBrandSuffix, ogImageAlt } from './route-metadata';

const BRAND = 'Morocco Grand Adventure';
const SITE_ORIGIN = 'https://www.moroccograndadventure.com';

const OG_LOCALE: Record<string, string> = {
  en: 'en_US', fr: 'fr_FR', es: 'es_ES', it: 'it_IT', de: 'de_DE',
  nl: 'nl_NL', pt: 'pt_PT', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR', ar: 'ar_AR',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function LocalizedHead({ ssrPath }: { ssrPath?: string } = {}) {
  const { lang } = useLanguage();
  // `ssrPath` mirrors App.tsx's own usePathname({ssrPath}) usage: undefined
  // on the client (normal browser-reading behavior, unchanged), set only by
  // the server-rendering entry point so this hook doesn't crash on the
  // nonexistent `location` global in Node. This component still renders null
  // and does all its real work in the effect below, which never runs during
  // SSR either way — the prop exists only to keep this render-phase hook call
  // safe, so the server and client trees stay structurally identical.
  const pathname = usePathname({ ssrPath });
  const { rest } = parseLangPath(pathname);

  useEffect(() => {
    // Use the site's single canonical origin rather than window.location.origin.
    // This prevents host-dependent canonical/hreflang/OG URLs if the site is
    // reached through the alternate non-www host.
    const origin = SITE_ORIGIN;
    const clean = rest === '/' ? '' : rest;
    const urlFor = (code: string) => `${origin}${RAW_BASE}/${code}${clean}`;
    const currentUrl = urlFor(lang);

    // ── Per-page metadata ────────────────────────────────────────────────
    // The homepage now flows through the exact same lookup as every other
    // route: each locale's dedicated '/' entry (brand-first, per the Google
    // Search Appearance & Brand Identity fix) rather than the generic hero
    // tagline/subtext, which carried no brand name and was never written as
    // an SEO title.
    const routeMeta = getLocalizedRouteMeta(rest, lang);
    const isHome = rest === '/' || rest === '';
    const fullTitle = withBrandSuffix(routeMeta.title);
    const description = routeMeta.description;
    document.title = fullTitle;
    upsertMeta('name', 'description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    upsertMeta('property', 'og:locale', OG_LOCALE[lang] ?? 'en_US');
    upsertMeta('property', 'og:url', currentUrl);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', isHome ? 'website' : 'article');
    upsertMeta('property', 'og:site_name', BRAND);
    if (routeMeta.ogImage) {
      const ogImage = `${origin}${routeMeta.ogImage}`;
      upsertMeta('property', 'og:image', ogImage);
      // The prerendered page carries the measured size of its own share image.
      // On a client-side route change we cannot measure, so drop the claim
      // rather than repeat the previous page's numbers.
      document.head
        .querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]')
        .forEach((node) => node.remove());
      upsertMeta('property', 'og:image:alt', ogImageAlt(routeMeta.ogImage));
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    if (routeMeta.ogImage) {
      upsertMeta('name', 'twitter:image', `${origin}${routeMeta.ogImage}`);
      upsertMeta('name', 'twitter:image:alt', ogImageAlt(routeMeta.ogImage));
    }

    document.head.querySelectorAll('link[data-i18n-alt]').forEach((n) => n.remove());
    const frag = document.createDocumentFragment();
    const addAlt = (hreflang: string, href: string) => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      link.setAttribute('data-i18n-alt', '');
      frag.appendChild(link);
    };
    for (const l of languages) addAlt(l.code, urlFor(l.code));
    addAlt('x-default', urlFor('en'));
  
    document.head.appendChild(frag);
    // `t` is a pure function of `lang`, so [lang, rest] fully captures the deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, rest]);

  return null;
}
