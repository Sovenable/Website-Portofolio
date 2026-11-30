import { test, expect, type Page } from '@playwright/test';

const nav = (page: Page) => page.getByRole('navigation', { name: 'Utama' });
const LINKS = ['Beranda', 'Tentang', 'Portofolio', 'Kontak'];

async function expectHitTargets(page: Page) {
  const items = await nav(page).locator('a:visible, button:visible').all();
  expect(items.length).toBeGreaterThan(0);
  for (const el of items) {
    const box = await el.boundingBox();
    expect(box, 'kontrol harus punya kotak').not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
}

test.describe('desktop 1280', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('Beranda, Tentang, Portofolio, Kontak, dan CV terlihat', async ({ page }) => {
    await page.goto('/');
    for (const name of [...LINKS, 'CV']) {
      await expect(nav(page).getByRole('link', { name, exact: true })).toBeVisible();
    }
    await expect(page.locator('#nav-toggle')).toBeHidden();
  });

  test('link CV menuju /cv.pdf dan link section menuju id-nya', async ({ page }) => {
    await page.goto('/');
    await expect(nav(page).getByRole('link', { name: 'CV', exact: true })).toHaveAttribute('href', '/cv.pdf');
    await expect(nav(page).getByRole('link', { name: 'Tentang', exact: true })).toHaveAttribute('href', '#about');
    await expect(nav(page).getByRole('link', { name: 'Portofolio', exact: true })).toHaveAttribute('href', '#portfolio');
  });

  test('semua kontrol navbar punya kotak ≥ 44×44 px', async ({ page }) => {
    await page.goto('/');
    await expectHitTargets(page);
  });

  test('navbar tetap menempel di atas saat halaman di-scroll', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.body.style.minHeight = '3000px';
      window.scrollTo({ top: 1500, behavior: 'instant' });
    });
    const box = await nav(page).getByRole('link', { name: 'Beranda', exact: true }).boundingBox();
    expect(box!.y).toBeLessThan(100);
    expect(box!.y).toBeGreaterThanOrEqual(0);
  });
});

test.describe('mobile 375', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('burger terlihat di kanan atas, link desktop tersembunyi', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('#nav-toggle');
    await expect(toggle).toBeVisible();
    const box = await toggle.boundingBox();
    expect(box!.x + box!.width / 2).toBeGreaterThan(375 / 2);
    expect(box!.y).toBeLessThan(80);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-controls', 'nav-panel');
    for (const name of [...LINKS, 'CV']) {
      await expect(nav(page).getByRole('link', { name, exact: true })).toBeHidden();
    }
  });

  test('burger membuka panel; Esc menutup; fokus kembali ke burger', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('#nav-toggle');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    for (const name of [...LINKS, 'CV']) {
      await expect(nav(page).getByRole('link', { name, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(nav(page).getByRole('link', { name: 'Beranda', exact: true })).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('tombol burger (jadi X) menutup panel; ketukan link menutup panel', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('#nav-toggle');
    await toggle.click();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await nav(page).getByRole('link', { name: 'Tentang', exact: true }).click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('saat panel terbuka, Tab tidak keluar dari navbar', async ({ page }) => {
    await page.goto('/');
    await page.locator('#nav-toggle').click();
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => document.activeElement?.closest('nav') !== null);
      expect(inside, `Tab ke-${i + 1} keluar dari navbar`).toBe(true);
    }
  });

  test('semua kontrol navbar punya kotak ≥ 44×44 px (panel tertutup dan terbuka)', async ({ page }) => {
    await page.goto('/');
    await expectHitTargets(page);
    await page.locator('#nav-toggle').click();
    await expectHitTargets(page);
  });
});
