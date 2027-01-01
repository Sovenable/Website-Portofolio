# CONTENT — Portofolio Website Fakhri (DRAF)

Draf 30 Nov 2026 (diperbarui setelah wireframe timeline dan logo diterima). Semua teks dan data yang tampil di situs ada di file ini. AI hanya boleh mengambil isi dari sini dan tidak boleh mengarang.
Tanda [BELUM] = belum diisi, jangan ditebak.

## Identitas
- Nama: Muhammad Fakhri Nur, S.Kom
- Lokasi: Bandar Lampung
- Role yang dituju: UI/UX designer (magang / junior)
- Tagline hero (dipilih Fakhri): Lulusan Teknik Informatika ITERA yang berfokus pada UI/UX design.
- Chip status di bawah tagline: DIHAPUS dari desain (keputusan Fakhri, 30 Nov 2026)
- Tidak ditampilkan: nomor HP, alamat rumah

### Kontak (yang tampil di situs)
- Email: fakhrinur16@gmail.com — dirakit lewat JavaScript supaya tidak terbaca bot spam di kode mentah
- LinkedIn: https://www.linkedin.com/in/m-fakhri-nur/
- Figma Community: https://www.figma.com/@fakhrinur dan GitHub: https://github.com/Sovenable (profil dirapikan 1 Des 2026, lalu ditambahkan ke blok Kontak). Tampil sebagai baris tautan kecil "Profil lain:" di bawah tombol LinkedIn dan CV.
- CV: `public/cv.pdf`, CV ATS baru buatan 30 Nov 2026 (A4, satu halaman, satu kolom, teks bisa diseleksi). Versi publik tanpa nomor HP, lokasi hanya "Bandar Lampung", memuat link portofolio https://portofolio-fakhrinur.vercel.app/ dan LinkedIn. Versi untuk melamar (ada nomor HP) tidak dipasang di website. Isi CV tidak boleh menambah klaim di luar dokumen ini. Tombol CV aktif karena file ada. Diperbarui 1 Des 2026: tanggal diratakan ke kanan; Adobe Premiere Pro dicabut dari Tools dan dari poin IKM atas keputusan Fakhri; ChroniCare+ hanya bertanggal "2024". Versi ber-nomor-HP untuk lamaran disimpan Fakhri sendiri dan tidak boleh masuk repo. Dijaga oleh `tests/unit/cv.unit.mjs` (membaca teks PDF lewat `scripts/pdf-text.mjs`): tidak ada nomor HP, tidak ada Adobe Premiere Pro, tautan portofolio dan LinkedIn benar.

### Foto (3 foto wisuda dari Fakhri; nama file asli 10.jpg, 8.jpg, 16.jpg)
Peran (disetujui Fakhri):
- 8.jpg (topi toga, menoleh ke kiri, latar tembok putih) → hero
- 16.jpg → About, dipakai versi tanpa latar (16-cutout.png) supaya menyatu dengan latar gelap seperti hero. Hasil cutout: berdiri berjas hitam dan dasi biru, tangan di saku, terpotong di paha, tanpa medali; Fakhri menyetujui tampilannya [Fakhri, 30 Nov 2026]
- 10.jpg (berdiri formal, latar gelap) → cadangan
Aturan: buang metadata EXIF (termasuk GPS) sebelum dipublish; kompres ke format web ringan (WebP/AVIF); hero butuh versi potongan tanpa latar untuk parallax. File foto asli (dengan EXIF) tidak boleh masuk repo; hanya hasil proses.

## About
Teks final dari Fakhri (30 Nov 2026). Bahasa pertama-orang, modest. Jangan ditambah klaim.

> Saya Fakhri, lulusan Teknik Informatika ITERA tahun 2026. Saya ingin bekerja sebagai UI/UX designer.
>
> Saya mulai belajar desain di mata kuliah Interaksi Manusia dan Komputer (IMK) pada semester 5. Project kelompoknya, ChroniCare+, saya pimpin sebagai ketua. Setelah itu saya lanjut lewat kursus Google UX Design dan Figma, dan mengerjakan Lacak Mart sendirian, dari wawancara tujuh pengguna sampai dua putaran usability testing. Di KM ITERA saya merancang landing page dan halaman About kabinet di Figma. Di IKM dan HMIF, saya lebih sering membuat konten media sosial dan organigram, plus video profil di IKM.

## Timeline (bentuk tampilan, keputusan Fakhri 30 Nov 2026)
Tiap item di kedua kolom memakai pola yang sama:
- Logo tempat/organisasi (di dalam bingkai terang, lihat bagian Logo)
- **Judul = nama tempat atau organisasi** (huruf tebal)
- Baris di bawahnya = jabatan/program (huruf kecil)
- Lencana tahun di kanan; tag hanya kalau menambah informasi di luar label grup (sekarang hanya "UI/UX" di KM ITERA; "Magang" dan "Organisasi" tidak dipakai karena sudah jadi label grup) [Fakhri, 30 Nov 2026]. Tag di samping tahun kalau muat, kalau sempit pindah ke baris jabatan
- Isi detail yang terbuka: nama lengkap (tebal), tanggal rinci (khusus Moratelindo), lalu daftar berpoin; kalimat ringkasan jadi poin pertama. Semua rata kiri di garis yang sama [Fakhri, 30 Nov 2026]
- Item pengalaman punya panah buka (tertutup secara default); item pendidikan tidak punya detail
- Nama lengkap organisasi/perusahaan ditaruh di detail yang terbuka

## Timeline kiri: Pendidikan
1. Institut Teknologi Sumatera (ITERA) — S1 Teknik Informatika — 2022–2026
2. SMA Negeri 4 Bukittinggi — Jurusan MIPA — 2019–2022

## Timeline kanan: Pengalaman
Urutan: grup Magang dulu, lalu grup Organisasi; di tiap grup urut dari yang terbaru. Nomor di lingkaran berurutan 1, 2, 3 per grup.

### Magang
1. **Judul: Moratelindo** — baris bawah: Intern, Divisi Development
   - Nama lengkap (tampil di detail): PT Mora Telematika Indonesia Tbk, Jakarta
   - Periode: 9 Jun – 18 Jul 2025 (6 minggu, on-site)
   - Ringkas: Mempelajari alur sistem CRM Retail dari Customer Care sampai teknisi lapangan, lalu mengembangkan tiga dashboard bersama satu rekan.
   - Detail:
     - Mempelajari alur kerja CRM Retail dari Customer Care, BOR, Dispatch, sampai teknisi IKR
     - Mengembangkan Dashboard Dispatch (koordinasi work order dan monitoring progres)
     - Mengembangkan Dashboard Admin Back Office (penjadwalan dan penugasan teknisi)
     - Mengembangkan Dashboard Teknisi IKR (pelaporan lapangan dan update status)
     - Mempresentasikan hasil ke tim IT dan menyusun laporan PKL
   - Catatan: jangan tulis PHP/MySQL sebagai klaim skill. Jangan tulis "Pengembangan Web" (koreksi Fakhri: jabatannya Intern, Divisi Development). Nama pembimbing dan rekan tidak dimasukkan.

### Organisasi
2. **Judul: KM ITERA** — baris bawah: Staf Ahli Divisi Teknologi Informasi (Kabinet Resonara)
   - Nama lengkap (tampil di detail): Keluarga Mahasiswa ITERA (sesuai versi PPT Fakhri)
   - Periode: 2025–2026 (tulis "2025–2026" dengan tanda pisah, bukan spasi) · Tag: UI/UX
   - Ringkas: Merancang UI/UX di Figma untuk website KM ITERA.
   - Detail:
     - Mendesain Landing Page
     - Mendesain halaman About – Kabinet
     - Merancang animasi masuk
     - Memperbarui website 1 kabinet
3. **Judul: IKM** — baris bawah: Ketua Divisi Publikasi dan Dokumentasi
   - Nama lengkap (tampil di detail): Ikatan Keluarga Minangkabau
   - Periode: 2024–2025
   - Ringkas: Memimpin 6 anggota divisi; membuat video profil, organigram BPH, recap kabinet, dan konten media sosial IKM.
   - Detail (daftar final dari Fakhri):
     - Memimpin 6 anggota divisi
     - Membuat video profil IKM
     - Membuat organigram BPH
     - Membuat recap 1 kabinet
     - Mengelola konten media sosial
     - Mendokumentasikan 5 acara
     - Membuat broadcast untuk setiap kegiatan IKM
     - Membantu divisi lain terkait dokumentasi dan publikasi
     - Mengarsipkan dokumentasi semua event IKM
4. **Judul: HMIF** — baris bawah: Staf Divisi Publikasi dan Dokumentasi
   - Nama lengkap (tampil di detail): Himpunan Mahasiswa Informatika
   - Periode: 2024–2025
   - Ringkas: Membuat konten media sosial, broadcast, dan organigram BPH; mendokumentasikan 4 acara.
   - Detail (daftar final dari Fakhri):
     - Membuat konten media sosial
     - Mendokumentasikan 4 acara
     - Membuat broadcast untuk setiap kegiatan
     - Membuat organigram BPH

## Logo (untuk timeline)
Enam logo diterima dari Fakhri pada 30 Nov 2026: HMIF.jpg, IKM.png, ITERA.png, KM_itera.jpg, MORATELINDO.jpg, SMA_4.jpg. Semuanya berlatar putih (bukan transparan), tidak masalah karena dipasang di bingkai putih.
- Tiap logo ditaruh di bingkai kecil berwarna putih atau terang (sekitar 40–48 px, sudut membulat) supaya terlihat di latar gelap.
- Logo dipakai apa adanya sebagai penanda tempat, tidak diubah warna atau bentuknya. Yang boleh: dipotong (crop) dan diubah ukuran.
- HMIF dan IKM berbentuk lingkaran: potong sebagai lingkaran (HMIF punya sudut hitam, IKM sudut putih di file aslinya).
- ITERA, KM ITERA, dan SMAN 4 punya ruang kosong lebar di sekitar lambang: potong rapat ke lambang secukupnya, lalu cek terbaca di 48 px. Moratelindo (huruf M biru tua) cukup diberi sedikit ruang.
- Resolusi terendah 360 px cukup untuk tampil di 48 px, termasuk di layar 2×/3×.
- Teks alternatif: nama tempat. Cadangan kalau logo tidak termuat: huruf inisial di lingkaran.

## Skill & Tools (dari versi PPT, diperiksa ulang nanti)
- Tools: Figma (utama), Maze (usability testing), Canva (desain grafis dasar)
- Riset: wawancara, persona, user journey map, design thinking
- Desain: wireframing, prototyping, UI components, UI/visual design, interaction design
- Evaluasi: usability testing, analisis feedback
- Teknis: HTML & CSS dasar

## Project (dari versi PPT, diperiksa ulang nanti)
Struktur tiap project: judul, 1 kalimat masalah, peran, tools, proses (3–4 poin), hasil, thumbnail, link prototype.

1. Lacak Mart — aplikasi seluler toko bahan makanan lokal (cek stok dari rumah, cari letak barang di toko)
   - Project kursus Google UX Design, individu, 5 Okt – 6 Nov 2026, Figma
   - Wawancara 7 pengguna; asumsi awal soal belanja online keliru, keluhan utama stok habis dan sulit menemukan letak barang
   - Proses: sketsa Crazy Eight → wireframe → prototype lo-fi dan hi-fi → dua putaran usability testing
   - Perbaikan: peta rak dengan kode warna dan huruf per blok; tombol Daftar Belanja dinaikkan + drop shadow; status stok warna kontras + pencarian suara
   - Link: prototype Figma langsung (lo-fi dan hi-fi, file "Portofolio Project 1"; link pendek sl1nk.com diganti 30 Nov 2026 karena dialihkan lewat situs pemendek link) (tombol di halaman detail: "Buka prototype lo-fi" dan "Buka prototype hi-fi")
   - Peran di kartu: UI/UX designer (individu) [disusun dari keterangan di atas]
   - Isi halaman detail (1 Des 2026): uraian lengkap tahap Empathize sampai Refine dari PDF portofolio Lacak Mart milik Fakhri (diringkas lewat Gemini), ditulis ulang orang pertama di `src/content/projects/lacak-mart.md`. Detail yang perlu Fakhri cocokkan dengan PDF: usia, pekerjaan, dan kota persona Sari (30, Jakarta Selatan) dan Rina (27, PNS, Lampung), serta urutan dua putaran tes. Keputusan Fakhri (1 Des 2026): ikon pin lokasi TIDAK diganti (paling umum; di tes hi-fi Maze hanya satu orang yang mempermasalahkan). Jangan tulis revisi ikon di halaman mana pun.
   - Gambar di halaman detail (rencana Fakhri): persona, user journey, Crazy Eight, wireframe, mockup. Satu gambar per tahap, 5–6 gambar total.
   - Thumbnail: [BELUM]
2. Website KM ITERA — website digitalisasi informasi dan profil Keluarga Mahasiswa ITERA
   - Kerja tim, Figma, Kabinet Resonara 2025–2026
   - Bagian yang dikerjakan: Landing Page, About – Kabinet, animasi masuk
   - Link: prototype Figma hi-fi (file "KM ITERA") dan website https://km-itera.com
   - Peran di kartu: UI/UX designer (tim) [disusun dari keterangan di atas]
   - Isi halaman detail (1 Des 2026, dari jawaban Fakhri): tujuan = mengenalkan KM ITERA ke mahasiswa dan masyarakat; Landing Page dan About – Kabinet didesain sendiri, termasuk animasi gerak; referensi landing page dari TikTok dan Pinterest; animasi masuk = lingkaran ungu → 8 titik berputar → kuning → menyatu → logo kabinet bergeser dari tengah ke kanan (ide sendiri, tanpa referensi); feedback lewat rapat mingguan, presentasi progres, dinilai anggota lain; dipakai selama satu periode kabinet, respons pengurus baik tapi tidak diukur. Website sekarang sudah ganti ke Kabinet Garwasakha 2026 dengan sedikit pembaruan, dasar desain masih dari Fakhri. Perlu dicek Fakhri: "staf ahli dari divisi lain dan empat anggota tim lainnya".
   - Thumbnail: [BELUM]
3. ChroniCare+ — aplikasi kesehatan mobile untuk informasi awal penyakit kronis (chatbot, chat dokter, health store, artikel)
   - Kelompok 5 orang, mata kuliah IMK, semester 5 (2024), Figma dan Maze
   - Peran di kartu: Ketua kelompok (dari teks About)
   - Hasil usability testing (Laporan Akhir IMK Kelompok 11 RB, Maze, 4 skenario): baca artikel 100% / 5,7 dtk / misclick 18,5%; health store 100% / 23,1 dtk / 31,9%; chat dokter 100% / 19,2 dtk / 23,2%; chatbot 90,9% / 36,4 dtk / 37,7%. Catatan 1 Des 2026: versi lama "100% dari 3 skenario" menyesatkan, yang benar 3 dari 4 skenario 100% dan chatbot 90,9%.
   - Laporan akhir hanya memberi rekomendasi (sederhanakan alur, kurangi misclick, uji lagi). Fakhri (1 Des 2026): tidak ada perbaikan setelah pengujian, prototype belum direvisi. 11 partisipan Maze (kata Fakhri "kayanya 11"; konsisten dengan 90,9% = 10/11). Peran Fakhri: ketua, membagi halaman per anggota, mengerjakan homepage dan profil, menyusun persona, menjalankan usability testing, membantu anggota yang kesulitan. YouTube di lampiran = video iklan/promosi.
   - Metode di laporan akhir: Design Thinking 5 tahap (proposal awal menulis UCD). Tiga persona: Dodi Pratama, Rini Anggraini, Joko Santoso. Fitur: chatbot, chat dokter (berbayar), health store, artikel.
   - Link Figma: https://www.figma.com/design/29V5EksJoLFoOoU8xg5Npm/ChroniCare%2B?node-id=650-2550 (dari lampiran laporan; perlu dicek bisa dibuka publik). Link video promosi YouTube https://youtu.be/oBG4Fve_giw dipakai sebagai tombol "Tonton video promosi". Folder Drive di lampiran tidak dipakai.
   - Thumbnail: [BELUM]
   - Tombol halaman detail tiap project (1 Jan 2027, urutan = utama dulu): Lacak Mart hi-fi lalu lo-fi; KM ITERA website lalu Figma; ChroniCare+ prototype lalu video promosi.
4. Situs Belanja Gaming Gear (sedang dikerjakan, individu, mulai 4 Des 2026): riset 6 orang, persona, wireframe, dan prototype lo-fi HP dan laptop sudah jadi. Berikutnya usability testing, lalu hi-fi. Belum ada tautan publik.
5. Web Pekon Tanjung Jaya (KKN PPM ITERA kelompok 21, tag Web Development): versi pertama Januari 2025, informasi desa dikumpulkan bertiga, desain dan kode dikerjakan Fakhri sendiri. Versi baru Januari 2027 (Next.js, Supabase, halaman admin). Angka dari audit dan pengukuran Lighthouse di salinan kode. Jangan tampilkan foto warga dan anak-anak. Belum ada uji ke warga atau data pemakaian. Ada menu aksesibilitas; audionya dari AI (ElevenLabs), jangan ditulis sebagai rekaman orang. Nadanya rendah, tanpa kata pujian. Kalimat soal belum diserahkan ke desa perlu diperbarui setelah serah terima.
   - Tombol: "Buka web pekon" ke https://web-pekon-tanjung-jaya.vercel.app
6. Strong Fit Gym (tugas akhir ITERA 2026, individu, tag Web Development): web admin gym dengan presensi sidik jari (React, Node.js, Firebase). Angka dari laporan tugas akhir. Nilai UEQ-S 6,31 dari 7 selalu ditulis bersama konteksnya: dua admin, mencoba bersama sekitar satu jam. Gambar digambar ulang dari kode tampilannya dengan data karangan; jangan tampilkan data member asli. Nama pemilik dan admin gym tidak disebut. Belum ada tautan.
7. (Nanti) Website portofolio ini — bukti desain responsif HP dan desktop. Tulis jujur bahwa desain dari Fakhri dan implementasi kode dibantu AI. Ditambahkan setelah website jadi.

## Sertifikat (folder Certificates, kartu per program)
Tiap kartu: nama program, penerbit, status/progres, tahun, tombol "Verifikasi" (link verifikasi Coursera).
1. Google UX Design Professional Certificate — 6 dari 8 kursus selesai; belum ada sertifikat keseluruhan, jadi kartu memuat daftar enam kursus (dibuka lewat "Lihat 6 kursus", tertutup bawaan), tiap kursus berlink verifikasi Coursera https://coursera.org/verify/<kode>: Foundations of User Experience (UX) Design CL1YPPKRWV4V; Start the UX Design Process: Empathize, Define, and Ideate 3BI0XXT7GYR0; Build Wireframes and Low-Fidelity Prototypes ACTSIZESQVAR; Conduct UX Research and Test Early Concepts 1VQZQQ9IOIYK; Create High-Fidelity Designs and Prototypes in Figma 8R44ZPJAP9NU; Build Dynamic User Interfaces (UI) for Websites VBTZON0T2HNN. Penerbit di kartu ditulis "Google" (diambil dari nama sertifikat; Fakhri belum memastikan).
2. Beginner Figma UI/UX Design Essentials — selesai (3 kursus), Coursera/Skillshare, 24 Nov 2026 — verifikasi program: https://coursera.org/verify/specialization/U2DGRO36QKPB
3. Figma Pro — 2 dari 4 bagian selesai, Coursera/Skillshare, 2026; kartu memuat daftar dua bagian (dibuka lewat "Lihat 2 bagian"): Figma Pro Pt. 1: Auto Layouts, Grids & Components J10G96E45B0G; Figma Pro Pt. 2: Interactions, Prototyping & UI Motion 9P4FBYYKRXKQ (link https://coursera.org/verify/<kode>)
4. Generative AI for UI UX Design — IBM & SkillUp (Coursera), 23 Nov 2026 — verifikasi: https://coursera.org/verify/specialization/A1PTCTC1NKSD
   - Jangan salin kalimat promosi "job-ready skills" dari sertifikat.

## Gambar sertifikat (folder Certificates)
- Thumbnail di kartu yang mengintip dirender dari PDF sertifikat Coursera (halaman 1, 1200px, WebP, tanpa EXIF) di `src/assets/certificates/<id>.webp`: google-ux (sertifikat kursus Foundations of User Experience (UX) Design, karena belum ada sertifikat program), figma-essentials (sertifikat program), figma-pro (sertifikat Pt. 1), genai-ui-ux (sertifikat program).
- Gambar Google UX dan Figma Pro adalah sertifikat satu kursus, bukan sertifikat program. Kartunya tetap jujur: "6 dari 8 kursus" dan "2 dari 4 bagian". Ganti dengan sertifikat program begitu ada.

## Tidak ditampilkan
Folder Awards (belum ada), chip status di hero, nama pembimbing dan rekan PKL, klaim PHP/MySQL, nomor HP, alamat rumah.

## Setelah website jadi (daftar tugas Fakhri)
- (selesai 1 Des 2026) Rapikan Figma Community: nama lengkap, handle (misalnya fakhrinur), title "UI/UX designer"; isi dengan sesuatu yang layak dilihat
- (selesai 1 Des 2026) Rapikan GitHub (akun Sovenable): README profil singkat, pin repo website ini, jadikan repo tugas kosong/tidak relevan private
- (selesai 1 Des 2026) Tambahkan Figma Community dan GitHub ke blok Kontak
- Tambahkan project ke-4 (website portofolio ini)

## Gambar project (Task 5)

- File gambar ada di `src/assets/projects/<slug>/NN-nama.webp` (maks 1600px, WebP) dan `thumb.webp` (16:10) untuk kartu di Portofolio.
- Lacak Mart (6 gambar): persona Sari dan Rina (bertumpuk, lebar penuh supaya teks slide terbaca), user journey map Rina, Crazy Eight, wireframe digital, mockup hi-fi. Narasi persona dan tiap sub-judul berbergambar dipangkas: gambar menunjukkan isinya, teks menyimpan keputusan dan alasannya.
- ChroniCare+ (2 gambar): empat fitur utama dan homepage + profil. Tidak ada gambar persona dan hasil Maze (sudah dihapus dari akun gratis), jadi dua bagian itu tetap teks.
- KM ITERA (3 gambar): landing page, About – Kabinet, dan urutan animasi masuk (disusun ulang dari lima frame jadi satu strip).
- Nomor HP di layar profil ChroniCare+ sudah disensor.
- Foto persona (1 Des 2026): diganti dari Pinterest ke dua foto Unsplash pilihan Fakhri (lisensi Unsplash: bebas dipakai, kredit tidak wajib). Sari memakai `sariii.jpg`, Rina memakai `satu_lagi.jpg`. Hanya area foto di slide yang diganti; teks persona tetap. Nama fotografer belum dicatat.
- Thumbnail Lacak Mart dan ChroniCare+ dibuat dari mockup transparan di atas latar lavender muda.
