import { test, expect } from '@playwright/test';

// Semua judul dan menu memakai bahasa Indonesia, supaya konsisten dan hasil
// terjemahan otomatis browser tidak mencampur dua bahasa.
// "Project" (tunggal) sengaja tidak dilarang: itu istilah yang dipakai di seluruh situs.
const INGGRIS = /\b(Home|About|Contact|Projects|Certificates?|Skills|Tools)\b/;

test.describe('bahasa Indonesia di menu dan judul', () => {
  test('menu: Beranda, Tentang, Portofolio, Kontak, CV', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Utama' }).locator('.nav-link')).toHaveText([
      'Beranda',
      'Tentang',
      'Portofolio',
      'Kontak',
      'CV',
    ]);
  });

  test('judul section: Tentang Saya, Portofolio, Kontak', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main h2')).toHaveText(['Tentang Saya', 'Portofolio', 'Kontak']);
  });

  test('judul blok: Pendidikan, Pengalaman, Keahlian dan Alat', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.timeline__title')).toHaveText(['Pendidikan', 'Pengalaman']);
    await expect(page.locator('.skills__title')).toHaveText('Keahlian dan Alat');
  });

  test('folder portofolio: Project dan Sertifikat', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.folder__name')).toHaveText(['Project', 'Sertifikat']);
    await expect(page.locator('.pf__panel-title')).toHaveText(['Project', 'Sertifikat']);
  });

  test('tidak ada kata Inggris di menu, judul, dan label folder', async ({ page }) => {
    await page.goto('/');
    const teks = await page
      .locator('.nav-link, main h2, .timeline__title, .skills__title, .folder__name, .pf__panel-title')
      .allInnerTexts();
    expect(teks.length).toBeGreaterThan(10);
    for (const t of teks) expect(t, `"${t}" masih berbahasa Inggris`).not.toMatch(INGGRIS);
  });

  test('menu di halaman detail project juga berbahasa Indonesia', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    await expect(page.getByRole('navigation', { name: 'Utama' }).locator('.nav-link')).toHaveText([
      'Beranda',
      'Tentang',
      'Portofolio',
      'Kontak',
      'CV',
    ]);
  });

  test('halaman 404: tombol kembali ke Beranda', async ({ page }) => {
    await page.goto('/rute-ngawur');
    await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toBeVisible();
  });
});
