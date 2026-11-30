import { test, expect, type Page } from '@playwright/test';

const SITE = 'https://portofolio-fakhrinur.vercel.app';
const SLUGS = ['lacak-mart', 'chronicare', 'km-itera'];
const PAGES = ['/', ...SLUGS.map((s) => `/projects/${s}/`)];
const NOT_FOUND = '/halaman-yang-tidak-ada';

const meta = (page: Page, selector: string) => page.locator(`head ${selector}`).getAttribute('content');

for (const path of [...PAGES, NOT_FOUND]) {
  test.describe(`meta ${path}`, () => {
    test('title ≤ 60 karakter dan description 50–160 karakter', async ({ page }) => {
      await page.goto(path);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(60);
      const description = (await meta(page, 'meta[name="description"]')) ?? '';
      expect(description.length).toBeGreaterThanOrEqual(50);
      expect(description.length).toBeLessThanOrEqual(160);
    });

    test('theme-color #131a2f dan ikon favicon.svg terpasang', async ({ page }) => {
      await page.goto(path);
      expect(await meta(page, 'meta[name="theme-color"]')).toBe('#131a2f');
      await expect(page.locator('head link[rel="icon"][href="/favicon.svg"]')).toHaveCount(1);
    });

    test('tepat satu h1 dan urutan heading tidak lompat', async ({ page }) => {
      await page.goto(path);
      const levels = await page.evaluate(() =>
        Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName[1])),
      );
      expect(levels.filter((l) => l === 1)).toHaveLength(1);
      expect(levels[0]).toBe(1);
      levels.forEach((level, i) => {
        if (i > 0) expect(level - levels[i - 1], `heading ke-${i + 1} (h${level})`).toBeLessThanOrEqual(1);
      });
    });
  });
}

for (const path of PAGES) {
  test.describe(`pratinjau tautan ${path}`, () => {
    test('og:title, og:description, og:type=website, og:url, twitter:card', async ({ page }) => {
      await page.goto(path);
      expect(await meta(page, 'meta[property="og:title"]')).toBe(await page.title());
      expect(await meta(page, 'meta[property="og:description"]')).toBe(await meta(page, 'meta[name="description"]'));
      expect(await meta(page, 'meta[property="og:type"]')).toBe('website');
      expect(await meta(page, 'meta[property="og:url"]')).toBe(`${SITE}${path}`);
      expect(await meta(page, 'meta[name="twitter:card"]')).toBe('summary_large_image');
    });

    test('og:image menunjuk URL publik, berukuran 1200×630 dengan teks alternatif, dan membalas 200 sebagai gambar', async ({
      page,
      request,
    }) => {
      await page.goto(path);
      const image = (await meta(page, 'meta[property="og:image"]')) ?? '';
      expect(image).toBe(`${SITE}/og-image.png`);
      expect(await meta(page, 'meta[property="og:image:width"]')).toBe('1200');
      expect(await meta(page, 'meta[property="og:image:height"]')).toBe('630');
      expect(((await meta(page, 'meta[property="og:image:alt"]')) ?? '').length).toBeGreaterThan(10);
      const res = await request.get(new URL(image).pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/png');
    });

    test('canonical menunjuk URL publik halaman ini, tanpa noindex', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${path}`);
      await expect(page.locator('head meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    });
  });
}

test('halaman 404: noindex dan tanpa canonical', async ({ page }) => {
  await page.goto(NOT_FOUND);
  await expect(page.locator('head meta[name="robots"][content*="noindex"]')).toHaveCount(1);
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0);
});

test('robots.txt: boleh semua, menunjuk sitemap publik', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('text/plain');
  const body = await res.text();
  expect(body).toMatch(/User-agent:\s*\*/i);
  expect(body).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(body).not.toMatch(/Disallow:\s*\/\s*$/m);
});

test('favicon.svg membalas 200 sebagai SVG', async ({ request }) => {
  const res = await request.get('/favicon.svg');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/svg+xml');
  expect(await res.text()).toContain('<svg');
});

test('sitemap.xml memuat Home dan tiga halaman project dengan URL publik, tanpa 404', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('xml');
  const body = await res.text();
  const locs = Array.from(body.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  expect(locs.sort()).toEqual([`${SITE}/`, ...SLUGS.map((s) => `${SITE}/projects/${s}/`)].sort());
});
