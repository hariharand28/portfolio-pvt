// data/skills.ts
export interface SkillGroup {
  id: string;
  label: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  weight: 'primary' | 'secondary' | 'tertiary';
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    skills: [
      { name: 'C++', weight: 'primary' },
      { name: 'JavaScript', weight: 'primary' },
      { name: 'TypeScript', weight: 'primary' },
      { name: 'Python', weight: 'secondary' },
      { name: 'Java', weight: 'secondary' },
      { name: 'C', weight: 'secondary' },
    ],
  },
  {
    id: 'frontend-mobile',
    label: 'Frontend & Mobile',
    skills: [
      { name: 'React.js', weight: 'primary' },
      { name: 'Next.js', weight: 'primary' },
      { name: 'React Native', weight: 'primary' },
      { name: 'Expo', weight: 'secondary' },
      { name: 'Tailwind CSS', weight: 'secondary' },
      { name: 'HTML5', weight: 'tertiary' },
      { name: 'CSS3', weight: 'tertiary' },
    ],
  },
  {
    id: 'backend-db',
    label: 'Backend & Database',
    skills: [
      { name: 'Node.js', weight: 'primary' },
      { name: 'Express.js', weight: 'secondary' },
      { name: 'PostgreSQL', weight: 'secondary' },
      { name: 'Supabase', weight: 'secondary' },
      { name: 'Prisma', weight: 'secondary' },
    ],
  },
  {
    id: 'tools-cloud',
    label: 'Tools & Cloud',
    skills: [
      { name: 'Git', weight: 'primary' },
      { name: 'GitHub Actions', weight: 'secondary' },
      { name: 'Vercel', weight: 'secondary' },
      { name: 'Render', weight: 'tertiary' },
    ],
  },
  {
    id: 'security-systems',
    label: 'Security & Systems',
    skills: [
      { name: 'JWT Auth', weight: 'secondary' },
      { name: 'RBAC', weight: 'secondary' },
      { name: 'Linux', weight: 'secondary' },
      { name: 'Kali Linux', weight: 'tertiary' },
    ],
  },
  {
    id: 'core',
    label: 'Core CS',
    skills: [
      { name: 'DSA', weight: 'primary' },
      { name: 'OOP', weight: 'secondary' },
      { name: 'REST API Design', weight: 'secondary' },
    ],
  },
];

// Flat list for marquee — all skills in sequence for rows
export const allSkills = skillGroups.flatMap((g) => g.skills);

export const marqueeRow1 = [
  'C++', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'PostgreSQL',
  'React Native', 'Python', 'Tailwind CSS', 'Express.js', 'Supabase',
  'Git', 'DSA', 'JWT Auth', 'GitHub Actions', 'Vercel',
];

export const marqueeRow2 = [
  'JavaScript', 'Prisma', 'Java', 'Expo', 'C', 'RBAC',
  'Linux', 'REST API Design', 'OOP', 'Render', 'Kali Linux',
  'HTML5', 'CSS3', 'TypeScript', 'Node.js', 'Next.js',
];
