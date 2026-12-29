import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-katex': ['katex'],
          'vendor-supabase': ['@supabase/supabase-js'],
          'vendor-jszip': ['jszip'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
