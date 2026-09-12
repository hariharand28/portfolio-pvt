// data/achievements.ts
export interface Achievement {
  id: string;
  rank: string;
  rankLabel: string;
  title: string;
  organizer: string;
  period: string;
  description: string;
  tech?: string[];
}

export const achievements: Achievement[] = [
  {
    id: 'codefest',
    rank: 'TOP',
    rankLabel: 'Finalist',
    title: 'Summer of Codefest 2.0 \'26',
    organizer: 'GSOC Club, VIT Bhopal',
    period: '2026',
    description:
      'Collaborated as part of Team Power Players to design and build an Agentic Student Study Planner — an AI-driven academic management system.',
  },
  {
    id: 'techsprint',
    rank: 'TOP 10',
    rankLabel: 'Finalist',
    title: 'Tech Sprint Hackathon',
    organizer: 'GDGoC-CIT',
    period: '2025',
    description:
      'Collaborated with teammates to brainstorm, design, and develop a functional MVP within a limited timeframe. Focused on rapid prototyping and effective project presentation.',
  },
  {
    id: 'exploitx',
    rank: 'TOP 7',
    rankLabel: 'Finalist',
    title: 'ExploitX Hackathon — Jan-Vaani',
    organizer: 'ExploitX',
    period: '2025',
    description:
      'Developed a multi-modal citizen advocate platform integrating an AI Voice-First Assistant and a real-time Fake News Sentinel — addressing civic misinformation at scale.',
  },
];
