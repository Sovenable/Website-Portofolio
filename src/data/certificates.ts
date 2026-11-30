// Sertifikat untuk folder Certificates, dari docs/CONTENT.md (bagian "Sertifikat").
// verifyUrl: link verifikasi seluruh program (hanya bila ada sertifikat programnya).
// courses: kursus yang sudah selesai, masing-masing dengan link verifikasinya; dipakai untuk
// program yang belum punya sertifikat keseluruhan. Nama dan kode disalin dari PDF Coursera.
// thumbnail: gambar sertifikat asli (dirender dari PDF Coursera) untuk kartu di folder Certificates.
// Google UX dan Figma Pro belum punya sertifikat program, jadi gambarnya sertifikat satu kursus
// (Foundations of User Experience (UX) Design dan Figma Pro Pt. 1).
import type { ImageMetadata } from 'astro';
import googleUx from '../assets/certificates/google-ux.webp';
import figmaEssentials from '../assets/certificates/figma-essentials.webp';
import figmaPro from '../assets/certificates/figma-pro.webp';
import genaiUiUx from '../assets/certificates/genai-ui-ux.webp';

export type CertCourse = { name: string; verifyUrl: string };

export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  progress: { done: number; total: number; unit?: string } | 'selesai';
  year?: string;
  verifyUrl?: string;
  courses?: CertCourse[];
  thumbnail?: ImageMetadata;
};

const verify = (code: string) => `https://coursera.org/verify/${code}`;
const verifySpecialization = (code: string) => `https://coursera.org/verify/specialization/${code}`;

export const certificates: Certificate[] = [
  {
    id: 'google-ux',
    name: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    progress: { done: 6, total: 8, unit: 'kursus' },
    thumbnail: googleUx,
    courses: [
      { name: 'Foundations of User Experience (UX) Design', verifyUrl: verify('CL1YPPKRWV4V') },
      { name: 'Start the UX Design Process: Empathize, Define, and Ideate', verifyUrl: verify('3BI0XXT7GYR0') },
      { name: 'Build Wireframes and Low-Fidelity Prototypes', verifyUrl: verify('ACTSIZESQVAR') },
      { name: 'Conduct UX Research and Test Early Concepts', verifyUrl: verify('1VQZQQ9IOIYK') },
      { name: 'Create High-Fidelity Designs and Prototypes in Figma', verifyUrl: verify('8R44ZPJAP9NU') },
      { name: 'Build Dynamic User Interfaces (UI) for Websites', verifyUrl: verify('VBTZON0T2HNN') },
    ],
  },
  {
    id: 'figma-essentials',
    name: 'Beginner Figma UI/UX Design Essentials',
    issuer: 'Coursera',
    progress: 'selesai',
    year: '2026',
    verifyUrl: verifySpecialization('U2DGRO36QKPB'),
    thumbnail: figmaEssentials,
  },
  {
    id: 'figma-pro',
    name: 'Figma Pro',
    issuer: 'Coursera',
    progress: { done: 2, total: 4, unit: 'bagian' },
    year: '2026',
    thumbnail: figmaPro,
    courses: [
      { name: 'Figma Pro Pt. 1: Auto Layouts, Grids & Components', verifyUrl: verify('J10G96E45B0G') },
      { name: 'Figma Pro Pt. 2: Interactions, Prototyping & UI Motion', verifyUrl: verify('9P4FBYYKRXKQ') },
    ],
  },
  {
    id: 'genai-ui-ux',
    name: 'Generative AI for UI UX Design',
    issuer: 'IBM & SkillUp (Coursera)',
    progress: 'selesai',
    year: '2026',
    verifyUrl: verifySpecialization('A1PTCTC1NKSD'),
    thumbnail: genaiUiUx,
  },
];
