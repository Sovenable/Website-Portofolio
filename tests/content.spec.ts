import { test, expect, type Page } from '@playwright/test';

// Isi situs harus sama persis dengan docs/CONTENT.md (Task 9). Kalau tes ini gagal,
// salah satunya yang berubah: teks di situs, atau CONTENT.md. Putuskan mana yang benar.
const TAGLINE = 'Lulusan Teknik Informatika ITERA yang berfokus pada UI/UX design.';
const ABOUT_PERTAMA =
  'Saya Fakhri, lulusan Teknik Informatika ITERA tahun 2026. Saya ingin bekerja sebagai UI/UX designer.';
const PENDIDIKAN = ['Institut Teknologi Sumatera (ITERA)', 'SMA Negeri 4 Bukittinggi'];
const PENGALAMAN = ['Moratelindo', 'KM ITERA', 'IKM', 'HMIF'];
const SERTIFIKAT = [
  'Google UX Design Professional Certificate',
  'Beginner Figma UI/UX Design Essentials',
  'Figma Pro',
  'Generative AI for UI UX Design',
];
const PROJECT = ['Lacak Mart', 'Website KM ITERA', 'ChroniCare+'];
const SLUGS = ['lacak-mart', 'km-itera', 'chronicare'];
const HALAMAN = ['/', ...SLUGS.map((s) => `/projects/${s}/`), '/halaman-yang-tidak-ada'];

const SISA_DRAF = /\[BELUM\]|\bTODO\b|\bTBD\b|undefined|\[object Object\]|lorem ipsum/i;
const NAN = /\bNaN\b/; // peka besar-kecil: "nan" biasa bukan masalah

test.describe('isi sama dengan CONTENT.md', () => {
  test('tagline hero dan kalimat pertama Tentang Saya', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero__tagline')).toHaveText(TAGLINE);
    await expect(page.locator('.about__lead')).toHaveText(ABOUT_PERTAMA);
  });

  test('2 judul pendidikan dan 4 judul pengalaman, urutan sesuai CONTENT.md', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-group="pendidikan"] [data-role="title"]')).toHaveText(PENDIDIKAN);
    await expect(
      page.locator('[data-group="magang"] [data-role="title"], [data-group="organisasi"] [data-role="title"]'),
    ).toHaveText(PENGALAMAN);
  });

  test('4 nama sertifikat dan 3 judul project, urutan sesuai CONTENT.md', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-card="certificate"] .pf-card__title')).toHaveText(SERTIFIKAT);
    await expect(page.locator('[data-card="project"] .pf-card__title')).toHaveText(PROJECT);
  });

  test('klaim yang dilarang CONTENT.md tidak muncul (PHP, MySQL, Pengembangan Web, nomor HP, Awards)', async ({ page }) => {
    for (const path of HALAMAN) {
      await page.goto(path);
      const teks = await teksHalaman(page);
      expect(teks, path).not.toMatch(/\bPHP\b|MySQL|Pengembangan Web|\bAwards?\b/i);
      expect(teks, `${path}: nomor HP`).not.toMatch(/(?:\+62|\b08)\d[\d\s-]{7,}/);
    }
  });
});

test.describe('tidak ada sisa draf', () => {
  for (const path of HALAMAN) {
    test(`${path}: tanpa "[BELUM]", "TODO", "undefined", dan sejenisnya di teks maupun atribut`, async ({ page }) => {
      await page.goto(path);
      const teks = await teksHalaman(page);
      expect(teks).not.toMatch(SISA_DRAF);
      expect(teks).not.toMatch(NAN);
      const atribut = await page.evaluate(() =>
        [...document.querySelectorAll('*')].flatMap((el) => [...el.attributes].map((a) => `${a.name}="${a.value}"`)),
      );
      expect(atribut.filter((a) => /undefined|\[object|\bNaN\b/.test(a))).toEqual([]);
    });
  }
});

test('CV bisa diunduh: /cv.pdf membalas 200 sebagai PDF', async ({ request }) => {
  const res = await request.get('/cv.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
  // CV ATS text-only satu halaman memang kecil (sekitar 5 KB), jadi yang dicek: header PDF asli dan bukan berkas kosong.
  const isi = await res.body();
  expect(isi.subarray(0, 5).toString('latin1'), 'berkas harus diawali header PDF').toBe('%PDF-');
  expect(isi.byteLength, 'berkas CV tidak boleh kosong').toBeGreaterThan(1_000);
});

/** Seluruh teks halaman, termasuk isi <details> yang tertutup, tanpa script/style. */
async function teksHalaman(page: Page): Promise<string> {
  return page.evaluate(() => {
    const salinan = document.body.cloneNode(true) as HTMLElement;
    salinan.querySelectorAll('script, style, noscript').forEach((el) => el.remove());
    return salinan.textContent ?? '';
  });
}
