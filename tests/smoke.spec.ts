import { test, expect } from '@playwright/test';

test('Home terbuka dengan <html lang="id">', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'id');
});

test('title memuat "Muhammad Fakhri Nur"', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Muhammad Fakhri Nur/);
});

test('link "Lewati ke konten" ada dan menuju #main', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: 'Lewati ke konten' });
  await expect(link).toHaveAttribute('href', '#main');
  await expect(page.locator('#main')).toHaveCount(1);
});
