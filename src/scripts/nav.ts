const DESKTOP = '(min-width: 768px)';

export function initNav(): void {
  const toggle = document.getElementById('nav-toggle');
  const panel = document.getElementById('nav-panel');
  if (!toggle || !panel) return;

  const links = () => Array.from(panel.querySelectorAll<HTMLAnchorElement>('a'));
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open: boolean) {
    toggle!.setAttribute('aria-expanded', String(open));
    toggle!.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    panel!.dataset.open = String(open);
  }

  function close(restoreFocus: boolean) {
    if (!isOpen()) return;
    setOpen(false);
    if (restoreFocus) toggle!.focus();
  }

  toggle.addEventListener('click', () => {
    if (isOpen()) {
      close(true);
    } else {
      setOpen(true);
      links()[0]?.focus();
    }
  });

  // Ketukan pada link menutup panel (fokus mengikuti tujuan anchor).
  panel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) close(false);
  });

  // Ketukan di luar panel menutup panel.
  document.addEventListener('pointerdown', (e) => {
    const target = e.target as Node;
    if (isOpen() && !panel.contains(target) && !toggle.contains(target)) close(false);
  });

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== 'Tab') return;
    // Kunci fokus: siklus antara tombol dan link di dalam panel.
    const order = [toggle, ...links()];
    const first = order[0];
    const last = order[order.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Pindah ke lebar desktop saat panel terbuka: tutup panel.
  window.matchMedia(DESKTOP).addEventListener('change', (e) => {
    if (e.matches) close(false);
  });
}

const SECTION_IDS = ['home', 'about', 'portfolio', 'contact'];

/**
 * Menandai link menu untuk section yang sedang dibaca dengan aria-current="true".
 * Garis acuan di 40% tinggi layar; di paling bawah halaman, section terakhir
 * (Contact) dianggap aktif walau pendek. Tanpa section (halaman detail project)
 * tidak melakukan apa pun.
 */
export function initNavActive(): void {
  const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
    (el): el is HTMLElement => el !== null,
  );
  if (sections.length === 0) return;

  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link[href]'));
  let queued = false;

  function update(): void {
    queued = false;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const line = window.innerHeight * 0.4;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section;
    }
    if (atBottom) current = sections[sections.length - 1];

    for (const a of links) {
      if (a.getAttribute('href')!.endsWith(`#${current.id}`)) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }

  function schedule(): void {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}
