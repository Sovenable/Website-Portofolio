import type { Locator, Page } from '@playwright/test';

export const VIEWPORTS: { name: string; width: number; height: number }[] = [
  { name: 'sempit', width: 320, height: 640 },
  { name: 'mobile', width: 375, height: 667 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
];

export const ROUTES: string[] = ['/'];

export async function hasHorizontalOverflow(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const el = document.documentElement;
    return el.scrollWidth > el.clientWidth;
  });
}

/** Menunggu animasi pembuka hero selesai (initHero memasang data-hero-ready="true"). */
export async function waitHeroReady(page: Page): Promise<void> {
  await page.waitForFunction(() => document.documentElement.dataset.heroReady === 'true');
}

/**
 * Menunggu reveal saat scroll dan transisinya selesai untuk blok [data-reveal]
 * yang memuat elemen ini. Tes yang mengukur posisi beberapa elemen berurutan
 * memanggilnya setelah scroll, supaya tidak mengukur di tengah transisi 300 ms.
 */
export async function settleReveal(target: Locator): Promise<void> {
  await target.evaluate(async (el) => {
    const host = el.closest('[data-reveal]');
    if (!host) return;
    for (let i = 0; i < 90 && !host.hasAttribute('data-revealed'); i++) {
      await new Promise((r) => requestAnimationFrame(r));
    }
    await Promise.all(host.getAnimations().map((a) => a.finished.catch(() => undefined)));
  });
}
