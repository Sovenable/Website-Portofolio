// Tes unit untuk scripts/check-links.mjs. Tanpa jaringan: fetch diganti tiruan.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkLinks, classify, collectLinks } from '../../scripts/check-links.mjs';

const balas = (status) => ({ status });

test('mengembalikan status tiap URL, urutannya sama dengan input', async () => {
  const peta = { 'https://a.test/': 200, 'https://b.test/': 404, 'https://c.test/': 301 };
  const hasil = await checkLinks(Object.keys(peta), { fetchFn: async (url) => balas(peta[url]) });
  assert.deepEqual(hasil, [
    { url: 'https://a.test/', status: 200 },
    { url: 'https://b.test/', status: 404 },
    { url: 'https://c.test/', status: 301 },
  ]);
});

test('URL kembar hanya dicek sekali dan muncul sekali di hasil', async () => {
  let panggilan = 0;
  const hasil = await checkLinks(['https://a.test/', 'https://a.test/'], {
    fetchFn: async () => {
      panggilan++;
      return balas(200);
    },
  });
  assert.equal(hasil.length, 1);
  assert.equal(panggilan, 1);
});

test('HEAD ditolak (405): diulang dengan GET dan status GET yang dipakai', async () => {
  const metode = [];
  const hasil = await checkLinks(['https://a.test/'], {
    fetchFn: async (_url, opsi) => {
      metode.push(opsi.method);
      return balas(opsi.method === 'HEAD' ? 405 : 200);
    },
  });
  assert.deepEqual(metode, ['HEAD', 'GET']);
  assert.equal(hasil[0].status, 200);
});

test('HEAD sukses: tidak perlu GET', async () => {
  const metode = [];
  await checkLinks(['https://a.test/'], {
    fetchFn: async (_url, opsi) => {
      metode.push(opsi.method);
      return balas(200);
    },
  });
  assert.deepEqual(metode, ['HEAD']);
});

test('galat jaringan menghasilkan status 0, bukan melempar galat', async () => {
  const hasil = await checkLinks(['https://a.test/'], {
    fetchFn: async () => {
      throw new Error('ENOTFOUND');
    },
  });
  assert.deepEqual(hasil, [{ url: 'https://a.test/', status: 0 }]);
});

test('permintaan yang menggantung dibatalkan setelah timeoutMs dan berstatus 0', async () => {
  const menggantung = (_url, { signal }) =>
    new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(new Error('dibatalkan'))));
  const hasil = await checkLinks(['https://a.test/'], { fetchFn: menggantung, timeoutMs: 20 });
  assert.equal(hasil[0].status, 0);
});

test('classify: 2xx/3xx ok; 401/403/429/999 cek manual; sisanya gagal (termasuk 0)', () => {
  assert.equal(classify(200), 'ok');
  assert.equal(classify(302), 'ok');
  for (const s of [401, 403, 429, 999]) assert.equal(classify(s), 'manual', String(s));
  for (const s of [0, 404, 410, 500, 503]) assert.equal(classify(s), 'gagal', String(s));
});

test('collectLinks: hanya link http(s) keluar dari semua .html, tanpa duplikat, terurut', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cek-link-'));
  mkdirSync(join(dir, 'projects', 'x'), { recursive: true });
  writeFileSync(
    join(dir, 'index.html'),
    [
      '<a href="https://www.linkedin.com/in/m-fakhri-nur/">LinkedIn</a>',
      '<a href="/cv.pdf">CV</a>',
      '<a href="#about">Tentang</a>',
      '<a href="mailto:a@b.c">Email</a>',
      '<link rel="canonical" href="https://portofolio-fakhrinur.vercel.app/">',
      '<a href="https://km-itera.com">KM</a>',
    ].join('\n'),
  );
  writeFileSync(
    join(dir, 'projects', 'x', 'index.html'),
    '<a href="https://km-itera.com">KM lagi</a><a href="https://www.figma.com/proto/x?node-id=1&amp;p=f">Figma</a>',
  );
  writeFileSync(join(dir, 'catatan.txt'), '<a href="https://tidak-dihitung.test/">x</a>');
  assert.deepEqual(collectLinks(dir), [
    'https://km-itera.com',
    'https://www.figma.com/proto/x?node-id=1&p=f',
    'https://www.linkedin.com/in/m-fakhri-nur/',
  ]);
});
