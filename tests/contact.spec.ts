import { test, expect, type Page } from '@playwright/test';
import { VIEWPORTS, hasHorizontalOverflow } from './helpers';

const EMAIL = 'fakhrinur16@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/m-fakhri-nur/';
const FIGMA = 'https://www.figma.com/@fakhrinur';
const GITHUB = 'https://github.com/Sovenable';
// Pola nomor HP Indonesia yang sama dengan privacy.spec.ts.
const PHONE = /(?:\+62|\b62|\b0)8[1-9][0-9]{7,10}\b/;

const contact = (page: Page) => page.locator('#contact');
const emailLink = (page: Page) => contact(page).locator('a[data-email]');
const linkedinLink = (page: Page) => contact(page).locator(`a[href="${LINKEDIN}"]`);
const figmaLink = (page: Page) => contact(page).getByRole('link', { name: 'Figma Community', exact: true });
const githubLink = (page: Page) => contact(page).getByRole('link', { name: 'GitHub', exact: true });
const cvLink = (page: Page) => contact(page).getByRole('link', { name: 'Unduh CV' });
const copyButton = (page: Page) => contact(page).getByRole('button', { name: /^(Salin email|Tersalin)$/ });

test.describe('Contact: isi', () => {
  test('HTML statis tidak memuat email utuh', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toContain(EMAIL);
    expect(html).not.toMatch(/fakhrinur16(@|%40|&#0*64;|&#x0*40;)/i);
    expect(html).not.toContain('mailto:fakhrinur16');
  });

  test('section #contact punya judul "Kontak" dan teks pengantar', async ({ page }) => {
    await page.goto('/');
    await expect(contact(page).getByRole('heading', { level: 2, name: 'Kontak' })).toBeVisible();
    await expect(contact(page).getByText(/UI\/UX designer/i)).toBeVisible();
  });

  test('setelah JS jalan, ada link mailto: ke fakhrinur16@gmail.com dan teksnya alamat itu', async ({ page }) => {
    await page.goto('/');
    const link = emailLink(page);
    await expect(link).toHaveAttribute('href', `mailto:${EMAIL}`);
    await expect(link).toHaveText(EMAIL);
    await expect(link).toBeVisible();
  });

  test('pesan cadangan tanpa JS tersembunyi saat JS jalan', async ({ page }) => {
    await page.goto('/');
    await expect(contact(page).locator('.contact__fallback')).toBeHidden();
  });

  test('LinkedIn menuju https://www.linkedin.com/in/m-fakhri-nur/ dengan rel="noopener noreferrer"', async ({ page }) => {
    await page.goto('/');
    const link = linkedinLink(page);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('target', '_blank');
    const rel = (await link.getAttribute('rel')) ?? '';
    expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  });

  test('Figma Community dan GitHub menuju profil yang benar, satu tautan masing-masing, dengan rel="noopener noreferrer"', async ({ page }) => {
    await page.goto('/');
    for (const [nama, link, href] of [
      ['Figma Community', figmaLink(page), FIGMA],
      ['GitHub', githubLink(page), GITHUB],
    ] as const) {
      await expect(link, nama).toHaveCount(1);
      await expect(link, nama).toBeVisible();
      await expect(link, nama).toHaveAttribute('href', href);
      await expect(link, nama).toHaveAttribute('target', '_blank');
      const rel = (await link.getAttribute('rel')) ?? '';
      expect(rel.split(/\s+/), nama).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    }
  });

  test('/cv.pdf membalas 200 dengan content-type application/pdf', async ({ request }) => {
    const res = await request.get('/cv.pdf');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
  });

  test('tombol "Unduh CV" di Contact menuju /cv.pdf dan terbuka di tab baru', async ({ page }) => {
    await page.goto('/');
    await expect(cvLink(page)).toHaveCount(1);
    await expect(cvLink(page)).toHaveAttribute('href', '/cv.pdf');
    await expect(cvLink(page)).toHaveAttribute('target', '_blank');
    const rel = (await cvLink(page).getAttribute('rel')) ?? '';
    expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  });

  test('tidak ada nomor HP dan tidak ada formulir di section Contact', async ({ page }) => {
    await page.goto('/');
    const section = contact(page);
    await expect(section.locator('form')).toHaveCount(0);
    await expect(section.locator('input, textarea, select')).toHaveCount(0);
    expect(PHONE.test((await section.textContent()) ?? '')).toBe(false);
    expect(PHONE.test((await section.innerHTML()) ?? '')).toBe(false);
  });
});

test.describe('Contact: salin email', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('"Salin email" menyalin alamat ke clipboard, teksnya jadi "Tersalin", lalu kembali', async ({ page }) => {
    await page.goto('/');
    const tombol = copyButton(page);
    await expect(tombol).toBeVisible();
    await tombol.click();
    await expect(tombol).toHaveText('Tersalin');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL);
    await expect(tombol).toHaveText('Salin email', { timeout: 5000 });
  });

  test('alamat email tampil besar: ukuran font ≥ 18px dan tombol salin ada di grup yang sama', async ({ page }) => {
    await page.goto('/');
    const ukuran = await emailLink(page).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(ukuran).toBeGreaterThanOrEqual(18);
    await expect(contact(page).locator('[data-email-group]').getByRole('button', { name: 'Salin email' })).toBeVisible();
  });
});

test.describe('Contact: JavaScript mati', () => {
  test.use({ javaScriptEnabled: false });

  test('pesan cadangan dan link LinkedIn tetap ada; email dan tombol salin tidak tampil', async ({ page }) => {
    await page.goto('/');
    await expect(contact(page).locator('.contact__fallback')).toBeVisible();
    await expect(contact(page).locator('.contact__fallback')).toContainText('LinkedIn');
    await expect(linkedinLink(page)).toBeVisible();
    await expect(linkedinLink(page)).toHaveAttribute('href', LINKEDIN);
    await expect(emailLink(page)).toBeHidden();
    await expect(copyButton(page)).toBeHidden();
  });

  test('tombol Unduh CV tetap bisa dipakai tanpa JS', async ({ page }) => {
    await page.goto('/');
    await expect(cvLink(page)).toBeVisible();
    await expect(cvLink(page)).toHaveAttribute('href', '/cv.pdf');
  });

  test('link Figma Community dan GitHub tetap ada tanpa JS', async ({ page }) => {
    await page.goto('/');
    await expect(figmaLink(page)).toBeVisible();
    await expect(figmaLink(page)).toHaveAttribute('href', FIGMA);
    await expect(githubLink(page)).toBeVisible();
    await expect(githubLink(page)).toHaveAttribute('href', GITHUB);
  });
});

test.describe('Contact: tata letak', () => {
  for (const vp of VIEWPORTS) {
    test.describe(`${vp.name} (${vp.width}px)`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      test('tidak ada scroll horizontal di level halaman', async ({ page }) => {
        await page.goto('/');
        await contact(page).scrollIntoViewIfNeeded();
        expect(await hasHorizontalOverflow(page)).toBe(false);
      });

      test('padding-top section ≥ 96px supaya judul tidak tertutup navbar', async ({ page }) => {
        await page.goto('/');
        const padding = await contact(page).evaluate((el) => parseFloat(getComputedStyle(el).paddingTop));
        expect(padding).toBeGreaterThanOrEqual(96);
      });

      test('link dan tombol di Contact berukuran minimal 44px dan tidak keluar layar', async ({ page }) => {
        await page.goto('/');
        await contact(page).scrollIntoViewIfNeeded();
        const kontrol = contact(page).locator('a:visible, button:visible');
        await expect(kontrol).toHaveCount(6);
        for (const el of await kontrol.all()) {
          const box = (await el.boundingBox())!;
          expect(box.height).toBeGreaterThanOrEqual(44);
          expect(box.x).toBeGreaterThanOrEqual(0);
          expect(box.x + box.width).toBeLessThanOrEqual(vp.width);
        }
      });

      test(
        vp.width >= 768
          ? 'LinkedIn dan Unduh CV berjajar dalam satu baris'
          : 'LinkedIn dan Unduh CV ditumpuk ke bawah',
        async ({ page }) => {
          await page.goto('/');
          const linkedin = (await linkedinLink(page).boundingBox())!;
          const cv = (await cvLink(page).boundingBox())!;
          if (vp.width >= 768) {
            expect(Math.abs(linkedin.y - cv.y)).toBeLessThanOrEqual(2);
          } else {
            expect(cv.y).toBeGreaterThanOrEqual(linkedin.y + linkedin.height - 1);
          }
        },
      );

      test('Figma dan GitHub ada di bawah baris LinkedIn dan Unduh CV, tetap di dalam panel', async ({ page }) => {
        await page.goto('/');
        const linkedin = (await linkedinLink(page).boundingBox())!;
        const cv = (await cvLink(page).boundingBox())!;
        const panel = (await contact(page).locator('.contact__panel').boundingBox())!;
        const bawahTombol = Math.max(linkedin.y + linkedin.height, cv.y + cv.height);
        for (const link of [figmaLink(page), githubLink(page)]) {
          const box = (await link.boundingBox())!;
          expect(box.y).toBeGreaterThanOrEqual(bawahTombol - 1);
          expect(box.x).toBeGreaterThanOrEqual(panel.x);
          expect(box.x + box.width).toBeLessThanOrEqual(panel.x + panel.width);
        }
      });

      test(
        vp.width >= 1280
          ? 'teks dan panel kontak berdampingan, tidak ada separuh layar yang kosong'
          : 'teks dan panel kontak ditumpuk ke bawah',
        async ({ page }) => {
          await page.goto('/');
          const teks = (await contact(page).locator('.contact__intro').boundingBox())!;
          const panel = (await contact(page).locator('.contact__panel').boundingBox())!;
          const section = (await contact(page).boundingBox())!;
          if (vp.width >= 1280) {
            expect(panel.x).toBeGreaterThanOrEqual(teks.x + teks.width - 1);
            // Panel mengisi sisi kanan: tepi kanannya tepat di gutter 80px section.
            expect(panel.x + panel.width).toBeGreaterThanOrEqual(section.x + section.width - 80 - 2);
          } else {
            expect(panel.y).toBeGreaterThanOrEqual(teks.y + teks.height - 1);
          }
        },
      );

      test('alamat email tidak terpotong dan tidak melebihi lebar section', async ({ page }) => {
        await page.goto('/');
        const alamat = (await emailLink(page).boundingBox())!;
        const section = (await contact(page).boundingBox())!;
        expect(alamat.x).toBeGreaterThanOrEqual(section.x);
        expect(alamat.x + alamat.width).toBeLessThanOrEqual(section.x + section.width);
      });
    });
  }
});

test.describe('Contact: navigasi (desktop 1280)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('klik Kontak di navbar: judul terlihat dan berada di bawah navbar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Utama' }).getByRole('link', { name: 'Kontak', exact: true }).click();
    const heading = contact(page).getByRole('heading', { level: 2, name: 'Kontak' });
    await expect(heading).toBeInViewport({ timeout: 5000 });
    await expect
      .poll(
        async () => {
          const judul = (await heading.boundingBox())!;
          const header = (await page.locator('.site-header').boundingBox())!;
          return judul.y - (header.y + header.height);
        },
        { timeout: 5000 },
      )
      .toBeGreaterThanOrEqual(-1);
  });
});
