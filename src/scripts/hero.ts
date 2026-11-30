import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Kecepatan parallax tiap lapisan relatif terhadap scroll (1 = ikut scroll biasa).
const SPEED = { glow: 0.3, name: 0.6 } as const;

export function initHero(): void {
  const root = document.documentElement;
  const hero = document.getElementById('home');
  const ready = () => {
    root.dataset.heroReady = 'true';
  };

  if (!hero) return ready();

  // Pengaman: apa pun yang terjadi, lapisan yang disembunyikan CSS ikut tampil.
  const safety = window.setTimeout(ready, 4000);

  const layer = (name: string) => hero.querySelector<HTMLElement>(`[data-layer="${name}"]`);
  const glow = layer('glow');
  const name = layer('name');
  const photo = layer('photo');
  const textItems = Array.from(hero.querySelectorAll<HTMLElement>('[data-layer="text"] > *'));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !glow || !name || !photo) {
    window.clearTimeout(safety);
    return ready();
  }

  gsap.registerPlugin(ScrollTrigger);

  // Animasi pembuka: satu-satunya gerak "wow", sekali per muat halaman.
  // Tiap lapisan 650 ms, masuk berurutan (ease-out), total sekitar 1,3 detik.
  const D = 0.65;
  const ease = 'power2.out';
  const intro = gsap.timeline({
    defaults: { duration: D, ease },
    onComplete: () => {
      window.clearTimeout(safety);
      [glow, name, photo, ...textItems].forEach((el) => gsap.set(el, { clearProps: 'all' }));
      setupParallax(hero, glow, name);
      ready();
    },
  });
  intro
    .fromTo(glow, { opacity: 0 }, { opacity: 1 }, 0)
    .fromTo(name, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, 0.15)
    .fromTo(photo, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 0.3)
    .fromTo(textItems, { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.1 }, 0.55);
}

// Parallax hanya di layar ≥ 768px dan hanya bila gerak tidak dikurangi.
// Foto dan teks bergerak normal (1×); cahaya (0,3×) dan nama (0,6×) tertinggal.
function setupParallax(hero: HTMLElement, glow: HTMLElement, name: HTMLElement): void {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const drift = (el: HTMLElement, speed: number) =>
      gsap.to(el, {
        y: () => hero.offsetHeight * (1 - speed),
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    drift(glow, SPEED.glow);
    drift(name, SPEED.name);
  });
}
