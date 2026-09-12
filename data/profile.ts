// data/profile.ts — Single source of truth for personal information
export const profile = {
  name: 'HARIHARAN D',
  firstName: 'HARIHARAN',
  lastName: 'D',
  title: 'Computer Science Engineering Student',
  positioning:
    'Computer Science Engineering student with strong problem-solving skills and experience in full-stack web and mobile application development. Interested in Software Engineering, AI, and Cybersecurity.',
  interests: ['Software Engineering', 'AI', 'Cybersecurity'],
  email: 'hariharand2888@gmail.com',
  github: 'https://github.com/hariharand28',
  leetcode: 'https://leetcode.com/u/hariharan2888/',
  leetcodeUsername: 'hariharan2888',
  githubUsername: 'hariharand28',
  // UPDATE THIS with the real LinkedIn URL when available
  linkedin: 'https://linkedin.com/in/hariharan2888',
  location: 'Chennai, India',
} as const;

export const education = {
  institution: 'Chennai Institute of Technology',
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Engineering',
  shortField: 'CSE',
  startYear: 2025,
  endYear: 2029,
  cgpa: 8.98,
} as const;

export const leetcodeStats = {
  // Fallback values — used when live API is unavailable
  problemsSolved: 600,
  rank: 'Knight',
  // Live data fetched from /api/leetcode
} as const;
