---
title: Situs Belanja Gaming Gear
summary: Situs belanja gaming gear untuk HP dan laptop, dengan halaman khusus buat membandingkan spek.
status: Sedang dikerjakan
tag:
  - UI/UX Design
  - UX Research
role: UI/UX designer (individu)
duration: Mulai 4 Desember 2026
tools:
  - Figma
  - Google Form
team: individu
order: 4
thumbnail: ../../assets/projects/gaming-gear/thumb.webp
ringkasan:
  masalah: Spek dan harga gear di marketplace mirip-mirip, barangnya tidak bisa dicoba dulu, dan ulasannya belum tentu bisa dipercaya.
  solusi: Halaman Bandingin yang menaruh spek berdampingan, ulasan yang jelas siapa pemakainya, dan status pesanan yang gampang dicek.
  hasil: Riset, wireframe, dan prototype lo-fi untuk HP dan laptop sudah jadi. Berikutnya usability testing, lalu desain hi-fi.
---

## Riset

Saya menyebar form online ke teman dan komunitas game. Isinya cerita pembelian gear terakhir mereka, perangkat yang dipakai di tiap tahap, dan perasaannya waktu itu. Yang mengisi 6 orang, usia 18 sampai 27 tahun, dan 5 di antaranya pernah membeli gear. Jumlahnya kecil, jadi saya membacanya sebagai pola, bukan angka yang mewakili semua gamer.

Checkout dan cek pengiriman hampir selalu di HP (4 dari 5 orang). Kalau membandingkan produk, pemakaian HP dan laptop terbagi rata. Jadi situsnya harus enak dipakai di dua-duanya.

Yang bikin mereka repot:

- Sulit membandingkan. Produk di kisaran harga yang sama speknya mirip, dan 4 dari 5 orang ingin bisa melihatnya berdampingan.
- Tidak bisa mencoba dulu. Bobot mouse atau suara headset cuma bisa dikira-kira dari ulasan, padahal 3 orang ragu dengan ulasannya.
- Cemas menunggu paket. Dua orang paling kesal di tahap ini karena takut barangnya rusak di jalan dan pelacakannya kurang jelas.
- Garansi dan retur ribet. Ini pernah dirasakan 4 dari 5 orang, ditambah ragu barangnya asli atau KW.

## Persona dan journey map

Raka, 20 tahun, mahasiswa. Semua tahap belanjanya di HP dengan budget Rp150–350 ribu. Dia butuh cara cepat membandingkan produk yang mirip dan kepastian kapan barangnya sampai.

Dimas, 24 tahun, karyawan atau freelancer. Budgetnya Rp500–800 ribu, membandingkan di laptop lalu membayar di HP. Dia takut salah beli, jadi yang dicarinya spek detail, label original, garansi resmi, dan ulasan dari pemakai yang mirip dengannya.

Di form, tiap tahap belanja dinilai dari 1 (kesal) sampai 5 (puas):

| Tahap | Rata-rata perasaan |
| --- | --- |
| Mencari produk | 3,2 |
| Membandingkan | 3,4 |
| Checkout dan bayar | 3,2 |
| Menunggu paket | 3,2 |
| Setelah dipakai | 4,8 |

Rata-ratanya kelihatan datar. Tapi kalau dilihat per orang, titik terendahnya selalu ada di tahap membandingkan atau menunggu paket. Dua tahap itu jadi fokus utama saya.

## Sketsa halaman Bandingin

Untuk halaman ini saya membuat delapan sketsa cepat versi HP. Yang saya pakai gabungan dari beberapa ide: laci untuk memilih produk, tabel spek berdampingan, tanda di spek yang lebih unggul, dan ulasan tiap produk di bawahnya.

![Delapan sketsa Crazy Eights di kertas untuk halaman Bandingin versi HP](../../assets/projects/gaming-gear/01-crazy-eights.webp)

*Crazy Eights untuk halaman Bandingin.*

Setelah itu saya menggambar wireframe kertas versi HP untuk tujuh halaman utama. Versi laptopnya langsung digital.

## Wireframe lo-fi

Semuanya masih abu-abu supaya saya fokus ke susunan dan alur dulu. Harga dan fotonya juga belum diisi.

Dari halaman detail, tombol Bandingin membuka daftar produk dengan barang tadi sudah terpilih. Di HP maksimal 3 produk.

![Layar Pilih produk di HP dengan dua mouse terpilih di laci bawah](../../assets/projects/gaming-gear/02-pilih-produk.webp) ![Layar Bandingin di HP: spek dua mouse berdampingan, yang lebih unggul diberi tanda centang](../../assets/projects/gaming-gear/03-bandingin.webp)

*Memilih produk (kiri), lalu membandingkan speknya (kanan).*

Layar laptop lebih lega, jadi muat sampai 4 produk sekaligus.

![Halaman Bandingin versi laptop dengan tiga mouse dan satu tempat kosong untuk menambah produk](../../assets/projects/gaming-gear/04-bandingin-laptop.webp)

*Halaman Bandingin di laptop.*

Untuk keraguan soal ulasan, tiap ulasan saya beri keterangan genre game, ukuran tangan, dan lama pakai. Pembeli bisa menyaring yang mirip dengannya. Label original, garansi, dan estimasi tiba ada di halaman yang sama. Setelah membayar, status pesanannya bertahap dari dibayar sampai tiba.

![Bagian bawah halaman detail produk di HP: label original dan garansi, spesifikasi, dan ulasan dengan keterangan pemakai](../../assets/projects/gaming-gear/05-ulasan-detail.webp) ![Layar Lacak pesanan di HP dengan peta dan status dibayar, dikemas, dikirim, sampai](../../assets/projects/gaming-gear/06-lacak-pesanan.webp)

*Ulasan dengan keterangan pemakainya (kiri) dan pelacakan pesanan (kanan).*

## Berikutnya

Layar-layar tadi sudah tersambung jadi prototype lo-fi, versi HP dan versi laptop. Tahap berikutnya mengetesnya lewat Maze ke orang yang berbeda dari pengisi form. Hasil tesnya jadi bahan desain hi-fi untuk tiap perangkat, lalu yang hi-fi saya tes sekali lagi.
