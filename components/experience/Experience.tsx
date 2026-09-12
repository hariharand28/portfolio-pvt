'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { experiences } from '@/data/experience';
import { ScrollReveal } from '@/components/effects/ScrollReveal';

const CERTIFICATES = [
  '/certificates/google-android-developer-internship.pdf',
  '/certificates/zero2site-web-developer-internship.pdf',
];

const COMPANY_LOGOS = [
  '/images/logos/google.webp',
  '/images/logos/zero.png',
];

export function Experience() {
  return (
    <section
      id="experience"
      className="
        relative
        w-full
        overflow-hidden
        py-20
        sm:py-24
        lg:py-28
      "
      aria-labelledby="experience-heading"
    >
      {/* =========================================
          BACKGROUND WEB
         ========================================= */}

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="
          pointer-events-none
          absolute
          -left-[190px]
          top-[8%]
          z-0
          h-[480px]
          w-[480px]
          rotate-[-18deg]
          object-contain
          opacity-[0.028]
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
          -right-[190px]
          bottom-[4%]
          z-0
          h-[500px]
          w-[500px]
          rotate-[22deg]
          object-contain
          opacity-[0.025]
          mix-blend-screen
        "
      />

      <div className="container relative z-10">

        {/* =========================================
            HEADING
           ========================================= */}

        <ScrollReveal direction="up">
          <div className="max-w-4xl">


            <h2
              id="experience-heading"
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
              Experience
            </h2>

            <p
              className="
                mt-6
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
              Practical experience gained through internships,
              real-world development, and hands-on engineering.
            </p>

          </div>
        </ScrollReveal>

        {/* =========================================
            EXPERIENCE TIMELINE
           ========================================= */}

        <div className="relative mt-12 sm:mt-16">

          <TimelineLine count={experiences.length} />

          <div className="flex flex-col gap-7">
            {experiences.map((exp, index) => (
              <ExperienceItem
                key={exp.id}
                item={exp}
                index={index}
                certificate={CERTIFICATES[index]}
                logo={COMPANY_LOGOS[index]}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

/* ==================================================
   TIMELINE
   ================================================== */

function TimelineLine({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    margin: '-15% 0px',
    once: true,
  });

  return (
    <div
      ref={ref}
      className="
        absolute
        left-[12px]
        top-6
        bottom-6
        hidden
        w-px
        sm:block
      "
      style={{
        background:
          'linear-gradient(to bottom, rgba(225,6,0,0.12), rgba(225,6,0,0.8), rgba(225,6,0,0.08))',
      }}
    >
      <motion.div
        className="h-full w-full origin-top"
        initial={{ scaleY: 0 }}
        animate={
          isInView
            ? { scaleY: 1 }
            : { scaleY: 0 }
        }
        transition={{
          duration: 1.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          background:
            'linear-gradient(to bottom, #B00600, #E10600, rgba(225,6,0,0.15))',
          boxShadow:
            '0 0 10px rgba(225,6,0,0.3)',
        }}
      />

      {count > 0 && (
        <motion.span
          aria-hidden="true"
          className="
            absolute
            left-1/2
            top-0
            h-14
            w-[2px]
            -translate-x-1/2
          "
          animate={{
            y: ['0%', '850%'],
            opacity: [0, 0.9, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 1,
          }}
          style={{
            background:
              'linear-gradient(to bottom, transparent, #FF2635, transparent)',
            boxShadow:
              '0 0 9px rgba(255,38,53,0.65)',
          }}
        />
      )}
    </div>
  );
}

/* ==================================================
   EXPERIENCE ITEM
   ================================================== */

function ExperienceItem({
  item,
  index,
  certificate,
  logo,
}: {
  item: (typeof experiences)[0];
  index: number;
  certificate?: string;
  logo?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    margin: '-10% 0px',
    once: true,
  });

  return (
    <motion.article
      ref={ref}
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
            }
          : {
              opacity: 0,
              y: 30,
            }
      }
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        relative
        sm:pl-12
      "
    >
      {/* =========================================
          TIMELINE NODE
         ========================================= */}

      <motion.div
        className="
          absolute
          left-[4px]
          top-8
          z-30
          hidden
          sm:block
        "
        initial={{
          scale: 0,
          opacity: 0,
        }}
        animate={
          isInView
            ? {
                scale: 1,
                opacity: 1,
              }
            : {
                scale: 0,
                opacity: 0,
              }
        }
        transition={{
          duration: 0.45,
          delay: index * 0.12 + 0.15,
        }}
      >
        <div
          className="
            relative
            h-[16px]
            w-[16px]
            rounded-full
          "
          style={{
            background: '#080808',
            border: '1px solid rgba(225,6,0,0.85)',
            boxShadow:
              '0 0 0 4px rgba(225,6,0,0.055), 0 0 15px rgba(225,6,0,0.28)',
          }}
        >
          <motion.span
            className="
              absolute
              inset-[4px]
              rounded-full
            "
            animate={{
              opacity: [0.45, 1, 0.45],
              scale: [0.8, 1.15, 0.8],
            }}
            transition={{
              duration: 1.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: '#E10600',
              boxShadow:
                '0 0 8px rgba(225,6,0,0.85)',
            }}
          />
        </div>
      </motion.div>

      {/* =========================================
          SIMPLE EXPERIENCE CARD
         ========================================= */}

      <div
        className="
          group
          relative
          overflow-hidden
          border
          transition-all
          duration-500
        "
        style={{
          background:
            'linear-gradient(135deg, rgba(13,10,11,0.96), rgba(7,7,8,0.985))',
          borderColor:
            'rgba(255,255,255,0.11)',
        }}
      >

        {/* =====================================
            RED CORNER ACCENT
           ===================================== */}

        <motion.span
          className="
            absolute
            left-0
            top-0
            z-20
            h-[2px]
          "
          initial={{
            width: '55px',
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
              'linear-gradient(90deg, #E10600, #FF2635, transparent)',
            boxShadow:
              '0 0 12px rgba(225,6,0,0.28)',
          }}
        />

        {/* =====================================
            HOVER SCAN
           ===================================== */}

        <motion.span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-y-0
            left-0
            z-[1]
            w-px
          "
          initial={{
            x: 0,
            opacity: 0,
          }}
          whileHover={{
            x: '1000px',
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(255,255,255,0.35), transparent)',
            boxShadow:
              '0 0 14px rgba(255,255,255,0.12)',
          }}
        />

        {/* =====================================
            WEB DECORATION
           ===================================== */}

        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="
            pointer-events-none
            absolute
            right-[-100px]
            top-[-105px]
            z-0
            h-[290px]
            w-[290px]
            rotate-[10deg]
            object-contain
            opacity-[0.038]
            mix-blend-screen
            transition-all
            duration-700
            group-hover:opacity-[0.065]
            group-hover:scale-105
          "
          style={{
            filter:
              'brightness(1.15) contrast(1.15) drop-shadow(0 0 12px rgba(225,6,0,0.13))',
          }}
        />

        {/* =====================================
            CONTENT
           ===================================== */}

        <div
          className="
            relative
            z-10
            px-5
            py-6
            sm:px-7
            sm:py-7
            lg:px-8
            lg:py-8
          "
        >

          {/* TOP ROW */}

          <div
            className="
              flex
              flex-col
              gap-5
              sm:flex-row
              sm:items-start
              sm:justify-between
            "
          >

            {/* Company identity */}

            <div className="flex items-start gap-4">

              {/* Logo */}

              <motion.div
                className="
                  flex
                  h-14
                  w-14
                  shrink-0
                  items-center
                  justify-center
                  border
                "
                whileHover={{
                  scale: 1.04,
                }}
                transition={{
                  duration: 0.25,
                }}
                style={{
                  borderColor:
                    'rgba(255,255,255,0.11)',
                  background:
                    'rgba(255,255,255,0.025)',
                }}
              >
                {logo && (
                  <img
                    src={logo}
                    alt={`${item.company} logo`}
                    draggable={false}
                    className="
                      max-h-9
                      max-w-9
                      object-contain
                    "
                  />
                )}
              </motion.div>

              {/* Company + role */}

              <div>

                <div className="flex items-center gap-3">

                  <span
                    className="
                      font-mono
                      text-[10px]
                      font-bold
                      tracking-[0.2em]
                    "
                    style={{
                      color: '#E10600',
                    }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    className="
                      h-px
                      w-7
                    "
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
                      tracking-[0.18em]
                    "
                    style={{
                      color: '#77777C',
                    }}
                  >
                    EXPERIENCE
                  </span>

                </div>

                <h3
                  className="
                    mt-3
                    text-[clamp(1.65rem,3vw,2.45rem)]
                    font-black
                    leading-[0.95]
                    tracking-[-0.04em]
                  "
                  style={{
                    color: '#F5F5F4',
                    fontFamily:
                      'var(--font-geist-sans), Arial, Helvetica, sans-serif',
                  }}
                >
                  {item.role}
                </h3>

                <p
                  className="
                    mt-2
                    text-[15px]
                    font-bold
                    sm:text-[16px]
                  "
                  style={{
                    color: '#E1A7A9',
                  }}
                >
                  {item.company}
                </p>

              </div>

            </div>

            {/* DATE */}

            <div
              className="
                h-fit
                shrink-0
                border
                px-3
                py-2
              "
              style={{
                borderColor:
                  'rgba(255,255,255,0.08)',
                background:
                  'rgba(255,255,255,0.018)',
              }}
            >
              <span
                className="
                  text-[10px]
                  font-bold
                  tracking-[0.14em]
                "
                style={{
                  color: '#A4A4A8',
                }}
              >
                {item.period}
              </span>
            </div>

          </div>

          {/* DIVIDER */}

          <motion.div
            className="mt-6 h-px w-full origin-left"
            initial={{
              scaleX: 0,
            }}
            animate={
              isInView
                ? {
                    scaleX: 1,
                  }
                : {
                    scaleX: 0,
                  }
            }
            transition={{
              duration: 0.8,
              delay: index * 0.12 + 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              background:
                'linear-gradient(90deg, rgba(225,6,0,0.38), rgba(255,255,255,0.07), transparent)',
            }}
          />

          {/* DESCRIPTION */}

          <p
            className="
              mt-5
              max-w-4xl
              text-[14px]
              font-medium
              leading-7
              sm:text-[15px]
              sm:leading-7
            "
            style={{
              color: '#B6B6BA',
            }}
          >
            {item.description}
          </p>

          {/* CERTIFICATE */}

          {certificate && (
            <div className="mt-6">

              <a
                href={certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  border-b
                  pb-1.5
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.14em]
                  transition-all
                  duration-300
                "
                style={{
                  color: '#F0F0EF',
                  borderColor:
                    'rgba(225,6,0,0.45)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color =
                    '#FF2635';

                  e.currentTarget.style.borderColor =
                    '#E10600';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color =
                    '#F0F0EF';

                  e.currentTarget.style.borderColor =
                    'rgba(225,6,0,0.45)';
                }}
              >
                <FileCheck2 size={14} />

                <span>
                  View Certificate
                </span>

                <ArrowUpRight size={13} />
              </a>

            </div>
          )}

        </div>

        {/* =====================================
            BOTTOM ACCENT
           ===================================== */}

        <motion.div
          aria-hidden="true"
          className="
            absolute
            bottom-0
            left-0
            h-[2px]
          "
          initial={{
            width: '0%',
          }}
          whileHover={{
            width: '100%',
          }}
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            background:
              'linear-gradient(90deg, #E10600, rgba(225,6,0,0.3), transparent)',
          }}
        />

      </div>
    </motion.article>
  );
}