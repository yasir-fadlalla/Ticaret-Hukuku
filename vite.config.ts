import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/src/data/audio')) return 'data-audio';
          const m = id.match(/\/src\/data\/(file\d+)\//);
          if (m) return `data-${m[1]}`;
        },
      },
    },
  },
});
