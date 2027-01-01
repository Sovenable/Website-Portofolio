// Baris kartu (project dan sertifikat): selain digulir seperti biasa, bisa
// ditarik dengan mouse dan digeser lewat tombol panah. Jari, trackpad, roda
// mouse, keyboard, dan scrollbar tetap memakai scroll bawaan browser.

const AMBANG = 6; // px: kurang dari ini dianggap klik biasa
const LEMPAR = 180; // ms: seberapa jauh kecepatan saat dilepas ikut dihitung
const DURASI = 420; // ms

/** Posisi kartu terdekat dari `posisi`, tidak lewat dari ujung baris. */
export function kartuTerdekat(posisi: number, awalKartu: number[], maks: number): number {
  const titik = awalKartu.map((x) => Math.min(x, maks));
  return titik.reduce((a, b) => (Math.abs(b - posisi) < Math.abs(a - posisi) ? b : a), titik[0] ?? 0);
}

/** Posisi kartu berikutnya (arah 1) atau sebelumnya (arah -1). */
export function kartuSebelah(posisi: number, arah: 1 | -1, awalKartu: number[], maks: number): number {
  const titik = awalKartu.map((x) => Math.min(x, maks));
  if (arah === 1) return titik.find((x) => x > posisi + 2) ?? maks;
  return [...titik].reverse().find((x) => x < posisi - 2) ?? 0;
}

export function initGeser(track: HTMLElement): void {
  const panel = track.closest<HTMLElement>('[data-panel]');
  if (!panel) return;
  const panah = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-panah]'));
  const tenang = window.matchMedia('(prefers-reduced-motion: reduce)');

  const maks = () => track.scrollWidth - track.clientWidth;
  const awalKartu = () => {
    const kartu = Array.from(track.children) as HTMLElement[];
    return kartu.map((k) => k.offsetLeft - kartu[0].offsetLeft);
  };

  // ---------- Panah: mati di ujung, hilang kalau semua kartu sudah terlihat ----------
  let antre = false;
  const perbarui = () => {
    antre = false;
    const m = maks();
    track.toggleAttribute('data-bisa-geser', m > 1);
    for (const tombol of panah) {
      const habis = tombol.dataset.panah === 'kiri' ? track.scrollLeft <= 1 : track.scrollLeft >= m - 1;
      // aria-disabled, bukan disabled: fokus keyboard tidak hilang saat sampai di ujung.
      tombol.setAttribute('aria-disabled', String(habis));
    }
  };
  const jadwalkan = () => {
    if (antre) return;
    antre = true;
    window.requestAnimationFrame(perbarui);
  };
  track.addEventListener('scroll', jadwalkan, { passive: true });
  new ResizeObserver(jadwalkan).observe(track);
  perbarui();

  // ---------- Bergerak halus ke satu posisi ----------
  let gerak = 0;
  const berhenti = () => {
    window.cancelAnimationFrame(gerak);
    gerak = 0;
    track.removeAttribute('data-bergerak');
  };
  const menuju = (tujuan: number) => {
    berhenti();
    const dari = track.scrollLeft;
    if (tenang.matches || Math.abs(tujuan - dari) < 1) {
      track.scrollLeft = tujuan;
      return;
    }
    // Scroll-snap dimatikan selama bergerak (Portfolio.astro); tujuannya selalu
    // tepat di awal kartu, jadi tidak ada loncatan saat snap menyala lagi.
    track.setAttribute('data-bergerak', '');
    const mulai = performance.now();
    const langkah = (kini: number) => {
      const t = Math.min(1, (kini - mulai) / DURASI);
      track.scrollLeft = dari + (tujuan - dari) * (1 - (1 - t) ** 3);
      if (t < 1) gerak = window.requestAnimationFrame(langkah);
      else berhenti();
    };
    gerak = window.requestAnimationFrame(langkah);
  };
  // Roda mouse, sentuhan, atau tombol keyboard mengambil alih.
  for (const jenis of ['wheel', 'touchstart', 'keydown']) track.addEventListener(jenis, berhenti, { passive: true });

  for (const tombol of panah) {
    tombol.addEventListener('click', () => {
      if (tombol.getAttribute('aria-disabled') === 'true') return;
      menuju(kartuSebelah(track.scrollLeft, tombol.dataset.panah === 'kiri' ? -1 : 1, awalKartu(), maks()));
    });
  }

  // ---------- Tarik dengan mouse ----------
  let tarik: { id: number; x: number; scroll: number; jalan: boolean; jejak: { x: number; t: number }[] } | null = null;
  let baruDitarik = false;

  track.addEventListener('pointerdown', (e) => {
    baruDitarik = false;
    if (e.pointerType !== 'mouse' || e.button !== 0 || maks() <= 1) return;
    // Klik di scrollbar bukan tarikan.
    if (e.clientY > track.getBoundingClientRect().top + track.clientHeight) return;
    berhenti();
    tarik = { id: e.pointerId, x: e.clientX, scroll: track.scrollLeft, jalan: false, jejak: [] };
  });

  track.addEventListener('pointermove', (e) => {
    if (!tarik || e.pointerId !== tarik.id) return;
    if (!(e.buttons & 1)) return lepas();
    const dx = e.clientX - tarik.x;
    if (!tarik.jalan) {
      if (Math.abs(dx) < AMBANG) return;
      tarik.jalan = true;
      tarik.x += Math.sign(dx) * AMBANG; // ambang tidak ikut dihitung, supaya kartu tidak meloncat
      track.setPointerCapture(e.pointerId);
      track.setAttribute('data-ditarik', '');
    }
    track.scrollLeft = tarik.scroll - (e.clientX - tarik.x);
    tarik.jejak.push({ x: e.clientX, t: e.timeStamp });
    while (tarik.jejak.length > 2 && e.timeStamp - tarik.jejak[0].t > 100) tarik.jejak.shift();
  });

  function lepas(waktu = 0): void {
    if (!tarik) return;
    const { jalan, jejak } = tarik;
    tarik = null;
    if (!jalan) return;
    baruDitarik = true;
    track.removeAttribute('data-ditarik');
    const a = jejak[0];
    const b = jejak[jejak.length - 1];
    // Kalau mouse sempat diam sebelum dilepas, tidak ada lemparan.
    const laju = a && b && b.t > a.t && waktu - b.t < 80 ? (b.x - a.x) / (b.t - a.t) : 0;
    menuju(kartuTerdekat(track.scrollLeft - laju * LEMPAR, awalKartu(), maks()));
  }
  track.addEventListener('pointerup', (e) => lepas(e.timeStamp));
  track.addEventListener('pointercancel', () => lepas());
  track.addEventListener('lostpointercapture', () => lepas());

  // Tarikan tidak boleh membuka kartu, dan gambar atau tautan tidak ikut terseret.
  track.addEventListener(
    'click',
    (e) => {
      if (!baruDitarik) return;
      baruDitarik = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true,
  );
  track.addEventListener('dragstart', (e) => e.preventDefault());
}
