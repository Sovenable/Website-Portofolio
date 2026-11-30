import { test, expect, type Page } from '@playwright/test';
import { waitHeroReady } from './helpers';

const navLink = (page: Page, href: string) => page.locator(`nav[aria-label="Utama"] a.nav-link[href="${href}"]`);

/** Lompat langsung ke section (tanpa animasi scroll) supaya tes tidak bergantung pada waktu. */
const jumpTo = (page: Page, id: string) =>
  page.evaluate((target) => document.getElementById(target)!.scrollIntoView({ behavior: 'instant', block: 'start' }), id);

const revealState = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).map((el) => {
      const s = getComputedStyle(el);
      return { name: el.className, opacity: s.opacity, transform: s.transform };
    }),
  );

const heroLayerState = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>('[data-layer]')).map((el) => {
      const s = getComputedStyle(el);
      return { name: el.dataset.layer, opacity: s.opacity, transform: s.transform };
    }),
  );

test.describe('kurangi gerakan (prefers-reduced-motion)', () => {
  test.use({ reducedMotion: 'reduce' });

  test('semua [data-reveal] dan lapisan hero opacity 1 dan tanpa transform', async ({ page }) => {
    await page.goto('/');
    await waitHeroReady(page);

    const reveals = await revealState(page);
    expect(reveals.length).toBeGreaterThanOrEqual(7);
    for (const r of reveals) {
      expect(r.opacity, `opacity ${r.name}`).toBe('1');
      expect(r.transform, `transform ${r.name}`).toBe('none');
    }

    const layers = await heroLayerState(page);
    expect(layers.length).toBeGreaterThan(0);
    for (const l of layers) {
      expect(l.opacity, `opacity hero ${l.name}`).toBe('1');
      expect(l.transform, `transform hero ${l.name}`).toBe('none');
    }
  });
});

test.describe('JavaScript mati', () => {
  test.use({ javaScriptEnabled: false });

  test('semua elemen [data-reveal] tetap terlihat', async ({ page }) => {
    await page.goto('/');
    const reveals = await revealState(page);
    expect(reveals.length).toBeGreaterThanOrEqual(7);
    for (const r of reveals) {
      expect(r.opacity, `opacity ${r.name}`).toBe('1');
      expect(r.transform, `transform ${r.name}`).toBe('none');
    }
  });
});

test.describe('reveal saat scroll (desktop 1280)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('elemen di bawah layar awalnya tersembunyi, muncul saat di-scroll, dan tidak hilang lagi', async ({ page }) => {
    await page.goto('/');
    await waitHeroReady(page);

    const target = page.locator('#contact [data-reveal]').first();
    const opacity = () => target.evaluate((el) => getComputedStyle(el).opacity);

    expect(await opacity()).toBe('0');

    await jumpTo(page, 'contact');
    await expect.poll(opacity, { timeout: 3000 }).toBe('1');

    // Sekali saja: kembali ke atas tidak menyembunyikannya lagi.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);
    expect(await opacity()).toBe('1');
  });

  test('lompat langsung ke bawah: semua [data-reveal] yang terlewati ikut tampil', async ({ page }) => {
    await page.goto('/');
    await waitHeroReady(page);
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect
      .poll(async () => (await revealState(page)).filter((r) => r.opacity !== '1').length, { timeout: 3000 })
      .toBe(0);
  });

  test('reveal 500 ms, hanya opacity dan transform', async ({ page }) => {
    await page.goto('/');
    const t = await page.locator('[data-reveal]').first().evaluate((el) => {
      const s = getComputedStyle(el);
      return { props: s.transitionProperty, durations: s.transitionDuration };
    });
    const props = t.props.split(',').map((p) => p.trim());
    const durations = t.durations.split(',').map((d) => parseFloat(d));
    expect(props).toEqual(expect.arrayContaining(['opacity', 'transform']));
    expect(props).not.toContain('all');
    for (const d of durations) expect(d).toBeCloseTo(0.5, 5);
  });
});

test.describe('menu aktif (aria-current)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('di paling atas: Beranda aktif, tepat satu link aktif', async ({ page }) => {
    await page.goto('/');
    await expect(navLink(page, '#home')).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('nav[aria-label="Utama"] [aria-current]')).toHaveCount(1);
  });

  test('scroll ke #about: link "Tentang" punya aria-current="true", Beranda tidak', async ({ page }) => {
    await page.goto('/');
    await jumpTo(page, 'about');
    await expect(navLink(page, '#about')).toHaveAttribute('aria-current', 'true');
    await expect(navLink(page, '#home')).not.toHaveAttribute('aria-current', 'true');
    await expect(page.locator('nav[aria-label="Utama"] [aria-current]')).toHaveCount(1);
  });

  test('scroll ke #portfolio: link "Portofolio" punya aria-current="true"', async ({ page }) => {
    await page.goto('/');
    await jumpTo(page, 'portfolio');
    await expect(navLink(page, '#portfolio')).toHaveAttribute('aria-current', 'true');
    await expect(navLink(page, '#about')).not.toHaveAttribute('aria-current', 'true');
  });

  test('di paling bawah: Kontak aktif walau section-nya pendek', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(navLink(page, '#contact')).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('nav[aria-label="Utama"] [aria-current]')).toHaveCount(1);
  });

  test('link CV tidak pernah ditandai aktif', async ({ page }) => {
    await page.goto('/');
    await jumpTo(page, 'contact');
    await expect(page.locator('nav[aria-label="Utama"] a[href="/cv.pdf"]')).not.toHaveAttribute('aria-current', /.*/);
  });
});

test.describe('menu aktif di HP (375)', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('scroll ke #portfolio: link di panel burger ikut ditandai', async ({ page }) => {
    await page.goto('/');
    await jumpTo(page, 'portfolio');
    await expect(navLink(page, '#portfolio')).toHaveAttribute('aria-current', 'true');
  });
});

test.describe('audit gerak', () => {
  for (const width of [375, 1280]) {
    test(`lebar ${width}: transisi tidak menyentuh all, height, width, margin, padding, top, left`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      await waitHeroReady(page);
      const offenders = await page.evaluate(() => {
        const FORBIDDEN = /^(all|height|width|min-|max-|margin|padding|top|left|right|bottom|inset)/;
        const found: string[] = [];
        for (const el of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
          const s = getComputedStyle(el);
          const props = s.transitionProperty.split(',').map((p) => p.trim());
          const durations = s.transitionDuration.split(',').map((d) => parseFloat(d));
          props.forEach((prop, i) => {
            const dur = durations[i % durations.length];
            if (dur > 0 && FORBIDDEN.test(prop)) found.push(`${el.tagName.toLowerCase()}.${el.className}: ${prop}`);
          });
        }
        return found;
      });
      expect(offenders).toEqual([]);
    });
  }

  test('semua @keyframes hanya menganimasikan transform dan opacity', async ({ page }) => {
    await page.goto('/');
    const offenders = await page.evaluate(() => {
      const ALLOWED = new Set(['transform', 'opacity', 'translate', 'scale', 'rotate']);
      const found: string[] = [];
      const walk = (rules: CSSRuleList) => {
        for (const rule of Array.from(rules)) {
          if (rule instanceof CSSKeyframesRule) {
            for (const frame of Array.from(rule.cssRules) as CSSKeyframeRule[]) {
              for (const prop of Array.from(frame.style)) {
                if (!ALLOWED.has(prop)) found.push(`${rule.name}: ${prop}`);
              }
            }
          } else if ('cssRules' in rule) {
            walk((rule as CSSGroupingRule).cssRules);
          }
        }
      };
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          walk(sheet.cssRules);
        } catch {
          /* stylesheet lintas origin: dilewati */
        }
      }
      return found;
    });
    expect(offenders).toEqual([]);
  });

  test('tidak ada animasi CSS dengan iteration-count infinite', async ({ page }) => {
    await page.goto('/');
    await waitHeroReady(page);
    const result = await page.evaluate(() => {
      const infiniteRules: string[] = [];
      const walk = (rules: CSSRuleList) => {
        for (const rule of Array.from(rules)) {
          if (rule instanceof CSSStyleRule) {
            const count = rule.style.animationIterationCount;
            if (count.includes('infinite') || rule.style.animation.includes('infinite')) {
              infiniteRules.push(rule.selectorText);
            }
          } else if ('cssRules' in rule && !(rule instanceof CSSKeyframesRule)) {
            walk((rule as CSSGroupingRule).cssRules);
          }
        }
      };
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          walk(sheet.cssRules);
        } catch {
          /* stylesheet lintas origin: dilewati */
        }
      }
      const running = document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().iterations === Infinity).length;
      return { infiniteRules, running };
    });
    expect(result.infiniteRules).toEqual([]);
    expect(result.running).toBe(0);
  });
});
