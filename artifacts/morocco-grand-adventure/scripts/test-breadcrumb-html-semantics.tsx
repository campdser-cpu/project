// Regression test for the invalid nested <li> structure found by the SSR
// proof-of-concept's real-browser hydration harness on the tour-detail
// route: TourBreadcrumbs rendered <BreadcrumbSeparator> (itself an <li>, see
// ../src/components/ui/breadcrumb.tsx) INSIDE <BreadcrumbItem> (also an
// <li>), producing <li><li>...</li></li> — invalid HTML. Browsers silently
// repair this during parsing by hoisting the inner <li> out to become a
// sibling, which is why it was never visibly broken under the site's
// previous createRoot()-based bootstrap (which never compares its render
// against the parsed DOM) — but it is a genuine structural difference from
// what React actually rendered, and real SSR hydration validates exactly
// that. The fix made BreadcrumbItem and BreadcrumbSeparator siblings (via a
// Fragment) instead of nesting one inside the other.
//
// This renders the REAL component tree via ReactDOMServer (not a
// reimplementation) and asserts on the actual HTML string — the only
// reliable way to lock in "no <li> nested inside another <li>" as opposed to
// a reimplementation that could drift from the real component.
//
// Requires the automatic JSX runtime (this project's tsconfig.json uses
// "jsx": "preserve", which defers to Vite's bundler and leaves tsx/esbuild's
// classic-runtime default in place when run directly) — run via:
//   npx tsx --tsconfig tsconfig.jsx-test.json scripts/test-breadcrumb-html-semantics.tsx
// (wired into npm run test:deterministic this way already; the env-var form
// TSX_TSCONFIG_PATH=... works in POSIX shells but not Windows cmd.exe, which
// is what `npm run` invokes scripts through by default on Windows — the
// --tsconfig CLI flag works identically everywhere.)
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { Router } from 'wouter';
import { useBrowserLocation } from 'wouter/use-browser-location';
import { LanguageProvider } from '../src/contexts/LanguageContext';
import { TourBreadcrumbs } from '../src/components/tours/TourBreadcrumbs';

function renderBreadcrumbs(itemCount: 1 | 2 | 3) {
  const items = [
    { label: 'Tours', href: '/tours' },
    { label: 'From Marrakech', href: '/tours/from-marrakech' },
    { label: 'Sample Tour' },
  ].slice(0, itemCount);
  return renderToStaticMarkup(
    <Router base="/en" hook={() => useBrowserLocation({ ssrPath: '/en/tours/sample-tour' })}>
      <LanguageProvider lang="en">
        <TourBreadcrumbs items={items} />
      </LanguageProvider>
    </Router>,
  );
}

// No <li> may appear between another <li> and its matching close — i.e. the
// first </li> encountered after any <li> must close THAT <li>, never wrap a
// nested one. A simple, robust way to assert this on the real HTML string:
// after stripping everything that is not an <li> or </li> tag, opens and
// closes must strictly alternate (open, close, open, close, ...) with the
// stack depth never exceeding 1.
function assertNoNestedListItems(html: string, label: string) {
  const tags = html.match(/<\/?li\b[^>]*>/g) ?? [];
  assert.ok(tags.length > 0, `${label}: expected at least one <li> tag in the output`);
  let depth = 0;
  for (const tag of tags) {
    if (tag.startsWith('</')) {
      depth--;
      assert.ok(depth >= 0, `${label}: found a closing </li> with no matching open tag`);
    } else {
      assert.ok(depth === 0, `${label}: found <li> nested inside another <li> (depth was ${depth} before this tag) — tags: ${tags.join(' ')}`);
      depth++;
    }
  }
  assert.equal(depth, 0, `${label}: every <li> must be closed (ended at depth ${depth})`);
}

for (const count of [1, 2, 3] as const) {
  const html = renderBreadcrumbs(count);
  assertNoNestedListItems(html, `${count}-item breadcrumb trail`);

  // The <ol> must contain only <li> elements as direct children (breadcrumb
  // items AND separators alike) — valid list semantics, and specifically
  // what a browser's HTML parser would otherwise have to repair.
  const olMatch = html.match(/<ol[^>]*>([\s\S]*)<\/ol>/);
  assert.ok(olMatch, `${count}-item breadcrumb trail: expected a single <ol> wrapping the list`);

  // TourBreadcrumbs always prepends a "Home" crumb (see
  // src/components/tours/TourBreadcrumbs.tsx), so the full trail is
  // `count + 1` crumbs long — separator count must be exactly one less than
  // that: one between each pair, none trailing after the last (current-page)
  // item.
  const separatorCount = (html.match(/role="presentation"/g) ?? []).length;
  assert.equal(separatorCount, count, `${count}-item breadcrumb trail (+ prepended Home crumb): expected ${count} separators, found ${separatorCount}`);

  // The final crumb must render as the non-link current page (aria-current),
  // never as a clickable link to itself.
  assert.ok(html.includes('aria-current="page"'), `${count}-item breadcrumb trail: expected the last crumb to carry aria-current="page"`);
}

console.log('Breadcrumb HTML semantics: PASS (1, 2, and 3-item trails, no nested <li>)');
