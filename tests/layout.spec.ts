import { test, expect } from '@playwright/test';
import { VIEWPORTS, ROUTES, hasHorizontalOverflow } from './helpers';

for (const vp of VIEWPORTS) {
  for (const route of ROUTES) {
    test(`tanpa overflow horizontal di ${route} pada ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route);
      expect(await hasHorizontalOverflow(page)).toBe(false);
    });
  }
}

test('latar memakai gradien CSS, tanpa gambar latar', async ({ page }) => {
  await page.goto('/');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundImage);
  expect(bg).toContain('gradient');
  expect(bg).not.toContain('url(');
});

test('token warna tersedia sebagai variabel CSS dengan nilai dari DESIGN.md', async ({ page }) => {
  await page.goto('/');
  const expected: Record<string, string> = {
    '--color-base': '#131a2f',
    '--color-edge': '#0b1020',
    '--color-navy': '#182644',
    '--color-glow-indigo': '#2c2a5b',
    '--color-glow-purple': '#2c234e',
    '--color-text': '#f3f3f4',
    '--color-text-2': '#a9b0c6',
    '--color-primary': '#0f6ae0',
    '--color-link': '#5aa9ff',
  };
  const actual = await page.evaluate((names) => {
    const cs = getComputedStyle(document.documentElement);
    return Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim().toLowerCase()]));
  }, Object.keys(expected));
  expect(actual).toEqual(expected);
});

test('token gerak: durasi 100/150/200/300 ms dan easing ada', async ({ page }) => {
  await page.goto('/');
  const actual = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    // Build menyingkat "100ms" jadi ".1s", jadi nilai dinormalkan ke milidetik.
    const toMs = (v: string) => (v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000);
    const durations = ['--dur-100', '--dur-150', '--dur-200', '--dur-300'].map((n) =>
      Math.round(toMs(cs.getPropertyValue(n).trim())),
    );
    return [...durations, ...['--ease-out', '--ease-in', '--nav-h'].map((n) => cs.getPropertyValue(n).trim())];
  });
  expect(actual.slice(0, 4)).toEqual([100, 150, 200, 300]);
  expect(actual[4]).not.toBe('');
  expect(actual[5]).not.toBe('');
  expect(actual[6]).not.toBe('');
});

test('mode gelap: color-scheme dark dan warna teks terang', async ({ page }) => {
  await page.goto('/');
  const info = await page.evaluate(() => ({
    scheme: getComputedStyle(document.documentElement).colorScheme,
    text: getComputedStyle(document.body).color,
  }));
  expect(info.scheme).toContain('dark');
  expect(info.text).toBe('rgb(243, 243, 244)');
});
