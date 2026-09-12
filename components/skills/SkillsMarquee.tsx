'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AuroraBackground } from '@/components/effects/AuroraBackground';

/* ============================================================
   TYPES
   ============================================================ */

type Skill = {
  name: string;
  logo: string;
  href: string;
};

/* ============================================================
   TECH STACK
   ONLY the logos you currently have in /public/tech/
   ============================================================ */

const TECH_STACK: Skill[] = [
  {
    name: 'C',
    logo: '/tech/c.png',
    href: 'https://en.cppreference.com/w/c',
  },
  {
    name: 'C++',
    logo: '/tech/cpp.png',
    href: 'https://isocpp.org/',
  },
  {
    name: 'DSA',
    logo: '/tech/dsa.jpg',
    href: 'https://en.wikipedia.org/wiki/Data_structure',
  },
  {
    name: 'HTML5',
    logo: '/tech/html5.png',
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  {
    name: 'CSS3',
    logo: '/tech/css3.webp',
    href: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  {
    name: 'Java',
    logo: '/tech/java.png',
    href: 'https://www.java.com/',
  },
  {
    name: 'JavaScript',
    logo: '/tech/javascript.webp',
    href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    name: 'Python',
    logo: '/tech/python.webp',
    href: 'https://www.python.org/',
  },
  {
    name: 'React',
    logo: '/tech/react.webp',
    href: 'https://react.dev/',
  },
  {
    name: 'Tailwind CSS',
    logo: '/tech/tailwind.webp',
    href: 'https://tailwindcss.com/',
  },
  {
    name: 'Node.js',
    logo: '/tech/nodejs.svg',
    href: 'https://nodejs.org/',
  },
  {
    name: 'MongoDB',
    logo: '/tech/mongodb.webp',
    href: 'https://www.mongodb.com/',
  },
  {
    name: 'MySQL',
    logo: '/tech/mysql.png',
    href: 'https://www.mysql.com/',
  },
  {
    name: 'Supabase',
    logo: '/tech/supabase.webp',
    href: 'https://supabase.com/',
  },
  {
    name: 'Vercel',
    logo: '/tech/vercel.webp',
    href: 'https://vercel.com/',
  },
  {
    name: 'Kali Linux',
    logo: '/tech/kali-linux.webp',
    href: 'https://www.kali.org/',
  },
];

/* ============================================================
   TOOLS
   ONLY the logos you currently have in /public/tech/
   ============================================================ */

const TOOLS: Skill[] = [
  {
    name: 'VS Code',
    logo: '/tech/vscode.png',
    href: 'https://code.visualstudio.com/',
  },
  {
    name: 'Cursor',
    logo: '/tech/cursor.png',
    href: 'https://www.cursor.com/',
  },
  {
    name: 'GitHub',
    logo: '/tech/github.webp',
    href: 'https://github.com/hariharand28',
  },
  {
    name: 'Git',
    logo: '/tech/git.webp',
    href: 'https://git-scm.com/',
  },
  {
    name: 'Lovable',
    logo: '/tech/lovable.webp',
    href: 'https://lovable.dev/',
  },
  {
    name: 'Canva',
    logo: '/tech/canva.webp',
    href: 'https://www.canva.com/',
  },
  {
    name: 'Claude AI',
    logo: '/tech/claude-ai.webp',
    href: 'https://claude.ai/',
  },
  {
    name: 'Figma',
    logo: '/tech/figma.webp',
    href: 'https://www.figma.com/',
  },
  {
    name: 'Render',
    logo: '/tech/render.webp',
    href: 'https://render.com/',
  },
  {
    name: 'LeetCode',
    logo: '/tech/leetcode.png',
    href: 'https://leetcode.com/u/hariharan2888/',
  },
  {
    name: 'CodeChef',
    logo: '/tech/codechef.png',
    href: 'https://www.codechef.com/users/hariharan2888',
  },
  {
    name: 'Codeforces',
    logo: '/tech/codeforces.webp',
    href: 'https://codeforces.com/profile/hariharan2888',
  },
  {
    name: 'HackerRank',
    logo: '/tech/hackerrank.png',
    href: 'https://www.hackerrank.com/profile/hariharand_cse21',
  },
];

/* ============================================================
   VISUAL ACCENTS
   ============================================================ */

const redAccentSkills = new Set([
  'C++',
  'JavaScript',
  'Python',
  'React',
  'Node.js',
  'Supabase',
  'Vercel',
]);

/* ============================================================
   SINGLE SKILL ITEM
   NO OUTER CIRCLE
   NO CAPSULE
   NO BOX
   ============================================================ */

function SkillItem({ skill }: { skill: Skill }) {
  const accented = redAccentSkills.has(skill.name);

  return (
    <a
      href={skill.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${skill.name}`}
      className="
        group
        relative
        flex
        shrink-0
        items-center
        gap-4
        px-7
        py-4
        no-underline
      "
    >
      {/* Very subtle ambient hover light */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-16
          w-28
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          opacity-0
          blur-2xl
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          background: accented
            ? 'radial-gradient(circle, rgba(225,6,0,0.18), transparent 72%)'
            : 'radial-gradient(circle, rgba(70,105,145,0.10), transparent 72%)',
        }}
      />

      {/* Actual logo — deliberately no circle around it */}
      <motion.img
        src={skill.logo}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="
          relative
          z-10
          h-[42px]
          w-[42px]
          shrink-0
          object-contain
          transition-all
          duration-300
          group-hover:scale-[1.14]
          group-hover:brightness-125
        "
        whileHover={{
          rotate: accented ? [0, -2, 2, 0] : 0,
        }}
        transition={{
          duration: 0.35,
        }}
      />

      {/* Name */}
      <span
        className="
          relative
          z-10
          whitespace-nowrap
          text-[16px]
          font-bold
          tracking-[-0.015em]
          transition-all
          duration-300
          group-hover:text-white
        "
        style={{
          color: accented ? '#F2F2F0' : '#C7C9CE',
        }}
      >
        {skill.name}
      </span>

      {/* Tiny Spider-Man signal */}
      <span
        aria-hidden="true"
        className="
          relative
          z-10
          h-[4px]
          w-[4px]
          shrink-0
          rounded-full
          opacity-60
          transition-all
          duration-300
          group-hover:scale-[1.8]
          group-hover:opacity-100
        "
        style={{
          background: accented
            ? '#E10600'
            : 'rgba(255,255,255,0.24)',
          boxShadow: accented
            ? '0 0 9px rgba(225,6,0,0.7)'
            : 'none',
        }}
      />
    </a>
  );
}

/* ============================================================
   GUARANTEED CONTINUOUS MARQUEE
   Three identical sequences.
   We move exactly one sequence width.
   No blank gaps.
   ============================================================ */

function SkillMarqueeRow({
  skills,
  reverse = false,
}: {
  skills: Skill[];
  reverse?: boolean;
}) {
  const sequence = useMemo(
    () => [...skills, ...skills, ...skills],
    [skills]
  );

  return (
    <div
      className="
        relative
        w-full
        overflow-hidden
      "
      style={{
        maskImage:
          'linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)',
      }}
    >
      <motion.div
        className="
          flex
          w-max
          items-center
        "
        animate={{
          x: reverse
            ? ['-33.333333%', '0%']
            : ['0%', '-33.333333%'],
        }}
        transition={{
          duration: reverse ? 38 : 34,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        }}
      >
        {sequence.map((skill, index) => (
          <SkillItem
            key={`${skill.name}-${index}`}
            skill={skill}
          />
        ))}
      </motion.div>
    </div>
  );
}

/* ============================================================
   SECTION
   ============================================================ */

export function SkillsMarquee() {
  const [activeTab, setActiveTab] =
    useState<'tech' | 'tools'>('tech');

const activeSkills =
  activeTab === 'tech'
    ? TECH_STACK
    : TOOLS;

const rowOne = activeSkills;

const rowTwo = [...activeSkills].reverse();

  return (
    <section
      id="skills"
      className="
        relative
        isolate
        overflow-hidden
        py-28
        lg:py-36
      "
      aria-labelledby="skills-heading"
    >
{/* ======================================================
    SPIDER-MAN CINEMATIC AURORA
    ====================================================== */}

<AuroraBackground className="absolute inset-0" />

{/* Skills-specific atmospheric depth */}

<div
  aria-hidden="true"
  className="
    pointer-events-none
    absolute
    inset-0
    z-[1]
    overflow-hidden
  "
>
  {/* Large red environmental glow */}

  <div
    className="
      absolute
      -left-[12%]
      top-[18%]
      h-[420px]
      w-[420px]
      rounded-full
      blur-[120px]
    "
    style={{
      background:
        'radial-gradient(circle, rgba(225,6,0,0.075), transparent 70%)',
    }}
  />

  {/* Cool blue counter glow */}

  <div
    className="
      absolute
      -right-[10%]
      bottom-[12%]
      h-[460px]
      w-[460px]
      rounded-full
      blur-[130px]
    "
    style={{
      background:
        'radial-gradient(circle, rgba(35,105,185,0.07), transparent 70%)',
    }}
  />

  {/* Web on upper-right */}

  <img
    src="/images/effects/click-web.png"
    alt=""
    aria-hidden="true"
    draggable={false}
    className="
      absolute
      -right-[110px]
      top-[-85px]
      h-[430px]
      w-[430px]
      rotate-[12deg]
      object-contain
      opacity-[0.055]
      mix-blend-screen
    "
    style={{
      filter:
        'brightness(1.15) contrast(1.1) drop-shadow(0 0 18px rgba(225,6,0,0.15))',
    }}
  />

  {/* Web on lower-left */}

  <img
    src="/images/effects/click-web.png"
    alt=""
    aria-hidden="true"
    draggable={false}
    className="
      absolute
      -left-[120px]
      bottom-[-100px]
      h-[390px]
      w-[390px]
      rotate-[-18deg]
      object-contain
      opacity-[0.04]
      mix-blend-screen
    "
    style={{
      filter:
        'brightness(1.05) contrast(1.05) drop-shadow(0 0 16px rgba(25,90,150,0.12))',
    }}
  />

  {/* Fine cinematic diagonal */}

  <div
    className="
      absolute
      left-[-10%]
      top-[56%]
      h-px
      w-[120%]
      rotate-[-5deg]
    "
    style={{
      background:
        'linear-gradient(90deg, transparent, rgba(225,6,0,0.08) 30%, rgba(255,255,255,0.035) 50%, rgba(35,90,145,0.08) 72%, transparent)',
    }}
  />

  {/* Readability vignette */}

  <div
    className="absolute inset-0"
    style={{
      background:
        'radial-gradient(ellipse 88% 90% at 50% 46%, transparent 20%, rgba(0,0,0,0.62) 100%)',
    }}
  />
</div>
      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="container relative z-10 mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          className="mx-auto max-w-5xl text-center"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="section-label mb-5">
            Technical Arsenal
          </p>

          <h2
            id="skills-heading"
            className="
              text-5xl
              font-semibold
              leading-[0.95]
              tracking-[-0.055em]
              text-[#F2F2F0]
              sm:text-6xl
              lg:text-7xl
            "
          >
            Architected for
            <br />
            <span
              style={{
                background:
                  'linear-gradient(90deg, #F4F4F2 0%, #D8B66E 48%, #E10600 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              performance.
            </span>
          </h2>

          <div
            className="mx-auto mt-7 h-px w-24"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(225,6,0,0.7), rgba(212,175,110,0.75), transparent)',
            }}
          />
        </motion.div>

        {/* ====================================================
            ONLY TWO OPTIONS
            ==================================================== */}

        <div
          className="
            mt-11
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <button
            type="button"
            onClick={() => setActiveTab('tech')}
            className="
              relative
              min-w-[140px]
              rounded-full
              px-7
              py-3
              text-[12px]
              font-bold
              uppercase
              tracking-[0.12em]
              transition-all
              duration-300
            "
            style={{
              color:
                activeTab === 'tech'
                  ? '#F2F2F0'
                  : '#73757D',
              background:
                activeTab === 'tech'
                  ? 'rgba(225,6,0,0.10)'
                  : 'rgba(10,10,12,0.40)',
              border:
                activeTab === 'tech'
                  ? '1px solid rgba(225,6,0,0.55)'
                  : '1px solid rgba(255,255,255,0.08)',
              boxShadow:
                activeTab === 'tech'
                  ? '0 0 30px rgba(225,6,0,0.09)'
                  : 'none',
            }}
          >
            Tech Stack

            {activeTab === 'tech' && (
              <span
                className="
                  absolute
                  bottom-[-1px]
                  left-1/2
                  h-px
                  w-12
                  -translate-x-1/2
                "
                style={{
                  background:
                    'linear-gradient(90deg, #E10600, #D4AF6E)',
                }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className="
              relative
              min-w-[140px]
              rounded-full
              px-7
              py-3
              text-[12px]
              font-bold
              uppercase
              tracking-[0.12em]
              transition-all
              duration-300
            "
            style={{
              color:
                activeTab === 'tools'
                  ? '#F2F2F0'
                  : '#73757D',
              background:
                activeTab === 'tools'
                  ? 'rgba(225,6,0,0.10)'
                  : 'rgba(10,10,12,0.40)',
              border:
                activeTab === 'tools'
                  ? '1px solid rgba(225,6,0,0.55)'
                  : '1px solid rgba(255,255,255,0.08)',
              boxShadow:
                activeTab === 'tools'
                  ? '0 0 30px rgba(225,6,0,0.09)'
                  : 'none',
            }}
          >
            Tools

            {activeTab === 'tools' && (
              <span
                className="
                  absolute
                  bottom-[-1px]
                  left-1/2
                  h-px
                  w-12
                  -translate-x-1/2
                "
                style={{
                  background:
                    'linear-gradient(90deg, #E10600, #D4AF6E)',
                }}
              />
            )}
          </button>
        </div>
      </div>

      {/* ======================================================
          MOVING LOGOS
          ====================================================== */}

      <motion.div
        key={activeTab}
        className="
          relative
          z-10
          mt-16
        "
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.45,
        }}
      >
        {/* Row 1 */}
  <SkillMarqueeRow
  skills={rowOne}
/>

<div className="h-4" />

<SkillMarqueeRow
  skills={rowTwo}
  reverse
/>
      </motion.div>

      {/* ======================================================
          BOTTOM CINEMATIC SEPARATOR
          ====================================================== */}

      <div className="container relative z-10 mx-auto mt-20 px-6 md:px-10 lg:px-16">
        <div
          className="h-px w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(225,6,0,0.16), rgba(255,255,255,0.08), rgba(28,82,130,0.16), transparent)',
          }}
        />
      </div>
    </section>
  );
}