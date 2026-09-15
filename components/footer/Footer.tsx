'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

const NAV_ITEMS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({
  onReplayIntro: _onReplayIntro,
}: {
  onReplayIntro?: () => void;
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 450);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #060608 0%, #080205 100%)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* =========================================================
          SPIDER-MAN WEB DETAILS
      ========================================================== */}

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute -left-[125px] -top-[95px] h-[300px] w-[300px] object-contain opacity-[0.045]"
        style={{
          transform: 'rotate(-18deg)',
        }}
      />

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute -bottom-[115px] -right-[95px] h-[280px] w-[280px] object-contain opacity-[0.035]"
        style={{
          transform: 'rotate(155deg)',
        }}
      />

      {/* subtle red glow */}
      <div
        className="pointer-events-none absolute bottom-[-180px] left-1/2 h-[300px] w-[650px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(180,10,32,0.10), transparent 70%)',
        }}
      />

      {/* =========================================================
          MAIN FOOTER
      ========================================================== */}

      <div className="container relative z-10 mx-auto max-w-[1500px] px-6 py-8 md:px-10 md:py-9">
        {/* =======================================================
            TOP ROW
        ======================================================== */}

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* =====================================================
              BRAND
          ====================================================== */}

          <div className="flex items-center gap-4">
            <img
              src="/images/brand/logo.png"
              alt="Hariharan D"
              draggable={false}
              className="h-[85px] w-[85px] object-contain md:h-[92px] md:w-[92px]"
            />

            <div>
              <div
                className="font-black tracking-[0.09em]"
                style={{
                  color: '#F5F5F5',
                  fontSize: '1.25rem',
                  lineHeight: 1,
                }}
              >
                HARIHARAN D
              </div>

              <div
                className="mt-2 font-bold uppercase"
                style={{
                  color: '#E31B2F',
                  fontSize: '0.62rem',
                  letterSpacing: '0.18em',
                }}
              >
                Portfolio
              </div>
            </div>
          </div>

          {/* =====================================================
              NAVIGATION
          ====================================================== */}

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:justify-end"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative py-1 transition-colors duration-200"
                style={{
                  color: 'rgba(255,255,255,0.72)',
                  fontSize: '1rem',
                  fontWeight: 750,
                  textDecoration: 'none',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.color =
                    'rgba(255,255,255,0.67)';
                }}
              >
                {item.label}

                <span
                  className="absolute bottom-0 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{
                    background: '#E31B2F',
                  }}
                />
              </a>
            ))}
          </nav>
        </div>

        {/* =======================================================
            DIVIDER
        ======================================================== */}

        <div
          className="my-7 h-px"
          style={{
            background:
              'linear-gradient(90deg, rgba(227,27,47,0.28), rgba(255,255,255,0.07), transparent)',
          }}
        />

        {/* =======================================================
            SOCIAL + COPYRIGHT
        ======================================================== */}

        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Social */}

          <div className="flex items-center gap-3">
             <FooterSocial
            href={profile.github}
            label="GitHub"
            logo="/images/logos/github.webp"
          />

          <FooterSocial
            href={profile.linkedin}
            label="LinkedIn"
            logo="/images/logos/linkedin.webp"
          />

          <FooterSocial
            href={profile.leetcode}
            label="LeetCode"
            logo="/tech/leetcode.png"
          />

          <FooterSocial
            href={`mailto:${profile.email}`}
            label="Email"
            logo="/images/logos/email.webp"
          />
          </div>

         
        </div>
      </div>

      {/* =========================================================
          BACK TO TOP
      ========================================================== */}

      <button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        className={`fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
          showTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
        style={{
          borderColor: 'rgba(227,27,47,0.38)',
          background: 'rgba(7,7,9,0.95)',
          color: 'rgba(255,255,255,0.78)',
          boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.background = '#B51224';
          event.currentTarget.style.color = '#FFFFFF';
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.background =
            'rgba(7,7,9,0.95)';
          event.currentTarget.style.color =
            'rgba(255,255,255,0.78)';
        }}
      >
        <ArrowUp size={17} />
      </button>
    </footer>
  );
}

/* ===============================================================
   SOCIAL
================================================================ */

function FooterSocial({
  href,
  label,
  logo,
  icon,
  fallback,
}: {
  href: string;
  label: string;
  logo?: string;
  icon?: React.ReactNode;
  fallback?: string;
}) {
  const isMail = href.startsWith('mailto:');

  return (
    <a
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noopener noreferrer'}
      aria-label={label}
className="group relative flex h-14 w-14 items-center justify-center rounded-xl border transition-all duration-200"
      style={{
        borderColor: 'rgba(255,255,255,0.09)',
        background: 'rgba(255,255,255,0.025)',
        textDecoration: 'none',
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.borderColor =
          'rgba(227,27,47,0.46)';
        event.currentTarget.style.background =
          'rgba(227,27,47,0.08)';
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.borderColor =
          'rgba(255,255,255,0.09)';
        event.currentTarget.style.background =
          'rgba(255,255,255,0.025)';
      }}
    >
      {logo ? (
        <img
          src={logo}
          alt={`${label} logo`}
className="h-9 w-9 object-contain opacity-90 transition-transform duration-200 group-hover:scale-110"        />
      ) : fallback ? (
        <span
          className="font-black"
          style={{
            color: 'rgba(255,255,255,0.78)',
            fontSize: '1.15rem',
            lineHeight: 1,
          }}
        >
          {fallback}
        </span>
      ) : (
        <span
          style={{
            color: 'rgba(255,255,255,0.72)',
          }}
        >
          {icon}
        </span>
      )}

      <ArrowUpRight
        size={9}
        className="absolute right-1 top-1 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-70"
        style={{
          color: '#E31B2F',
        }}
      />
    </a>
  );
}
