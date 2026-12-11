import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        // Sean, 11 Dec: Clarity replays rebuild the page from this site's files
        // at the time you watch. A hashed stylesheet vanishes on the next deploy,
        // so replays showed an unstyled page. A fixed name keeps them styled.
        assetFileNames(assetInfo) {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? '';
          return name.endsWith('.css') ? 'assets/[name].css' : 'assets/[name]-[hash][extname]';
        },
        // Emit the internal /ladder page into its own predictable directory so a
        // Netlify edge function can gate it. Code splitting is otherwise untouched:
        // this only changes where that one lazy chunk is written.
        chunkFileNames(chunkInfo) {
          return chunkInfo.name === 'OfferLadder'
            ? 'ladder-private/[name]-[hash].js'
            : 'assets/[name]-[hash].js';
        },
      },
    },
  },
});
