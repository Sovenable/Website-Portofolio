// Gerak hero. Animasi pembuka ada di CSS (Hero.astro), jadi mulai tanpa menunggu
// JavaScript. GSAP hanya untuk gerak saat scroll di layar ≥ 768px dan diunduh
// belakangan; HP tidak mengunduhnya sama sekali.
const LEBAR = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
const KURSOR = '(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)';

export function initHero(): void {
  const hero = document.getElementById('home');
  if (!hero) return;
  // Penanda untuk tes otomatis: animasi pembuka sudah selesai (atau tidak ada).
  void Promise.all(hero.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => undefined))).then(() => {
    document.documentElement.dataset.heroReady = 'true';
  });
  if (window.matchMedia(LEBAR).matches) void setupScroll(hero);
  if (window.matchMedia(KURSOR).matches) setupTassel(hero);
}

/** Tepi kanan tulisan baris kedua nama ("Fakhri Nur"), bukan tepi kotaknya. */
function tepiNama(name: HTMLElement): number {
  const range = document.createRange();
  range.selectNodeContents(name.lastElementChild ?? name);
  return range.getBoundingClientRect().right;
}

async function setupScroll(hero: HTMLElement): Promise<void> {
  const layer = (n: string) => hero.querySelector<HTMLElement>(`[data-layer="${n}"]`);
  const name = layer('name');
  const text = layer('text');
  const frame = hero.querySelector<HTMLElement>('[data-frame]');
  if (!name || !text || !frame) return;

  // Tunggu animasi pembuka selesai: GSAP membaca posisi awal elemen, dan kalau
  // dibaca saat masih bergeser, geserannya ikut tersimpan.
  const pembuka = [name, text].flatMap((el) => el.getAnimations({ subtree: true }));
  await Promise.all(pembuka.map((a) => a.finished.catch(() => undefined)));

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add(LEBAR, () => {
    const H = () => hero.offsetHeight;
    // Nama turun sampai "Nur" lepas dari balik lengan. Di layar yang namanya
    // tidak tertutup foto (tablet tegak), geserannya kecil saja.
    const tertutup = () => tepiNama(name) > frame.getBoundingClientRect().left;
    const turun = () => H() * (tertutup() ? 0.27 : 0.06);
    // Tagline dan tombol ikut turun supaya tidak tertimpa nama, sejauh masih
    // muat di hero.
    const ruang = () => Math.max(0, H() - (text.offsetTop + text.offsetHeight) - 16);
    const turunTeks = () => Math.min(turun(), ruang());
    // Layar pendek: ruangnya kurang, jadi teks memudar sebelum tertimpa.
    const kurang = () => turun() - turunTeks() > 36;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    // Posisi dan durasi di garis waktu = bagian dari tinggi hero (0 sampai 1).
    // sine.out: di awal nama hampir diam di layar sementara foto naik, lalu
    // pelan-pelan ikut tergulung, tanpa sentakan.
    tl.to(name, { y: turun, duration: 0.42, ease: 'sine.out' }, 0)
      .to(text, { y: turunTeks, duration: 0.42, ease: 'sine.out' }, 0)
      .to(text, { opacity: () => (kurang() ? 0 : 1), duration: 0.14, ease: 'none' }, 0.06)
      // Cahaya di belakang foto sengaja diam, supaya latar tidak berubah saat digulung.
      .to({}, { duration: 0.58 }, 0.42);
  });
}

// Rumbai topi berayun tipis (maksimal 4 derajat) mengikuti kursor. Hanya di
// perangkat dengan mouse dan lebar ≥ 768px.
const MAX_SWING = 4;

function setupTassel(hero: HTMLElement): void {
  const tassel = hero.querySelector<HTMLElement>('[data-tassel]');
  if (!tassel) return;

  let queued = false;
  let x = 0;
  hero.addEventListener(
    'pointermove',
    (e) => {
      x = e.clientX;
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(() => {
        queued = false;
        // Kursor di kiri layar: rumbai condong ke kiri, dan sebaliknya.
        const angle = (0.5 - x / window.innerWidth) * 2 * MAX_SWING;
        tassel.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      });
    },
    { passive: true },
  );
  hero.addEventListener('pointerleave', () => {
    tassel.style.transform = '';
  });
}
