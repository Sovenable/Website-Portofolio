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
      /** Hanya untuk project yang belum selesai, tampil di kartu dan halaman detail. */
      /** Label kecil di kartu: bagian yang dikerjakan Fakhri. */
      tag: z.array(z.string()).max(3).default([]),
      status: z.string().optional(),
      /** Ringkasan tiga bagian di layar pertama halaman detail. Bila ada, bagian "Masalah" tidak diulang. */
      ringkasan: z.object({ masalah: z.string(), solusi: z.string(), hasil: z.string() }).optional(),
      /** Lacak Mart saja: HP yang layarnya bergulir di atas tautan prototype. */
      layarBerjalan: z.boolean().optional(),
      /** Asumsi awal yang terbantah riset, ditaruh paling depan di isi halaman. */
      asumsi: z.object({ awal: z.string(), ternyata: z.string() }).optional(),
    }),
});

export const collections = { projects };
