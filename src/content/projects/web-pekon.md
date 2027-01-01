---
title: Web Pekon Tanjung Jaya
summary: Web profil desa dari masa KKN di Tanggamus, Lampung. Versi pertamanya saya buat awal 2025, lalu dirancang ulang awal 2027.
tag: Web Development
role: Desain dan kode web
duration: Januari 2025, dirancang ulang Januari 2027
tools:
  - React
  - Next.js
  - Supabase
context: KKN PPM ITERA kelompok 21 di Pekon Tanjung Jaya, Kecamatan Limau. Pekon itu sebutan desa di Lampung.
order: 5
thumbnail: ../../assets/projects/web-pekon/thumb.webp
ringkasan:
  masalah: Desanya belum punya media informasi resmi di internet. Web pertama yang saya buat juga masih berat di HP dan banyak alamat halamannya yang error.
  peran: Desain dan kode web pertamanya saya kerjakan sendiri. Versi barunya punya tampilan baru, menu aksesibilitas, dan halaman admin.
  hasil: Web barunya sudah tayang dan isinya bisa diubah tanpa buka kode. Skor Lighthouse beranda di HP dari 75 jadi 91–95. Belum diuji ke warga.
links:
  - label: Buka web pekon
    url: https://web-pekon-tanjung-jaya.vercel.app
---

## Versi pertama, Januari 2025

Waktu kami datang KKN, desa ini belum punya media informasi resmi di internet. Mau cari profil desa atau berita terbarunya saja susah. Website desa pun masuk ke program kerja kelompok kami.

Informasi desanya kami kumpulkan bertiga. Desain dan kode webnya saya kerjakan sendiri. Ada dua kendala yang kami catat di laporan akhir: internet di sana terbatas, dan pemahaman soal backend masih kurang. Waktu itu isi webnya saya tulis langsung di kode.

## Yang perlu dibenahi

Dua tahun kemudian web itu diperiksa lagi, halaman demi halaman. Ada beberapa yang perlu dibenahi:

- Alamat halaman yang dibuka langsung, misalnya /profil, berakhir di tulisan "Page not found". Halamannya cuma muncul kalau diklik dari beranda, jadi link kegiatan yang dibagikan ke orang pasti error.
- Berandanya 3,9 MB. Di simulasi jaringan HP yang lambat, foto utamanya baru kelihatan setelah 15,5 detik.
- Satu kegiatan ditulis di tiga file berbeda, dan isinya bentrok. Senam tertulis jam 6 pagi di satu halaman dan jam 3 sore di halaman lain.
- Tampilannya masih umum dan belum ada ciri desanya. Empat kotak angkanya juga makan satu layar penuh di HP.

## Tampilan barunya

Pekon ini ada di tepi Teluk Semangka, jadi pembukanya laut. Fotonya dicetak ulang jadi titik-titik seperti hasil sablon, lalu nama pekon ditaruh sebesar mungkin di atasnya. Empat kotak angka tadi diganti satu kalimat.

![Beranda lama di HP: foto kantor desa, sapaan selamat datang, lalu kotak angka biru, hijau, dan kuning](../../assets/projects/web-pekon/beranda-lama.webp) ![Beranda baru di HP: nama Tanjung Jaya besar di atas gambar laut bertitik warna biru dan koral](../../assets/projects/web-pekon/beranda-baru.webp)

*Beranda di HP, versi lama (kiri) dan versi baru (kanan).*

Hasil kebun dan laut dulu cuma daftar nama di bagian bawah halaman.

![Bagian Informasi Tambahan di web lama: daftar pisang, jagung, kakao, dan ikan asin tanpa jumlah](../../assets/projects/web-pekon/hasil-lama.webp)

*Web lama: nama barangnya ada, jumlahnya tidak.*

Sekarang tiap hasil punya petak, dan luas petaknya mengikuti jumlah panen setahun.

![Halaman Hasil bumi di web baru: petak ikan asin 25 ton paling besar, disusul pisang 15 ton, tempe 6 ton, kakao dan jagung 3 ton](../../assets/projects/web-pekon/hasil-baru.webp)

*Web baru: makin luas petaknya, makin banyak hasilnya.*

## Menu aksesibilitas

Banyak warga di sana yang sudah berumur, jadi webnya ditambah menu aksesibilitas. Tulisannya bisa dibesarkan, warnanya bisa dibuat lebih jelas, dan gerakannya bisa dihentikan.

![Menu aksesibilitas yang terbuka di beranda: pilihan ukuran tulisan, warna lebih jelas, hentikan gerakan, bacakan halaman ini, dan bacakan yang dipilih](../../assets/projects/web-pekon/aksesibilitas.webp)

*Menu aksesibilitas di laptop.*

Halamannya juga bisa dibacakan, mau semuanya atau satu bagian saja. Awalnya fitur ini mengandalkan suara bawaan perangkat. Waktu saya coba di laptop sendiri, suara bahasa Indonesianya tidak ada. Jadi teksnya dibuatkan 259 potongan audio. Suaranya dari AI (ElevenLabs), bukan rekaman orang.

## Halaman admin

Isi webnya sekarang disimpan di database, jadi teks, foto, dan kegiatan bisa diganti lewat halaman admin. Masuknya pakai akun Google. Satu kegiatan ditulis sekali saja, lalu muncul di semua halaman yang butuh.

Kalau ada isi yang salah ubah atau terhapus, versi lamanya masih tersimpan setahun di database. Cara memakai adminnya ditulis di panduan PDF 17 halaman.

Informasi dari web lama ikut dipindahkan, dan alamat web yang lama sekarang mengarah ke web baru. Sebelum dibuka untuk umum, database-nya dites dengan 18 percobaan mengubah atau mengintip data tanpa izin. Semuanya ditolak.

## Hasil pengukuran

| Yang diukur | Web lama | Web baru |
| --- | --- | --- |
| Lighthouse beranda di HP | 75 | 91–95 |
| Ukuran beranda | 3,9 MB | 0,5 MB |
| Ukuran halaman kegiatan | 11,6 MB | 0,6 MB |
| Aksesibilitas halaman kegiatan | 73 | 100 |

Angkanya dari Lighthouse di salinan kode masing-masing, bukan dari web yang tayang. Skor beranda yang baru ditulis sebagai rentang karena naik turun sedikit tiap diukur.

## Yang belum

Web barunya baru tayang 1 Januari 2027. Waktu halaman ini ditulis, pengelolaannya belum diserahkan ke desa.

Menu aksesibilitasnya belum dicoba warga yang sudah berumur, dan belum dites dengan pembaca layar di HP. Saya juga belum punya data berapa orang yang memakai webnya, jadi belum tahu seberapa membantu buat desa.
