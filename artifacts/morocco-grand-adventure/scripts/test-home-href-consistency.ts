// Regression test for the SSR proof-of-concept hydration-mismatch bug found
// by the real-browser test harness: wouter's own <Link href="/"> computed
// `${base}/` (trailing slash, e.g. "/en/") for the homepage, while this
// site's one real, established URL convention — langHref()'s home
// special-case, matched by the live prerendered output's own canonical and
// hreflang tags — uses NO trailing slash (e.g. "/en"). LanguageContext's
// mount effect silently reconciled the two after every hydrate, which is
// invisible under the old createRoot() bootstrap but is exactly the kind of
// difference real SSR hydration validates against.
//
// normalizeHomeHref() (src/lib/i18n-routing.ts), wired into App.tsx as the
// Router's `hrefs` prop, is the fix: it collapses wouter's own "/en/" to the
// canonical "/en" before anything renders, so the two systems can no longer
// disagree. This locks that fix in place and, separately, confirms the
// established convention itself (langHref, parseLangPath) stays consistent
// across "/en" and "/en/" input and across every supported locale — not just
// English — since the bug reproduced identically on every locale tested.
//
// Pure assertions, same deterministic style as the rest of this suite.
import assert from 'node:assert/strict';
import { langHref, parseLangPath, normalizeHomeHref, RAW_BASE } from '../src/lib/i18n-routing';
import { languages } from '../src/i18n/index';

// ── normalizeHomeHref(): the actual fix ─────────────────────────────────────
// The exact bug: wouter's Link renders `${base}/` for the home route.
for (const lang of languages) {
  const base = `${RAW_BASE}/${lang.code}`;
  assert.equal(
    normalizeHomeHref(`${base}/`, base),
    base,
    `normalizeHomeHref must collapse "${base}/" to "${base}" for locale ${lang.code}`,
  );
}

// Must not touch any href that isn't exactly "the home route with a trailing
// slash" — every other route's Link output is untouched.
for (const lang of languages) {
  const base = `${RAW_BASE}/${lang.code}`;
  assert.equal(normalizeHomeHref(`${base}/destinations`, base), `${base}/destinations`);
  assert.equal(normalizeHomeHref(`${base}/tours/3-day-sahara-marrakech`, base), `${base}/tours/3-day-sahara-marrakech`);
  assert.equal(normalizeHomeHref(base, base), base, 'already-canonical home href must be left unchanged');
}

// ── langHref(): /en and /en/ must resolve to the exact same canonical form,
// across every supported locale, not just English. This is what the
// normalizer above is required to match exactly — if these two ever drift
// apart, normalizeHomeHref's target would silently become wrong too.
for (const lang of languages) {
  const rootViaParse = parseLangPath(`/${lang.code}`);
  const slashViaParse = parseLangPath(`/${lang.code}/`);
  assert.deepEqual(rootViaParse, { lang: lang.code, rest: '/' }, `parseLangPath("/${lang.code}") for locale ${lang.code}`);
  assert.deepEqual(slashViaParse, { lang: lang.code, rest: '/' }, `parseLangPath("/${lang.code}/") for locale ${lang.code}`);

  const homeFromRoot = langHref(lang.code, rootViaParse.rest);
  const homeFromSlash = langHref(lang.code, slashViaParse.rest);
  assert.equal(homeFromRoot, homeFromSlash, `langHref must agree for "/${lang.code}" and "/${lang.code}/" (locale ${lang.code})`);
  assert.equal(homeFromRoot, `${RAW_BASE}/${lang.code}`, `langHref's home form must have no trailing slash (locale ${lang.code})`);
}

// A non-home route is unaffected by this fix — rest-based hrefs already
// agreed between the two systems before the fix, and must still.
assert.equal(langHref('en', '/destinations'), `${RAW_BASE}/en/destinations`);
assert.equal(langHref('fr', '/tours'), `${RAW_BASE}/fr/tours`);

console.log(`Home href consistency: PASS (${languages.length} locales)`);
