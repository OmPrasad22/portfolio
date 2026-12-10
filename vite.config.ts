import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Automatically uses '/portfolio/' when built inside GitHub Actions for OmPrasad22/portfolio,
  // or '/' during local development (`npm run dev`). Change '/portfolio/' if you name your repo differently.
  base: process.env.GITHUB_ACTIONS ? '/portfolio/' : '/',
  plugins: [react(), tailwindcss()],
});