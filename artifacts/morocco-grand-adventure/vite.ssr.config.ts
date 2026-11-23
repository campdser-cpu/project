// Dedicated build config for the SSR proof-of-concept (src/entry-server.tsx).
// Deliberately separate from vite.config.ts (the real production client
// build) rather than branching that file by mode: SSR bundles are not
// chunked for browser delivery the way the client build is (Vite's SSR mode
// externalizes node_modules by default, which conflicts with
// vite.config.ts's manualChunks — that option has no meaning for a
// Node-targeted bundle anyway), and keeping this entirely separate means the
// existing, working client build pipeline is not touched at all by this
// migration while it's still a proof of concept.
//
// Build with: npx vite build --ssr src/entry-server.tsx --config vite.ssr.config.ts --outDir dist-ssr
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const basePath = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  ssr: {
    // Bundle these instead of leaving them external: they're ESM-only or
    // ship raw JSX/TS source (wouter ships `src/*.js` as its "main", not a
    // precompiled dist — Node's loader can't `require()` it directly), so
    // Vite's SSR transform needs to process them rather than passing a bare
    // `import 'wouter'` through to Node as-is.
    noExternal: ['wouter', 'framer-motion'],
  },
});
