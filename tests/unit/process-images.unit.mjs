// Tes unit untuk scripts/process-images.mjs, dijalankan dengan pelari tes bawaan
// Node (npm run test:unit), bukan Playwright: pemuat modul Playwright
// bermasalah dengan rantai dependensi sharp (semver) di Node 22.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { processImage } from '../../scripts/process-images.mjs';

const tmp = () => mkdtempSync(path.join(os.tmpdir(), 'process-images-'));

async function pixel(file, x, y) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const i = (y * info.width + x) * 4;
  return { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] };
}

test('mengubah ukuran ke width, menulis format yang diminta, dan membuang EXIF', async () => {
  const dir = tmp();
  const input = path.join(dir, 'in.jpg');
  await sharp({ create: { width: 800, height: 600, channels: 3, background: '#888888' } })
    .withExif({ IFD0: { Copyright: 'rahasia' } })
    .jpeg()
    .toFile(input);
  assert.notEqual((await sharp(input).metadata()).exif, undefined);

  const output = path.join(dir, 'out.webp');
  await processImage(input, output, { width: 400, format: 'webp' });

  const meta = await sharp(output).metadata();
  assert.equal(meta.format, 'webp');
  assert.equal(meta.width, 400);
  assert.equal(meta.exif, undefined);
});

test('circle: sudut transparan, tengah terisi', async () => {
  const dir = tmp();
  const input = path.join(dir, 'in.png');
  await sharp({ create: { width: 200, height: 200, channels: 3, background: '#ff0000' } }).png().toFile(input);

  const output = path.join(dir, 'out.png');
  await processImage(input, output, { width: 100, format: 'png', circle: true });

  assert.equal((await pixel(output, 0, 0)).a, 0);
  assert.equal((await pixel(output, 50, 50)).a, 255);
});

test('trim: tepi kosong dibuang sebelum ukuran diubah', async () => {
  const dir = tmp();
  const input = path.join(dir, 'in.png');
  const square = await sharp({ create: { width: 100, height: 100, channels: 3, background: '#ff0000' } })
    .png()
    .toBuffer();
  await sharp({ create: { width: 400, height: 400, channels: 3, background: '#ffffff' } })
    .composite([{ input: square, left: 150, top: 150 }])
    .png()
    .toFile(input);

  const output = path.join(dir, 'out.png');
  await processImage(input, output, { width: 50, format: 'png', trim: true });

  const corner = await pixel(output, 1, 1);
  assert.ok(corner.r > 200, `merah diharapkan, dapat r=${corner.r}`);
  assert.ok(corner.g < 60, `merah diharapkan, dapat g=${corner.g}`);
});

test('circleScale: lingkaran diperkecil, pinggiran luar transparan', async () => {
  const dir = tmp();
  const input = path.join(dir, 'in.png');
  await sharp({ create: { width: 200, height: 200, channels: 3, background: '#ff0000' } }).png().toFile(input);

  const full = path.join(dir, 'full.png');
  const kecil = path.join(dir, 'kecil.png');
  await processImage(input, full, { width: 100, format: 'png', circle: true });
  await processImage(input, kecil, { width: 100, format: 'png', circle: true, circleScale: 0.9 });

  // (50, 2) berjarak 48 dari pusat: di dalam lingkaran penuh (r=50), di luar yang diperkecil (r=45)
  assert.equal((await pixel(full, 50, 2)).a, 255);
  assert.equal((await pixel(kecil, 50, 2)).a, 0);
  assert.equal((await pixel(kecil, 50, 50)).a, 255);
});
