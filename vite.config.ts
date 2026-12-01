import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Supports both Vercel (default base: '/') and GitHub Pages (set VITE_BASE_PATH='/your-repo-name/')
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
