import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portofolio-fakhrinur.vercel.app',
  output: 'static',
  // CSS ditanam di HTML: tidak ada berkas CSS yang menahan tampilan pertama.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
