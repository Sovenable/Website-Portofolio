import { test, expect, type Page } from '@playwright/test';
import { waitHeroReady } from './helpers';

const TAGLINE = 'Lulusan Teknik Informatika ITERA yang berfokus pada UI/UX design.';

const hero = (page: Page) => page.locator('#home');
const h1 = (page: Page) => hero(page).getByRole('heading', { level: 1, name: 'Muhammad Fakhri Nur' });
const tagline = (page: Page) => hero(page).getByText(TAGLINE);
const lihatProject = (page: Page) => hero(page).getByRole('link', { name: 'Lihat Project', exact: true });
const unduhCv = (page: Page) => hero(page).getByRole('link', { name: 'Unduh CV', exact: true });

async function openHero(page: Page) {
  await page.goto('/');
  await waitHeroReady(page);
}

test.describe('desktop 1280×800', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('h1, tagline, "Lihat Project", dan "Unduh CV" terlihat penuh tanpa scroll', async ({ page }) => {
    await openHero(page);
    for (const el of [h1(page), tagline(page), lihatProject(page), unduhCv(page)]) {
      await expect(el).toBeInViewport({ ratio: 1 });
    }
  });

  test('foto di sisi kanan, teks di sisi kiri', async ({ page }) => {
    await openHero(page);
    const photo = await hero(page).locator('[data-layer="photo"] img').boundingBox();
    const text = await tagline(page).boundingBox();
    expect(photo!.x + photo!.width / 2).toBeGreaterThan(1280 / 2);
    expect(text!.x + text!.width / 2).toBeLessThan(1280 / 2);
  });
});

test.describe('mobile 393×852', () => {
  test.use({ viewport: { width: 393, height: 852 } });

  test('nama, tagline, dan kedua tombol terlihat tanpa scroll; urutan nama → tagline → foto → tombol', async ({
    page,
  }) => {
    await openHero(page);
    for (const el of [h1(page), tagline(page), lihatProject(page), unduhCv(page)]) {
      await expect(el).toBeInViewport({ ratio: 1 });
    }
    const y = async (loc: ReturnType<typeof h1>) => (await loc.boundingBox())!.y;
    const photoY = (await hero(page).locator('[data-layer="photo"] img').boundingBox())!.y;
    expect(await y(h1(page))).toBeLessThan(await y(tagline(page)));
    expect(await y(tagline(page))).toBeLessThan(photoY);
    expect(photoY).toBeLessThan(await y(lihatProject(page)));
  });

  test('kedua tombol sama lebar', async ({ page }) => {
    await openHero(page);
    const a = await lihatProject(page).boundingBox();
    const b = await unduhCv(page).boundingBox();
    expect(Math.abs(a!.width - b!.width)).toBeLessThanOrEqual(1);
  });
});

test.describe('mobile 375×667', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('h1 dan tagline terlihat tanpa scroll', async ({ page }) => {
    await openHero(page);
    await expect(h1(page)).toBeInViewport({ ratio: 1 });
    await expect(tagline(page)).toBeInViewport({ ratio: 1 });
  });
});

test.describe('layar sangat sempit 320×640', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('nama tidak terpotong', async ({ page }) => {
    await openHero(page);
    const fits = await h1(page).evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(fits).toBe(true);
  });
});

test.describe('isi hero', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('foto hero punya alt tidak kosong', async ({ page }) => {
    await openHero(page);
    const alt = await hero(page).locator('[data-layer="photo"] img').getAttribute('alt');
    expect((alt ?? '').trim().length).toBeGreaterThan(0);
  });

  test('chip status tidak ada', async ({ page }) => {
    await openHero(page);
    await expect(hero(page).locator('[role="status"], [data-chip], .chip')).toHaveCount(0);
  });

  test('"Lihat Project" menuju #portfolio dan "Unduh CV" menuju /cv.pdf', async ({ page }) => {
    await openHero(page);
    await expect(lihatProject(page)).toHaveAttribute('href', '#portfolio');
    await expect(unduhCv(page)).toHaveAttribute('href', '/cv.pdf');
  });

  test('empat lapisan ada: glow, name, photo, text', async ({ page }) => {
    await openHero(page);
    for (const layer of ['glow', 'name', 'photo', 'text']) {
      await expect(hero(page).locator(`[data-layer="${layer}"]`)).toHaveCount(1);
    }
  });
});

test.describe('JavaScript mati', () => {
  test.use({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });

  test('h1, tagline, dan kedua tombol tetap terlihat dan tidak transparan', async ({ page }) => {
    await page.goto('/');
    for (const el of [h1(page), tagline(page), lihatProject(page), unduhCv(page)]) {
      await expect(el).toBeVisible();
      const opacity = await el.evaluate((node) => {
        let o = 1;
        for (let n: Element | null = node; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
        return o;
      });
      expect(opacity).toBe(1);
    }
  });
});
