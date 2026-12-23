import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;

/**
 * The app's pages (sp/app/layout.tsx) load /app/app.js and /app/app.css by
 * those fixed names. Each build writes a new stamp for the layout to append,
 * so browsers and caches fetch the new files.
 */
function buildStamp(): Plugin {
  return {
    name: 'applity-build-stamp',
    closeBundle() {
      writeFileSync(
        path.resolve(here, '../sp/app/build.ts'),
        `// Written by frontend/vite.config.ts on each build. Do not edit.\nexport const BUILD = "${Date.now().toString(36)}";\n`,
      );
    },
  };
}

// Builds into ../public/app, which Spacefast serves as static files at /app/.
export default defineConfig({
  plugins: [react(), tailwindcss(), buildStamp()],
  base: '/app/',
  build: {
    outDir: path.resolve(here, '../public/app'),
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(here, 'src/main.tsx'),
      output: {
        entryFileNames: 'app.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.names.some((name) => name.endsWith('.css')) ? 'app.css' : 'assets/[name]-[hash][extname]',
      },
    },
  },
});
