// Tes unit untuk scripts/pdf-text.mjs: pembaca teks PDF sederhana (ASCII85 + Flate).
import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { ascii85Decode, pdfText } from '../../scripts/pdf-text.mjs';

const teks = (buf) => Buffer.from(buf).toString('latin1');

// PDF minimal berisi satu stream. `isi` adalah isi stream mentah (string latin1).
function buatPdf(isi, filter = '') {
  const dict = filter ? `<< /Filter [ ${filter} ] /Length ${isi.length} >>` : `<< /Length ${isi.length} >>`;
  return Buffer.from(`%PDF-1.4\n1 0 obj\n${dict}\nstream\n${isi}\nendstream\nendobj\n%%EOF\n`, 'latin1');
}

test('ascii85Decode: vektor baku "Man is distinguished"', () => {
  assert.equal(teks(ascii85Decode('<~9jqo^BlbD-BleB1DJ+*+F(f,q~>')), 'Man is distinguished');
});

test('ascii85Decode: kelompok akhir yang pendek dan huruf z (empat byte nol)', () => {
  assert.equal(teks(ascii85Decode('<~9jn~>')), 'Ma');
  assert.deepEqual([...ascii85Decode('z')], [0, 0, 0, 0]);
});

test('pdfText: membaca stream Flate, termasuk tanda kurung dan tanda pisah berkode oktal', () => {
  const isi = 'BT /F1 9 Tf 10 10 Td (Halo \\(dunia\\)) Tj (2022 \\226 2026) Tj ET';
  const pdf = buatPdf(deflateSync(Buffer.from(isi)).toString('latin1'), '/FlateDecode');
  const hasil = pdfText(pdf);
  assert.match(hasil, /Halo \(dunia\)/);
  assert.match(hasil, /2022 – 2026/);
});

test('pdfText: membaca stream tanpa filter dan larik TJ', () => {
  const pdf = buatPdf('BT /F1 9 Tf [(Fig) -20 (ma)] TJ ET');
  assert.match(pdfText(pdf), /Figma/);
});

test('pdfText: PDF tanpa teks menghasilkan string kosong, tidak melempar galat', () => {
  assert.equal(pdfText(Buffer.from('%PDF-1.4\n%%EOF\n')).trim(), '');
});
