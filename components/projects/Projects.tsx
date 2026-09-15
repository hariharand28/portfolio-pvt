'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Github } from '@/components/icons/Icons';
import { projects, type Project } from '@/data/projects';
import { ScrollReveal } from '@/components/effects/ScrollReveal';

const PROJECT_REPOS: Record<string, string> = {
  repairx: 'https://github.com/hariharand28/repairx',
  zerowaste: 'https://github.com/hariharand28/zerowaste',
  sentinelweb: 'https://github.com/hariharand28/SentinelWeb',
  chronomind: 'https://github.com/hariharand28/chronomind_ai_2.0',
};

const PROJECT_ORDER = [
  'repairx',
  'zerowaste',
  'sentinelweb',
  'chronomind',
];

const PROJECT_IMAGES: Record<string, string> = {
  repairx: '/images/projects/repairx.png',
  zerowaste: '/images/projects/zerowaste.png',
  sentinelweb: '/images/projects/sentinelweb.png',
  chronomind: '/images/projects/chronomind.png',
};

const WEB_POSITIONS = [
  'right-[-85px] top-[-75px] rotate-[10deg]',
  'left-[-90px] bottom-[-85px] rotate-[-15deg]',
  'right-[-80px] bottom-[-90px] rotate-[20deg]',
  'left-[-85px] top-[-75px] rotate-[-12deg]',
];

function getProjectKey(project: Project): string {
  const value = `${project.id} ${project.title}`
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  if (value.includes('repairx')) return 'repairx';
  if (value.includes('zerowaste')) return 'zerowaste';
  if (value.includes('sentinelweb')) return 'sentinelweb';
  if (value.includes('chronomind')) return 'chronomind';

  return '';
}

function createFallbackProject(key: string): Project {
  const fallbackProjects: Record<string, Project> = {
    sentinelweb: {
      id: 'sentinelweb',
      number: '03',
      title: 'SentinelWeb',
      featured: false,
      category: 'SECURITY',
      subtitle: 'Cybersecurity Platform',
      description:
        'A cybersecurity-focused web platform built to explore security monitoring, threat detection, and practical defensive engineering.',
      technologies: ['Python', 'Web', 'Cybersecurity'],
      github: PROJECT_REPOS.sentinelweb,
      live: undefined,
      engineeringNote: '',
    },

    chronomind: {
      id: 'chronomind',
      number: '04',
      title: 'ChronoMind AI',
      category: 'AI',
      featured: false,
      subtitle: 'Intelligent Study Planning Agent',
      description:
        'An intelligent study-planning system that generates adaptive plans, monitors progress, explains changes, and requires user approval before applying schedule updates.',
      technologies: [
        'Python',
        'FastAPI',
        'LangChain',
        'React',
        'SQLite',
        'Google Calendar',
      ],
      github: PROJECT_REPOS.chronomind,
      live: undefined,
      engineeringNote: '',
    },
  };

  return fallbackProjects[key];
}

function getProjectData(key: string): Project | undefined {
  const existing = projects.find(
    (project) => getProjectKey(project) === key,
  );

  if (existing) {
    return existing;
  }

  if (key === 'sentinelweb' || key === 'chronomind') {
    return createFallbackProject(key);
  }

  return undefined;
}

export function Projects() {
  const selectedProjects = PROJECT_ORDER
    .map((key) => getProjectData(key))
    .filter((project): project is Project => Boolean(project));

  return (
    <section
      id="projects"
      className="
        relative
        w-full
        overflow-hidden
        py-20
        sm:py-24
        lg:py-28
      "
      aria-labelledby="projects-heading"
    >
      {/* Background Spider-Man web decorations */}

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="
          pointer-events-none
          absolute
          -left-[190px]
          top-[10%]
          z-0
          h-[500px]
          w-[500px]
          rotate-[-20deg]
          object-contain
          opacity-[0.035]
          mix-blend-screen
        "
      />

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="
          pointer-events-none
          absolute
          -right-[180px]
          bottom-[8%]
          z-0
          h-[500px]
          w-[500px]
          rotate-[25deg]
          object-contain
          opacity-[0.035]
          mix-blend-screen
        "
      />

      <div className="container relative z-10">

        {/* Heading */}

        <ScrollReveal direction="up">
          <div className="max-w-4xl">

            <p
              className="
                mb-4
                text-[11px]
                font-bold
                uppercase
                tracking-[0.28em]
              "
              style={{
                color: '#E10600',
              }}
            >
              Selected Work
            </p>

            <h2
              id="projects-heading"
              className="
                text-[clamp(3.2rem,7vw,6.5rem)]
                font-black
                leading-[0.88]
                tracking-[-0.06em]
              "
              style={{
                color: '#F5F5F5',
                fontFamily:
                  'var(--font-geist-sans), Arial, Helvetica, sans-serif',
              }}
            >
              Projects
            </h2>

            <p
              className="
                mt-4
                max-w-2xl
                text-[15px]
                font-medium
                leading-7
                sm:text-[17px]
                sm:leading-8
              "
              style={{
                color: '#B7B7BA',
              }}
            >
              A selection of software I have built to solve practical
              problems through engineering, experimentation, and
              continuous improvement.
            </p>

          </div>
        </ScrollReveal>

        {/* Projects */}

<div
  className="
    mt-12
    grid
    grid-cols-1
    gap-5
    sm:mt-14
    lg:grid-cols-2
    lg:gap-6
  "
>
          {selectedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const projectKey = getProjectKey(project);

  const repository =
    PROJECT_REPOS[projectKey] ?? project.github;

  const image =
    PROJECT_IMAGES[projectKey];

  const webPosition =
    WEB_POSITIONS[index % WEB_POSITIONS.length];

  const title =
    projectKey === 'chronomind'
      ? 'ChronoMind AI'
      : project.title;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.07, 0.21),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        overflow-hidden
        border
      "
      style={{
        background:
          'linear-gradient(135deg, rgba(14,9,11,0.97), rgba(7,7,8,0.99))',
        borderColor:
          'rgba(255,255,255,0.12)',
      }}
    >

      {/* Top red line */}

      <span
        aria-hidden="true"
        className="
          absolute
          left-0
          top-0
          z-30
          h-[2px]
          w-24
          transition-all
          duration-500
          group-hover:w-44
        "
        style={{
          background:
            'linear-gradient(90deg, #E10600, #FF2635, transparent)',
          boxShadow:
            '0 0 12px rgba(225,6,0,0.32)',
        }}
      />

      {/* Project web */}

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`
          pointer-events-none
          absolute
          z-0
          h-[310px]
          w-[310px]
          object-contain
          mix-blend-screen
          opacity-[0.055]
          transition-all
          duration-700
          group-hover:scale-105
          group-hover:opacity-[0.095]
          ${webPosition}
        `}
        style={{
          filter:
            'brightness(1.2) contrast(1.15) drop-shadow(0 0 12px rgba(225,6,0,0.16))',
        }}
      />

      {/* Content */}

 <div
  className="
    relative
    z-10
    px-5
    pb-6
    pt-5
    sm:px-6
    sm:pb-7
    sm:pt-6
    lg:px-7
    lg:pb-7
    lg:pt-6
  "
>

        {/* Meta */}

        <div className="flex items-center gap-4">

          <span
            className="
              font-mono
              text-[10px]
              font-bold
              tracking-[0.22em]
            "
            style={{
              color: '#E10600',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <span
            aria-hidden="true"
            className="h-px w-7"
            style={{
              background:
                'rgba(255,255,255,0.18)',
            }}
          />

          <span
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-[0.2em]
            "
            style={{
              color: '#858589',
            }}
          >
            {project.category}
          </span>

        </div>

        {/* Demo image */}

        {image && (
          <div
            className="
              relative
              mt-5
              overflow-hidden
              border
            "
            style={{
              borderColor:
                'rgba(255,255,255,0.09)',
              background:
                '#090A0D',
            }}
          >
<img
  src={image}
  alt={`${title} project preview`}
  draggable={false}
  className="
    block
    aspect-[16/8]
    w-full
    object-cover
    transition-transform
    duration-700
    group-hover:scale-[1.015]
  "
/>

            <div
              className="
                pointer-events-none
                absolute
                inset-0
              "
              style={{
                background:
                  'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.22))',
              }}
            />
          </div>
        )}

        {/* Title */}

        <h3
          className="
            mt-5
            text-[clamp(2rem,3.5vw,3.2rem)]
            font-black
            leading-[0.9]
            tracking-[-0.055em]
          "
          style={{
            color: '#F5F5F4',
            fontFamily:
              'var(--font-geist-sans), Arial, Helvetica, sans-serif',
          }}
        >
          {title}
        </h3>

        {/* Subtitle */}

        <p
          className="
            mt-2
            text-[16px]
            font-bold
            leading-7
            sm:text-[17px]
          "
          style={{
            color: '#E1A7A9',
          }}
        >
          {project.subtitle}
        </p>

        {/* Description */}

        <p
          className="
            mt-2
            max-w-3xl
            text-[14px]
            font-medium
            leading-6
            sm:text-[15px]
            sm:leading-7
          "
          style={{
            color: '#B4B4B7',
          }}
        >
          {project.description}
        </p>

        {/* Technologies */}

        <div
          className="
            mt-5
            flex
            max-w-4xl
            flex-wrap
            gap-x-5
            gap-y-2
          "
        >
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="
                text-[11px]
                font-bold
                tracking-[0.04em]
              "
              style={{
                color: '#88888C',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}

        <div className="mt-6 flex items-center gap-6">

          {repository && (
            <a
              href={repository}
              id={`project-${project.id}-github`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                text-[11px]
                font-extrabold
                tracking-[0.12em]
                transition-colors
                duration-300
              "
              style={{
                color: '#F0F0EF',
              }}
            >
              <Github size={15} />

              <span>
                SOURCE
              </span>

              <ArrowUpRight
                size={13}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              id={`project-${project.id}-live`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                text-[11px]
                font-extrabold
                tracking-[0.12em]
                transition-colors
                duration-300
              "
              style={{
                color: '#E10600',
              }}
            >
              <ArrowUpRight size={14} />

              <span>
                LIVE DEMO
              </span>
            </a>
          )}

        </div>

      </div>

      {/* Bottom red hover accent */}

      <motion.span
        aria-hidden="true"
        className="
          absolute
          bottom-0
          left-0
          z-30
          h-[2px]
        "
        initial={{
          width: '0%',
        }}
        whileHover={{
          width: '100%',
        }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          background:
            'linear-gradient(90deg, #E10600, rgba(225,6,0,0.25), transparent)',
        }}
      />

    </motion.article>
  );
}