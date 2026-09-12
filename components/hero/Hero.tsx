'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, useSpring, useTransform } from 'framer-motion';
import { AuroraBackground } from '@/components/effects/AuroraBackground';
import { HeroPortrait } from '@/components/hero/HeroPortrait';
import { ArrowDownRight, Download, Mail, Phone } from 'lucide-react';
import { profile } from '@/data/profile';

interface HeroProps {
  isVisible: boolean;
}

/* ============================================================
   AUTHENTIC SOCIAL ICONS
   Clean, scalable inline SVGs for professional developer brand
   ============================================================ */
const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/hariharand28',
    src: '/images/logos/github.webp',
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    src: '/images/logos/linkedin.webp',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/hariharan2888/',
    src: '/images/logos/LeetCode.png',
  },
  {
    label: 'Email',
    href: 'mailto:hariharand2888@gmail.com',
    src: '/images/logos/email.webp',
  },
];

/* ============================================================
   HERO COMPONENT
   Cinematic Spider-Man inspired developer portfolio Hero
   ============================================================ */

export function Hero({ isVisible }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useSpring(0, {
    stiffness: 55,
    damping: 24,
  });

  const mouseY = useSpring(0, {
    stiffness: 55,
    damping: 24,
  });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      mouseX.set(nx);
      mouseY.set(ny);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    element.addEventListener('mousemove', handleMouseMove);
    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  const textX = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);
  const portraitX = useTransform(mouseX, [-0.5, 0.5], [5, -5]);
  const portraitY = useTransform(mouseY, [-0.5, 0.5], [4, -4]);

  if (!isVisible) return null;

  return (
    <section
      ref={containerRef}
      id="home"
      className="
        relative
        min-h-screen
        w-full
        flex
        items-center
        justify-center
        overflow-x-clip
      "
      aria-label="Hero"
    >
      {/* =====================================================
          BACKGROUND: SPIDER-MAN CINEMATIC NIGHT CITY & AURORA
          ===================================================== */}
      <AuroraBackground className="absolute inset-0" />

      {/* Atmospheric radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 95% 95% at 50% 50%, transparent 40%, rgba(5,5,5,0.88) 100%)',
        }}
      />

      {/* =====================================================
          HERO CONTENT CONTAINER (Bulletproof Flexbox)
          Guarantees clean side-by-side layout on desktop, no collapse
          ===================================================== */}
      <div
        className="
    relative
    z-10
    w-full
    max-w-[1720px]
    mx-auto
    px-8
    sm:px-12
    md:px-16
    lg:px-20
    xl:px-24
    pt-28
    pb-16
    lg:pt-16
    lg:pb-10
    min-h-[calc(100vh-40px)]
    flex
    flex-col
    lg:flex-row
    items-center
    justify-center
    gap-10
    lg:gap-5
  "
        style={{
          overflow: 'visible',
          transform: 'translateX(20px)',
        }}
      >
        {/* ===================================================
            LEFT CONTENT — TYPOGRAPHY, CONTACT, SOCIAL, CTA
            Width ~45% on desktop
            =================================================== */}
        <motion.div
          className="
    relative
    z-20
    flex
    flex-col
    items-center
    lg:items-start
    text-center
    lg:text-left
    w-full
    lg:w-[44%]
    xl:w-[42%]
    shrink-0
  "
          style={{
            x: 'clamp(35px, 5vw, 90px)',
          }}
        >
          {/* Personal Greeting */}
          <motion.div
            className="mb-5 text-silver-bright font-medium text-xl sm:text-[22px] lg:text-[24px] tracking-tight"
            style={{
              color: 'var(--silver-bright)',
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hi! 👋 I&apos;m
          </motion.div>

          {/* Name: HARIHARAN D. (White/Silver with Spider-Man Red D.) */}
          <motion.h1
            className="
  mb-6
  font-bold
  tracking-[-0.045em]
  leading-[0.92]
  whitespace-nowrap
  text-[clamp(3.8rem,5.2vw,6.2rem)]
"
            style={{
              color: 'var(--silver-bright)',
            }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            HARIHARAN{' '}
            <span
              style={{
                color: 'var(--red-accent)',
                display: 'inline-block',
              }}
            >
              D
            </span>
          </motion.h1>

          {/* Role: Computer Science Engineering Student */}
          <motion.p
            className="
  text-xl
  sm:text-[24px]
  lg:text-[26px]
  font-medium
  tracking-tight
  mb-9
"
            style={{
              color: 'var(--silver)',
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Computer Science Engineering Student
          </motion.p>

{/* Contact Information — Single Horizontal Row */}
<motion.div
  className="
    flex
    flex-row
    items-center
    justify-start
    gap-7
    mb-8
    w-full
    whitespace-nowrap
  "
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.55 }}
>
  {/* Phone */}
  <a
    href="tel:+919600949684"
    className="
      flex
      items-center
      gap-3
      text-base
      sm:text-[17px]
      font-normal
      transition-colors
      duration-200
      group
    "
    style={{
      color: 'var(--silver)',
      textDecoration: 'none',
    }}
  >
    <Phone
      size={19}
      strokeWidth={1.8}
      style={{
        color: 'var(--red-accent)',
        flexShrink: 0,
      }}
    />
    <span className="group-hover:text-white transition-colors duration-200">
      +91 9600949684
    </span>
  </a>

  {/* Email */}
  <a
    href="mailto:hariharand2888@gmail.com"
    className="
      flex
      items-center
      gap-3
      text-base
      sm:text-[17px]
      font-normal
      transition-colors
      duration-200
      group
    "
    style={{
      color: 'var(--silver)',
      textDecoration: 'none',
    }}
  >
    <Mail
      size={19}
      strokeWidth={1.8}
      style={{
        color: 'var(--red-accent)',
        flexShrink: 0,
      }}
    />
    <span className="group-hover:text-white transition-colors duration-200">
      hariharand2888@gmail.com
    </span>
  </a>

  {/* Location */}
  <div
    className="
      flex
      items-center
      gap-3
      text-base
      sm:text-[17px]
      font-normal
    "
    style={{
      color: 'var(--silver)',
    }}
  >
    <span
      aria-hidden="true"
      className="flex items-center justify-center w-[19px] h-[19px]"
      style={{
        color: 'var(--red-accent)',
        flexShrink: 0,
      }}
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    </span>

    <span>Kanchipuram, India</span>
  </div>
</motion.div>

{/* ============================================================
    SPIDER-MAN SOCIAL LINKS
    Floating brand marks — no generic app boxes
    ============================================================ */}
<motion.div
  className="
    flex
    items-center
    justify-center
    lg:justify-start
    gap-10
    mb-12
  "
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.68 }}
>
  {SOCIAL_LINKS.map((item) => {
    return (
      <a
        key={item.label}
        href={item.href}
        aria-label={item.label}
        title={item.label}
        target={item.label === 'Email' ? undefined : '_blank'}
        rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
        className="
          group
          relative
          flex
          items-center
          justify-center
          w-[72px]
h-[72px]
sm:w-[78px]
sm:h-[78px]
          rounded-full
          transition-all
          duration-300
        "
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.08), rgba(10,10,12,0.72) 65%, rgba(0,0,0,0.9))',
          border: '1px solid rgba(255,255,255,0.14)',
          boxShadow:
            'inset 0 0 18px rgba(255,255,255,0.025), 0 0 0 rgba(225,6,0,0)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px) scale(1.08)';
          e.currentTarget.style.borderColor = 'rgba(225, 6, 0, 0.75)';
          e.currentTarget.style.background =
            'radial-gradient(circle at 35% 30%, rgba(225,6,0,0.20), rgba(15,8,10,0.88) 68%, rgba(0,0,0,0.95))';
          e.currentTarget.style.boxShadow =
            '0 0 22px rgba(225,6,0,0.28), inset 0 0 16px rgba(225,6,0,0.08)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.borderColor =
            'rgba(255,255,255,0.14)';
          e.currentTarget.style.background =
            'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.08), rgba(10,10,12,0.72) 65%, rgba(0,0,0,0.9))';
          e.currentTarget.style.boxShadow =
            'inset 0 0 18px rgba(255,255,255,0.025), 0 0 0 rgba(225,6,0,0)';
        }}
      >
        {/* subtle web-ring */}
        <span
          className="
            absolute
            inset-[-5px]
            rounded-full
            pointer-events-none
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
          "
          style={{
            border: '1px solid rgba(225,6,0,0.28)',
            boxShadow: '0 0 12px rgba(225,6,0,0.18)',
          }}
        />

        <Image
          src={item.src}
          alt=""
          width={42}
          height={42}
          className="
            relative
            z-10
            object-contain
            transition-all
            duration-300
            group-hover:scale-110
          "
          aria-hidden="true"
        />
      </a>
    );
  })}
</motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="
              flex
              flex-col
              sm:flex-row
              gap-[85px]
              items-center
              lg:items-start
              w-full
              sm:w-auto
            "
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <a
              href="#projects"
              className="
                flex
                items-center
                justify-center
                gap-2.5
                px-9
                h-[56px]
                rounded-xl
                text-[16px]
                font-semibold
                tracking-wider
                w-full
                sm:w-auto
                transition-all
                duration-300
              "
              style={{
                background: 'var(--silver-bright)',
                color: '#050505',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--silver-bright)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              VIEW WORK
              <ArrowDownRight size={17} strokeWidth={2.2} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="
                flex
                items-center
                justify-center
                gap-2.5
                px-8
                h-[52px]
                rounded-xl
                text-[15px]
                font-semibold
                tracking-wider
                w-full
                sm:w-auto
                transition-all
                duration-300
              "
              style={{
                background: '#111113',
                border: '1px solid rgba(255,255,255,0.14)',
                color: 'var(--silver-bright)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(225, 6, 0, 0.6)';
                e.currentTarget.style.background = 'rgba(225, 6, 0, 0.08)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.background = '#111113';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Download size={17} strokeWidth={2} />
              RESUME
            </a>
          </motion.div>
        </motion.div>

        {/* ===================================================
            RIGHT — SUSPENDED PORTRAIT & REALISTIC SPIDER WEB
            Width ~55% on desktop, positioned on the FAR RIGHT
            =================================================== */}
        <motion.div
          className="
            relative
            flex
            items-center
            justify-center
            lg:justify-end
            w-full
            lg:w-[56%]
            xl:w-[58%]
            shrink-0
          "
          style={{
            x: portraitX,
            y: portraitY,
            overflow: 'visible',
          }}
          initial={{
            opacity: 0,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <HeroPortrait isVisible={isVisible} />
        </motion.div>
      </div>
    </section>
  );
}