# BRIEF — Portofolio Website Fakhri

Dokumen ini dibuat 30 Nov 2026. Dipakai sebagai acuan tiap kali ada keraguan saat membangun website. Nanti dipindah ke folder repo kode.

## 1. Tujuan
Website portofolio UI/UX statis untuk melamar magang dan kerja (MagangHub, lalu LinkedIn). Desainnya beda dari versi slide Canva: lebih hidup (animasi, interaktif), isi tetap sama.

## 2. Siapa yang melihat
Recruiter, HR, atau UI/UX lead. Waktunya sedikit, dan sering membuka link dari HP lewat LinkedIn. (Usulan Claude, disetujui user.)

## 3. Aksi utama pengunjung
Melihat project dengan sejelas mungkin. Hal yang dicari recruiter harus terpampang jelas, tanpa perlu menebak atau mencari.

Yang dicari recruiter, harus terlihat jelas:
1. Siapa Fakhri dan role yang dituju (di hero)
2. 3 project: masalah, peran, proses, hasil, link prototype
3. Tools dan skill
4. Pengalaman (organisasi dan PKL)
5. CV dan kontak yang selalu terlihat (misalnya tombol di nav)

Aturan turunan:
- Hero punya tombol langsung "Lihat Project".
- Folder hanya pembuka. Tiap kartu project menampilkan thumbnail, satu kalimat masalah, dan peran tanpa perlu klik lagi.
- Item terpenting di timeline (KM ITERA, PKL) ditaruh paling atas.
- Animasi hanya hiasan: informasi tidak boleh baru muncul kalau animasinya jalan.

## 4. Kesan yang diinginkan
Recruiter terkesan oleh desain website ini, dan mengingat bahwa Fakhri pernah melamar di perusahaannya. Prinsip: jelas dulu, kesan "wow" kedua.

Pegangan agar diingat:
- Satu ciri visual khas (ditentukan di DESIGN.md)
- Nama dan role langsung terbaca di hero
- URL pendek dan mudah diingat

## 5. Isi
Home (hero) · About (timeline 2 kolom) · Portfolio (folder Projects + Certificates) · Contact (tautan)

## 6. Non-goals (tidak dibuat)
Backend, form kontak, blog, multi-bahasa, folder Awards, toggle dark/light.
Bahasa situs: Indonesia, istilah UI/UX tetap Inggris, satu bahasa saja.

## 7. Anti-goals (gagal walau "jalan")
- Mirip atau menyalin referensi
- Animasi bagus tapi berat, atau bikin teks susah dibaca
- Klaim skill yang berlebihan

## 8. Batasan teknis
Statis tanpa backend · Astro + Tailwind + GSAP · deploy Vercel atau Cloudflare Pages · gratis · aman di HP.
Komponen React hanya untuk bagian interaktif bila perlu (Astro island).

## 9. Referensi
Diambil (polanya saja): animasi hero, animasi scroll, kartu folder, timeline 2 kolom yang masing-masing kolom bisa di-scroll.
Tidak diambil: foto, teks, kode, dan aset orang lain; bagian award.
Cacat referensi yang dihindari: nav menimpa judul section.

## 10. Ukuran sukses
- 3 project bisa dibuka maksimal 1 klik dari hero, dan masalah serta peran terbaca dalam kurang dari 1 menit per project
- Nama, role, tombol CV, dan kontak terlihat tanpa scroll atau hover
- Nyaman di HP 375px, tanpa scroll horizontal
- Target Lighthouse mobile 90 ke atas (animasi tidak membuatnya berat)
- URL pendek dan mudah diingat
- Isi sama persis dengan CV dan LinkedIn, tanpa klaim berlebihan
