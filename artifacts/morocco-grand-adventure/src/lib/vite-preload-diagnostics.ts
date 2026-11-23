// Diagnostic-only listener for Vite's native "vite:preloadError" event.
//
// Verified directly against the installed Vite 7.3.6 source
// (node_modules/vite/dist/node/chunks/config.js, preload()/handlePreloadError()):
// every lazy()-imported chunk's build output calls this generated
// `__vitePreload(baseModule, deps)` helper, which does two independent
// things:
//   1. Inserts a real <link rel="modulepreload"> per declared dependency
//      and (CSS deps only) listens for that link's own `error` event.
//   2. Calls the real `baseModule()` (the actual dynamic import()) and
//      attaches `.catch(handlePreloadError)` to it.
// `handlePreloadError(err)` creates `new Event("vite:preloadError", {
// cancelable: true })`, assigns the error as a plain, non-standard
// `.payload` property (this is NOT a CustomEvent -- there is no `.detail`),
// dispatches it on `window`, and -- unless something calls
// `event.preventDefault()` -- rethrows `err` immediately afterward. That
// rethrow is what ultimately rejects the lazy() promise React's Suspense
// sees, which is what the production ErrorBoundary (src/components/
// ErrorBoundary.tsx) catches. This listener only ever reads the event; it
// never calls preventDefault(), so that chain is completely unaffected.
//
// CONFIRMED LIMITATION (do not read past this as solved): for a failed JS
// chunk's dynamic import() -- the exact scenario this app has observed
// (LocalizedHead's import failing when its nested static dependency
// book-copy.js does not load) -- `err` here is just the browser's own
// native import() rejection, e.g. "Failed to fetch dynamically imported
// module: .../LocalizedHead-*.js". That message already only names the
// TOP-level chunk Vite asked the browser to import, never whichever nested
// static import actually failed -- the browser does not attach that
// information to the rejection, and Vite has no way to recover it either.
// This listener cannot identify the real failing dependency in that case,
// and does not attempt to fabricate one. The one case where Vite's own
// error text does name the real dependency is a failed CSS modulepreload
// link ("Unable to preload CSS for <url>") -- a different code path (the
// deps.map() loop, not baseModule().catch()) from the JS-chunk case above.
let installed = false;
const loggedMessages = new Set<string>();

export function installVitePreloadDiagnostics(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  window.addEventListener('vite:preloadError', (event) => {
    const payload = (event as Event & { payload?: unknown }).payload;
    const message = payload instanceof Error ? payload.message : String(payload);
    // Dedupe identical repeat failures (e.g. the same chunk failing again on
    // a later lazy route) -- not a cache of "already seen dependencies",
    // since the payload rarely names one reliably (see limitation above).
    if (loggedMessages.has(message)) return;
    loggedMessages.add(message);
    console.error('[vite:preloadError]', {
      message,
      name: payload instanceof Error ? payload.name : undefined,
      stack: payload instanceof Error ? payload.stack : undefined,
      timestamp: new Date().toISOString(),
    });
  });
}

installVitePreloadDiagnostics();
