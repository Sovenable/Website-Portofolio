import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Koleksi project untuk kartu di Portofolio dan halaman /projects/<slug>/.
// Hanya field yang datanya ada di docs/CONTENT.md yang diisi; sisanya dilewati.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Satu kalimat tentang project, tampil di kartu. */
      summary: z.string(),
      problem: z.string().optional(),
      context: z.string().optional(),
      role: z.string(),
      duration: z.string().optional(),
      tools: z.array(z.string()),
      team: z.enum(['individu', 'tim']),
      order: z.number(),
      /** Belum ada: kartu memakai blok netral. */
      thumbnail: image().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
      result: z.string().optional(),
    }),
});

export const collections = { projects };
