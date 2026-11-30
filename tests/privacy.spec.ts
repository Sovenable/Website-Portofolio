import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const FORBIDDEN: { label: string; pattern: RegExp }[] = [
  { label: 'PHP', pattern: /\bPHP\b/ },
  { label: 'MySQL', pattern: /MySQL/ },
  { label: 'Pengembangan Web', pattern: /Pengembangan Web/ },
  { label: 'job-ready', pattern: /job-ready/i },
  { label: 'email utuh', pattern: /fakhrinur16@gmail\.com/i },
  { label: 'nomor HP', pattern: /(?:\+62|\b62|\b0)8[1-9][0-9]{7,10}\b/ },
];

// Penanda blok EXIF di tiap format gambar. Dibaca langsung dari byte file
// supaya tes ini tidak bergantung pada pustaka gambar.
const EXIF_MARKERS: Record<string, Buffer> = {
  '.jpg': Buffer.from('Exif\0\0', 'latin1'),
  '.jpeg': Buffer.from('Exif\0\0', 'latin1'),
  '.png': Buffer.from('eXIf', 'latin1'),
  '.webp': Buffer.from('EXIF', 'latin1'),
  '.avif': Buffer.from('Exif', 'latin1'),
};

test('tidak ada string terlarang di dist/**/*.html', () => {
  const files = walk(DIST).filter((f) => f.endsWith('.html'));
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    for (const { label, pattern } of FORBIDDEN) {
      expect(pattern.test(html), `${label} ditemukan di ${path.relative(DIST, file)}`).toBe(false);
    }
  }
});

test('tidak ada gambar di dist yang memuat EXIF', () => {
  const images = walk(DIST).filter((f) => path.extname(f).toLowerCase() in EXIF_MARKERS);
  for (const file of images) {
    const marker = EXIF_MARKERS[path.extname(file).toLowerCase()];
    const hasExif = readFileSync(file).includes(marker);
    expect(hasExif, `EXIF ditemukan di ${path.relative(DIST, file)}`).toBe(false);
  }
});
