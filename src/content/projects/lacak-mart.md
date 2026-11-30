---
title: Lacak Mart
summary: Aplikasi seluler toko bahan makanan lokal untuk cek stok dari rumah dan mencari letak barang di toko.
problem: Dari wawancara 7 pengguna, keluhan utama adalah stok habis dan sulit menemukan letak barang. Asumsi awal soal belanja online ternyata keliru.
context: Project kursus Google UX Design.
role: UI/UX designer (individu)
duration: 5 Okt – 6 Nov 2026
tools:
  - Figma
team: individu
order: 1
thumbnail: ../../assets/projects/lacak-mart/thumb.webp
links:
  - label: Buka prototype lo-fi
    url: "https://www.figma.com/proto/0sbfpcoMPDdAqcQl3FTT1b/Portofolio-Project-1?node-id=66-2&p=f&t=3DyBmhBhg9FD7AZu-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=66%3A2"
  - label: Buka prototype hi-fi
    url: "https://www.figma.com/proto/0sbfpcoMPDdAqcQl3FTT1b/Portofolio-Project-1?node-id=232-129&p=f&t=Z5UGwTGOmjBTEa9r-1&scaling=min-zoom&content-scaling=fixed&page-id=228%3A56&starting-point-node-id=232%3A129"
---

## Peran dan tujuan

Saya mengerjakan Lacak Mart sendirian, dari riset pengguna sampai mockup. Wireframe, prototype, dan usability testing juga saya pegang.

Tujuannya dua. Aplikasi bisa mengecek stok secara real-time, dan di dalam toko ada peta rak yang menuntun pengguna ke barangnya.

## Memahami pengguna

Saya mewawancarai 7 orang dengan profesi dan usia berbeda, memakai wawancara semi-terstruktur. Asumsi saya waktu itu: orang ingin belanja online dengan layanan antar. Keliru. Mereka justru senang datang langsung ke toko.

Yang bikin mereka kesal ada dua. Barang sudah habis waktu mereka sampai di toko, dan letak barang sering dipindah sehingga waktu dan tenaga habis buat mencarinya.

Dari wawancara itu saya rangkum empat pain point:

- Stok kosong. Pengguna kecewa dan merasa buang waktu kalau barangnya habis.
- Navigasi toko. Lorong sering dipindah, jadi pengguna lelah dan bingung, terutama yang punya hambatan fisik atau sedang membawa anak.
- Aksesibilitas. Tulisan label di rak terlalu kecil buat pengguna dengan masalah penglihatan.
- Efisiensi waktu. Pengguna mau belanja cepat tanpa harus bertanya ke staf toko.

## Persona dan problem statement

Dari temuan itu saya bikin dua persona. Profil lengkapnya ada di slide persona, jadi di sini saya cuma tulis problem statement yang jadi pegangan saya.

### Sari, pekerja kantoran yang lelah

![Persona Sari: pekerja kantoran, 30 tahun, Jakarta Selatan](../../assets/projects/lacak-mart/01-persona-sari.webp)

*Persona Sari.*

Dia mau belanja harian secepat mungkin dan malas berdiri lama di toko. Problem statement: Sari butuh panduan letak barang yang jelas, karena fisiknya mudah lelah kalau terlalu lama berdiri mencari lorong.

### Rina, pembelanja terencana

![Persona Rina: PNS, 27 tahun, Lampung](../../assets/projects/lacak-mart/02-persona-rina.webp)

*Persona Rina.*

Dia merencanakan belanjaannya lewat list di HP dan paling kesal kalau barang incarannya habis. Problem statement: Rina butuh kepastian soal ketersediaan barang sebelum berangkat, supaya tidak kecewa kalau stoknya kosong.

### User journey map

Saya memetakan perjalanan Rina untuk mencari titik yang paling perlu diperbaiki. Tahap paling parah ada di tengah: saat dia mencari barang yang ternyata kosong, perasaannya kecewa dan merasa usahanya sia-sia. Dari peta ini ada dua peluang yang saya ambil, yaitu cek stok real-time sebelum berangkat dan navigasi di dalam toko yang tersambung ke daftar belanja.

![User journey map Rina dalam empat tahap, dari menyusun rencana belanja sampai menyelesaikan belanja](../../assets/projects/lacak-mart/03-user-journey-rina.webp)

*User journey map Rina: aksi, daftar tugas, perasaan, dan peluang perbaikan di tiap tahap.*

## Sketsa, wireframe, dan prototype lo-fi

Saya mulai dari sketsa kertas dengan metode Crazy Eight, lalu memilih satu opsi Beranda yang paling efisien. Kolom pencarian, daftar belanja, dan akses ke peta rak ada di area yang gampang dijangkau jari saat orang sedang buru-buru.

![Delapan sketsa kertas metode Crazy Eight untuk halaman Beranda dan peta toko](../../assets/projects/lacak-mart/04-crazy-eight.webp)

*Delapan sketsa Crazy Eight untuk Beranda dan peta toko.*

Sketsa itu saya pindahkan ke Figma sebagai wireframe hitam-putih, dengan fokus ke hierarki visual. Beberapa keputusannya: ada input pencarian suara karena tangan pengguna bisa jadi sedang sibuk, spanduk iklan tidak menutupi elemen penting, dan checklist daftar belanja ada di halaman peta yang sama. Pengguna bisa mencentang barang tanpa keluar dari layar navigasi, misalnya telur ayam yang ada di Rak E.

![Wireframe digital hitam-putih layar Beranda dan Peta rak](../../assets/projects/lacak-mart/05-wireframe-digital.webp)

*Wireframe digital: Beranda (kiri) dan Peta rak (kanan).*

Semua layar wireframe saya sambungkan jadi prototype lo-fi yang bisa diklik antarhalaman. Prototype ini jadi bahan tes awal.

## Usability testing

Ada dua putaran tes. Putaran pertama menguji alur di prototype lo-fi. Putaran kedua mematangkan visual di prototype hi-fi, dan tes hi-fi saya jalankan lewat Maze.

Temuannya:

- Alur peta. Pengguna merasa terlalu banyak klik untuk membuka peta rak setelah menemukan barang lewat pencarian.
- Navigasi kurang jelas. GPS tidak bisa diandalkan di dalam ruangan, jadi peta saya ubah ke sistem blok dengan kode huruf dan warna supaya lebih gampang dibaca.
- Posisi tombol. Tombol Daftar Belanja terlalu dekat dengan bilah menu bawah, sehingga sering kepencet dan susah dijangkau di layar kecil.

## Perbaikan dan prototype hi-fi

Revisi dari hasil tes: tombol Daftar Belanja, beserta tombol Lacak Rak, saya naikkan menjauhi bilah menu bawah dan beri drop shadow supaya menonjol dan tidak salah tekan.

Ada satu masukan yang sengaja tidak saya ikuti. Di tes hi-fi lewat Maze, satu pengguna mengira ikon pin lokasi akan membuka Google Maps. Saya tidak mengganti ikon itu. Ikon pin yang saya pakai sudah yang paling umum dikenal, dan dari semua peserta tes cuma satu orang yang mempermasalahkannya. Satu suara belum cukup buat mengubah ikon yang sudah dipahami kebanyakan orang.

Setelah itu semua mockup final saya sambungkan lagi jadi satu prototype hi-fi lengkap dengan alur interaksinya: Beranda dengan detail promo, kategori, pencarian produk, daftar belanja, dan halaman peta rak berblok warna.

![Mockup hi-fi layar Beranda dan Peta rak dengan blok huruf dan warna](../../assets/projects/lacak-mart/06-mockup-hifi.webp)

*Mockup hi-fi: Beranda (kiri) dan Peta rak berblok warna (kanan).*

### Aksesibilitas

- Status stok dibedakan dengan warna kontras: hijau untuk tersedia, merah muda atau oranye untuk sisa sedikit atau habis.
- Pencarian suara tetap dipertahankan, karena tangan pembeli biasanya penuh menenteng barang atau mendorong troli.

## Yang saya pelajari

Asumsi dan selera estetika saya ternyata tidak lebih penting daripada fungsi buat pengguna. Contohnya tombol Daftar Belanja: begitu dipindah sedikit ke tempat yang mudah dijangkau, frustrasi pengguna di toko langsung berkurang.
