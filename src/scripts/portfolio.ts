// Folder Portofolio: satu folder terpilih menampilkan satu panel isi.
// Tanpa JavaScript (atau kalau skrip gagal dimuat) atribut data-ready tidak
// terpasang, sehingga CSS menampilkan kedua panel bertumpuk dan menyembunyikan
// tombol folder yang tidak berguna.
export function initPortfolio(): void {
  const root = document.querySelector<HTMLElement>('#portfolio');
  if (!root || root.dataset.ready === 'true') return;

  const folders = Array.from(root.querySelectorAll<HTMLButtonElement>('button[data-folder]'));
  const panels = new Map<string, HTMLElement>();
  root.querySelectorAll<HTMLElement>('[data-panel]').forEach((panel) => panels.set(panel.dataset.panel!, panel));
  if (folders.length === 0 || panels.size === 0) return;

  const select = (name: string) => {
    for (const folder of folders) {
      folder.setAttribute('aria-pressed', String(folder.dataset.folder === name));
    }
    for (const [key, panel] of panels) {
      const active = key === name;
      panel.dataset.active = String(active);
      // Panel tertutup tetap menempati ruang (tinggi area terkunci) tapi
      // tidak bisa difokus atau dibaca pembaca layar.
      panel.toggleAttribute('inert', !active);
    }
  };

  for (const folder of folders) {
    folder.addEventListener('click', () => {
      // Tanda untuk CSS: kartu masuk berurutan hanya setelah pengunjung memilih,
      // bukan saat halaman dimuat.
      root.dataset.picked = 'true';
      select(folder.dataset.folder!);
    });
  }

  const awal = folders.find((folder) => folder.getAttribute('aria-pressed') === 'true')?.dataset.folder;
  select(awal ?? folders[0].dataset.folder!);
  root.dataset.ready = 'true';
}
