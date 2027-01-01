import { test, expect, type Page } from '@playwright/test';
import { VIEWPORTS, hasHorizontalOverflow } from './helpers';

type Proyek = {
  slug: string;
  judul: string;
  peran: string;
  pengerjaan: 'Individu' | 'Tim';
  tools: string[];
  hasil: boolean;
  tombol: string[];
};

const PROYEK: Proyek[] = [
  { slug: 'lacak-mart', judul: 'Lacak Mart', peran: 'UI/UX designer (individu)', pengerjaan: 'Individu', tools: ['Figma'], hasil: false, tombol: ['Buka prototype hi-fi', 'Buka prototype lo-fi'] },
  { slug: 'km-itera', judul: 'Website KM ITERA', peran: 'UI/UX designer (tim)', pengerjaan: 'Tim', tools: ['Figma'], hasil: true, tombol: ['Buka website', 'Buka prototype Figma'] },
  { slug: 'chronicare', judul: 'ChroniCare+', peran: 'Ketua kelompok', pengerjaan: 'Tim', tools: ['Figma', 'Maze'], hasil: false, tombol: ['Buka prototype Figma', 'Tonton video promosi'] },
];

const main = (page: Page) => page.locator('main');
const meta = (page: Page, label: string) =>
  page.locator('[data-role="meta"] dt', { hasText: new RegExp(`^${label}$`) }).locator('xpath=following-sibling::dd[1]');

for (const p of PROYEK) {
  test.describe(`detail ${p.judul}`, () => {
    test.use({ viewport: { width: 1280, height: 800 } });

    test('rute membalas 200 dan punya tepat satu h1 = judul project', async ({ page }) => {
      const res = await page.goto(`/projects/${p.slug}/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(p.judul);
      await expect(page).toHaveTitle(`${p.judul} | Muhammad Fakhri Nur`);
    });

    test('meta menampilkan peran, tools, dan individu/tim', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      await expect(meta(page, 'Peran')).toHaveText(p.peran);
      for (const t of p.tools) await expect(meta(page, 'Tools')).toContainText(t);
      await expect(meta(page, 'Pengerjaan')).toHaveText(p.pengerjaan);
      await expect(meta(page, 'Durasi')).not.toBeEmpty();
    });

    test('tombol tautan dan ringkasan ada di kepala halaman, satu tombol utama, diulang sekali di akhir', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      const tombol = page.locator('[data-role="links"] a');
      await expect(tombol).toHaveCount(p.tombol.length);
      for (const [i, label] of p.tombol.entries()) await expect(tombol.nth(i)).toContainText(label);
      await expect(page.locator('[data-role="links"] .btn-primary')).toHaveCount(1);
      await expect(page.locator('.case__utama')).toHaveAttribute('href', (await tombol.first().getAttribute('href'))!);
      await expect(page.locator('[data-role="ringkasan"] dt')).toHaveText(['Masalah', 'Peran saya', 'Hasil']);
    });

    test('bagian Hasil hanya dirender bila ada isinya, dan Masalah tidak diulang di luar ringkasan', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      await expect(main(page).getByRole('heading', { level: 2, name: 'Masalah', exact: true })).toHaveCount(0);
      await expect(main(page).getByRole('heading', { level: 2, name: 'Hasil', exact: true })).toHaveCount(p.hasil ? 1 : 0);
    });

    test('tombol "Kembali ke Portofolio" menuju /#portfolio', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      const kembali = page.locator('[data-role="back"]');
      await expect(kembali).toHaveText(/Kembali ke Portofolio/);
      await expect(kembali).toHaveAttribute('href', '/#portfolio');
    });

    test('navbar di halaman ini mengarah ke section beranda, bukan anchor kosong', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      const nav = page.getByRole('navigation', { name: 'Utama' });
      await expect(nav.getByRole('link', { name: 'Beranda', exact: true })).toHaveAttribute('href', '/#home');
      await expect(nav.getByRole('link', { name: 'Tentang', exact: true })).toHaveAttribute('href', '/#about');
      await expect(nav.getByRole('link', { name: 'Portofolio', exact: true })).toHaveAttribute('href', '/#portfolio');
    });

    test('tidak ada link kosong, dan link luar memakai rel="noopener noreferrer"', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      for (const a of await main(page).locator('a').all()) {
        const href = await a.getAttribute('href');
        expect(href, 'href tidak boleh kosong').toBeTruthy();
        expect(href).not.toBe('#');
        if (href!.startsWith('http')) {
          await expect(a).toHaveAttribute('rel', 'noopener noreferrer');
          await expect(a).toHaveAttribute('target', '_blank');
        }
      }
    });

    test('judul h1 tidak tertutup navbar', async ({ page }) => {
      await page.goto(`/projects/${p.slug}/`);
      const h1 = (await page.locator('h1').boundingBox())!;
      const header = (await page.locator('.site-header').boundingBox())!;
      expect(h1.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
    });

    for (const vp of VIEWPORTS) {
      test(`tanpa overflow horizontal di ${vp.name} (${vp.width}px)`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`/projects/${p.slug}/`);
        expect(await hasHorizontalOverflow(page)).toBe(false);
      });
    }

    test('semua link dan tombol di isi halaman berukuran sentuh ≥ 44px (375px)', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(`/projects/${p.slug}/`);
      for (const a of await main(page).locator('a:visible').all()) {
        const box = (await a.boundingBox())!;
        expect(box.height, await a.innerText()).toBeGreaterThanOrEqual(44);
      }
    });
  });
}

test.describe('isi per project', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('Lacak Mart menampilkan link lo-fi dan hi-fi', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    const lofi = main(page).getByRole('link', { name: /lo-fi/i });
    const hifi = main(page).getByRole('link', { name: /hi-fi/i }).first();
    await expect(lofi).toHaveAttribute('href', /^https:\/\/www\.figma\.com\/proto\/0sbfpcoMPDdAqcQl3FTT1b\/.*node-id=66-2/);
    await expect(hifi).toHaveAttribute('href', /^https:\/\/www\.figma\.com\/proto\/0sbfpcoMPDdAqcQl3FTT1b\/.*node-id=232-129/);
    await expect(lofi).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(hifi).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('Lacak Mart menjelaskan tiap tahap proses secara rinci, urut dari riset sampai pelajaran', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    await expect(main(page).locator('h2')).toHaveText([
      'Asumsi awal saya keliru',
      'Tujuan',
      'Memahami pengguna',
      'Persona dan problem statement',
      'Sketsa, wireframe, dan prototype lo-fi',
      'Usability testing',
      'Perbaikan dan prototype hi-fi',
      'Yang saya pelajari',
      'Lihat langsung',
    ]);
    await expect(main(page).getByRole('heading', { level: 3, name: /Sari/ })).toBeVisible();
    await expect(main(page).getByRole('heading', { level: 3, name: /Rina/ })).toBeVisible();
    await expect(main(page).getByRole('heading', { level: 3, name: 'Aksesibilitas' })).toBeVisible();
    await expect(main(page)).toContainText('Crazy Eight');
    await expect(main(page)).toContainText('Rak E');
    await expect(main(page)).toContainText('drop shadow');
  });

  test('Lacak Mart jujur soal ikon pin lokasi: tidak diganti, dengan alasan dari tes Maze', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    const isi = page.locator('.case__prose');
    await expect(isi).toContainText('Maze');
    await expect(isi).toContainText('tidak mengganti ikon');
    await expect(isi).not.toContainText('Saya ganti dengan ikon');
    await expect(isi).not.toContainText('Dua revisi');
  });

  test('Lacak Mart ditulis dengan sudut pandang orang pertama, bukan "desainernya"', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    await expect(main(page)).not.toContainText(/desainernya/i);
    await expect(page.locator('.case__prose')).toContainText('saya');
  });

  test('Website KM ITERA menjelaskan bagian yang dikerjakan, animasi masuk, kerja tim, dan hasil', async ({ page }) => {
    await page.goto('/projects/km-itera/');
    await expect(main(page).locator('h2')).toHaveText([
      'Tujuan dan pengguna',
      'Bagian yang saya kerjakan',
      'Animasi masuk',
      'Kerja tim dan feedback',
      'Hasil',
      'Lihat langsung',
    ]);
    const isi = page.locator('.case__prose');
    await expect(isi).toContainText('Landing Page');
    await expect(isi).toContainText('About');
    await expect(isi).toContainText('TikTok');
    await expect(isi).toContainText('Pinterest');
    await expect(isi).toContainText('delapan titik');
    await expect(isi).toContainText('rapat');
    await expect(main(page)).toContainText('Kabinet Garwasakha');
    await expect(main(page).getByRole('link', { name: /website/i }).first()).toHaveAttribute('href', 'https://km-itera.com');
    const proto = main(page).getByRole('link', { name: /prototype/i });
    await expect(proto).toHaveCount(1);
    await expect(proto).toHaveAttribute('href', /^https:\/\/www\.figma\.com\/proto\/4ItlALkSFBFz34kDNAvB9E\//);
    await expect(proto).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('ChroniCare+ memuat hasil usability test per skenario sesuai laporan akhir', async ({ page }) => {
    await page.goto('/projects/chronicare/');
    await expect(main(page).locator('h2')).toHaveText([
      'Peran saya',
      'Tentang aplikasi',
      'Pendekatan dan persona',
      'Prototype',
      'Usability testing',
      'Lihat langsung',
    ]);
    const isi = page.locator('.case__prose');
    for (const angka of ['5,7 detik', '18,5%', '23,1 detik', '31,9%', '19,2 detik', '23,2%', '36,4 detik', '37,7%', '90,9%']) {
      await expect(isi).toContainText(angka);
    }
    await expect(main(page)).not.toContainText('100% dari 3 skenario');
    await expect(main(page)).toContainText('Maze');
    await expect(isi).toContainText('11 partisipan');
    await expect(isi).toContainText('belum direvisi');
  });

  test('ChroniCare+ menjelaskan peran sebagai ketua: bagi tugas, homepage dan profil, persona, usability testing', async ({ page }) => {
    await page.goto('/projects/chronicare/');
    const peran = page.locator('.case__prose');
    await expect(peran).toContainText('ketua kelompok');
    await expect(peran).toContainText('homepage dan profil');
    await expect(peran).toContainText('persona');
    await expect(peran).toContainText('usability testing');
  });

  test('ChroniCare+ menaut ke video promosi dengan rel="noopener noreferrer"', async ({ page }) => {
    await page.goto('/projects/chronicare/');
    const video = main(page).getByRole('link', { name: /video promosi/i });
    await expect(video).toHaveAttribute('href', 'https://youtu.be/oBG4Fve_giw');
    await expect(video).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('ChroniCare+ menaut ke prototype Figma dengan rel="noopener noreferrer"', async ({ page }) => {
    await page.goto('/projects/chronicare/');
    const figma = main(page).getByRole('link', { name: /figma/i }).first();
    await expect(figma).toHaveAttribute('href', /^https:\/\/www\.figma\.com\/design\/29V5EksJoLFoOoU8xg5Npm\//);
    await expect(figma).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

test.describe('gaya isi panjang (sub-judul, daftar bernomor, gambar)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  const sisipkan = (page: Page) =>
    page.evaluate(() => {
      const svg = encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' width='3000' height='1500'><rect width='3000' height='1500' fill='#888'/></svg>",
      );
      document.querySelector('.case__prose')!.insertAdjacentHTML(
        'beforeend',
        `<p><img id="uji-img" src="data:image/svg+xml,${svg}" alt="uji" width="3000" height="1500"></p>` +
          '<p><em id="uji-cap">Keterangan gambar uji</em></p>' +
          '<h3 id="uji-h3">Sub judul uji</h3>' +
          '<ol id="uji-ol"><li>satu</li><li>dua</li></ol>',
      );
    });

  for (const vp of VIEWPORTS) {
    test(`gambar lebar tidak melebarkan halaman di ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/projects/lacak-mart/');
      await sisipkan(page);
      expect(await hasHorizontalOverflow(page)).toBe(false);
      const img = (await page.locator('#uji-img').boundingBox())!;
      const prose = (await page.locator('.case__prose').boundingBox())!;
      expect(img.width).toBeLessThanOrEqual(prose.width + 0.5);
    });
  }

  test('sub-judul, daftar bernomor, dan keterangan gambar punya gaya sendiri', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    await sisipkan(page);
    const gaya = await page.evaluate(() => {
      const px = (el: Element | null) => parseFloat(getComputedStyle(el!).fontSize);
      return {
        h3: px(document.querySelector('#uji-h3')),
        p: px(document.querySelector('.case__prose p')),
        caption: px(document.querySelector('#uji-cap')),
        olStyle: getComputedStyle(document.querySelector('#uji-ol')!).listStyleType,
      };
    });
    expect(gaya.h3).toBeGreaterThan(gaya.p);
    expect(gaya.caption).toBeLessThan(gaya.p);
    expect(gaya.olStyle).toBe('decimal');
  });
});

test.describe('navigasi antar project', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  const pager = (page: Page) => page.getByRole('navigation', { name: 'Project lain' });

  test('project pertama tanpa "sebelumnya", berikutnya = KM ITERA', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    await expect(pager(page).locator('[data-role="prev"]')).toHaveCount(0);
    await expect(pager(page).locator('[data-role="next"]')).toHaveAttribute('href', '/projects/km-itera/');
  });

  test('project tengah punya keduanya: sebelumnya Lacak Mart, berikutnya ChroniCare+', async ({ page }) => {
    await page.goto('/projects/km-itera/');
    await expect(pager(page).locator('[data-role="prev"]')).toHaveAttribute('href', '/projects/lacak-mart/');
    await expect(pager(page).locator('[data-role="next"]')).toHaveAttribute('href', '/projects/chronicare/');
  });

  test('project terakhir tanpa "berikutnya"', async ({ page }) => {
    await page.goto('/projects/strongfit-gym/');
    await expect(pager(page).locator('[data-role="next"]')).toHaveCount(0);
    await expect(pager(page).locator('[data-role="prev"]')).toHaveAttribute('href', '/projects/web-pekon/');
  });

  test('klik "Lihat detail" di kartu Portofolio membuka halaman detail', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-panel="projects"] a[data-role="detail"]').first().click();
    await expect(page).toHaveURL(/\/projects\/lacak-mart\/$/);
    await expect(page.locator('h1')).toHaveText('Lacak Mart');
  });
});

test.describe('404', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('/rute-ngawur membalas 404 dengan pesan singkat dan tombol ke Beranda', async ({ page }) => {
    const res = await page.goto('/rute-ngawur');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Halaman tidak ditemukan');
    const home = main(page).getByRole('link', { name: 'Kembali ke Beranda' });
    await expect(home).toHaveAttribute('href', '/');
    const box = (await home.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
  });

  test('404 tanpa overflow horizontal dan h1 tidak tertutup navbar', async ({ page }) => {
    await page.goto('/rute-ngawur');
    expect(await hasHorizontalOverflow(page)).toBe(false);
    const h1 = (await page.locator('h1').boundingBox())!;
    const header = (await page.locator('.site-header').boundingBox())!;
    expect(h1.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
  });
});

const GAMBAR = [
  { slug: 'lacak-mart', jumlah: 6 },
  { slug: 'km-itera', jumlah: 3 },
  { slug: 'chronicare', jumlah: 2 },
];

test.describe('gambar di isi project', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const g of GAMBAR) {
    test(`${g.slug}: ${g.jumlah} gambar, semua beralt dan benar-benar ke-load`, async ({ page }) => {
      await page.goto(`/projects/${g.slug}/`);
      const imgs = page.locator('.case__prose img');
      await expect(imgs).toHaveCount(g.jumlah);
      for (const img of await imgs.all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveAttribute('alt', /\S{3,}/);
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);
      }
    });

    test(`${g.slug}: tiap gambar diikuti satu paragraf keterangan miring`, async ({ page }) => {
      await page.goto(`/projects/${g.slug}/`);
      const tanpaKeterangan = await page.locator('.case__prose p:has(> img)').evaluateAll(
        (ps) =>
          ps.filter((p) => {
            const n = p.nextElementSibling;
            const em = n?.firstElementChild;
            return !(n && n.tagName === 'P' && n.children.length === 1 && em?.tagName === 'EM' && n.textContent!.trim() === em.textContent!.trim());
          }).length,
      );
      expect(tanpaKeterangan).toBe(0);
    });
  }

  for (const vp of VIEWPORTS) {
    test(`semua project: tidak ada overflow dengan gambar asli di ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const g of GAMBAR) {
        await page.goto(`/projects/${g.slug}/`);
        expect(await hasHorizontalOverflow(page), g.slug).toBe(false);
      }
    });
  }

  for (const vp of VIEWPORTS) {
    test(`persona Sari lalu Rina bertumpuk di ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/projects/lacak-mart/');
      const sari = (await page.locator('.case__prose img[alt^="Persona Sari"]').boundingBox())!;
      const rina = (await page.locator('.case__prose img[alt^="Persona Rina"]').boundingBox())!;
      expect(rina.y).toBeGreaterThanOrEqual(sari.y + sari.height - 1);
    });
  }

  test('persona cukup lebar untuk dibaca di desktop (slide berisi teks kecil)', async ({ page }) => {
    await page.goto('/projects/lacak-mart/');
    for (const nama of ['Sari', 'Rina']) {
      const box = (await page.locator(`.case__prose img[alt^="Persona ${nama}"]`).boundingBox())!;
      expect(box.width, nama).toBeGreaterThanOrEqual(600);
    }
  });
});
