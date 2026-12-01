import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Solo para "npm run dev": las preguntas del chat (/api/chat) se mandan
  // al servidor local de "npm run api". En Vercel esto no se usa.
  server: {
    proxy: {
      '/api': { target: 'http://127.0.0.1:3001', changeOrigin: true },
    },
  },
});