import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

// The theme enqueues files from assets/build/, so Vite builds there.
// `manifest: true` writes assets/build/.vite/manifest.json which functions.php reads
// to find the hashed entry filenames.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/wp-content/themes/applity-theme/assets/build/',
  build: {
    outDir: path.resolve(__dirname, 'assets/build'),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/main.tsx'),
    },
  },
});
