---
title: Strong Fit Gym
summary: Web admin untuk gym di Lampung yang tersambung ke alat sidik jari. Ini tugas akhir saya di Teknik Informatika ITERA.
tag: Web Development
role: Riset, desain, dan kode web
duration: September 2025 – 2026
tools:
  - React
  - Node.js
  - Firebase
  - Figma
team: individu
context: Tugas akhir di ITERA, dengan Strong Fit Gym Lampung sebagai tempat studi kasusnya.
order: 6
thumbnail: ../../assets/projects/strongfit-gym/thumb.webp
ringkasan:
  masalah: Presensi member ditulis sendiri di buku. Masa aktifnya dicatat di kartu dan buku lain, dan isinya sering tidak sama.
  peran: Semuanya saya kerjakan sendiri, mulai dari wawancara, wireframe, kode web, sampai sambungan ke alat sidik jari.
  hasil: Member cukup tap jari, lalu jam datang dan status membership-nya muncul di layar admin. Semua tes fungsinya lolos.
---

## Buku presensi dan kartu yang tidak cocok

Pada 19 September 2025 saya mewawancarai pemilik gym dan dua adminnya, lalu melihat langsung cara mereka bekerja. Presensinya cuma tulis nama di buku, jadi admin tidak bisa memastikan orangnya benar. Ada celah orang lain memakai nama member.

Masa aktif member malah dicatat dua kali: di kartu yang dibawa member dan di buku yang disimpan gym. Kalau salah satunya lupa diisi, datanya langsung beda. Admin biasanya baru tahu membership seseorang sudah habis saat orangnya mau memperpanjang.

## Wireframe dulu, baru kode

Sebelum menulis kode, saya menggambar wireframe-nya di Figma dan membawanya ke pemilik serta admin gym. Setelah mereka setuju dengan alurnya, webnya baru saya buat.

Begitu masuk, admin langsung melihat dashboard. Isinya jumlah member aktif, berapa yang hampir habis, dan siapa saja yang baru datang.

![Dashboard admin: jumlah member aktif, yang habis dalam 7 hari, check-in hari ini, lalu tabel check-in terbaru dengan status tiap orang](../../assets/projects/strongfit-gym/thumb.webp)

*Dashboard. Gambar ini dibuat ulang mengikuti tampilan aslinya, dengan nama dan angka karangan.*

Warna statusnya ikut berubah. Hijau untuk yang aktif, kuning kalau tinggal 7 hari, oranye kalau tinggal 3 hari, dan merah kalau sudah habis. Jadi admin bisa mengingatkan member sebelum masa aktifnya lewat.

![Halaman daftar member: ringkasan jumlah, pilihan status, kotak cari nama, dan tabel tanggal habis](../../assets/projects/strongfit-gym/daftar-member.webp)

*Daftar member, juga dengan data karangan.*

## Dari jari ke layar

Bagian yang paling beda dari web biasa ada di alat sidik jarinya. Alat itu (ZKTeco K20 Pro) cuma bisa diajak bicara lewat jaringan lokal gym, sedangkan webnya ada di internet. Saya membuat satu program penghubung yang jalan di jaringan gym. Urutannya begini:

1. Member menempelkan jari di alat.
2. Program penghubung mengecek alat tiap 15 detik dan mengambil data yang baru.
3. ID sidik jari dicocokkan dengan data member. Kalau orang yang sama tap dua kali di hari itu, yang kedua dilewati.
4. Status membership dihitung, lalu disimpan ke database.
5. Dashboard admin berubah sendiri, tanpa dimuat ulang.

Perpanjangan juga lewat web ini. Uangnya tetap dibayar di gym secara tunai, QRIS, atau transfer, lalu admin mencatat transaksinya. Tanggal habisnya dihitung otomatis, dan sisa hari member yang memperpanjang lebih awal tidak hangus.

## Yang berubah buat admin

| Pekerjaan | Sebelumnya | Dengan web ini |
| --- | --- | --- |
| Presensi | Member menulis sendiri di buku | Tap sidik jari |
| Cek masa aktif | Lihat kartu member | Muncul di dashboard saat member tap |
| Perpanjangan | Cari di buku, lalu cap kartu | Cari nama, catat transaksi, status ikut berubah |

## Hasil pengujian

Alat dan sidik jarinya asli dan dicoba di gym, tapi identitas member yang dipakai selama tes cuma data contoh. Semua skenario fungsi lolos, begitu juga 13 kasus isian benar dan salah yang saya jalankan dengan Cypress.

Skor Lighthouse performance ada di 92–94 untuk enam halaman yang diukur di komputer lokal. Di tes beban dengan maksimal 10 pengguna tiruan, 817 permintaan berhasil semua.

Dua admin gym mencoba webnya bersama-sama selama kurang lebih satu jam, lalu mengisi kuesioner UEQ-S. Nilainya 6,31 dari 7. Pernyataan bahwa webnya mendukung pekerjaan mereka dapat nilai penuh, sedangkan soal kebaruan paling rendah (5,50). Anggap ini kesan pertama saja, karena respondennya baru dua orang dan mereka mengisinya bareng. Salah satu dari mereka juga minta ditambah fitur keuangan.

## Yang belum

Selama penelitian, program penghubungnya masih jalan dari laptop saya. Laptopnya harus menyala dan tersambung internet supaya presensi masuk. Kalau dilanjutkan, program itu perlu dipindah ke komputer yang selalu menyala di gym, dan presensi sebaiknya tetap tersimpan saat internet putus.

Webnya juga baru dicoba di satu gym dengan satu alat.
