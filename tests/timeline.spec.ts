import { test, expect, type Locator, type Page } from '@playwright/test';
import { settleReveal } from './helpers';

/*
 * Kontrak markup Task 3 (dipenuhi oleh About.astro dan Timeline.astro):
 *   <section id="about"> dengan <h2>Tentang Saya</h2>
 *   ol[data-group="pendidikan" | "magang" | "organisasi"] berisi li[data-item]
 *   di tiap item: [data-role="number" | "title" | "subtitle" | "period" | "tag" | "logo"]
 *   item pengalaman = <details> dengan <summary>; isi detail di [data-role="details"]
 *   kolom kanan = [data-timeline-scroll] (tabindex=0, aria-label)
 *   foto About = img[data-role="about-photo"]; strip skill = [data-skills]
 */

const about = (page: Page) => page.locator('#about');
const group = (page: Page, name: string) => about(page).locator(`ol[data-group="${name}"]`);
const items = (page: Page, name: string) => group(page, name).locator('> li[data-item]');
const role = (item: Locator, name: string) => item.locator(`[data-role="${name}"]`);

async function openAbout(page: Page) {
  await page.goto('/');
  await expect(about(page)).toBeAttached();
}

test.describe('isi timeline (desktop 1280)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('Pendidikan: ITERA "2022–2026" lalu SMA Negeri 4 Bukittinggi "2019–2022"', async ({ page }) => {
    await openAbout(page);
    const list = items(page, 'pendidikan');
    await expect(list).toHaveCount(2);
    await expect(role(list.nth(0), 'title')).toHaveText('Institut Teknologi Sumatera (ITERA)');
    await expect(role(list.nth(0), 'subtitle')).toHaveText('S1 Teknik Informatika');
    await expect(role(list.nth(0), 'period')).toHaveText('2022–2026');
    await expect(role(list.nth(1), 'title')).toHaveText('SMA Negeri 4 Bukittinggi');
    await expect(role(list.nth(1), 'subtitle')).toHaveText('Jurusan MIPA');
    await expect(role(list.nth(1), 'period')).toHaveText('2019–2022');
  });

  test('Pengalaman: grup MAGANG (Moratelindo) lalu ORGANISASI (KM ITERA, IKM, HMIF)', async ({ page }) => {
    await openAbout(page);
    const labels = about(page).locator('[data-group-label]');
    await expect(labels).toHaveText(['MAGANG', 'ORGANISASI']);
    await expect(items(page, 'magang')).toHaveCount(1);
    await expect(role(items(page, 'magang').first(), 'title')).toHaveText('Moratelindo');
    await expect(role(items(page, 'organisasi'), 'title')).toHaveText(['KM ITERA', 'IKM', 'HMIF']);
    const order = await about(page).evaluate((root) => {
      const m = root.querySelector('ol[data-group="magang"]')!;
      const o = root.querySelector('ol[data-group="organisasi"]')!;
      return m.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_FOLLOWING;
    });
    expect(order, 'grup magang harus lebih dulu dari organisasi di DOM').toBeTruthy();
  });

  test('judul item = nama tempat; subjudul "Intern, Divisi Development" untuk Moratelindo', async ({ page }) => {
    await openAbout(page);
    const moratelindo = items(page, 'magang').first();
    await expect(role(moratelindo, 'title')).toHaveText('Moratelindo');
    await expect(role(moratelindo, 'subtitle')).toHaveText('Intern, Divisi Development');
    await expect(role(items(page, 'organisasi').nth(0), 'subtitle')).toHaveText(
      'Staf Ahli Divisi Teknologi Informasi (Kabinet Resonara)',
    );
    await expect(role(items(page, 'organisasi').nth(1), 'subtitle')).toHaveText('Ketua Divisi Publikasi dan Dokumentasi');
    await expect(role(items(page, 'organisasi').nth(2), 'subtitle')).toHaveText('Staf Divisi Publikasi dan Dokumentasi');
  });

  test('tahun KM ITERA tertulis "2025–2026"; nomor lingkaran berurutan 1, 2, 3 per grup', async ({ page }) => {
    await openAbout(page);
    await expect(role(items(page, 'organisasi').nth(0), 'period')).toHaveText('2025–2026');
    await expect(role(items(page, 'organisasi').nth(1), 'period')).toHaveText('2024–2025');
    await expect(role(items(page, 'organisasi').nth(2), 'period')).toHaveText('2024–2025');
    await expect(role(items(page, 'pendidikan'), 'number')).toHaveText(['1', '2']);
    await expect(role(items(page, 'magang'), 'number')).toHaveText(['1']);
    await expect(role(items(page, 'organisasi'), 'number')).toHaveText(['1', '2', '3']);
  });

  test('item pengalaman tertutup default; klik membuka detail; klik lagi menutup', async ({ page }) => {
    await openAbout(page);
    const details = about(page).locator('[data-group="magang"] details, [data-group="organisasi"] details');
    await expect(details).toHaveCount(4);
    for (const d of await details.all()) {
      await expect(d).not.toHaveAttribute('open', /.*/);
    }
    const ikm = items(page, 'organisasi').nth(1);
    const detail = role(ikm, 'details');
    await expect(detail).toBeHidden();
    await ikm.locator('summary').click();
    await expect(ikm.locator('details')).toHaveAttribute('open', /.*/);
    await expect(detail).toBeVisible();
    await ikm.locator('summary').click();
    await expect(ikm.locator('details')).not.toHaveAttribute('open', /.*/);
    await expect(detail).toBeHidden();
  });

  test('item pendidikan tidak punya detail atau panah buka', async ({ page }) => {
    await openAbout(page);
    await expect(items(page, 'pendidikan')).toHaveCount(2);
    await expect(group(page, 'pendidikan').locator('details, summary')).toHaveCount(0);
  });

  test('detail IKM memuat 9 butir dan nama lengkap "Ikatan Keluarga Minangkabau"', async ({ page }) => {
    await openAbout(page);
    const ikm = items(page, 'organisasi').nth(1);
    await ikm.locator('summary').click();
    const detail = role(ikm, 'details');
    const butir = detail.locator('li:not([data-role="summary"])');
    await expect(butir).toHaveCount(9);
    await expect(detail).toContainText('Ikatan Keluarga Minangkabau');
    await expect(butir.first()).toHaveText('Memimpin 6 anggota divisi');
  });

  test('detail Moratelindo memuat nama lengkap perusahaan dan 5 butir; HMIF 4 butir; KM ITERA 4 butir', async ({ page }) => {
    await openAbout(page);
    const mora = items(page, 'magang').first();
    await mora.locator('summary').click();
    await expect(role(mora, 'details')).toContainText('PT Mora Telematika Indonesia Tbk, Jakarta');
    await expect(role(mora, 'details').locator('li:not([data-role="summary"])')).toHaveCount(5);
    for (const [index, nama, jumlah] of [
      [0, 'Keluarga Mahasiswa ITERA', 4],
      [2, 'Himpunan Mahasiswa Informatika', 4],
    ] as const) {
      const item = items(page, 'organisasi').nth(index);
      await item.locator('summary').click();
      await expect(role(item, 'details')).toContainText(nama);
      await expect(role(item, 'details').locator('li:not([data-role="summary"])')).toHaveCount(jumlah);
    }
  });

  test('tidak ada string "PHP", "MySQL", "Pengembangan Web" di About', async ({ page }) => {
    await openAbout(page);
    const text = await about(page).evaluate((el) => el.textContent ?? '');
    expect(text.length, 'About harus berisi teks').toBeGreaterThan(200);
    for (const terlarang of ['PHP', 'MySQL', 'Pengembangan Web']) {
      expect(text, `string terlarang: ${terlarang}`).not.toContain(terlarang);
    }
  });

  test('semua logo punya alt dan naturalWidth > 0', async ({ page }) => {
    await openAbout(page);
    const logos = about(page).locator('img[data-role="logo"]');
    await expect(logos).toHaveCount(6);
    for (const img of await logos.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('alt', /\S+/);
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test('tag hanya "UI/UX" di KM ITERA; grup sudah jadi label, jadi item lain tanpa tag', async ({ page }) => {
    await openAbout(page);
    await expect(role(items(page, 'organisasi').nth(0), 'tag')).toHaveText('UI/UX');
    await expect(role(items(page, 'magang').first(), 'tag')).toHaveCount(0);
    await expect(role(items(page, 'organisasi').nth(1), 'tag')).toHaveCount(0);
    await expect(role(items(page, 'organisasi').nth(2), 'tag')).toHaveCount(0);
    await expect(about(page).locator('[data-role="tag"]')).toHaveCount(1);
  });

  test('About: teks perkenalan, foto, dan strip Keahlian dan Alat', async ({ page }) => {
    await openAbout(page);
    await expect(about(page).getByText('Saya Fakhri, lulusan Teknik Informatika ITERA tahun 2026.')).toBeVisible();
    const foto = about(page).locator('img[data-role="about-photo"]');
    await expect(foto).toHaveAttribute('alt', /\S+/);
    await expect.poll(() => foto.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    const skills = about(page).locator('[data-skills]');
    for (const s of ['Figma', 'Maze', 'Canva', 'HTML & CSS dasar', 'wireframing', 'UI components', 'usability testing']) {
      await expect(skills).toContainText(s);
    }
  });

  test('kolom kanan punya scroll sendiri, bisa difokus, dan berlabel', async ({ page }) => {
    await openAbout(page);
    const box = about(page).locator('[data-timeline-scroll]');
    await expect(box).toHaveAttribute('tabindex', '0');
    await expect(box).toHaveAttribute('aria-label', /\S+/);
    const overflowY = await box.evaluate((el) => getComputedStyle(el).overflowY);
    expect(['auto', 'scroll']).toContain(overflowY);
  });
});

test.describe('ukuran layar', () => {
  for (const width of [768, 1280]) {
    test(`${width}: tag "UI/UX" KM ITERA tidak melebihi lebar kolom dan tidak ada overflow halaman`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openAbout(page);
      const kmItera = items(page, 'organisasi').first();
      await kmItera.scrollIntoViewIfNeeded();
      const tag = (await role(kmItera, 'tag').boundingBox())!;
      const item = (await kmItera.boundingBox())!;
      expect(tag.x + tag.width).toBeLessThanOrEqual(item.x + item.width + 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    });
  }

  test('375: kolom ditumpuk tanpa scroll dalam', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await openAbout(page);
    const box = about(page).locator('[data-timeline-scroll]');
    const overflowY = await box.evaluate((el) => getComputedStyle(el).overflowY);
    expect(overflowY).toBe('visible');
    const kiri = (await group(page, 'pendidikan').boundingBox())!;
    const kanan = (await box.boundingBox())!;
    expect(kanan.y, 'Pengalaman harus di bawah Pendidikan').toBeGreaterThan(kiri.y + kiri.height - 1);
    expect(await box.evaluate((el) => el.scrollHeight <= el.clientHeight + 1)).toBe(true);
  });
});

test.describe('navigasi ke #about', () => {
  test('/#about: judul About tidak tertutup navbar yang menempel', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 375, height: 667 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/#about');
      await expect(page.locator('#about')).toBeAttached();
      await page.waitForTimeout(300);
      const judul = (await about(page).getByRole('heading', { level: 2, name: 'Tentang Saya' }).boundingBox())!;
      const header = (await page.locator('.site-header').boundingBox())!;
      expect(judul.y, `${viewport.width}px: judul harus di bawah navbar`).toBeGreaterThanOrEqual(header.y + header.height - 1);
    }
  });
});

test.describe('revisi tampilan About', () => {
  test('logo: bingkai putih 48×48 dan gambar tidak keluar dari bingkai (enam logo)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openAbout(page);
    const logos = about(page).locator('img[data-role="logo"]');
    await expect(logos).toHaveCount(6);
    for (const img of await logos.all()) {
      await img.scrollIntoViewIfNeeded();
      await settleReveal(img);
      const nama = (await img.getAttribute('alt')) ?? 'logo';
      const bingkai = (await img.locator('xpath=..').boundingBox())!;
      const gambar = (await img.boundingBox())!;
      expect(Math.round(bingkai.width), `${nama}: lebar bingkai`).toBe(48);
      expect(Math.round(bingkai.height), `${nama}: tinggi bingkai`).toBe(48);
      expect(gambar.x, `${nama}: kiri`).toBeGreaterThanOrEqual(bingkai.x - 0.5);
      expect(gambar.y, `${nama}: atas`).toBeGreaterThanOrEqual(bingkai.y - 0.5);
      expect(gambar.x + gambar.width, `${nama}: kanan`).toBeLessThanOrEqual(bingkai.x + bingkai.width + 0.5);
      expect(gambar.y + gambar.height, `${nama}: bawah`).toBeLessThanOrEqual(bingkai.y + bingkai.height + 0.5);
    }
  });

  for (const width of [1280, 375]) {
    test(`${width}: isi detail (nama lengkap, ringkasan, butir) rata kiri di garis yang sama`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openAbout(page);
      const semua = [items(page, 'magang').first(), ...(await items(page, 'organisasi').all())];
      for (const item of semua) {
        await item.scrollIntoViewIfNeeded();
        await item.locator('summary').click();
        const detail = role(item, 'details');
        await expect(detail).toBeVisible();
        const nama = await role(item, 'title').innerText();
        const acuan = (await detail.locator('p').first().boundingBox())!;
        for (const el of await detail.locator('p, li').all()) {
          const kotak = (await el.boundingBox())!;
          expect(Math.abs(kotak.x - acuan.x), `${nama}: tepi kiri "${(await el.innerText()).slice(0, 24)}"`).toBeLessThanOrEqual(1);
        }
      }
    });
  }

  test('ringkasan tiap item pengalaman adalah butir pertama (li), bukan paragraf', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openAbout(page);
    const semua = [items(page, 'magang').first(), ...(await items(page, 'organisasi').all())];
    for (const item of semua) {
      await item.scrollIntoViewIfNeeded();
      await item.locator('summary').click();
      const detail = role(item, 'details');
      const nama = await role(item, 'title').innerText();
      await expect(detail.locator('li').first(), `${nama}: butir pertama`).toHaveAttribute('data-role', 'summary');
      const adaPeriode = nama === 'Moratelindo';
      await expect(detail.locator('p'), `${nama}: paragraf hanya nama lengkap${adaPeriode ? ' dan tanggal' : ''}`).toHaveCount(adaPeriode ? 2 : 1);
    }
  });

  test('1280: teks About di kiri-tengah (sejajar tengah foto); foto tidak memanjang dan tidak menempel tepi kanan', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openAbout(page);
    const foto = about(page).locator('img[data-role="about-photo"]');
    await foto.scrollIntoViewIfNeeded();
    await expect.poll(() => foto.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    const kotakFoto = (await foto.boundingBox())!;
    const teks = (await about(page).locator('[data-role="about-text"]').boundingBox())!;
    const tengahFoto = kotakFoto.y + kotakFoto.height / 2;
    const tengahTeks = teks.y + teks.height / 2;
    expect(Math.abs(tengahTeks - tengahFoto), 'titik tengah teks dan foto').toBeLessThanOrEqual(8);
    expect(kotakFoto.height, 'foto tidak boleh kecil').toBeGreaterThanOrEqual(520);
    expect(kotakFoto.height, 'foto tidak boleh memanjang ke bawah').toBeLessThanOrEqual(680);
    expect(kotakFoto.x + kotakFoto.width, 'foto tidak menempel tepi kanan (gutter 80px)').toBeLessThanOrEqual(1280 - 80 - 16);
    expect(kotakFoto.x + kotakFoto.width / 2, 'foto bergeser sedikit ke kanan dari tengah kolomnya (tengah kolom = 932)').toBeGreaterThanOrEqual(960);
  });
});
