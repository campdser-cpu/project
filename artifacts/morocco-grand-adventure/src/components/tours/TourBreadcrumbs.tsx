import { Fragment } from 'react';
import { Link } from 'wouter';
import { Home, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';

export type Crumb = {
  label: string;
  href?: string;
};

type TourBreadcrumbsProps = {
  items: Crumb[];
};

const LINK_CLASS = 'inline-flex items-center gap-1.5 hover:text-white transition-colors';

/**
 * Visual breadcrumbs that mirror the site hierarchy (Home → Tours → City → Tour).
 * Uses wouter <Link> so navigation stays client-side. The last item is always the
 * current (non-link) page.
 */
export function TourBreadcrumbs({ items }: TourBreadcrumbsProps) {
  const { t } = useLanguage();
  const all: Crumb[] = [{ label: t('nav_home'), href: '/' }, ...items];

  return (
    <Breadcrumb className="relative z-10 container mx-auto px-4 py-4">
      <BreadcrumbList className="[&>li]:text-white/85">
        {all.map((crumb, i) => {
          const isLast = i === all.length - 1;
          // BreadcrumbItem and BreadcrumbSeparator each render their own <li>
          // (see ../ui/breadcrumb.tsx) — both must be siblings directly under
          // BreadcrumbList's <ol>, never one nested inside the other.
          // Nesting BreadcrumbSeparator inside BreadcrumbItem (as this used
          // to do) produces <li><li>...</li></li>, which is invalid HTML:
          // browsers silently repair it during parsing by hoisting the inner
          // <li> out to become a sibling, which is why this was never
          // visibly broken, but it is a real structural difference from
          // what React actually rendered — exactly the kind of bug real SSR
          // hydration (as opposed to createRoot's destructive replace) can
          // catch, since it compares against the parsed DOM instead of just
          // overwriting it.
          return (
            <Fragment key={`${crumb.label}-${i}`}>
              <BreadcrumbItem>
                {isLast || !crumb.href ? (
                  isLast ? (
                    <BreadcrumbPage className="text-white/95 font-semibold">{crumb.label}</BreadcrumbPage>
                  ) : (
                    <span className={LINK_CLASS}>
                      {i === 0 ? <Home className="w-3.5 h-3.5" aria-hidden="true" /> : null}
                      {crumb.label}
                    </span>
                  )
                ) : (
                  <Link href={crumb.href} className={LINK_CLASS}>
                    {i === 0 ? <Home className="w-3.5 h-3.5" aria-hidden="true" /> : null}
                    {crumb.label}
                  </Link>
                )}
              </BreadcrumbItem>
              {!isLast && (
                <BreadcrumbSeparator>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </BreadcrumbSeparator>
              )}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}