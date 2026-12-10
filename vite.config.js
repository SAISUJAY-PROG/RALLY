import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // relative assets: works locally and on GitHub Pages
  server: { port: 5173, open: false },
});
