// Isi timeline, disalin dari docs/CONTENT.md. Jangan menambah klaim di sini.
import type { ImageMetadata } from 'astro';
import hmif from '../assets/logos/hmif.webp';
import ikm from '../assets/logos/ikm.webp';
import itera from '../assets/logos/itera.webp';
import kmItera from '../assets/logos/km-itera.webp';
import moratelindo from '../assets/logos/moratelindo.webp';
import sman4 from '../assets/logos/sman4.webp';

export type TimelineItem = {
  id: string;
  group: 'pendidikan' | 'magang' | 'organisasi';
  /** Nama tempat atau organisasi. */
  title: string;
  /** Jabatan atau program. */
  subtitle: string;
  /** Nama lengkap, tampil di detail yang terbuka. */
  fullName?: string;
  /** Lencana tahun. */
  period: string;
  /** Periode rinci, tampil di detail yang terbuka. */
  periodDetail?: string;
  tag?: string;
  logo: ImageMetadata;
  logoAlt: string;
  /** Ringkasan satu kalimat, tampil sebagai butir pertama di detail yang terbuka. */
  summary?: string;
  /** Butir detail. Item tanpa detail tidak bisa dibuka. */
  details?: string[];
};

export const education: TimelineItem[] = [
  {
    id: 'itera',
    group: 'pendidikan',
    title: 'Institut Teknologi Sumatera (ITERA)',
    subtitle: 'S1 Teknik Informatika',
    period: '2022–2026',
    logo: itera,
    logoAlt: 'Logo Institut Teknologi Sumatera (ITERA)',
  },
  {
    id: 'sman4',
    group: 'pendidikan',
    title: 'SMA Negeri 4 Bukittinggi',
    subtitle: 'Jurusan MIPA',
    period: '2019–2022',
    logo: sman4,
    logoAlt: 'Logo SMA Negeri 4 Bukittinggi',
  },
];

// Urutan: grup magang dulu, lalu organisasi; di tiap grup dari yang terbaru.
export const experience: TimelineItem[] = [
  {
    id: 'moratelindo',
    group: 'magang',
    title: 'Moratelindo',
    subtitle: 'Intern, Divisi Development',
    fullName: 'PT Mora Telematika Indonesia Tbk, Jakarta',
    period: '2025',
    periodDetail: '9 Jun – 18 Jul 2025 (6 minggu, on-site)',
    logo: moratelindo,
    logoAlt: 'Logo Moratelindo',
    summary:
      'Mempelajari alur sistem CRM Retail dari Customer Care sampai teknisi lapangan, lalu mengembangkan tiga dashboard bersama satu rekan.',
    details: [
      'Mempelajari alur kerja CRM Retail dari Customer Care, BOR, Dispatch, sampai teknisi IKR',
      'Mengembangkan Dashboard Dispatch (koordinasi work order dan monitoring progres)',
      'Mengembangkan Dashboard Admin Back Office (penjadwalan dan penugasan teknisi)',
      'Mengembangkan Dashboard Teknisi IKR (pelaporan lapangan dan update status)',
      'Mempresentasikan hasil ke tim IT dan menyusun laporan PKL',
    ],
  },
  {
    id: 'km-itera',
    group: 'organisasi',
    title: 'KM ITERA',
    subtitle: 'Staf Ahli Divisi Teknologi Informasi (Kabinet Resonara)',
    fullName: 'Keluarga Mahasiswa ITERA',
    period: '2025–2026',
    tag: 'UI/UX',
    logo: kmItera,
    logoAlt: 'Logo KM ITERA',
    summary: 'Merancang UI/UX di Figma untuk website KM ITERA.',
    details: [
      'Mendesain Landing Page',
      'Mendesain halaman About – Kabinet',
      'Merancang animasi masuk',
      'Memperbarui website 1 kabinet',
    ],
  },
  {
    id: 'ikm',
    group: 'organisasi',
    title: 'IKM',
    subtitle: 'Ketua Divisi Publikasi dan Dokumentasi',
    fullName: 'Ikatan Keluarga Minangkabau',
    period: '2024–2025',
    logo: ikm,
    logoAlt: 'Logo IKM (Ikatan Keluarga Minangkabau)',
    summary:
      'Memimpin 6 anggota divisi; membuat video profil, organigram BPH, recap kabinet, dan konten media sosial IKM.',
    details: [
      'Memimpin 6 anggota divisi',
      'Membuat video profil IKM',
      'Membuat organigram BPH',
      'Membuat recap 1 kabinet',
      'Mengelola konten media sosial',
      'Mendokumentasikan 5 acara',
      'Membuat broadcast untuk setiap kegiatan IKM',
      'Membantu divisi lain terkait dokumentasi dan publikasi',
      'Mengarsipkan dokumentasi semua event IKM',
    ],
  },
  {
    id: 'hmif',
    group: 'organisasi',
    title: 'HMIF',
    subtitle: 'Staf Divisi Publikasi dan Dokumentasi',
    fullName: 'Himpunan Mahasiswa Informatika',
    period: '2024–2025',
    logo: hmif,
    logoAlt: 'Logo HMIF (Himpunan Mahasiswa Informatika)',
    summary: 'Membuat konten media sosial, broadcast, dan organigram BPH; mendokumentasikan 4 acara.',
    details: [
      'Membuat konten media sosial',
      'Mendokumentasikan 4 acara',
      'Membuat broadcast untuk setiap kegiatan',
      'Membuat organigram BPH',
    ],
  },
];
