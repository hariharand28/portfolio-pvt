// data/projects.ts
export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  engineeringNote: string;
  technologies: string[];
  github: string;
  live?: string;
  category: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'repairx',
    number: '01',
    title: 'RepairX',
    subtitle: 'Smart Service Marketplace',
    description:
      'A full-stack service marketplace connecting customers with repair technicians. Features real-time Google Maps tracking, Razorpay payment gateway, QR-based job verification, and zero-downtime CI/CD pipeline.',
    engineeringNote:
      'Implemented strict RBAC across three user tiers (customer, technician, admin) with JWT and Firebase live notifications ensuring sub-100ms push delivery.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Firebase', 'Razorpay'],
    github: 'https://github.com/hariharand28/RepairX',
    live: 'https://repair-x-gamma.vercel.app',
    category: 'Full-Stack',
    featured: true,
  },
  {
    id: 'zerowaste',
    number: '02',
    title: 'ZeroWaste',
    subtitle: 'Food Rescue Mobile App',
    description:
      'A React Native mobile application enabling restaurants to list surplus food for redistribution. Live restaurant inventory, token-authenticated orders, real-time tracking, and normalized relational database design.',
    engineeringNote:
      'Designed a normalized Supabase schema with row-level security policies and real-time subscriptions, eliminating N+1 query patterns across the order pipeline.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'Supabase', 'Expo'],
    github: 'https://github.com/hariharand28/ZeroWaste',
    category: 'Mobile',
    featured: true,
  },
];
