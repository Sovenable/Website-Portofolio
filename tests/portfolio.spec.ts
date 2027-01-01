import { test, expect, type Locator, type Page } from '@playwright/test';
import { hasHorizontalOverflow } from './helpers';

/*
 * Kontrak markup Task 4 (dipenuhi oleh Portfolio.astro, FolderCard, ProjectCard, CertCard):
 *   <section id="portfolio"> dengan <h2>Portofolio</h2>; setelah initPortfolio() terpasang
 *     atribut data-ready="true" di section itu.
 *   Folder  = button[data-folder="projects" | "certificates"][aria-pressed] di dalam
 *             [data-folders] (role=group, berlabel); berisi 3 [data-role="peek"] (kartu mengintip).
 *   Isi     = [data-panel="projects" | "certificates"] di dalam [data-carousel]; di tiap panel
 *             ada [data-track] (tabindex=0, aria-label) yang berisi kartu.
 *   Kartu   = [data-card="project"] (a[data-role="detail"], [data-role="role"],
 *             [data-role="thumb-empty"] hanya bila thumbnail tidak ada) dan
 *             [data-card="certificate"] ([role="progressbar"], a[data-role="verify"] bila program punya verifyUrl,
 *             details[data-role="courses"] > a[data-role="verify-course"] bila ada daftar kursus).
 */

const portfolio = (page: Page) => page.locator('#portfolio');
const folder = (page: Page, name: 'projects' | 'certificates') => portfolio(page).locator(`button[data-folder="${name}"]`);
const panel = (page: Page, name: 'projects' | 'certificates') => portfolio(page).locator(`[data-panel="${name}"]`);
const projectCards = (page: Page) => portfolio(page).locator('[data-card="project"]');
const certCards = (page: Page) => portfolio(page).locator('[data-card="certificate"]');
const certCard = (page: Page, nama: string) => certCards(page).filter({ hasText: nama });

async function openPortfolio(page: Page) {
  await page.goto('/');
  await expect(portfolio(page)).toBeAttached();
  await expect(portfolio(page)).toHaveAttribute('data-ready', 'true');
}

const transformOf = (el: Locator) => el.evaluate((node) => getComputedStyle(node).transform);

// Kursus yang sudah selesai, disalin dari PDF sertifikat Coursera (nama dan kode verifikasi).
const GOOGLE_UX = 'Google UX Design Professional Certificate';
const GOOGLE_KURSUS: readonly (readonly [string, string])[] = [
  ['Foundations of User Experience (UX) Design', 'CL1YPPKRWV4V'],
  ['Start the UX Design Process: Empathize, Define, and Ideate', '3BI0XXT7GYR0'],
  ['Build Wireframes and Low-Fidelity Prototypes', 'ACTSIZESQVAR'],
  ['Conduct UX Research and Test Early Concepts', '1VQZQQ9IOIYK'],
  ['Create High-Fidelity Designs and Prototypes in Figma', '8R44ZPJAP9NU'],
  ['Build Dynamic User Interfaces (UI) for Websites', 'VBTZON0T2HNN'],
];
const FIGMA_PRO_BAGIAN: readonly (readonly [string, string])[] = [
  ['Figma Pro Pt. 1: Auto Layouts, Grids & Components', 'J10G96E45B0G'],
  ['Figma Pro Pt. 2: Interactions, Prototyping & UI Motion', '9P4FBYYKRXKQ'],
];

test.describe('folder dan isi (desktop 1280)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('judul section "Portofolio"; dua folder: Project (4) dan Sertifikat (4), tanpa Awards', async ({ page }) => {
    await openPortfolio(page);
    await expect(portfolio(page).getByRole('heading', { level: 2, name: 'Portofolio' })).toBeVisible();
    const folders = portfolio(page).locator('[data-folders] button[data-folder]');
    await expect(folders).toHaveCount(2);
    await expect(folder(page, 'projects')).toContainText('Project');
    await expect(folder(page, 'projects')).toContainText('5');
    await expect(folder(page, 'certificates')).toContainText('Sertifikat');
    await expect(folder(page, 'certificates')).toContainText('4');
    await expect(portfolio(page)).not.toContainText('Awards');
  });

  test('Projects terbuka sejak awal: 4 kartu terlihat tanpa klik', async ({ page }) => {
    await openPortfolio(page);
    await expect(folder(page, 'projects')).toHaveAttribute('aria-pressed', 'true');
    await expect(folder(page, 'certificates')).toHaveAttribute('aria-pressed', 'false');
    await expect(projectCards(page)).toHaveCount(5);
    for (const kartu of await projectCards(page).all()) await expect(kartu).toBeVisible();
    for (const kartu of await certCards(page).all()) await expect(kartu).toBeHidden();
  });

  test('klik Certificates: isi berganti, aria-pressed bertukar, tinggi area carousel tidak berubah (selisih 0 px)', async ({ page }) => {
    await openPortfolio(page);
    const area = portfolio(page).locator('[data-carousel]');
    const sebelum = (await area.boundingBox())!.height;
    await folder(page, 'certificates').click();
    await expect(folder(page, 'certificates')).toHaveAttribute('aria-pressed', 'true');
    await expect(folder(page, 'projects')).toHaveAttribute('aria-pressed', 'false');
    await expect(certCards(page)).toHaveCount(4);
    for (const kartu of await certCards(page).all()) await expect(kartu).toBeVisible();
    for (const kartu of await projectCards(page).all()) await expect(kartu).toBeHidden();
    const sesudah = (await area.boundingBox())!.height;
    expect(Math.abs(sesudah - sebelum), 'selisih tinggi area carousel').toBeLessThan(0.5);
    await folder(page, 'projects').click();
    const kembali = (await area.boundingBox())!.height;
    expect(Math.abs(kembali - sebelum), 'selisih tinggi setelah kembali').toBeLessThan(0.5);
  });

  test('Enter dan Spasi pada folder yang difokus mengganti isi (keyboard saja)', async ({ page }) => {
    await openPortfolio(page);
    await folder(page, 'certificates').focus();
    await page.keyboard.press('Enter');
    await expect(folder(page, 'certificates')).toHaveAttribute('aria-pressed', 'true');
    await expect(certCards(page).first()).toBeVisible();
    await expect(projectCards(page).first()).toBeHidden();
    await folder(page, 'projects').focus();
    await page.keyboard.press('Space');
    await expect(folder(page, 'projects')).toHaveAttribute('aria-pressed', 'true');
    await expect(projectCards(page).first()).toBeVisible();
    await expect(certCards(page).first()).toBeHidden();
  });

  test('isi panel yang tertutup tidak bisa difokus (visibility:hidden), jadi Tab tidak masuk ke kartu tersembunyi', async ({ page }) => {
    await openPortfolio(page);
    const terfokusDiPanelTertutup = await page.evaluate(() => {
      const tertutup = document.querySelector('[data-panel="certificates"]')!;
      const fokusable = tertutup.querySelectorAll('a[href], button, [tabindex="0"]');
      return [...fokusable].some((el) => getComputedStyle(el).visibility !== 'hidden');
    });
    expect(terfokusDiPanelTertutup, 'elemen fokus di panel tertutup harus visibility:hidden').toBe(false);
  });

  test('kartu project: judul, peran, tombol "Lihat detail", dan thumbnail yang ke-load', async ({ page }) => {
    await openPortfolio(page);
    await expect(projectCards(page).locator('h3')).toHaveText(['Lacak Mart', 'Website KM ITERA', 'ChroniCare+', 'Situs Belanja Gaming Gear', 'Web Pekon Tanjung Jaya', 'Strong Fit Gym']);
    await expect(projectCards(page).locator('[data-role="role"]')).toHaveText([
      'UI/UX designer (individu)',
      'UI/UX designer (tim)',
      'Ketua kelompok',
    ]);
    for (const kartu of await projectCards(page).all()) {
      await expect(kartu.locator('a[data-role="detail"]')).toContainText('Lihat detail');
      await expect(kartu.locator('a[data-role="detail"]')).toHaveAttribute('aria-label', /^Lihat detail .+/);
      await expect(kartu.locator('[data-role="thumb-empty"]')).toHaveCount(0);
      const thumb = kartu.locator('.pf-card__thumb img');
      await expect(thumb).toHaveCount(1);
      await thumb.scrollIntoViewIfNeeded();
      await expect.poll(() => thumb.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });

  test('kartu project menuju /projects/<slug>/', async ({ page }) => {
    await openPortfolio(page);
    const tautan = projectCards(page).locator('a[data-role="detail"]');
    const semua = await tautan.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(semua).toEqual(['/projects/lacak-mart/', '/projects/km-itera/', '/projects/chronicare/', '/projects/gaming-gear/', '/projects/web-pekon/', '/projects/strongfit-gym/']);
    for (const href of semua) expect(href).toMatch(/^\/projects\/[a-z0-9-]+\/$/);
  });

  test('empat sertifikat sesuai CONTENT.md; Google UX "6 dari 8 kursus", Figma Pro "2 dari 4"', async ({ page }) => {
    await openPortfolio(page);
    await expect(certCards(page).locator('h3')).toHaveText([
      'Google UX Design Professional Certificate',
      'Beginner Figma UI/UX Design Essentials',
      'Figma Pro',
      'Generative AI for UI UX Design',
    ]);
    await expect(certCard(page, 'Google UX Design Professional Certificate')).toContainText('6 dari 8 kursus');
    await expect(certCard(page, 'Figma Pro')).toContainText('2 dari 4');
    await expect(certCard(page, 'Beginner Figma')).toContainText('Selesai');
    await expect(certCard(page, 'Generative AI')).toContainText('Selesai');
    const batang = certCard(page, 'Google UX Design Professional Certificate').locator('[role="progressbar"]');
    await expect(batang).toHaveAttribute('aria-valuenow', '6');
    await expect(batang).toHaveAttribute('aria-valuemax', '8');
    await expect(batang).toHaveAttribute('aria-label', /\S+/);
  });

  test('"Verifikasi" program ada di Beginner Figma dan Generative AI dengan rel aman; Google UX dan Figma Pro tidak punya tombol program', async ({ page }) => {
    await openPortfolio(page);
    await expect(certCards(page).locator('a[data-role="verify"]')).toHaveCount(2);
    for (const nama of [GOOGLE_UX, 'Figma Pro']) {
      await expect(certCard(page, nama).locator('a[data-role="verify"]'), nama).toHaveCount(0);
    }
    const program: [string, string][] = [
      ['Beginner Figma', 'https://coursera.org/verify/specialization/U2DGRO36QKPB'],
      ['Generative AI', 'https://coursera.org/verify/specialization/A1PTCTC1NKSD'],
    ];
    for (const [nama, href] of program) {
      const verifikasi = certCard(page, nama).locator('a[data-role="verify"]');
      await expect(verifikasi, nama).toContainText('Verifikasi');
      await expect(verifikasi, nama).toHaveAttribute('href', href);
      await expect(verifikasi, nama).toHaveAttribute('target', '_blank');
      await expect(verifikasi, nama).toHaveAttribute('rel', /noopener/);
      await expect(verifikasi, nama).toHaveAttribute('rel', /noreferrer/);
    }
  });

  test('Google UX: daftar kursus tertutup dulu; "Lihat 6 kursus" membuka enam link verifikasi sesuai urutan', async ({ page }) => {
    await openPortfolio(page);
    await folder(page, 'certificates').click();
    const kartu = certCard(page, GOOGLE_UX);
    const detail = kartu.locator('details[data-role="courses"]');
    const tautan = kartu.locator('a[data-role="verify-course"]');
    await expect(detail).not.toHaveAttribute('open');
    await expect(tautan.first()).toBeHidden();
    await expect(detail.locator('summary')).toHaveText('Lihat 6 kursus');
    await detail.locator('summary').click();
    await expect(tautan).toHaveCount(6);
    for (const el of await tautan.all()) await expect(el).toBeVisible();
    await expect(tautan).toHaveText(GOOGLE_KURSUS.map(([nama]) => nama));
    const href = await tautan.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(href).toEqual(GOOGLE_KURSUS.map(([, kode]) => `https://coursera.org/verify/${kode}`));
    for (const el of await tautan.all()) {
      await expect(el).toHaveAttribute('target', '_blank');
      await expect(el).toHaveAttribute('rel', /noopener/);
      await expect(el).toHaveAttribute('rel', /noreferrer/);
      await expect(el).toHaveAttribute('aria-label', /^Verifikasi .+ \(tab baru\)$/);
    }
  });

  test('Figma Pro: "Lihat 2 bagian" membuka dua link verifikasi; kartu lain tanpa daftar kursus', async ({ page }) => {
    await openPortfolio(page);
    await folder(page, 'certificates').click();
    const kartu = certCard(page, 'Figma Pro');
    await expect(kartu.locator('details[data-role="courses"] summary')).toHaveText('Lihat 2 bagian');
    await kartu.locator('details[data-role="courses"] summary').click();
    const tautan = kartu.locator('a[data-role="verify-course"]');
    await expect(tautan).toHaveText(FIGMA_PRO_BAGIAN.map(([nama]) => nama));
    const href = await tautan.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(href).toEqual(FIGMA_PRO_BAGIAN.map(([, kode]) => `https://coursera.org/verify/${kode}`));
    for (const nama of ['Beginner Figma', 'Generative AI']) {
      await expect(certCard(page, nama).locator('details'), nama).toHaveCount(0);
    }
  });

  test('membuka daftar kursus tidak memanjangkan kartu lain; ditutup lagi, semua kartu sama tinggi lagi', async ({ page }) => {
    await openPortfolio(page);
    await folder(page, 'certificates').click();
    const tinggi = async () => Promise.all((await certCards(page).all()).map(async (kartu) => (await kartu.boundingBox())!.height));
    const selisih = (t: number[]) => Math.max(...t) - Math.min(...t);
    expect(selisih(await tinggi()), 'tertutup: semua kartu sama tinggi').toBeLessThanOrEqual(1);
    const google = certCard(page, GOOGLE_UX);
    await google.locator('summary').click();
    await expect
      .poll(
        async () => {
          const t = await tinggi();
          return t[0] - Math.max(t[1], t[2], t[3]);
        },
        { message: 'terbuka: kartu Google lebih tinggi, kartu lain tetap pendek' },
      )
      .toBeGreaterThan(100);
    await google.locator('summary').click();
    await expect.poll(async () => selisih(await tinggi())).toBeLessThanOrEqual(1);
  });

  test('tidak ada <a href=""> atau href="#" dan tidak ada gambar rusak (naturalWidth = 0)', async ({ page }) => {
    await openPortfolio(page);
    await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0);
    const rusak = await page.evaluate(async () => {
      const gambar = [...document.querySelectorAll('img')];
      gambar.forEach((img) => (img.loading = 'eager'));
      const hasil = await Promise.all(gambar.map((img) => img.decode().then(() => null, () => img.currentSrc || img.src)));
      return hasil.filter(Boolean);
    });
    expect(rusak, 'gambar yang gagal dimuat').toEqual([]);
    expect(await page.locator('body').innerText()).not.toContain('undefined');
  });
});

test.describe('gerak folder', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('hover pada folder: tiga kartu mengintip naik dan menyebar (transform berubah)', async ({ page }) => {
    await openPortfolio(page);
    const kotak = folder(page, 'certificates');
    const peeks = kotak.locator('[data-role="peek"]');
    await expect(peeks).toHaveCount(3);
    const awal = await transformOf(peeks.first());
    await kotak.hover();
    await expect.poll(() => transformOf(peeks.first())).not.toBe(awal);
  });
});

test.describe('gambar di kartu folder Projects', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('tiap kartu yang mengintip di folder Projects punya gambar thumbnail yang ke-load (dekoratif, alt kosong)', async ({ page }) => {
    await openPortfolio(page);
    const peeks = folder(page, 'projects').locator('[data-role="peek"]');
    await expect(peeks).toHaveCount(3);
    for (const peek of await peeks.all()) {
      const img = peek.locator('img');
      await expect(img).toHaveCount(1);
      await expect(img).toHaveAttribute('alt', '');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });

  test('tiap kartu yang mengintip di folder Certificates punya gambar sertifikat yang ke-load (dekoratif, alt kosong)', async ({ page }) => {
    await openPortfolio(page);
    const peeks = folder(page, 'certificates').locator('[data-role="peek"]');
    await expect(peeks).toHaveCount(3);
    await expect(peeks.locator('.folder__peek-title')).toHaveText([
      'Google UX Design Professional Certificate',
      'Beginner Figma UI/UX Design Essentials',
      'Figma Pro',
    ]);
    for (const peek of await peeks.all()) {
      const img = peek.locator('img');
      await expect(img).toHaveCount(1);
      await expect(img).toHaveAttribute('alt', '');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      const z = await peek.evaluate((el) => ({
        judul: Number(getComputedStyle(el.querySelector('.folder__peek-title')!).zIndex),
        gambar: Number(getComputedStyle(el.querySelector('img')!).zIndex),
      }));
      expect(z.judul).toBeGreaterThan(z.gambar);
    }
  });

  test('nama project di kartu tetap di atas gambar (z-index lebih tinggi) dan teksnya benar', async ({ page }) => {
    await openPortfolio(page);
    const peeks = folder(page, 'projects').locator('[data-role="peek"]');
    await expect(peeks.locator('.folder__peek-title')).toHaveText(['Lacak Mart', 'Website KM ITERA', 'ChroniCare+']);
    for (const peek of await peeks.all()) {
      const z = await peek.evaluate((el) => ({
        judul: Number(getComputedStyle(el.querySelector('.folder__peek-title')!).zIndex),
        gambar: Number(getComputedStyle(el.querySelector('img')!).zIndex),
      }));
      expect(z.judul).toBeGreaterThan(z.gambar);
    }
  });

  test('hover: gambar di kartu tengah terbuka minimal 120px di atas saku depan', async ({ page }) => {
    await openPortfolio(page);
    const kotak = folder(page, 'projects');
    await kotak.hover();
    await page.waitForTimeout(500);
    const saku = (await kotak.locator('.folder__front').boundingBox())!;
    const tengah = (await kotak.locator('[data-role="peek"]').nth(1).boundingBox())!;
    expect(saku.y - tengah.y).toBeGreaterThanOrEqual(120);
  });

  test('HP 375: gambar tetap ke-load, jalur kartu yang mengintip minimal 10px, tanpa overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await openPortfolio(page);
    const kotak = folder(page, 'projects');
    const peeks = kotak.locator('[data-role="peek"]');
    const saku = (await kotak.locator('.folder__front').boundingBox())!;
    for (const peek of await peeks.all()) {
      const img = peek.locator('img');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    const belakang = (await peeks.nth(2).boundingBox())!;
    expect(saku.y - belakang.y).toBeGreaterThanOrEqual(10);
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });
});

test.describe('kurangi gerakan', () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });

  test('hover tidak menggerakkan kartu folder dan pergantian isi tanpa transisi', async ({ page }) => {
    await openPortfolio(page);
    const kotak = folder(page, 'certificates');
    const peek = kotak.locator('[data-role="peek"]').first();
    const awal = await transformOf(peek);
    await kotak.hover();
    await page.waitForTimeout(400);
    expect(await transformOf(peek), 'transform tidak boleh berubah').toBe(awal);
    const durasi = await panel(page, 'projects').evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(durasi.split(',').every((d) => parseFloat(d) <= 0.15), `durasi transisi panel: ${durasi}`).toBe(true);
    await kotak.click();
    await expect(certCards(page).first()).toBeVisible();
  });
});

test.describe('JS mati', () => {
  test.use({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });

  test('kartu project dan kartu sertifikat sama-sama tampil, bertumpuk, tanpa tombol folder', async ({ page }) => {
    await page.goto('/');
    await expect(portfolio(page)).toBeAttached();
    await expect(projectCards(page)).toHaveCount(5);
    await expect(certCards(page)).toHaveCount(4);
    for (const kartu of [...(await projectCards(page).all()), ...(await certCards(page).all())]) {
      await expect(kartu).toBeVisible();
    }
    for (const tombol of await portfolio(page).locator('[data-folders] button').all()) {
      await expect(tombol, 'tombol folder tidak berguna tanpa JS, jadi disembunyikan').toBeHidden();
    }
    const atas = (await panel(page, 'projects').boundingBox())!;
    const bawah = (await panel(page, 'certificates').boundingBox())!;
    expect(bawah.y, 'panel sertifikat di bawah panel project').toBeGreaterThanOrEqual(atas.y + atas.height - 1);
  });
});

test.describe('layar sempit dan sedang', () => {
  test('375: carousel bisa digeser horizontal di dalam wilayahnya; halaman tidak overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await openPortfolio(page);
    const track = panel(page, 'projects').locator('[data-track]');
    await expect(track).toHaveAttribute('tabindex', '0');
    await expect(track).toHaveAttribute('aria-label', /\S+/);
    const info = await track.evaluate((el) => ({ lebar: el.scrollWidth, tampak: el.clientWidth, overflowX: getComputedStyle(el).overflowX }));
    expect(info.lebar, 'isi lebih lebar dari wilayah carousel').toBeGreaterThan(info.tampak);
    expect(['auto', 'scroll']).toContain(info.overflowX);
    const geser = await track.evaluate((el) => {
      el.scrollLeft = el.scrollWidth;
      return el.scrollLeft;
    });
    expect(geser).toBeGreaterThan(0);
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });

  for (const lebar of [320, 768, 1280]) {
    test(`${lebar}: tidak ada overflow halaman; folder dan tombol memenuhi area sentuh 44 px`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: 800 });
      await openPortfolio(page);
      expect(await hasHorizontalOverflow(page)).toBe(false);
      for (const nama of ['projects', 'certificates'] as const) {
        const kotak = (await folder(page, nama).boundingBox())!;
        expect(kotak.width).toBeGreaterThanOrEqual(44);
        expect(kotak.height).toBeGreaterThanOrEqual(44);
      }
      for (const link of await projectCards(page).locator('a[data-role="detail"]').all()) {
        const kotak = (await link.boundingBox())!;
        expect(kotak.height).toBeGreaterThanOrEqual(44);
      }
    });
  }
});

test.describe('daftar kursus sertifikat: ukuran layar dan tanpa JavaScript', () => {
  for (const lebar of [320, 375, 768, 1280]) {
    test(`${lebar}: daftar kursus Google UX terbuka tanpa overflow halaman; tombol dan link ≥ 44 px`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: 800 });
      await openPortfolio(page);
      await folder(page, 'certificates').click();
      const kartu = certCard(page, GOOGLE_UX);
      const ringkasan = kartu.locator('details[data-role="courses"] summary');
      await ringkasan.scrollIntoViewIfNeeded();
      expect((await ringkasan.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await ringkasan.click();
      for (const el of await kartu.locator('a[data-role="verify-course"]').all()) {
        expect((await el.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
      expect(await hasHorizontalOverflow(page)).toBe(false);
    });
  }

  test.describe('tanpa JavaScript', () => {
    test.use({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });

    test('daftar kursus tetap bisa dibuka (details bawaan browser)', async ({ page }) => {
      await page.goto('/');
      const kartu = certCard(page, GOOGLE_UX);
      await kartu.locator('details[data-role="courses"] summary').click();
      await expect(kartu.locator('a[data-role="verify-course"]')).toHaveCount(6);
      await expect(kartu.locator('a[data-role="verify-course"]').first()).toBeVisible();
    });
  });
});

test.describe('navigasi ke #portfolio', () => {
  test('/#portfolio: judul Portofolio tidak tertutup navbar yang menempel', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 375, height: 667 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/#portfolio');
      await expect(portfolio(page)).toBeAttached();
      await page.waitForTimeout(300);
      const judul = (await portfolio(page).getByRole('heading', { level: 2, name: 'Portofolio' }).boundingBox())!;
      const header = (await page.locator('.site-header').boundingBox())!;
      expect(judul.y, `${viewport.width}px: judul harus di bawah navbar`).toBeGreaterThanOrEqual(header.y + header.height - 1);
    }
  });
});
