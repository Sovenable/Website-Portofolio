# IA — Arsitektur Informasi Portofolio Website Fakhri

Disetujui Fakhri 30 Nov 2026, diperbarui 30 Nov 2026 setelah keputusan di DESIGN.md. Mengacu ke BRIEF.md (tujuan) dan CONTENT.md (isi). Detail tampilan ada di DESIGN.md.

## Peta halaman
```
/                          satu halaman panjang, nav menggulung ke tiap bagian
 ├─ #home       Hero
 ├─ #about      Teks About + foto · timeline Pendidikan | Pengalaman · strip Skill & Tools
 ├─ #portfolio  Folder Projects dan Certificates → carousel di bawah folder
 └─ #contact    Email · LinkedIn · tombol CV · Figma Community · GitHub

/projects/lacak-mart       halaman detail (case study)
/projects/km-itera
/projects/chronicare
404                        halaman tidak ditemukan, ada tombol kembali ke beranda
```
Nav: Beranda · Tentang · Portofolio · Kontak, plus tombol CV. Di desktop CV tetap di navbar (supaya terlihat saat scroll); di mobile CV ada di panel burger dan di tombol hero.

## Perjalanan recruiter
Hero → "Lihat Project" → folder Projects (sudah terbuka) → kartu → halaman detail → link prototype → project berikutnya → Contact.

## Isi tiap bagian
### Home (hero)
Urutan elemen dari atas ke bawah: nama → tagline → dua tombol. (Chip status dihapus oleh Fakhri, 30 Nov 2026.)
- Nama: Muhammad Fakhri Nur
- Tagline: "Lulusan Teknik Informatika ITERA yang berfokus pada UI/UX design."
- Tombol utama (berwarna penuh): "Lihat Project". Tombol kedua (garis tepi): "Unduh CV".
- Foto: topi toga (8.jpg) dipotong dari latar putih, di sisi kanan pada desktop dengan nama besar di belakang kepala; di mobile ditumpuk: nama, tagline, foto, tombol. Rincian lapisan dan gerak ada di DESIGN.md.

### About
- Teks About final + foto close-up (16.jpg)
- Timeline dua kolom:
  - Kiri: Pendidikan (2 item, tidak perlu scroll)
  - Kanan: Pengalaman, grup Magang lalu Organisasi, scroll sendiri bila melebihi tinggi, tiap item tertutup default dan bisa dibuka untuk detail
  - Di HP kedua kolom ditumpuk dan memakai scroll halaman biasa (tidak ada scroll di dalam scroll)
- Strip Skill & Tools di bawah timeline

### Portfolio
- Dua kartu folder: Projects (3) dan Certificates (4 kartu program). Tidak ada folder Awards.
- Folder Projects terbuka sejak awal; carousel muncul di bawah folder, di halaman yang sama (bukan pop-up). Klik Certificates mengganti isinya.
- Kartu project: thumbnail, satu kalimat masalah, peran, tombol "Lihat detail" ke halaman detail. Info inti terlihat tanpa klik lagi.
- Kartu sertifikat: nama program, penerbit, progres, tahun, tombol "Verifikasi". Tidak punya halaman sendiri.

### Contact
Email (dirakit lewat JavaScript), LinkedIn, tombol CV, lalu tautan Figma Community dan GitHub. Tanpa form, tanpa nomor HP, tanpa alamat.

### Halaman detail project (case study)
Judul · ringkasan 1 kalimat · meta (peran, durasi, tools, individu/tim) · masalah · proses (langkah + gambar) · hasil · link prototype · navigasi project sebelumnya/berikutnya · tombol kembali ke Portfolio.
Versi pertama: ringkasan + 3 sampai 4 gambar + link prototype; dilengkapi kemudian (target 4 sampai 6 gambar per project).

## Aturan turunan dari BRIEF
- Hero punya tombol langsung ke project.
- Item terpenting di timeline ditaruh paling atas.
- Animasi hanya hiasan: informasi tidak boleh baru muncul saat animasi jalan.
- Nama, role, tombol CV, dan kontak terlihat tanpa scroll atau hover.

## Sudah diputuskan (sebelumnya "belum diputuskan")
- Arah visual hero: hibrida (nama besar di belakang, foto cutout di depan) → DESIGN.md
- Tombol CV di nav: dipertahankan di desktop, ada di panel burger di mobile → DESIGN.md

## Masih terbuka
- Gambar proses tiap project → dikumpulkan Fakhri belakangan
