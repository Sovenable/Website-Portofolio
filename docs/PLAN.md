# Portofolio Fakhri: Rencana Implementasi (PLAN.md)

> **Untuk pelaksana (AI):** gunakan superpowers:executing-plans (Native) atau superpowers:subagent-driven-development. Langkah memakai kotak centang (`- [ ]`). Kerjakan **satu Task saja**, lalu berhenti dan tunggu persetujuan Fakhri (aturan di CLAUDE.md bagian 8).

**Cara baca untuk Fakhri:** tiap Task = satu tahap kerja dengan hasil yang bisa lu lihat dan uji. Urutannya sengaja dari fondasi ke detail. Tiap Task selesai dengan satu pull request, pratinjau di HP, dan persetujuan lu sebelum lanjut.

**Goal:** Membangun website portofolio statis Muhammad Fakhri Nur (gelap, hero berlapis, kartu folder, timeline dua kolom, halaman detail project) dan mempublikasikannya gratis.

**Architecture:** Satu halaman panjang `/` (section `#home`, `#about`, `#portfolio`, `#contact`) ditambah `/projects/[slug]/` dan 404. Astro menghasilkan HTML statis; data teks ada di `src/data/` dan koleksi konten `src/content/projects/`; interaksi kecil memakai JavaScript biasa, GSAP hanya untuk parallax hero dan reveal. Elemen HTML bawaan (`<details>`) dipakai bila cukup, supaya situs tetap jalan tanpa JavaScript.

**Tech Stack:** Astro (statis), Tailwind CSS, GSAP + ScrollTrigger, Fontsource (Bricolage Grotesque, Inter), sharp (sudah ikut Astro) untuk memproses gambar, Playwright (`@playwright/test`, dev) untuk tes.

**Spec:** `docs/BRIEF.md`, `docs/CONTENT.md`, `docs/IA.md`, `docs/DESIGN.md`, `CLAUDE.md` (rencana ini dibaca bersama dokumen-dokumen itu).

## Global Constraints

Berlaku untuk semua Task. Nilai disalin dari dokumen spec.

- Stack tetap: Astro keluaran statis, Tailwind, GSAP + ScrollTrigger. Tanpa backend, database, atau API key. React tidak dipakai tanpa izin Fakhri. Paket baru di luar daftar Tech Stack butuh izin Fakhri.
- Teks yang tampil hanya dari `docs/CONTENT.md`. `[BELUM]` tidak boleh diisi karangan: elemennya dilewati atau diberi penanda kosong netral. Tidak boleh ada `href=""`, `href="#"` kosong, atau teks "undefined".
- String terlarang di hasil build: nomor HP, alamat rumah, `PHP`, `MySQL`, `Pengembangan Web`, `job-ready`, email utuh `fakhrinur16@gmail.com`.
- Breakpoint hanya 375, 768, 1280 px. Tailwind `md:` = 768px, `lg:` = 1280px. Mobile-first.
- Tidak ada scroll horizontal level halaman di 375, 768, dan 1280 px.
- Area sentuh ≥ 44×44 px. Teks isi 16px, teks terkecil 12px.
- Warna: dasar `#131a2f`, tepi `#0b1020`, navy `#182644`, indigo `#2c2a5b`, ungu `#2c234e` (hanya latar), kartu putih 6%, garis putih 12%, teks `#f3f3f4`, teks kedua `#a9b0c6`, tombol `#0f6ae0` (teks putih), biru terang `#5aa9ff`. Biru satu-satunya aksen. Tidak ada drop shadow.
- Font: Bricolage Grotesque (judul, nama), Inter (isi), di-host sendiri, WOFF2 subset Latin, `font-display: swap`.
- Gerak: hanya `transform` dan `opacity`. Durasi 100, 150, 200, atau 300 ms. Pengecualian tercatat: animasi pembuka hero 600–700 ms per lapis (total ±1,5 detik, sekali per muat). Ease-out masuk, ease-in keluar. Tanpa pantulan dan tanpa animasi berulang. Hover hanya di `@media (hover: hover)`. `prefers-reduced-motion: reduce` ditangani untuk semua gerak.
- Privasi: tanpa EXIF/GPS pada gambar hasil. Foto asli ada di folder `aset-asli/` yang masuk `.gitignore`. Email dirakit JavaScript. Link eksternal `rel="noopener noreferrer"`. Tanpa analytics atau skrip pihak ketiga.
- Git: cabang per Task (`feat/...`), PR ke `main`, tanpa commit langsung ke `main`, tanpa force-push. Format commit `tipe: deskripsi`. Pengecualian: commit pertama Task 0.
- Target rilis: Lighthouse mobile ≥ 90 untuk Performance, Accessibility, Best Practices, SEO.

## Review Focus

Lima kondisi yang tidak disebut spec tapi paling mungkin merusak pengalaman pengunjung. Tiap baris punya tes di Task yang disebut.

1. **Pengunjung memakai "kurangi gerakan":** semua konten tetap tampil (tidak ada yang tertinggal transparan atau bergeser). Tes: Task 7.
2. **JavaScript mati atau gagal dimuat:** nama, tagline, tombol, About, timeline, kartu project, dan kedua isi folder tetap terbaca; halaman tidak kosong. Tes: Task 2, 4, 7.
3. **Layar sangat sempit (320 px):** tidak ada scroll horizontal dan nama tidak terpotong. Tes: Task 1 dan 2.
4. **Data `[BELUM]` (thumbnail, link verifikasi, link Figma ChroniCare+):** tidak ada gambar atau link rusak. Tes: Task 4 dan 5.
5. **Membuka `/#about` atau tombol menu langsung ke section:** judul section tidak tertutup navbar yang menempel (kekurangan referensi). Tes: Task 3.

---

## File Structure

```
astro.config.mjs  playwright.config.ts  package.json  vercel.json  .gitignore
docs/                  BRIEF, CONTENT, IA, DESIGN, PLAN (.md)      CLAUDE.md (root)
aset-asli/             foto dan logo asli (TIDAK di git)
scripts/process-images.mjs     pemroses gambar (potong, ubah ukuran, buang metadata)
scripts/check-links.mjs        pemeriksa link
public/                cv.pdf, favicon.svg, og-image.png, robots.txt
src/assets/            hasil proses: hero-cutout, about, logos/*, thumbnails/*
src/styles/global.css          token warna, font, gerak, latar gradien
src/layouts/Base.astro         kerangka halaman, meta, skip link
src/components/        Nav, Hero, About, Timeline, Portfolio, FolderCard, ProjectCard, CertCard, Contact
src/scripts/           nav.ts, hero.ts, portfolio.ts, reveal.ts, email.ts
src/data/              timeline.ts, certificates.ts, skills.ts
src/content.config.ts  src/content/projects/*.md
src/pages/             index.astro, projects/[slug].astro, 404.astro
tests/                 helpers.ts + satu file .spec.ts per bagian
```

---

### Task 0: Fondasi repo, alat, dan deploy kosong

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `playwright.config.ts`, `.gitignore`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/styles/global.css`, `tests/helpers.ts`, `tests/smoke.spec.ts`
- Copy: lima dokumen ke `docs/`, `CLAUDE.md` ke root

**Interfaces:**
- Produces: `Base.astro` dengan props `{ title: string; description: string }`, slot isi, `<html lang="id">`, link "Lewati ke konten" ke `#main`.
- Produces: `tests/helpers.ts`: `export const VIEWPORTS: { name: string; width: number; height: number }[]` berisi 320×640 (nama `sempit`), 375×667, 768×1024, 1280×800; `export const ROUTES: string[]`; `export async function hasHorizontalOverflow(page: Page): Promise<boolean>` (`scrollWidth > clientWidth` pada `document.documentElement`).
- Produces: skrip npm `dev`, `build`, `preview`, `test` (Playwright menjalankan build lalu preview di `http://localhost:4321`).

- [ ] **Step 1: Prasyarat (Fakhri).** Komputer punya Node.js LTS dan Git (`node -v`, `git --version`). Buat folder kosong untuk proyek, hubungkan ke chat lewat "Add folder". Buat repo publik kosong di GitHub (akun Sovenable; nama disepakati saat ini) dan hubungkan akun Vercel ke GitHub.
- [ ] **Step 2:** Buat proyek Astro kosong (tanpa template contoh) dan pasang hanya paket di Tech Stack. Jalankan `npm run build`. Harapan: sukses tanpa peringatan.
- [ ] **Step 3:** Salin lima dokumen ke `docs/` dan `CLAUDE.md` ke root. Isi bagian "Perintah" di CLAUDE.md dengan skrip yang benar-benar ada.
- [ ] **Step 4: Tulis tes gagal** `tests/smoke.spec.ts`:
```ts
test('Home terbuka dengan <html lang="id">', ...)
test('title memuat "Muhammad Fakhri Nur"', ...)
test('link "Lewati ke konten" ada dan menuju #main', ...)
```
- [ ] **Step 5:** Jalankan `npm test -- tests/smoke.spec.ts`. Harapan: GAGAL (halaman belum ada).
- [ ] **Step 6:** Implementasikan `Base.astro` dan halaman Home kosong yang memakainya (title "Muhammad Fakhri Nur | UI/UX Designer"). Jalankan tes. Harapan: LULUS.
- [ ] **Step 7:** Tulis `.gitignore` berisi `node_modules`, `dist`, `.astro`, `.env`, `.env.*`, `test-results`, `playwright-report`, `aset-asli/`. Verifikasi: `git status` tidak menampilkan satupun dari itu.
- [ ] **Step 8:** Commit di cabang `feat/fondasi`, push, buka PR. Hubungkan repo ke Vercel. Buka URL pratinjau di HP.

**Selesai bila:** build bersih, tes lulus, halaman kosong terbuka di URL Vercel di HP lu.

---

### Task 1: Token desain, latar, dan navbar

**Files:**
- Modify: `src/styles/global.css`, `src/layouts/Base.astro`
- Create: `src/components/Nav.astro`, `src/scripts/nav.ts`
- Test: `tests/nav.spec.ts`, `tests/layout.spec.ts`

**Interfaces:**
- Consumes: `Base.astro`, `VIEWPORTS`, `hasHorizontalOverflow`.
- Produces: variabel CSS `--color-base`, `--color-edge`, `--color-navy`, `--color-glow-indigo`, `--color-glow-purple`, `--color-card`, `--color-line`, `--color-text`, `--color-text-2`, `--color-primary`, `--color-link`, `--dur-100/150/200/300`, `--ease-out`, `--ease-in`, `--nav-h` (tinggi navbar, dipakai `scroll-margin-top`).
- Produces: `export function initNav(): void` di `nav.ts`. Markup: `<header>` berisi `nav[aria-label="Utama"]`, tombol `#nav-toggle` (`aria-expanded`, `aria-controls="nav-panel"`), panel `#nav-panel`. Id section yang dituju: `#home`, `#about`, `#portfolio`, `#contact`.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('desktop 1280: Home, About, Portofolio, Contact, dan CV terlihat', ...)
test('mobile 375: burger terlihat di kanan atas, link desktop tersembunyi', ...)
test('burger membuka panel; Esc menutup; fokus kembali ke burger', ...)
test('semua kontrol navbar punya kotak ≥ 44×44 px', ...)
test('tidak ada overflow horizontal di semua VIEWPORTS (termasuk 320)', ...)
test('latar memakai gradien CSS, tanpa gambar latar', ...)  // background-image berisi "gradient", bukan "url("
```
- [ ] **Step 2:** `npm test -- tests/nav.spec.ts tests/layout.spec.ts`. Harapan: GAGAL.
- [ ] **Step 3: Implementasikan token dan latar** di `global.css` sesuai Global Constraints (gradien berlapis: indigo di belakang area foto, ungu di sudut kanan, navy di bawah, tepi digelapkan; `color-scheme: dark`; `@font-face` lewat Fontsource, hanya bobot yang dipakai).
- [ ] **Step 4: Implementasikan `Nav.astro` + `initNav()`.** Desktop: pil kaca berisi empat link + pil "CV" terpisah, menempel di atas, item aktif berisi `--color-primary`. Mobile: panel meluncur dari kanan 200 ms (`transform`), fokus terkunci di panel selama terbuka, Esc/X/ketukan link menutup, fokus kembali ke `#nav-toggle`. Tautan CV menuju `/cv.pdf`.
- [ ] **Step 5:** Jalankan tes. Harapan: LULUS. Lalu cek manual di 375, 768, 1280 dan di HP lewat pratinjau Vercel.
- [ ] **Step 6:** Commit `feat/nav-dan-token`, push, PR.

**Selesai bila:** semua tes lulus; Fakhri melihat latar gelap abstrak dan navbar (pil di desktop, burger di HP) dan menyetujuinya.

---

### Task 2: Hero berlapis

**Prasyarat (Fakhri):** letakkan foto asli (8.jpg) di `aset-asli/`. Potongan tanpa latar (cutout) dibuat dengan remove-background (konektor Canva tersedia) lalu dicek mata Fakhri.

**Files:**
- Create: `scripts/process-images.mjs`, `src/components/Hero.astro`, `src/scripts/hero.ts`, `src/assets/hero-cutout.webp`
- Modify: `src/pages/index.astro`
- Test: `tests/hero.spec.ts`, `tests/privacy.spec.ts`

**Interfaces:**
- Produces: `export async function processImage(input: string, output: string, opts: { width: number; format: 'webp' | 'avif' | 'png'; circle?: boolean; trim?: boolean }): Promise<void>`. Metadata (EXIF) tidak disalin ke hasil.
- Produces: `export function initHero(): void`. Lapisan ditandai `[data-layer="glow" | "name" | "photo" | "text"]` dengan kecepatan 0,3 / 0,6 / 1 / 1. Parallax mati di bawah 768 px. Animasi pembuka: lapis masuk berurutan, 600–700 ms per lapis. Kondisi awal tersembunyi **hanya** lewat kelas `js` pada `<html>` (dipasang skrip kecil di `<head>`), supaya tanpa JavaScript semuanya tampil. Dengan `prefers-reduced-motion: reduce`: langsung tampil di kondisi akhir.
- Produces: `tests/privacy.spec.ts` (dipakai semua Task berikutnya).

- [ ] **Step 1: Tulis tes gagal.**
```ts
// hero.spec.ts
test('1280×800: h1 "Muhammad Fakhri Nur", tagline, "Lihat Project", "Unduh CV" terlihat tanpa scroll', ...)
test('393×852: nama, tagline, dan kedua tombol terlihat tanpa scroll; urutan nama → tagline → foto → tombol', ...)
test('375×667: h1 dan tagline terlihat tanpa scroll', ...)
test('320×640: nama tidak terpotong (h1.scrollWidth <= clientWidth)', ...)
test('foto hero punya alt tidak kosong', ...)
test('chip status tidak ada', ...)
test('JS mati: h1, tagline, dan tombol tetap terlihat', ...)  // context javaScriptEnabled: false
test('"Lihat Project" menuju #portfolio', ...)
// privacy.spec.ts
test('tidak ada string terlarang di dist/**/*.html', ...)  // daftar dari Global Constraints
test('tidak ada gambar di dist yang memuat EXIF', ...)  // sharp(file).metadata() → exif undefined
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Implementasikan `processImage`** dengan sharp (ubah ukuran ke `width`, potong tepi kosong bila `trim`, topeng bulat bila `circle`, tulis `format`). Proses `aset-asli/` ke `src/assets/hero-cutout.webp`.
- [ ] **Step 4: Implementasikan `Hero.astro`** sesuai DESIGN.md: desktop teks kiri + foto kanan keluar dari tepi bawah, nama masuk ke belakang kepala; mobile ditumpuk (nama, tagline, foto, dua tombol sama lebar). Teks hanya dari CONTENT.md.
- [ ] **Step 5: Implementasikan `initHero()`** dengan GSAP + ScrollTrigger sesuai Interfaces.
- [ ] **Step 6:** Jalankan semua tes. Harapan: LULUS. Cek manual di 375, 768, 1280 dan HP.
- [ ] **Step 7:** Commit `feat/hero`, push, PR.

**Selesai bila:** tes lulus; Fakhri melihat hero dan animasi pembukanya di laptop dan HP, dan menyetujui.

---

### Task 3: About, timeline, dan strip skill

**Prasyarat (Fakhri):** `16-cutout.png` (16.jpg tanpa latar, PNG transparan) di `aset-asli/`; enam logo (HMIF.jpg, IKM.png, ITERA.png, KM_itera.jpg, MORATELINDO.jpg, SMA_4.jpg) di `aset-asli/logos/`.

**Files:**
- Create: `src/components/About.astro`, `src/components/Timeline.astro`, `src/data/timeline.ts`, `src/data/skills.ts`, `src/assets/about.webp`, `src/assets/logos/*.webp`
- Modify: `src/pages/index.astro`
- Test: `tests/timeline.spec.ts`

**Interfaces:**
- Produces: `export type TimelineItem = { id: string; group: 'pendidikan' | 'magang' | 'organisasi'; title: string; subtitle: string; fullName?: string; period: string; tag?: string; logo: ImageMetadata; logoAlt: string; details?: string[] }`; `export const education: TimelineItem[]`; `export const experience: TimelineItem[]` (urut sesuai CONTENT.md).
- Produces: id section `#about`, dengan `scroll-margin-top: var(--nav-h)`.
- Item pengalaman memakai `<details><summary>` bawaan HTML (tanpa JavaScript), tertutup secara default. Kolom kanan: tinggi tetap + scroll sendiri di ≥768 px (`tabindex="0"`, `aria-label`, pudar tepi), ditumpuk tanpa scroll dalam di bawah 768 px.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('Pendidikan: ITERA "2022–2026" lalu SMA Negeri 4 Bukittinggi "2019–2022"', ...)
test('Pengalaman: grup MAGANG (Moratelindo) lalu ORGANISASI (KM ITERA, IKM, HMIF)', ...)
test('judul item = nama tempat; subjudul "Intern, Divisi Development" untuk Moratelindo', ...)
test('tahun KM ITERA tertulis "2025–2026"; nomor lingkaran berurutan 1, 2, 3 per grup', ...)
test('item pengalaman tertutup default; klik membuka detail; klik lagi menutup', ...)
test('detail IKM memuat 9 butir dan nama lengkap "Ikatan Keluarga Minangkabau"', ...)
test('tidak ada string "PHP", "MySQL", "Pengembangan Web"', ...)
test('/#about: judul About tidak tertutup navbar (top judul ≥ bawah navbar)', ...)  // Review Focus 5
test('1280: kolom kanan punya scroll sendiri; 375: kolom ditumpuk tanpa scroll dalam', ...)
test('semua logo punya alt dan naturalWidth > 0', ...)
test('tag "UI/UX" pada KM ITERA ada dan tidak melebihi lebar kolom di 768 dan 1280', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Proses gambar:** `about.webp` dari `16-cutout.png` (`trim: true`, WebP beralfa); logo ke `src/assets/logos/` (HMIF dan IKM `circle: true`; ITERA, KM ITERA, SMAN 4 `trim: true`; semua ukuran ≥ 96 px untuk tampil 48 px).
- [ ] **Step 3b:** Tulis `timeline.ts` dan `skills.ts` dari CONTENT.md, kata demi kata.
- [ ] **Step 4: Implementasikan `About.astro` + `Timeline.astro`** sesuai DESIGN.md (logo di bingkai putih 40–48 px, judul nama tempat, jabatan di bawahnya, lencana tahun, tag di samping tahun bila muat, garis biru pada item terbuka).
- [ ] **Step 5:** Jalankan tes. Harapan: LULUS. Cek manual 375/768/1280 dan HP.
- [ ] **Step 6:** Commit `feat/about-timeline`, push, PR.

**Selesai bila:** tes lulus; Fakhri membaca semua teks timeline dan memastikan cocok dengan CV dan kenyataan.

---

### Task 4: Portofolio: folder dan carousel

**Prasyarat (Fakhri):** thumbnail project belum ada. Sampai ada, kartu memakai blok netral (bukan gambar rusak).

**Files:**
- Create: `src/components/Portfolio.astro`, `FolderCard.astro`, `ProjectCard.astro`, `CertCard.astro`, `src/scripts/portfolio.ts`, `src/data/certificates.ts`, `src/content.config.ts`, `src/content/projects/{lacak-mart,km-itera,chronicare}.md` (data awal dari CONTENT.md)
- Test: `tests/portfolio.spec.ts`

**Interfaces:**
- Produces: `export type Certificate = { id: string; name: string; issuer: string; progress: { done: number; total: number } | 'selesai'; year?: string; verifyUrl?: string }`; `export const certificates: Certificate[]` (4 item sesuai CONTENT.md).
- Produces: skema koleksi `projects`: `{ title: string; summary: string; problem?: string; role: string; duration?: string; tools: string[]; team: 'individu' | 'tim'; order: number; thumbnail?: ImageMetadata; links?: { label: string; url: string }[]; result?: string }`.
- Produces: `export function initPortfolio(): void`. Folder = `<button aria-pressed>` di dalam grup berlabel. Tanpa kelas `js`, kedua isi (Projects dan Certificates) tampil bertumpuk. Dengan JS: Projects terbuka sejak awal; klik Certificates mengganti isi dengan fade 200 ms; tinggi area carousel dikunci (`--carousel-h`). Kipas folder (kartu naik dan menyebar, 300 ms) hanya di `@media (hover: hover)`; di layar sentuh kartu mengintip sejak awal; dimatikan di "kurangi gerakan". Id section `#portfolio`.
- Kartu project menuju `/projects/{slug}/`. Tombol "Verifikasi" hanya dirender bila `verifyUrl` ada.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('Projects terbuka sejak awal: 3 kartu terlihat tanpa klik', ...)
test('klik Certificates: isi berganti, aria-pressed bertukar, tinggi area carousel tidak berubah (selisih 0 px)', ...)
test('Enter dan Spasi pada folder yang difokus mengganti isi (keyboard saja)', ...)
test('JS mati: kartu project dan kartu sertifikat sama-sama tampil', ...)
test('tidak ada <a href=""> atau href="#" dan tidak ada gambar dengan naturalWidth = 0', ...)  // Review Focus 4
test('kartu sertifikat tanpa verifyUrl tidak punya tombol "Verifikasi"', ...)
test('Google UX: "6 dari 8 kursus"; Figma Pro: "2 dari 4"', ...)
test('kartu project menuju /projects/<slug>/', ...)
test('375: carousel bisa digeser horizontal di dalam wilayahnya; halaman tidak overflow', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Implementasikan skema koleksi dan tiga file project** dari CONTENT.md (hanya field yang ada datanya).
- [ ] **Step 4: Implementasikan komponen dan `initPortfolio()`** sesuai Interfaces dan DESIGN.md (folder bertelinga, panel depan kaca ringan berisi angka dan nama).
- [ ] **Step 5:** Jalankan tes. Harapan: LULUS. Cek manual: hover di laptop, ketukan di HP.
- [ ] **Step 6:** Commit `feat/portofolio`, push, PR.

**Selesai bila:** tes lulus; Fakhri mencoba hover dan klik di laptop dan ketukan di HP, dan menyetujui.

---

### Task 5: Halaman detail project dan 404

**Prasyarat (Fakhri):** gambar proses (3–4 per project) menyusul; halaman harus rapi tanpanya.

**Files:**
- Create: `src/pages/projects/[slug].astro`, `src/pages/404.astro`
- Modify: `src/content/projects/*.md` (isi lengkap: masalah, proses, hasil)
- Test: `tests/details.spec.ts`

**Interfaces:**
- Consumes: koleksi `projects` (skema Task 4).
- Produces: rute `/projects/lacak-mart/`, `/projects/km-itera/`, `/projects/chronicare/`; tombol kembali menuju `/#portfolio`; navigasi sebelumnya/berikutnya berdasar `order`.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('tiga rute detail membalas 200 dan punya tepat satu h1 = judul project', ...)
test('tombol "Kembali ke Portofolio" menuju /#portfolio', ...)
test('Lacak Mart menampilkan link Lo-Fi dan Hi-Fi dengan rel="noopener noreferrer"', ...)
test('ChroniCare+ tidak menampilkan link Figma (belum ada), dan tidak ada link kosong', ...)  // Review Focus 4
test('project pertama tanpa "sebelumnya"; project terakhir tanpa "berikutnya"', ...)
test('tidak ada overflow horizontal di tiga rute pada semua VIEWPORTS', ...)
test('/rute-ngawur memunculkan 404 dengan tombol ke Home', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Lengkapi isi tiga project** dari CONTENT.md (Lacak Mart: proses dan perbaikan; KM ITERA: bagian yang dikerjakan; ChroniCare+: hasil usability test). Tidak menambah klaim.
- [ ] **Step 4: Implementasikan halaman detail dan 404** sesuai DESIGN.md (judul, ringkasan, meta, masalah, proses, hasil, link prototype, prev/next). Bagian tanpa data tidak dirender.
- [ ] **Step 5:** Jalankan tes. Harapan: LULUS. Cek manual.
- [ ] **Step 6:** Commit `feat/detail-project`, push, PR.

**Selesai bila:** tes lulus; Fakhri membaca tiga halaman detail dan menyetujui isi dan urutannya.

---

### Task 6: Contact dan CV

**Prasyarat (Fakhri):** file CV asli Siap Kerja di `aset-asli/`.

**Files:**
- Create: `src/components/Contact.astro`, `src/scripts/email.ts`, `public/cv.pdf`
- Modify: `src/pages/index.astro`
- Test: `tests/contact.spec.ts`, `tests/email.spec.ts`

**Interfaces:**
- Produces: `export function assembleEmail(user: string, domain: string): string` (mengembalikan `${user}@${domain}`) dan `export function initEmail(): void` yang mengisi `href="mailto:..."` dan teks pada elemen `[data-email]` dari atribut `data-u` dan `data-d`. Di HTML statis alamat tidak pernah utuh. Id section `#contact`.
- Tanpa JavaScript: teks cadangan yang mengarahkan ke LinkedIn.

- [ ] **Step 1: Tulis tes gagal.**
```ts
// email.spec.ts
test('assembleEmail("a", "b.com") === "a@b.com"', ...)
// contact.spec.ts
test('HTML statis tidak memuat "fakhrinur16@gmail.com" utuh', ...)
test('setelah JS jalan, ada link mailto: ke fakhrinur16@gmail.com', ...)
test('JS mati: pesan cadangan dan link LinkedIn tetap ada', ...)
test('LinkedIn menuju https://www.linkedin.com/in/m-fakhri-nur/ dengan rel="noopener noreferrer"', ...)
test('/cv.pdf membalas 200 dengan content-type application/pdf; tombol "Unduh CV" menuju /cv.pdf', ...)
test('tidak ada nomor HP dan tidak ada formulir di section Contact', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Buat `public/cv.pdf`** dari CV asli: nomor HP dihapus, rentang tanggal sertifikasi diganti "November 2026". Jika PDF tidak bisa diedit dengan bersih, buat ulang dari teks yang sama dan minta persetujuan Fakhri.
- [ ] **Step 4:** Verifikasi PDF: `pdftotext public/cv.pdf -` lalu cari nomor HP dan "2060". Harapan: tidak ada hasil. Fakhri membuka PDF dan memeriksa tampilannya.
- [ ] **Step 5: Implementasikan `Contact.astro` dan `email.ts`.**
- [ ] **Step 6:** Jalankan tes. Harapan: LULUS.
- [ ] **Step 7:** Commit `feat/contact-cv`, push, PR.

**Selesai bila:** tes lulus; Fakhri melihat email muncul di browser; `privacy.spec.ts` tetap lulus.

---

### Task 7: Reveal scroll, menu aktif, dan audit gerak

**Files:**
- Create: `src/scripts/reveal.ts`
- Modify: `src/scripts/nav.ts`, komponen yang diberi `[data-reveal]`
- Test: `tests/motion.spec.ts`

**Interfaces:**
- Produces: `export function initReveal(): void` (geser naik tipis plus fade, 300 ms, sekali saja, elemen `[data-reveal]`); `export function initNavActive(): void` di `nav.ts` yang memberi `aria-current="true"` pada link menu section yang sedang terlihat.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('kurangi gerakan: semua [data-reveal] dan lapisan hero opacity 1 dan tanpa transform', ...)  // Review Focus 1
test('JS mati: semua elemen [data-reveal] tetap terlihat', ...)  // Review Focus 2
test('tidak ada elemen dengan transition-property berisi all, height, width, margin, padding, top, left', ...)
test('scroll ke #portfolio: link "Portofolio" punya aria-current="true"', ...)
test('tidak ada animasi CSS dengan iteration-count infinite', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Implementasikan `initReveal()` dan `initNavActive()`.** Kondisi awal tersembunyi hanya lewat kelas `js` dan hanya bila tidak ada `prefers-reduced-motion: reduce`.
- [ ] **Step 4:** Telusuri semua gerak di Task 1–6 dan perbaiki yang melanggar Global Constraints. (Scroll halus dan titik berhenti menu sudah dikerjakan di `fix/scroll-navigasi`, tes di `tests/scroll.spec.ts`.)
- [ ] **Step 5:** Jalankan semua tes. Harapan: LULUS.
- [ ] **Step 6:** Commit `feat/gerak`, push, PR.

**Selesai bila:** tes lulus; Fakhri menyalakan "kurangi gerakan" di perangkatnya dan semuanya tetap terbaca.

---

### Task 8: Keamanan, SEO, dan performa

**Prasyarat (Fakhri):** nama URL publik disepakati (mis. `nama.vercel.app`); gambar pratinjau tautan 1200×630 (`og-image.png`) dibuat bersama.

**Files:**
- Create: `vercel.json`, `public/robots.txt`, `public/favicon.svg`, `public/og-image.png`
- Modify: `astro.config.mjs` (isi `site`), `src/layouts/Base.astro`
- Test: `tests/seo.spec.ts`

**Interfaces:**
- Produces: meta di `Base.astro`: `description` (50–160 karakter), `og:title`, `og:description`, `og:image`, `og:type=website`, `link[rel=canonical]`, `theme-color` `#131a2f`.
- Produces: `vercel.json` memasang header `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (kamera, mikrofon, geolokasi dimatikan), `X-Frame-Options: DENY`.

- [ ] **Step 1: Tulis tes gagal.**
```ts
test('title ≤ 60 karakter dan description 50–160 karakter', ...)
test('og:image membalas 200; canonical menunjuk URL publik', ...)
test('robots.txt dan favicon membalas 200', ...)
test('semua halaman punya tepat satu h1 dan urutan heading tidak lompat', ...)
```
- [ ] **Step 2:** Jalankan tes. Harapan: GAGAL.
- [ ] **Step 3: Implementasikan meta, favicon, robots, dan `vercel.json`.**
- [ ] **Step 4:** Jalankan tes. Harapan: LULUS.
- [ ] **Step 5:** Setelah pratinjau Vercel terbit: `curl -I <url>` dan konfirmasi keempat header ada.
- [ ] **Step 6:** `npm audit --omit=dev`. Harapan: nol temuan high/critical. Hapus paket yang tidak terpakai.
- [ ] **Step 7:** Jalankan `npx lighthouse <url-pratinjau> --form-factor=mobile` untuk Home dan satu halaman detail. Harapan: empat kategori ≥ 90. Bila di bawah 90, perbaiki penyebab terbesar (biasanya gambar, font, atau skrip) lalu ulangi.
- [ ] **Step 8:** Commit `feat/keamanan-seo-performa`, push, PR.

**Selesai bila:** tes lulus, header terkonfirmasi, audit bersih, dan skor Lighthouse mobile ≥ 90 ditunjukkan ke Fakhri.

---

### Task 9: QA akhir dan publikasi

**Files:**
- Create: `scripts/check-links.mjs`, `tests/content.spec.ts`
- Modify: dokumen di `docs/` bila ada koreksi (dengan izin Fakhri)

**Interfaces:**
- Produces: `export async function checkLinks(urls: string[]): Promise<{ url: string; status: number }[]>`.

- [ ] **Step 1: Tulis tes isi.**
```ts
test('tagline, kalimat pertama About, 4 judul pengalaman, 4 nama sertifikat, 3 judul project sama persis dengan CONTENT.md', ...)
test('tidak ada teks "[BELUM]", "TODO", atau "undefined" di halaman', ...)
```
- [ ] **Step 2:** Jalankan seluruh tes di tiga lebar plus 320. Harapan: LULUS.
- [ ] **Step 3: Cek link.** Kumpulkan semua link keluar dari hasil build, jalankan `checkLinks`. Harapan: tidak ada status ≥ 400 (link verifikasi sertifikat dan Figma dicek manual bila situs menolak bot).
- [ ] **Step 4: Cek keyboard.** Tab melewati navbar, burger, folder, item timeline, tombol, Contact. Fokus selalu terlihat, tidak ada jebakan fokus.
- [ ] **Step 5: Cek perangkat nyata.** Fakhri membuka pratinjau di HP-nya (dan satu browser lain bila ada), lalu menjalankan skenario: buka Home, "Lihat Project", buka satu detail, kembali, buka menu burger, unduh CV.
- [ ] **Step 6: Bandingkan teks tiap bagian dengan CONTENT.md dan CV/LinkedIn** (Fakhri memeriksa).
- [ ] **Step 7:** Gabungkan semua PR ke `main`. Vercel menerbitkan produksi. Ulang cek Lighthouse pada URL produksi.
- [ ] **Step 8: Tautkan** URL ke LinkedIn dan MagangHub (Fakhri). Perbarui `docs/` dengan status akhir.

**Selesai bila:** semua kriteria di CLAUDE.md bagian 9 terpenuhi di URL produksi dan Fakhri menyatakan siap dibagikan.

---

## Setelah rilis (tugas Fakhri, dari CONTENT.md)

Rapikan Figma Community dan GitHub (README profil, pin repo ini, jadikan repo kosong private), buat CV ATS baru dan timpa `cv.pdf`, tambahkan Figma dan GitHub ke Contact, tambahkan project ke-4 (website ini, dengan pengakuan jujur bahwa kode dibantu AI), dan lengkapi thumbnail, gambar proses, link ChroniCare+, dan link verifikasi sertifikat.
