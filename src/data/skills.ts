// Strip Skill & Tools, dari docs/CONTENT.md (bagian "Skill & Tools").
export type Tool = { name: string; note?: string };
export type SkillGroup = { label: string; items: string[] };

export const tools: Tool[] = [
  { name: 'Figma', note: 'utama' },
  { name: 'Maze', note: 'usability testing' },
  { name: 'Canva', note: 'desain grafis dasar' },
  { name: 'HTML & CSS dasar' },
];

export const skillGroups: SkillGroup[] = [
  { label: 'Riset', items: ['wawancara', 'persona', 'user journey map', 'design thinking'] },
  { label: 'Desain', items: ['wireframing', 'prototyping', 'UI components', 'UI/visual design', 'interaction design'] },
  { label: 'Evaluasi', items: ['usability testing', 'analisis feedback'] },
];
