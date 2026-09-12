'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  UserRound,
  Code2,
  Target,
} from 'lucide-react';

const WHO_I_AM = [
  'A problem solver who enjoys turning real-world problems into practical software.',
  'A curious builder who learns by building, testing, and improving ideas.',
  'Focused on creating useful, reliable, and maintainable solutions.',
];

const WHAT_I_DO = [
  'Build tech products that solve real-world problems.',
  'Contribute to open source and explore better ways to build.',
  'Keep improving my engineering, AI, and cybersecurity skills.',
];

const MY_GOALS = [
  'Become a stronger software engineer through real projects.',
  'Build products that are useful beyond the classroom.',
  'Keep pushing deeper into AI, cybersecurity, and scalable software.',
];

export function About() {
  return (
    <section
      id="about"
      className="
        relative
        isolate
        overflow-hidden
        py-28
        lg:py-36
      "
      aria-labelledby="about-heading"
    >
      {/* ======================================================
          CUSTOM ABOUT AURORA
         ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          overflow-hidden
        "
      >
        {/* Base */}

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #050608 0%, #08070A 44%, #040508 100%)',
          }}
        />

        {/* Deep red atmosphere */}

        <motion.div
          className="
            absolute
            -left-[18%]
            top-[3%]
            h-[700px]
            w-[700px]
            rounded-full
            blur-[150px]
          "
          animate={{
            x: [0, 35, -20, 0],
            y: [0, -18, 24, 0],
            scale: [1, 1.07, 0.97, 1],
            opacity: [0.78, 0.92, 0.74, 0.78],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(150,8,28,0.34) 0%, rgba(112,7,22,0.17) 40%, rgba(55,3,12,0.04) 68%, transparent 78%)',
          }}
        />

        {/* Warm center */}

        <motion.div
          className="
            absolute
            left-[23%]
            top-[8%]
            h-[560px]
            w-[760px]
            rounded-full
            blur-[125px]
          "
          animate={{
            x: [0, -28, 20, 0],
            y: [0, 16, -12, 0],
            scale: [1, 1.04, 0.98, 1],
            opacity: [0.45, 0.58, 0.40, 0.45],
          }}
          transition={{
            duration: 21,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(ellipse, rgba(181,118,65,0.10) 0%, rgba(134,71,39,0.045) 42%, transparent 72%)',
          }}
        />

        {/* Cool blue atmosphere */}

        <motion.div
          className="
            absolute
            -right-[20%]
            top-[14%]
            h-[700px]
            w-[700px]
            rounded-full
            blur-[155px]
          "
          animate={{
            x: [0, -30, 18, 0],
            y: [0, 24, -18, 0],
            scale: [1, 0.97, 1.06, 1],
            opacity: [0.65, 0.80, 0.60, 0.65],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(18,58,103,0.26) 0%, rgba(12,42,76,0.13) 42%, rgba(8,25,46,0.035) 68%, transparent 78%)',
          }}
        />

        {/* Lower burgundy haze */}

        <motion.div
          className="
            absolute
            left-[15%]
            bottom-[-24%]
            h-[520px]
            w-[900px]
            rounded-full
            blur-[130px]
          "
          animate={{
            x: [0, 25, -18, 0],
            scale: [1, 1.03, 0.98, 1],
          }}
          transition={{
            duration: 23,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(ellipse, rgba(93,8,20,0.18) 0%, rgba(60,5,16,0.07) 48%, transparent 73%)',
          }}
        />

        {/* Flowing red ribbon */}

        <motion.div
          className="
            absolute
            left-[-14%]
            top-[27%]
            h-[120px]
            w-[78%]
            rotate-[-8deg]
            rounded-full
            blur-[34px]
          "
          animate={{
            x: ['0%', '4%', '-2%', '0%'],
            y: [0, -18, 12, 0],
            scaleX: [1, 1.04, 0.98, 1],
            opacity: [0.25, 0.38, 0.22, 0.25],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(185,12,35,0.22), rgba(240,52,67,0.11), transparent)',
          }}
        />

        {/* Flowing blue ribbon */}

        <motion.div
          className="
            absolute
            right-[-18%]
            top-[45%]
            h-[120px]
            w-[70%]
            rotate-[7deg]
            rounded-full
            blur-[34px]
          "
          animate={{
            x: ['0%', '-4%', '2%', '0%'],
            y: [0, 18, -10, 0],
            scaleX: [1, 0.97, 1.035, 1],
            opacity: [0.18, 0.28, 0.16, 0.18],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(49,102,160,0.15), rgba(76,137,200,0.09), transparent)',
          }}
        />

        {/* Soft center halo */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[43%]
            h-[430px]
            w-[760px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            blur-[100px]
          "
          animate={{
            opacity: [0.40, 0.56, 0.36, 0.40],
            scale: [1, 1.025, 0.99, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, rgba(213,176,108,0.014) 34%, transparent 72%)',
          }}
        />

        {/* Red orbital line */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[42%]
            h-[620px]
            w-[1050px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-[50%]
            border
          "
          animate={{
            rotate: [0, 2, -1, 0],
            scale: [1, 1.01, 0.995, 1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            borderColor:
              'rgba(225,6,0,0.045)',
            transform:
              'translate(-50%, -50%) rotate(-9deg)',
          }}
        />

        {/* Blue orbital line */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[43%]
            h-[510px]
            w-[900px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-[50%]
            border
          "
          animate={{
            rotate: [0, -2, 1, 0],
            scale: [1, 0.99, 1.01, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            borderColor:
              'rgba(74,126,180,0.035)',
            transform:
              'translate(-50%, -50%) rotate(12deg)',
          }}
        />

        {/* Small atmospheric lights */}

        <motion.span
          className="
            absolute
            left-[17%]
            top-[35%]
            h-[4px]
            w-[4px]
            rounded-full
          "
          animate={{
            opacity: [0.15, 0.65, 0.15],
            scale: [0.8, 1.5, 0.8],
          }}
          transition={{
            duration: 3.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background: '#FF3044',
            boxShadow:
              '0 0 14px rgba(255,48,68,0.65)',
          }}
        />

        <motion.span
          className="
            absolute
            right-[21%]
            top-[27%]
            h-[3px]
            w-[3px]
            rounded-full
          "
          animate={{
            opacity: [0.10, 0.48, 0.10],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: 4.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          style={{
            background: '#A9D2F2',
            boxShadow:
              '0 0 12px rgba(80,145,205,0.5)',
          }}
        />

        <motion.span
          className="
            absolute
            left-[74%]
            top-[66%]
            h-[3px]
            w-[3px]
            rounded-full
          "
          animate={{
            opacity: [0.08, 0.42, 0.08],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.7,
          }}
          style={{
            background: '#E2B974',
            boxShadow:
              '0 0 11px rgba(226,185,116,0.45)',
          }}
        />

        {/* Top-right web */}

        <motion.img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="
            absolute
            -right-[100px]
            -top-[80px]
            h-[470px]
            w-[470px]
            object-contain
            mix-blend-screen
          "
          animate={{
            rotate: [0, 1.5, -1, 0],
            scale: [1, 1.02, 0.99, 1],
            opacity: [0.035, 0.05, 0.032, 0.035],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            filter:
              'brightness(1.15) contrast(1.08) drop-shadow(0 0 20px rgba(225,6,0,0.13))',
          }}
        />

        {/* Bottom-left web */}

        <motion.img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="
            absolute
            -left-[120px]
            bottom-[-110px]
            h-[400px]
            w-[400px]
            rotate-[-15deg]
            object-contain
            mix-blend-screen
          "
          animate={{
            rotate: [-15, -13, -17, -15],
            scale: [1, 1.02, 0.985, 1],
            opacity: [0.025, 0.038, 0.022, 0.025],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            filter:
              'brightness(1.08) contrast(1.08) drop-shadow(0 0 18px rgba(35,92,145,0.10))',
          }}
        />

        {/* Cinematic diagonal */}

        <motion.div
          className="
            absolute
            left-[-10%]
            top-[58%]
            h-px
            w-[120%]
            rotate-[-6deg]
          "
          animate={{
            opacity: [0.22, 0.42, 0.20, 0.22],
            x: ['0%', '1%', '-1%', '0%'],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(225,6,0,0.09) 28%, rgba(255,255,255,0.03) 50%, rgba(45,103,160,0.07) 72%, transparent)',
          }}
        />

        {/* Top fade */}

        <div
          className="
            absolute
            inset-x-0
            top-0
            h-[22%]
          "
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.32), transparent)',
          }}
        />

        {/* Vignette */}

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 88% 82% at 50% 44%, transparent 28%, rgba(0,0,0,0.60) 100%)',
          }}
        />

        {/* Fine grain */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.016]
          "
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27 viewBox=%270 0 160 160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.25%27/%3E%3C/svg%3E")',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* ======================================================
          CONTENT
         ====================================================== */}

      <div
        className="
          container
          relative
          z-10
          mx-auto
          px-6
          md:px-10
          lg:px-16
        "
      >
        {/* ====================================================
            HEADER
           ==================================================== */}

        <motion.div
          className="
            mx-auto
            max-w-4xl
            text-center
          "
          initial={{
            opacity: 0,
            y: 22,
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
          <h2
            id="about-heading"
            className="
              text-5xl
              font-semibold
              leading-[0.95]
              tracking-[-0.055em]
              sm:text-6xl
              lg:text-7xl
            "
            style={{
              color: '#F2F2F0',
            }}
          >
            <span
              style={{
                background:
                  'linear-gradient(90deg, #F2F2F0 0%, #D4AF6E 48%, #E10600 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              About Me.
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-4xl
              text-[18px]
              font-semibold
              leading-[1.75]
              tracking-[-0.015em]
              sm:text-[20px]
              lg:text-[21px]
            "
            style={{
              color: '#F2F2F0',
              textShadow:
                '0 0 22px rgba(255,255,255,0.06)',
            }}
          >
            I’m a developer who enjoys breaking down real-world problems
            and turning ideas into practical software. I learn by building,
            experimenting, and solving challenges across web, mobile, AI,
            and cybersecurity. Every project is a chance to build something
            useful and become a better engineer.
          </p>

          <motion.div
            className="
              mx-auto
              mt-7
              h-px
              w-24
            "
            initial={{
              scaleX: 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(225,6,0,0.75), rgba(212,175,110,0.75), transparent)',
            }}
          />
        </motion.div>

        {/* ====================================================
            THREE ABOUT CARDS
           ==================================================== */}

        <div
          className="
            mx-auto
            mt-16
            grid
            max-w-6xl
            grid-cols-1
            gap-5
            lg:grid-cols-3
          "
        >
          <InfoCard
            number="01"
            title="Who I Am"
            icon={
              <UserRound
                size={20}
                strokeWidth={1.8}
              />
            }
            delay={0}
            webClass="
              -right-[72px]
              -top-[58px]
              rotate-[8deg]
            "
          >
            <PointList items={WHO_I_AM} />
          </InfoCard>

          <InfoCard
            number="02"
            title="What I Do"
            icon={
              <Code2
                size={20}
                strokeWidth={1.8}
              />
            }
            delay={0.12}
            webClass="
              -left-[82px]
              -bottom-[72px]
              rotate-[-18deg]
            "
          >
            <PointList items={WHAT_I_DO} />
          </InfoCard>

          <InfoCard
            number="03"
            title="My Goals"
            icon={
              <Target
                size={20}
                strokeWidth={1.8}
              />
            }
            delay={0.24}
            webClass="
              -right-[65px]
              -bottom-[70px]
              rotate-[24deg]
            "
          >
            <PointList items={MY_GOALS} />
          </InfoCard>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   INFO CARD
   ============================================================ */

function InfoCard({
  number,
  icon,
  title,
  delay,
  webClass,
  children,
}: {
  number: string;
  icon: ReactNode;
  title: string;
  delay: number;
  webClass: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      className="
        group
        relative
        min-h-[300px]
        overflow-hidden
        border
      "
      style={{
        background:
          'linear-gradient(145deg, rgba(16,10,12,0.91), rgba(7,7,9,0.96))',
        borderColor:
          'rgba(255,255,255,0.115)',
      }}
      initial={{
        opacity: 0,
        y: 28,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
      }}
    >
      {/* Red top accent */}

      <motion.span
        aria-hidden="true"
        className="
          absolute
          left-0
          top-0
          z-20
          h-[2px]
          w-[40%]
        "
        whileHover={{
          width: '68%',
        }}
        transition={{
          duration: 0.45,
        }}
        style={{
          background:
            'linear-gradient(90deg, #E10600, #FF2635, transparent)',
          boxShadow:
            '0 0 14px rgba(225,6,0,0.35)',
        }}
      />

      {/* Blue bottom accent */}

      <span
        aria-hidden="true"
        className="
          absolute
          bottom-0
          right-0
          z-20
          h-px
          w-[30%]
        "
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(42,108,170,0.7))',
        }}
      />

      {/* Web */}

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`
          pointer-events-none
          absolute
          z-0
          h-[330px]
          w-[330px]
          object-contain
          mix-blend-screen
          opacity-[0.18]
          transition-all
          duration-700
          group-hover:scale-105
          group-hover:opacity-[0.24]
          ${webClass}
        `}
        style={{
          filter:
            'brightness(1.35) contrast(1.18) drop-shadow(0 0 14px rgba(225,6,0,0.22))',
        }}
      />

      {/* Readability overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-[1]
        "
        style={{
          background:
            'linear-gradient(135deg, rgba(0,0,0,0.02), rgba(0,0,0,0.28))',
        }}
      />

      {/* Card content */}

      <div
        className="
          relative
          z-10
          flex
          min-h-[300px]
          flex-col
          px-7
          py-7
          lg:px-8
          lg:py-8
        "
      >
        {/* Icon + title + number */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-5
          "
        >
          <div
            className="
              flex
              min-w-0
              items-center
              gap-4
            "
          >
            <motion.div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                border
              "
              whileHover={{
                scale: 1.06,
              }}
              transition={{
                duration: 0.25,
              }}
              style={{
                color: '#F5F5F4',
                background:
                  'rgba(225,6,0,0.08)',
                borderColor:
                  'rgba(225,6,0,0.32)',
                boxShadow:
                  'inset 0 0 16px rgba(225,6,0,0.04)',
              }}
            >
              {icon}
            </motion.div>

            <h3
              className="
                min-w-0
                text-[22px]
                font-extrabold
                leading-tight
                tracking-[-0.025em]
                sm:text-[24px]
              "
              style={{
                color: '#F7F7F5',
                fontFamily:
                  'var(--font-geist-sans), Arial, Helvetica, sans-serif',
              }}
            >
              {title}
            </h3>
          </div>

          <span
            className="
              shrink-0
              font-mono
              text-[10px]
              font-semibold
              tracking-[0.24em]
            "
            style={{
              color:
                'rgba(255,255,255,0.28)',
            }}
          >
            {number}
          </span>
        </div>

        {/* Red underline */}

        <motion.div
          aria-hidden="true"
          className="
            mt-6
            h-px
            w-14
          "
          whileHover={{
            width: 96,
          }}
          transition={{
            duration: 0.45,
          }}
          style={{
            background:
              'linear-gradient(90deg, #E10600, rgba(225,6,0,0))',
            boxShadow:
              '0 0 8px rgba(225,6,0,0.2)',
          }}
        />

        {/* Points */}

        <div
          className="
            mt-6
            max-w-[390px]
          "
        >
          {children}
        </div>

        {/* Bottom ambient light */}

        <motion.span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -bottom-20
            -right-20
            h-40
            w-40
            rounded-full
            blur-3xl
            opacity-0
            transition-opacity
            duration-700
            group-hover:opacity-100
          "
          style={{
            background:
              'rgba(225,6,0,0.08)',
          }}
        />
      </div>
    </motion.article>
  );
}

/* ============================================================
   POINT LIST
   ============================================================ */

function PointList({
  items,
}: {
  items: string[];
}) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div
          key={item}
          className="
            flex
            items-start
            gap-3
          "
        >
          <span
            className="
              mt-[9px]
              h-[5px]
              w-[5px]
              shrink-0
              rounded-full
            "
            style={{
              background: '#E10600',
              boxShadow:
                '0 0 8px rgba(225,6,0,0.62)',
            }}
          />

          <p
            className="
              text-[15px]
              font-medium
              leading-[1.75]
              tracking-[-0.005em]
            "
            style={{
              color: '#D2D3D6',
              fontFamily:
                'var(--font-geist-sans), Arial, Helvetica, sans-serif',
            }}
          >
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}