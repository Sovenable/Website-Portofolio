// Pemroses gambar: ubah ukuran, potong tepi kosong, topeng bulat, dan buang
// metadata (EXIF/GPS). Aset asli ada di aset-asli/ (tidak masuk git); hasilnya
// ditulis ke src/assets/ (masuk git).
//
// Pakai lewat terminal: npm run images
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

/**
 * @param {string} input   path gambar sumber
 * @param {string} output  path hasil
 * @param {{ width: number, format: 'webp' | 'avif' | 'png', circle?: boolean, trim?: boolean }} opts
 */
export async function processImage(input, output, opts) {
  const { width, format, circle = false, trim = false } = opts;

  // rotate() menerapkan orientasi EXIF ke piksel, karena EXIF dibuang di akhir.
  let pipeline = sharp(input).rotate();
  if (trim) pipeline = sharp(await pipeline.trim().toBuffer());

  const resized = await pipeline
    .resize({ width, withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  pipeline = sharp(resized.data);

  if (circle) {
    const { width: w, height: h } = resized.info;
    const size = Math.min(w, h);
    const square = await pipeline
      .extract({
        left: Math.floor((w - size) / 2),
        top: Math.floor((h - size) / 2),
        width: size,
        height: size,
      })
      .png()
      .toBuffer();
    const mask = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
        `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
    );
    pipeline = sharp(square).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]);
  }

  // Tanpa withMetadata(): sharp tidak menyalin EXIF ke hasil.
  if (format === 'webp') pipeline = pipeline.webp({ quality: 82 });
  else if (format === 'avif') pipeline = pipeline.avif({ quality: 55 });
  else pipeline = pipeline.png({ compressionLevel: 9 });

  await mkdir(path.dirname(output), { recursive: true });
  await pipeline.toFile(output);
}

// Daftar pekerjaan. Task berikutnya menambah entri (foto About, logo).
export const JOBS = [
  {
    input: 'aset-asli/8-cutout.png',
    output: 'src/assets/hero-cutout.webp',
    opts: { width: 1200, format: 'webp', trim: true },
  },
];

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  for (const job of JOBS) {
    const input = path.join(root, job.input);
    const output = path.join(root, job.output);
    if (!existsSync(input)) {
      console.warn(`Dilewati (sumber tidak ada): ${job.input}`);
      continue;
    }
    await processImage(input, output, job.opts);
    console.log(`OK  ${job.input} -> ${job.output}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
