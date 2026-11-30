/** Menggabungkan bagian nama dan domain menjadi alamat email. */
export function assembleEmail(user: string, domain: string): string {
  return `${user}@${domain}`;
}

/**
 * Mengisi setiap elemen [data-email]: href "mailto:" dan teks alamat, dari
 * atribut data-u (nama) dan data-d (domain). Di HTML statis alamat tidak
 * pernah utuh, jadi hanya terbentuk setelah JavaScript jalan.
 */
export function initEmail(): void {
  document.querySelectorAll<HTMLElement>('[data-email]').forEach((el) => {
    const { u, d } = el.dataset;
    if (!u || !d) return;
    const address = assembleEmail(u, d);
    if (el instanceof HTMLAnchorElement) el.href = `mailto:${address}`;
    el.textContent = address;
  });
}

const COPIED = 'Tersalin';
const COPY_FAILED = 'Gagal menyalin';
const RESET_AFTER_MS = 2000;

/**
 * Tombol [data-copy-email] menyalin alamat dari [data-email] di grup yang sama
 * ([data-email-group]). Konfirmasinya berupa teks tombol, bukan gerak, lalu
 * kembali ke teks awal setelah 2 detik.
 */
export function initCopyEmail(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((button) => {
    const source = button.closest('[data-email-group]')?.querySelector<HTMLElement>('[data-email]');
    const { u, d } = source?.dataset ?? {};
    if (!u || !d) return;
    const original = button.textContent ?? '';
    let timer: number | undefined;

    button.addEventListener('click', async () => {
      let label = COPIED;
      try {
        await navigator.clipboard.writeText(assembleEmail(u, d));
      } catch {
        label = COPY_FAILED;
      }
      button.textContent = label;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = original;
      }, RESET_AFTER_MS);
    });
  });
}
