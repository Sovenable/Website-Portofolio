// Reveal saat scroll: elemen [data-reveal] memudar masuk (dan naik tipis) satu
// kali, saat bagian atasnya sudah masuk sekitar 15% dari tinggi layar. Dipicu
// agak ke dalam supaya fade terjadi saat elemen sudah terlihat; kalau dipicu
// di tepi bawah, fade selesai sebelum pengunjung sempat melihatnya. Gerak itu sendiri ada di
// CSS (global.css); skrip ini hanya memasang atribut data-revealed.
//
// Memakai listener scroll, bukan IntersectionObserver, karena IntersectionObserver
// tidak melapor elemen yang terlewati lewat lompatan (tautan #contact, scroll
// dipulihkan setelah muat ulang) sehingga elemen di atas layar bisa tertinggal
// transparan.

const REVEALED = 'data-revealed';
const TRIGGER = 0.85; // bagian atas elemen harus di atas 85% tinggi layar

export function initReveal(): void {
  // Tanda untuk skrip pengaman di Base.astro: skrip ini sudah berjalan.
  document.documentElement.dataset.revealInit = 'true';

  // "Kurangi gerakan": CSS sudah menampilkan semuanya, tidak ada yang perlu dipantau.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let pending = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (pending.length === 0) return;

  let queued = false;

  function stop(): void {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  }

  function check(): void {
    queued = false;
    const doc = document.documentElement;
    const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 2;
    const limit = window.innerHeight * TRIGGER;
    pending = pending.filter((el) => {
      // Elemen yang sudah terlewati (top negatif) ikut tampil.
      if (!atBottom && el.getBoundingClientRect().top > limit) return true;
      el.setAttribute(REVEALED, '');
      return false;
    });
    if (pending.length === 0) stop();
  }

  function schedule(): void {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(check);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  check();
}
