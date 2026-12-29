// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://andres9603.github.io',
  base: '/portafolio-web',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});