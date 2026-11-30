import { test, expect, type Page } from '@playwright/test';
import { VIEWPORTS, waitHeroReady } from './helpers';

// Cek keyboard (Task 9): Tab melewati semua kontrol, fokus selalu terlihat dan
// berindikator, tidak ada jebakan fokus, dan kontrol utama bisa dioperasikan.

const MAKS_TAB = 80;

type Fokus = {
  label: string;
  terlihat: boolean;
  indikator: boolean;
  disembunyikan: boolean;
  diKontak: boolean;
  diulang: boolean;
};

async function fokusSaatIni(page: Page): Promise<Fokus | null> {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body || el === document.documentElement) return null;

    const punyaIndikator = (e: Element | null | undefined) => {
      if (!e) return false;
      const s = getComputedStyle(e);
      return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
    };
    // Kartu folder memindahkan cincin fokus ke .folder__front.
    const folder = el.closest('.folder');
    const indikator = punyaIndikator(el) || (folder ? punyaIndikator(folder.querySelector('.folder__front')) : false);

    // Panel menu yang tertutup tidak boleh bisa difokuskan (opacity 0 juga dihitung tersembunyi).
    const dalamMenu = el.closest('#nav-panel') !== null;
    const terlihat = el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: dalamMenu });

    const w = window as unknown as { __sudahDifokus?: Set<Element> };
    w.__sudahDifokus ??= new Set();
    const diulang = w.__sudahDifokus.has(el);
    w.__sudahDifokus.add(el);

    const kelas = String(el.className).split(' ')[0];
    return {
      label: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${kelas ? `.${kelas}` : ''} "${(el.textContent ?? '').trim().slice(0, 30)}"`,
      terlihat,
      indikator,
      disembunyikan: el.closest('[aria-hidden="true"], [inert]') !== null,
      diKontak: el.closest('#contact') !== null,
      diulang,
    };
  });
}

async function tabSampaiSelesai(page: Page): Promise<{ urutan: Fokus[]; selesai: boolean }> {
  const urutan: Fokus[] = [];
  for (let i = 0; i < MAKS_TAB; i++) {
    await page.keyboard.press('Tab');
    const f = await fokusSaatIni(page);
    if (!f || f.diulang) return { urutan, selesai: true };
    urutan.push(f);
  }
  return { urutan, selesai: false };
}

for (const vp of VIEWPORTS) {
  test.describe(`Tab di ${vp.name} (${vp.width}px)`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('fokus terlihat dan berindikator, tidak ada jebakan, dan sampai ke blok Kontak', async ({ page }) => {
      await page.goto('/');
      await waitHeroReady(page);
      const { urutan, selesai } = await tabSampaiSelesai(page);

      expect(urutan.length, 'halaman punya cukup banyak kontrol yang bisa di-Tab').toBeGreaterThan(15);
      expect(selesai, `Tab harus keluar dari halaman dalam ${MAKS_TAB} tekan (jebakan fokus)`).toBe(true);
      expect(urutan[0].label, 'kontrol pertama adalah tautan lewati ke konten').toContain('Lewati ke konten');

      for (const f of urutan) {
        expect(f.terlihat, `${f.label} tidak terlihat tapi bisa difokuskan`).toBe(true);
        expect(f.disembunyikan, `${f.label} ada di dalam aria-hidden/inert`).toBe(false);
        expect(f.indikator, `${f.label} tidak punya indikator fokus`).toBe(true);
      }
      expect(urutan.some((f) => f.diKontak), 'Tab harus sampai ke blok Kontak').toBe(true);
      expect(urutan.map((f) => f.label).join('|')).toContain('Buka LinkedIn');
    });

    if (vp.width < 768) {
      test('menu tertutup: link menu tidak ikut di-Tab, hanya tombol burger', async ({ page }) => {
        await page.goto('/');
        await waitHeroReady(page);
        const { urutan } = await tabSampaiSelesai(page);
        const label = urutan.map((f) => f.label);
        expect(label.some((l) => l.includes('nav-toggle'))).toBe(true);
        expect(label.filter((l) => l.includes('.nav-link'))).toEqual([]);
      });
    }
  });
}

test.describe('operasi lewat keyboard', () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test('burger: Enter membuka menu, Escape menutup dan fokus kembali ke burger', async ({ page }) => {
    await page.goto('/');
    await waitHeroReady(page);
    const burger = page.locator('#nav-toggle');
    await burger.focus();
    await page.keyboard.press('Enter');
    await expect(burger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(burger).toHaveAttribute('aria-expanded', 'false');
    await expect(burger).toBeFocused();
  });
});

test.describe('operasi lewat keyboard (desktop)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('item timeline: Enter membuka detail, Enter lagi menutup', async ({ page }) => {
    await page.goto('/');
    const item = page.locator('details.tl__card').first();
    await item.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(item).toHaveJSProperty('open', true);
    await page.keyboard.press('Enter');
    await expect(item).toHaveJSProperty('open', false);
  });

  test('folder Sertifikat: Enter mengganti isi, panel Project jadi inert (tidak bisa di-Tab)', async ({ page }) => {
    await page.goto('/');
    const folder = page.locator('#folder-certificates');
    await folder.focus();
    await page.keyboard.press('Enter');
    await expect(folder).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#panel-certificates')).toHaveAttribute('data-active', 'true');
    await expect(page.locator('#panel-projects')).toHaveAttribute('inert', '');
  });
});
