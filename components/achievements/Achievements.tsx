'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  Trophy,
} from 'lucide-react';

import { achievements } from '@/data/achievements';
import { ScrollReveal } from '@/components/effects/ScrollReveal';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative isolate overflow-hidden"
      aria-labelledby="achievements-heading"
    >
      {/* =========================================================
          SPIDER-MAN AURORA
      ========================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        {/* Base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(78,7,17,0.30) 0%, rgba(16,3,7,0.76) 46%, rgba(2,2,4,0.99) 88%)',
          }}
        />

        {/* Crimson Aurora */}
        <motion.div
          className="absolute -left-[18%] top-[-5%] h-[60%] w-[52%] rounded-full blur-[145px]"
          animate={{
            x: [0, 28, 0],
            y: [0, -14, 0],
            scale: [1, 1.06, 1],
            opacity: [0.13, 0.22, 0.13],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(210,18,42,0.44) 0%, rgba(105,5,20,0.15) 46%, transparent 74%)',
          }}
        />

        {/* Secondary red atmosphere */}
        <motion.div
          className="absolute left-[25%] top-[34%] h-[45%] w-[52%] rounded-full blur-[170px]"
          animate={{
            x: [-20, 18, -20],
            opacity: [0.04, 0.10, 0.04],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(133,8,26,0.24), transparent 72%)',
          }}
        />

        {/* Cool blue edge */}
        <motion.div
          className="absolute -right-[20%] bottom-[0] h-[60%] w-[48%] rounded-full blur-[150px]"
          animate={{
            x: [0, -24, 0],
            opacity: [0.045, 0.10, 0.045],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(34,66,140,0.24) 0%, rgba(18,30,72,0.08) 46%, transparent 74%)',
          }}
        />

        {/* Center haze */}
        <div
          className="absolute left-1/2 top-1/2 h-[60%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
          style={{
            background:
              'radial-gradient(circle, rgba(144,9,27,0.08), transparent 72%)',
          }}
        />

        {/* =====================================================
            SPIDER WEBS
        ====================================================== */}

        {/* upper-left */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -left-[245px] -top-[220px] h-[620px] w-[620px] object-contain opacity-[0.045]"
          style={{
            transform: 'rotate(-15deg)',
          }}
        />

        {/* upper-right */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -right-[245px] -top-[100px] h-[500px] w-[500px] object-contain opacity-[0.028]"
          style={{
            transform: 'rotate(70deg)',
          }}
        />

        {/* lower-left */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute -bottom-[280px] -left-[170px] h-[520px] w-[520px] object-contain opacity-[0.025]"
          style={{
            transform: 'rotate(152deg)',
          }}
        />

        {/* Fine cinematic line */}
        <div
          className="absolute left-0 right-0 top-[25%] h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(227,27,47,0.28), transparent)',
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 28%, rgba(0,0,0,0.56) 100%)',
          }}
        />
      </div>

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div className="container relative z-10 mx-auto max-w-[1450px] px-6 py-24 md:px-10 md:py-32 lg:py-36">
        {/* =======================================================
            HEADER
        ======================================================== */}

        <ScrollReveal direction="up">
          <div className="max-w-5xl">
            <p
              className="mb-4 uppercase"
              style={{
                color: '#E31B2F',
                fontSize: '0.70rem',
                fontWeight: 900,
                letterSpacing: '0.24em',
              }}
            >
              Recognition
            </p>

            <h2
              id="achievements-heading"
              className="font-black tracking-[-0.055em]"
              style={{
                color: '#F5F5F5',
                fontSize: 'clamp(3.2rem, 7vw, 6.3rem)',
                lineHeight: 0.88,
              }}
            >
              Achievements
              <span
                className="ml-3"
                style={{
                  color: '#E31B2F',
                }}
              >
                
              </span>
            </h2>

            <p
              className="mt-7 max-w-2xl"
              style={{
                color: '#B8B8BC',
                fontSize: '1rem',
                lineHeight: 1.8,
              }}
            >
              Hackathons, engineering challenges, and moments where ideas
              had to become working products.
            </p>
          </div>
        </ScrollReveal>

        {/* =======================================================
            ACHIEVEMENT LIST
        ======================================================== */}

        <div className="relative mt-20">
          {/* Vertical timeline */}
          <div
            className="absolute bottom-8 left-[17px] top-8 hidden w-px md:block"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgba(227,27,47,0.30) 8%, rgba(227,27,47,0.16) 90%, transparent)',
            }}
          />

          <div className="space-y-8">
            {achievements.map((item, index) => (
              <AchievementCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===============================================================
   ACHIEVEMENT CARD
================================================================ */

function AchievementCard({
  item,
  index,
}: {
  item: (typeof achievements)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    margin: '-10% 0px',
    once: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 28,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
            }
          : {
              opacity: 0,
              y: 28,
            }
      }
      transition={{
        duration: 0.7,
        delay: index * 0.10,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative md:pl-[56px]"
    >
      {/* =====================================================
          TIMELINE NODE
      ====================================================== */}

      <motion.div
        className="absolute left-[4px] top-8 hidden md:flex h-[28px] w-[28px] items-center justify-center rounded-full border"
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={
          isInView
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 0.7,
              }
        }
        transition={{
          duration: 0.45,
          delay: index * 0.10 + 0.12,
        }}
        style={{
          borderColor: 'rgba(227,27,47,0.42)',
          background: '#070709',
        }}
      >
        <motion.span
          className="h-2.5 w-2.5 rounded-full"
          animate={{
            opacity: [0.45, 1, 0.45],
            scale: [0.8, 1.12, 0.8],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.25,
          }}
          style={{
            background: '#E31B2F',
            boxShadow: '0 0 10px rgba(227,27,47,0.65)',
          }}
        />
      </motion.div>

      {/* =====================================================
          CARD
      ====================================================== */}

      <div
        className="group relative overflow-hidden border transition-colors duration-400"
        style={{
          borderColor: 'rgba(255,255,255,0.08)',
          background:
            'linear-gradient(145deg, rgba(16,16,18,0.94), rgba(7,7,9,0.97))',
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.borderColor =
            'rgba(227,27,47,0.28)';
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.borderColor =
            'rgba(255,255,255,0.08)';
        }}
      >
        {/* Red top edge */}
        <motion.div
          className="absolute left-0 top-0 h-[2px]"
          initial={{
            width: '60px',
          }}
          whileHover={{
            width: '180px',
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            background:
              'linear-gradient(90deg, #B51224, #E31B2F, transparent)',
          }}
        />

        {/* Right web */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute -right-[120px] -top-[120px] h-[320px] w-[320px] object-contain opacity-[0.025] transition-all duration-700 group-hover:scale-105 group-hover:opacity-[0.045]"
          style={{
            transform: 'rotate(12deg)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[190px_1fr]">
          {/* ===================================================
              RANK
          ==================================================== */}

          <div
            className="border-b p-6 lg:border-b-0 lg:border-r lg:p-7"
            style={{
              borderColor: 'rgba(255,255,255,0.065)',
            }}
          >
            <p
              className="uppercase"
              style={{
                color: 'rgba(255,255,255,0.30)',
                fontSize: '0.56rem',
                fontWeight: 900,
                letterSpacing: '0.18em',
              }}
            >
              Result
            </p>

            <motion.div
              initial={{
                opacity: 0,
                x: -12,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      x: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.5,
                delay: index * 0.10 + 0.18,
              }}
              className="mt-4 font-black tracking-[-0.04em]"
              style={{
                color: '#E31B2F',
                fontSize: 'clamp(2rem, 4vw, 2.7rem)',
                lineHeight: 0.95,
              }}
            >
              {item.rank}
            </motion.div>

            <div
              className="mt-2 font-bold uppercase"
              style={{
                color: '#E7E7E7',
                fontSize: '0.66rem',
                letterSpacing: '0.10em',
              }}
            >
              {item.rankLabel}
            </div>

            <div className="mt-8 flex items-center gap-2 lg:mt-12">
              <CalendarDays
                size={14}
                style={{
                  color: '#E31B2F',
                }}
              />

              <span
                style={{
                  color: 'rgba(255,255,255,0.40)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                }}
              >
                {item.period}
              </span>
            </div>
          </div>

          {/* ===================================================
              CONTENT
          ==================================================== */}

          <div className="p-6 sm:p-8 lg:p-9">
            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Trophy
                  size={14}
                  style={{
                    color: '#E31B2F',
                  }}
                />

                <span
                  className="uppercase"
                  style={{
                    color: '#E31B2F',
                    fontSize: '0.58rem',
                    fontWeight: 900,
                    letterSpacing: '0.15em',
                  }}
                >
                  Achievement
                </span>
              </div>

              <span
                className="h-1 w-1 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.18)',
                }}
              />

              <span
                style={{
                  color: 'rgba(255,255,255,0.38)',
                  fontSize: '0.64rem',
                  fontWeight: 650,
                }}
              >
                {item.organizer}
              </span>
            </div>

            {/* Title */}
            <div className="mt-5 flex items-start justify-between gap-5">
              <h3
                className="max-w-4xl font-black tracking-[-0.03em]"
                style={{
                  color: '#F4F4F4',
                  fontSize: 'clamp(1.55rem, 3vw, 2.25rem)',
                  lineHeight: 1.05,
                }}
              >
                {item.title}
              </h3>

              <motion.div
                whileHover={{
                  x: 4,
                  y: -4,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="hidden shrink-0 sm:block"
                style={{
                  color: 'rgba(227,27,47,0.72)',
                }}
              >
                <ArrowUpRight size={21} />
              </motion.div>
            </div>

            {/* Description */}
            <p
              className="mt-5 max-w-4xl"
              style={{
                color: '#B7B7BB',
                fontSize: '0.9rem',
                lineHeight: 1.85,
              }}
            >
              {item.description}
            </p>

            {/* Optional tech tags */}
            {item.tech && item.tech.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border px-3 py-1.5"
                    style={{
                      borderColor: 'rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.44)',
                      background: 'rgba(255,255,255,0.018)',
                      fontSize: '0.60rem',
                      fontWeight: 750,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Bottom hover line */}
            <motion.div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px]"
              initial={{
                width: '0%',
              }}
              whileHover={{
                width: '100%',
              }}
              transition={{
                duration: 0.5,
              }}
              style={{
                background:
                  'linear-gradient(90deg, #E31B2F, rgba(227,27,47,0.16), transparent)',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}