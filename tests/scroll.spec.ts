import { test, expect, type Page } from '@playwright/test';

const nav = (page: Page) => page.getByRole('navigation', { name: 'Utama' });
const link = (page: Page, name: string) => nav(page).getByRole('link', { name, exact: true });
const bottomOf = (page: Page, selector: string) =>
  page.evaluate((s) => document.querySelector(s)!.getBoundingClientRect().bottom, selector);

/** Mengumpulkan posisi scroll tiap frame selama `ms` milidetik. */
const sampleScroll = (page: Page, ms: number) =>
  page.evaluate(
    (durasi) =>
      new Promise<number[]>((selesai) => {
        const hasil: number[] = [];
        const mulai = performance.now();
        const langkah = () => {
          hasil.push(Math.round(window.scrollY));
          if (performance.now() - mulai < durasi) requestAnimationFrame(langkah);
          else selesai(hasil);
        };
        requestAnimationFrame(langkah);
      }),
    ms,
  );

test.describe('menggulung dari navbar (desktop 1280)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('klik About: section sebelumnya (Home) sudah tidak terlihat; judul About di bawah navbar', async ({ page }) => {
    await page.goto('/');
    await link(page, 'About').click();
    await expect.poll(() => bottomOf(page, '#home'), { timeout: 5000 }).toBeLessThanOrEqual(1);
    const judul = (await page.locator('#about').getByRole('heading', { level: 2, name: 'About Me' }).boundingBox())!;
    const header = (await page.locator('.site-header').boundingBox())!;
    expect(judul.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
  });

  test('klik Portofolio: About sudah tidak terlihat; judul Portofolio di bawah navbar', async ({ page }) => {
    await page.goto('/');
    await link(page, 'Portofolio').click();
    await expect.poll(() => bottomOf(page, '#about'), { timeout: 5000 }).toBeLessThanOrEqual(1);
    const judul = (await page.locator('#portfolio').getByRole('heading', { level: 2, name: 'Portofolio' }).boundingBox())!;
    const header = (await page.locator('.site-header').boundingBox())!;
    expect(judul.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
  });

  test('klik Home dari bawah: kembali ke paling atas', async ({ page }) => {
    await page.goto('/#portfolio');
    await link(page, 'Home').click();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 5000 }).toBeLessThanOrEqual(1);
  });

  test('perpindahan halus: posisi scroll berubah bertahap di banyak frame, bukan melompat', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('smooth');
    const sampel = sampleScroll(page, 600);
    await link(page, 'About').click();
    const posisi = await sampel;
    expect(new Set(posisi).size, `posisi scroll yang terekam: ${posisi.join(',')}`).toBeGreaterThan(4);
  });
});

test.describe('kurangi gerakan', () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });

  test('scroll-behavior kembali ke auto (langsung pindah, tanpa animasi)', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
    await link(page, 'About').click();
    await expect.poll(() => bottomOf(page, '#home'), { timeout: 5000 }).toBeLessThanOrEqual(1);
  });
});
