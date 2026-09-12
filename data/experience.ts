// data/experience.ts
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyFull: string;
  period: string;
  startMonth: string;
  endMonth: string;
  year: string;
  description: string;
  type: 'internship' | 'part-time' | 'full-time';
}

export const experiences: ExperienceItem[] = [
  {
    id: 'google-android',
    role: 'Android Developer',
    company: 'Google for Developers',
    companyFull: 'Google for Developers',
    period: 'October – December 2025',
    startMonth: 'Oct',
    endMonth: 'Dec',
    year: '2025',
    description:
      'Virtual internship focused on Android application development under the Google for Developers program.',
    type: 'internship',
  },
  {
    id: 'zero2site',
    role: 'Web Developer Intern',
    company: 'zero2site',
    companyFull: 'zero2site',
    period: 'May 2026',
    startMonth: 'May',
    endMonth: 'May',
    year: '2026',
    description:
      'Developed and optimized responsive, cross-device web interfaces utilizing modern frontend frameworks to enhance the overall user experience.',
    type: 'internship',
  },
];
