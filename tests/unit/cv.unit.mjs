// Pemeriksaan isi CV publik (public/cv.pdf). Dibaca langsung dari berkas, tanpa server.
// Alasan: CV ini bisa diunduh siapa saja dari situs, jadi nomor HP tidak boleh ada di dalamnya.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pdfText } from '../../scripts/pdf-text.mjs';

const teksCv = pdfText(readFileSync(new URL('../../public/cv.pdf', import.meta.url)));
// Nomor HP Indonesia, sama dengan pola di tests/privacy.spec.ts. Pemisah di antara angka dibuang dulu.
const PHONE = /(?:\+62|\b62|\b0)8[1-9][0-9]{7,10}\b/;
const rapat = teksCv.replace(/(?<=\d)[ .-](?=\d)/g, '');

test('teks CV bisa dibaca (kalau gagal, tes di bawah ini tidak berarti apa-apa)', () => {
  assert.match(teksCv, /MUHAMMAD FAKHRI NUR/);
  assert.match(teksCv, /PENDIDIKAN/);
});

test('CV publik tidak memuat nomor HP', () => {
  assert.doesNotMatch(teksCv, PHONE);
  assert.doesNotMatch(rapat, PHONE);
});

test('CV publik tidak menyebut Adobe Premiere Pro (keputusan Fakhri, 1 Des 2026)', () => {
  assert.doesNotMatch(teksCv, /premiere/i);
});

test('CV publik menautkan portofolio dan LinkedIn yang benar', () => {
  assert.match(teksCv, /portofolio-fakhrinur\.vercel\.app/);
  assert.match(teksCv, /linkedin\.com\/in\/m-fakhri-nur/);
});
