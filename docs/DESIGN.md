# DESIGN.md — Portofolio Muhammad Fakhri Nur

Status: draft untuk disetujui (30 Nov 2026, diperbarui setelah wireframe timeline dan logo diterima). Dibuat setelah BRIEF.md, CONTENT.md, dan IA.md. Semua keputusan bertanda **[Fakhri]** datang dari jawaban Fakhri. Keputusan bertanda **[default]** adalah usulan Claude yang belum dibantah dan boleh diubah.

Urutan prioritas kalau dua aturan bentrok: BRIEF.md (tujuan) > IA.md (struktur) > DESIGN.md (tampilan) > preferensi gaya.

---

## 1. Arah visual

- **Gelap saja, tanpa tombol ganti tema.** [Fakhri] Satu palet, jadi kontras cukup diuji sekali. CSS memasang `color-scheme: dark` supaya scrollbar dan elemen bawaan browser ikut gelap.
- **Satu tanda khas: hero berlapis.** Nama besar di belakang, foto cutout di depan, teks di atas, semuanya di atas latar gradien abstrak gelap. Bagian lain sengaja tenang supaya hero yang diingat. [Fakhri, sudah dilihat di simulasi]
- **Latar abstrak dari gradien CSS berlapis** (cahaya indigo di belakang foto, ungu di sudut kanan, navy di bawah, tepi digelapkan). Tanpa gambar, ukuran nol, tajam di layar apa pun. [default]
- **Kartu kaca ringan:** isi putih 6%, garis tepi putih 12%, tanpa blur berat. Alasan: blur besar plus parallax menyendatkan HP kelas menengah dan mengganggu skor Lighthouse mobile. [default]
- **Referensi hanya sumber pola** (hero berlapis, animasi scroll, kartu folder, timeline dua kolom). Tidak disalin. Kekurangan referensi yang dihindari: navigasi menimpa judul "Tentang Saya".

## 2. Warna

Lima warna pertama diukur dari gambar referensi yang dipilih Fakhri. Sisanya tambahan Claude.

| Peran | Hex | Catatan |
| --- | --- | --- |
| Latar dasar | `#131a2f` | diukur dari referensi |
| Tepi gelap | `#0b1020` | vignette di pinggir layar |
| Navy | `#182644` | folder, bagian bawah latar |
| Cahaya indigo | `#2c2a5b` | glow di belakang foto, hanya latar |
| Cahaya ungu | `#2c234e` | glow sudut kanan, hanya latar |
| Isi kartu | putih 6% di atas dasar (kira-kira `#21283b`) | kartu, folder depan, chip |
| Garis tepi | putih 12% | kartu, pil navbar |
| Teks utama | `#f3f3f4` | diukur dari referensi |
| Teks kedua | `#a9b0c6` | deskripsi, meta, tanggal |
| Tombol utama | `#0f6ae0` | teks di atasnya putih |
| Biru terang | `#5aa9ff` | link, menu aktif, garis penanda, ikon aktif |

Aturan warna:

- **Biru adalah satu-satunya aksen.** Ungu hanya muncul sebagai cahaya latar, tidak pernah sebagai warna tombol atau teks.
- **Jangan pakai `#1485fb` (biru asli referensi) untuk tombol bertulisan putih.** Kontrasnya 3,6:1, di bawah batas 4,5:1. Pakai `#0f6ae0`.
- Teks tidak pernah diredupkan dengan `opacity`. Pakai warna teks kedua.

Kontras terukur (WCAG, batas teks biasa 4,5:1):

| Pasangan | Rasio |
| --- | --- |
| `#f3f3f4` di `#131a2f` | 15,6:1 |
| `#f3f3f4` di kartu `#21283b` | 13,2:1 |
| `#a9b0c6` di `#131a2f` | 8,0:1 |
| `#a9b0c6` di kartu `#21283b` | 6,8:1 |
| `#a9b0c6` di glow `#2c2a5b` | 6,1:1 |
| `#5aa9ff` di `#131a2f` | 7,0:1 |
| `#5aa9ff` di kartu `#21283b` | 6,0:1 |
| putih di `#0f6ae0` | 5,1:1 |

## 3. Tipografi

- **Judul dan nama besar: Bricolage Grotesque** (bold). **Isi, menu, tombol: Inter.** [Fakhri]
- Di-host sendiri lewat paket Fontsource (bukan dimuat dari Google), format WOFF2, subset Latin, `font-display: swap`. Hanya bobot yang dipakai yang dimuat. [default]
- Maksimal dua bobot per font.
- Ukuran (dasar, boleh disesuaikan saat build selama aturan di bawah dipenuhi) [default]:
  - Nama di hero: dua baris ("Muhammad" / "Fakhri Nur"). Desktop ≥1280px `clamp(7rem, 12vw, 15rem)`, 768–1279px `clamp(3rem, 9vw, 7rem)`, mobile `clamp(2.75rem, 14vw, 4.5rem)`. Tidak boleh terpotong di 320px.
  - Judul section: `clamp(1.75rem, 4vw, 2.5rem)`.
  - Isi: 16px, tinggi baris 1,6. Teks kecil (tanggal, meta): minimal 12px. Tidak ada teks di bawah 12px.
  - Lebar baris teks panjang maksimal sekitar 65 karakter.
- Sentence case di semua label dan judul. Tombol berawalan kata kerja (Lihat Project, Unduh CV, Lihat detail, Verifikasi). Tidak ada "OK" atau "Submit".

## 4. Jarak, bentuk, fokus

Semua nilai di bagian ini adalah [default].

- Skala jarak berbasis 8px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Jarak vertikal antar section: 96px di desktop, 64px di mobile.
- Gutter samping: 24px di mobile, 40px di 768–1279px, 80px di ≥1280px. [Fakhri]
- Radius: kontrol dan tombol 8px, kartu 12px, pil navbar dan chip 999px.
- Tidak ada drop shadow. Kedalaman dibuat dari garis tepi dan lapisan latar.
- Cincin fokus: 2px `#5aa9ff` dengan jarak 2–4px, terlihat di semua elemen yang bisa difokus.

## 5. Komponen

**Navbar**
- Desktop: pil kaca ringan berisi Beranda · Tentang · Portofolio · Kontak, dan pil terpisah "CV". Menempel di atas saat scroll. Item aktif diisi `#0f6ae0` dengan teks putih (bukan cuma beda warna).
- Navbar selebar layar. Hanya isi halaman yang dibatasi lebar 1280px.
- Mobile: ikon burger di **kanan atas**. Panel menu meluncur dari kanan (200 ms), berisi link besar dan CV. Tertutup lewat tombol X, tombol Esc, atau ketukan pada salah satu link. Fokus terkunci di panel selama terbuka dan kembali ke tombol burger saat tertutup. [Fakhri memilih burger]

**Tombol**
- Utama: isi `#0f6ae0`, teks putih. Sekunder: garis tepi `#f3f3f4`, tanpa isi. Tinggi minimal 44px, lebar sama di dalam satu kelompok (di mobile ditumpuk dan sama lebar).
- Satu tombol utama per layar tampil.

**Hero** (urutan: nama → tagline → tombol; chip status **dihapus** [Fakhri])
- Desktop: teks di kiri, foto cutout di kanan keluar dari tepi bawah layar. Nama sedikit masuk ke belakang kepala. Lapisan dari belakang ke depan: cahaya latar → nama besar → foto → tagline dan tombol.
- Layar lebar tapi portrait (iPad tegak, "situs desktop" di HP): tinggi hero dibatasi 46rem, kaki foto memudar di dasar hero. Posisi foto di kasus ini belum punya wireframe; sengaja dibiarkan sampai ada acuan dari Figma. [Fakhri]
- Mobile: nama, tagline, foto, dua tombol sama lebar berdampingan (ditumpuk di layar sangat sempit). Foto mengisi sisa tinggi layar, kakinya memudar ke latar di belakang tombol. Nama tidak masuk ke belakang kepala.
- Tagline: "Lulusan Teknik Informatika ITERA yang berfokus pada UI/UX design."
- Foto: 8.jpg dipotong dari latar putih. Teks alternatif jelas. Nama, peran, dan tombol harus terlihat tanpa scroll di 375px dan 1280px.

**About**
- Teks perkenalan dan foto 16.jpg versi tanpa latar (16-cutout.png). Desktop: dua kolom sama lebar; teks di kiri-tengah (rata tengah vertikal dengan foto), foto tinggi maksimal 40rem di tengah kolom kanan, di ≥1280px digeser ±40px ke kanan [Fakhri, 30 Nov 2026]. Kaki foto memudar. Di bawahnya timeline dua kolom, lalu strip Skill dan Tools.
- **Timeline:** kolom kiri Pendidikan (pendek, diam). Kolom kanan Pengalaman, tinggi tetap dan di-scroll sendiri di desktop, dengan pudar tipis di tepi atas dan bawah. Kelompok bertanda kecil MAGANG lalu ORGANISASI, terbaru di atas. [Fakhri]
- **Bentuk tiap item** (sesuai wireframe desktop Fakhri, 30 Nov 2026) [Fakhri]:
  - Lingkaran bernomor di garis vertikal (1, 2, 3 berurutan per grup), logo di bingkai terang, **judul = nama tempat atau organisasi**, baris kecil di bawahnya = jabatan atau program, lencana tahun di kanan.
  - Tag hanya untuk info tambahan (sekarang "UI/UX" di KM ITERA); "Magang" dan "Organisasi" tidak dipakai karena sudah jadi label grup. Tag di samping lencana tahun kalau muat (1280px muat); kalau sempit (HP, kolom 768px) pindah ke baris di bawah jabatan lewat container query.
  - Detail terbuka: nama lengkap (tebal), tanggal rinci bila ada, lalu butir berpoin; kalimat ringkasan jadi butir pertama. Teks dan butir rata kiri di garis yang sama, titik penanda digantung di luar kolom teks. Bingkai logo tetap 48×48 dan logo dimasukkan dengan ukuran pasti di dalamnya.
  - Nama lengkap organisasi (mis. Ikatan Keluarga Minangkabau, PT Mora Telematika Indonesia Tbk) tampil di detail yang terbuka.
  - Item pengalaman punya panah buka dan **tertutup secara default**. Klik atau ketuk membuka detail langsung tanpa animasi tinggi, hanya fade 150 ms. Item terbuka ditandai garis biru di sisinya dan ikon yang berubah. Item pendidikan tidak punya detail.
- **Logo:** ditaruh di bingkai putih atau terang (40–48 px, sudut membulat) supaya terlihat di latar gelap. Dipakai apa adanya, hanya boleh dipotong dan diubah ukurannya. HMIF dan IKM dipotong bulat. Cadangan kalau tidak ada: inisial di lingkaran. Rincian pemrosesan per logo ada di CONTENT.md. [Fakhri]
- Mobile: dua kolom ditumpuk, tanpa scroll di dalam scroll.
- Strip Skill dan Tools: deretan chip kaca ringan (Figma sebagai utama, Maze, Canva, HTML dan CSS dasar) dan tiga kelompok kemampuan (research, design, evaluation). [default; isi masih dicek ulang di CONTENT.md]

**Menggulung dari menu** [Fakhri, 30 Nov 2026]: klik Beranda/Tentang/Portofolio/Kontak menggulung dengan animasi halus (CSS `scroll-behavior: smooth`, mati di "kurangi gerakan") dan berhenti tepat di tepi atas section, sehingga section sebelumnya tidak mengintip. `scroll-padding-top` = 0; supaya judul tidak tertutup navbar, setiap section memberi `padding-top` ≥ 96px (berlaku juga untuk Contact nanti).

**Portofolio: kartu folder**
- Dua folder berdampingan di tengah, **Projects (3)** dan **Certificates (4)**. Tidak ada folder Awards. Judul section: "Portofolio" [default, mengikuti label menu].
- **Bentuk folder** (pola dari referensi, kode sendiri) [Fakhri, 30 Nov 2026]: dua lapis. Panel belakang bertelinga di kanan, saku depan dari kaca bertelinga di kiri (menutupi ±⅔ bawah). Angka besar dan nama di kiri bawah saku, tombol kotak membulat berisi panah di kanan bawah (panah putar ke bawah di folder terpilih). Perbandingan 5:4, lebar maksimal 26rem; jarak antar folder 16px (HP), 48px (≥768px), 96px (≥1280px). Tiga kartu kecil bertumpuk mengintip dari saku; di ≥768px berisi nama isinya (nama project atau nama sertifikat). Nanti diganti thumbnail kalau sudah ada.
- **Folder Projects terbuka sejak awal.** Carousel isinya tampil di bawah folder tanpa perlu klik. Klik Certificates: isi lama hilang seketika, isi baru memudar masuk 200 ms (tidak pernah dua isi tampil bersamaan). Area carousel **tingginya dikunci** dengan menumpuk kedua panel di satu sel grid, jadi tinggi otomatis = panel tertinggi dan halaman tidak loncat. Folder terpilih diberi garis tepi biru dan panah ke bawah. Tanpa JavaScript, kedua isi tampil bertumpuk dan tombol folder disembunyikan. [Fakhri menyetujui carousel di tempat; Projects terbuka dari awal adalah usulan Claude yang disetujui]
- Desktop: kartu sudah mengintip dari saku sejak awal; saat disorot atau difokus keyboard, 3 kartu naik dan menyebar seperti kipas (300 ms), seperti di referensi. Hanya di perangkat yang punya hover; mati di mode "kurangi gerakan".
- Mobile: kartu mengintip sejak awal (bentuk saja, tanpa teks), satu ketukan membuka. Carousel digeser dengan jari.
- **Kartu project:** thumbnail, nama, satu kalimat masalah, peran, tombol "Lihat detail". Klik membuka halaman detail sendiri (`/projects/...`), bukan pop-up.
- Kartu yang mengintip di folder Projects berisi thumbnail project (dekoratif, `alt=""`) dengan lapisan gelap tipis di bagian atas supaya nama terbaca. Di desktop kartu naik 60–70px saat hover sehingga gambarnya terbuka sekitar 100px; di HP hanya jalur sempit yang terlihat. Folder Certificates tanpa gambar.
- **Kartu sertifikat:** nama program, progres (mis. 6 dari 8 kursus), batang progres, tombol "Verifikasi". Satu kartu per program. Program yang sudah punya sertifikat keseluruhan (Beginner Figma, Generative AI) punya tombol "Verifikasi" program. Program yang belum (Google UX, Figma Pro) menampilkan tombol "Lihat N kursus" (`<details>`, tertutup bawaan, jalan tanpa JavaScript) yang membuka daftar kursus selesai, tiap kursus berupa link verifikasi sendiri (area sentuh ≥ 44 px, tab baru).
- Tidak ada pop-up dan tidak ada modal bertumpuk.

**Halaman detail project:** judul, ringkasan satu kalimat, meta (peran, durasi, tools, individu/tim), masalah, proses dengan gambar, hasil, link prototype, project sebelumnya/berikutnya, tombol kembali ke Portofolio. Versi pertama 3–4 gambar per project, nanti 4–6.

Susunan halaman detail (30 Nov 2026): tombol "Kembali ke Portofolio" di atas, judul dan ringkasan, kotak meta (Peran, Durasi, Tools, Pengerjaan individu/tim, Konteks bila ada), lalu Masalah, isi proses dari file project, Hasil, dan Tautan. Bagian yang datanya belum ada tidak dirender (mis. ChroniCare+ belum punya Tautan). Tombol tautan luar berawalan kata kerja ("Buka prototype lo-fi"). Di bawahnya kartu project sebelumnya/berikutnya berdasar urutan `order`; project pertama tanpa "Sebelumnya", terakhir tanpa "Berikutnya". Kolom isi maksimal 70 karakter per baris. Gambar proses ditambahkan nanti, halaman sudah rapi tanpanya.

Perubahan 1 Jan 2027: tombol tautan pindah ke bawah judul (permintaan Fakhri), yang pertama jadi tombol utama dan diulang sekali di akhir halaman pada bagian "Lihat langsung". Di bawahnya ringkasan tiga bagian: Masalah, Peran saya, Hasil ("Sejauh ini" untuk project yang belum selesai). Di HP gambar menyusul setelah ringkasan. Baris kartu project dan sertifikat bisa ditarik dengan mouse dan punya tombol panah; tiap kartu project punya satu tag bidang.

Aturan menulis isi proses: tiap tahap satu `##`, sub-bagian `###`, daftar poin atau bernomor boleh. Gambar ditaruh di samping tahapnya dengan `![alt](../../assets/projects/<slug>/01-nama.png)`, diikuti satu paragraf miring sebagai keterangan. Gambar selebar kolom isi dan tidak pernah melebihi layar. Satu gambar per tahap, bukan tangkapan seluruh halaman PDF (teksnya tidak terbaca di HP).

**Bahasa antarmuka** [Fakhri, 30 Nov 2026, atas saran teman]: semua menu dan judul memakai bahasa Indonesia supaya konsisten dan tidak tercampur saat halaman diterjemahkan browser: Beranda, Tentang, Portofolio, Kontak; "Tentang Saya", "Keahlian dan Alat"; folder "Project" dan "Sertifikat". Anchor URL tetap `#home`, `#about`, `#portfolio`, `#contact`. Nama proper seperti "About – Kabinet" (halaman di desain KM ITERA) tidak diterjemahkan. Dijaga oleh `tests/bahasa.spec.ts`.

**Contact:** email (dirakit lewat JavaScript supaya tidak mudah diambil bot), LinkedIn, tombol CV, Figma Community, GitHub. Tanpa formulir. Tanpa nomor HP dan alamat rumah. Tata letak (30 Nov 2026, [Fakhri minta lebih "waw"]): ≥1280px dua kolom, teks di kiri (judul, kalimat pembuka besar dengan font heading, kalimat pengantar) dan panel kaca di kanan berisi alamat email besar, tombol "Salin email" (konfirmasi lewat teks "Tersalin", bukan gerak), lalu "Buka LinkedIn" dan "Unduh CV" (tombol utama), dan di bawahnya satu baris tautan kecil "Profil lain:" ke Figma Community dan GitHub (tautan biasa, bukan tombol, supaya LinkedIn dan CV tetap yang utama; 1 Des 2026). Di bawah 1280px panel turun di bawah teks. Cahaya indigo di belakang seperti hero. Tanpa JavaScript: blok email hilang dan pesan cadangan mengarah ke LinkedIn.

**404:** kode 404, judul "Halaman tidak ditemukan", satu kalimat penjelasan, dan tombol "Kembali ke Home".

## 6. Gerak

Teknik: CSS transition untuk gerak antarmuka. GSAP + ScrollTrigger hanya untuk parallax hero dan reveal saat scroll.

| Gerak | Durasi | Catatan |
| --- | --- | --- |
| Hover dan fokus kontrol | 100–150 ms | warna dan transparansi |
| Fade isi carousel, fade detail timeline | 150–200 ms | |
| Panel burger | 200 ms | meluncur dari kanan, ease-out masuk / ease-in keluar |
| Kipas folder | 300 ms | hanya di perangkat dengan hover |
| Reveal section saat scroll | 500 ms | **pengecualian tercatat** (token 300 ms terlalu cepat: tidak terlihat saat scroll normal). Geser naik 24 px plus fade dengan kurva lembut `--ease-reveal`, sekali saja, dipicu saat bagian atas blok sudah 15% di dalam layar. Dipasang di blok `[data-reveal]` (isi About, timeline, strip skill, judul/folder/carousel Portofolio, isi Contact), bukan di hero. CSS transition plus listener scroll (bukan GSAP). Tersembunyi hanya saat JS aktif, skrip berjalan (pengaman 4 detik di Base.astro), dan gerak tidak dikurangi. |
| **Animasi pembuka hero** | 600–700 ms per lapis, total sekitar 1,5 detik | **pengecualian tercatat:** satu-satunya gerak "wow", jalan sekali per muat halaman |

Aturan:

- Yang dianimasikan hanya posisi (`transform`) dan transparansi (`opacity`). Tidak pernah tinggi, lebar, margin, atau padding.
- Masuk memakai ease-out, keluar ease-in. Tidak ada pantulan atau overshoot. Tidak ada animasi berulang tanpa henti.
- Parallax hero: cahaya latar paling pelan (0,3×), nama pelan (0,6×), foto dan teks normal (1×). Di mobile dibuat lebih halus atau dimatikan.
- **Mode "kurangi gerakan" (`prefers-reduced-motion: reduce`):** parallax mati, kipas folder dimatikan (kartu tampil statis), animasi pembuka diganti fade ≤150 ms atau langsung tampil, reveal scroll dimatikan.
- Menu aktif mengikuti scroll: link section yang sedang dibaca diberi `aria-current="true"` (garis acuan di 40% tinggi layar; di paling bawah halaman, Contact aktif). Tampilannya isi biru, bukan gerak.
- Makna tidak pernah hanya lewat gerak: menu aktif pakai warna dan isi, item timeline terpilih pakai garis biru dan ikon, folder terpilih pakai garis tepi dan `aria-pressed`.
- Efek hover hanya di dalam `@media (hover: hover)`. Setiap aksi utama bisa dilakukan tanpa hover.

## 7. Responsif

Mobile-first. Tiga lebar patokan: **375px**, **768px**, **1280px**. Tailwind: `md:` = 768px, `lg:` = 1280px. Tidak ada breakpoint tambahan per halaman.

| Bagian | 375px | 768px | 1280px |
| --- | --- | --- | --- |
| Navbar | burger kanan, panel dari kanan | pil navbar, CV terpisah | sama dengan 768 |
| Hero | ditumpuk: nama, tagline, foto, tombol sama lebar | teks kiri, foto kanan | idem plus nama masuk ke belakang kepala |
| About | teks lalu foto, ditumpuk | dua kolom | dua kolom |
| Timeline | dua kolom ditumpuk, tanpa scroll dalam, tag pindah ke baris jabatan | dua kolom, kanan di-scroll sendiri | idem, tag di samping tahun |
| Portofolio | folder berjajar atau ditumpuk sesuai lebar, kartu digeser jari | dua folder berdampingan | idem, tiga kartu project terlihat sekaligus |
| Contact | teks lalu panel, tombol ditumpuk | teks lalu panel, tombol satu baris | dua kolom: teks kiri, panel kanan |
| Detail project | satu kolom | satu kolom, gambar lebih besar | meta di samping isi |

Aturan lintas lebar:

- **Tidak ada scroll horizontal di level halaman** di 375px maupun 1280px. Carousel dan kolom timeline boleh punya scroll di dalam wilayahnya sendiri.
- Area sentuh minimal 44×44px. Ikon tanpa label tetap diberi padding sampai ukuran itu.
- Batas lebar 1280px hanya untuk isi halaman (`main`), bukan navbar atau latar.
- Diperiksa di 375, 768, dan 1280px pada fase build dan fase QA (lihat PLAN.md).

## 8. Aset dan performa

- Foto: 8.jpg (hero, dipotong dari latar putih), 16.jpg (About, juga dipotong dari latarnya), 10.jpg (cadangan). Hapus data EXIF termasuk lokasi sebelum dipublikasikan. Kompres ke WebP atau AVIF, sediakan ukuran berbeda untuk mobile dan desktop. Semua gambar punya teks alternatif.
- Logo timeline: enam logo (ITERA, SMAN 4 Bukittinggi, Moratelindo, KM ITERA, IKM, HMIF) sudah diterima dari Fakhri (30 Nov 2026), berlatar putih, dipasang di bingkai terang. Detail pemrosesan di CONTENT.md.
- Thumbnail project: belum ada (isi dari Fakhri).
- **Pratinjau tautan dan SEO (Task 8):** URL publik `https://portofolio-fakhrinur.vercel.app` (diisi di `astro.config.mjs`). Tiap halaman punya title ≤ 60 karakter, description 50–160 karakter, canonical, `og:*`, `twitter:card=summary_large_image`, `theme-color #131a2f`. Gambar pratinjau `public/og-image.png` 1200×630 (latar gradien situs, nama, "UI/UX Designer", URL; tanpa foto). 404 memakai `noindex`. `robots.txt` dan `sitemap.xml` (dibuat dari koleksi project, tanpa paket tambahan) menunjuk URL publik. Header keamanan di `vercel.json`: `nosniff`, `strict-origin-when-cross-origin`, `Permissions-Policy` (kamera, mikrofon, geolokasi mati), `X-Frame-Options: DENY`; berkas `/_astro/*` di-cache setahun (immutable). Content-Security-Policy belum dipasang (ada skrip inline kecil di `Base.astro`).
- Target: Lighthouse mobile ≥ 90. Tidak ada blur berat, tidak ada video latar, gambar di bawah layar pertama dimuat malas.
- Link eksternal membuka dengan aman (`rel="noopener"`). Tidak ada rahasia atau file `.env` di repo.

## 9. Yang dihindari

- Menyalin tampilan referensi, atau menyalin kekurangannya (navigasi menimpa judul).
- Kartu kaca dengan blur tebal, glow neon, gradien warna-warni di tombol.
- Aksen lebih dari satu warna. Ungu sebagai warna fungsi.
- Gerak yang berputar terus, memantul, atau menghalangi membaca.
- Mengklaim kemampuan yang tidak ada di CV (mis. PHP/MySQL).
- Menampilkan nomor HP, alamat rumah, nama atasan, atau nama rekan magang.

## 10. Status wireframe Figma

- Selesai (Fakhri): hero desktop dan hero mobile (iPhone 16); timeline Pendidikan dan Pengalaman versi desktop (1280px). Catatan yang disepakati: tagline di bawah nama di mobile, chip status dihapus, burger di kanan, tombol sama lebar; judul timeline = nama tempat dan jabatan di bawahnya; nomor berurutan 1, 2, 3; tahun ditulis "2025–2026"; item magang diberi panah buka.
- Belum: timeline versi mobile, Portofolio (folder + carousel), Contact, halaman detail project. Dibuat di 375px dan 1280px sebelum fase build.

## 11. Masih terbuka

- Thumbnail project dan gambar proses untuk halaman detail.
- Link Figma ChroniCare+, daftar 6 kursus Google UX dan link verifikasi sertifikat (lihat CONTENT.md).
- Teks "masalah satu kalimat" per project.
- Isi akhir strip Skill dan Tools.

## Gambar di halaman detail

- Satu gambar per paragraf, selebar kolom isi (maks. ukuran aslinya). Slide persona sengaja tidak disejajarkan karena teksnya jadi tidak terbaca.
- Tiap gambar wajib punya alt dan satu paragraf keterangan (`*miring*`) tepat di bawahnya; keterangan tampil kecil dan abu-abu.
- Kartu project memakai `thumbnail` (frontmatter) dengan rasio 16:10; tanpa thumbnail kartu menampilkan blok netral.
