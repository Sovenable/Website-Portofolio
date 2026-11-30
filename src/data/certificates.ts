// Sertifikat untuk folder Certificates, dari docs/CONTENT.md (bagian "Sertifikat").
// verifyUrl hanya diisi kalau ada di CONTENT.md; tanpa itu tombol "Verifikasi" tidak dirender.
export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  progress: { done: number; total: number; unit?: string } | 'selesai';
  year?: string;
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: 'google-ux',
    name: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    progress: { done: 6, total: 8, unit: 'kursus' },
  },
  {
    id: 'figma-essentials',
    name: 'Beginner Figma UI/UX Design Essentials',
    issuer: 'Coursera',
    progress: 'selesai',
    year: '2026',
  },
  {
    id: 'figma-pro',
    name: 'Figma Pro',
    issuer: 'Coursera',
    progress: { done: 2, total: 4, unit: 'bagian' },
    year: '2026',
  },
  {
    id: 'genai-ui-ux',
    name: 'Generative AI for UI UX Design',
    issuer: 'IBM & SkillUp (Coursera)',
    progress: 'selesai',
    year: '2026',
    verifyUrl: 'https://coursera.org/verify/specialization/A1PTCTC1NKSD',
  },
];
