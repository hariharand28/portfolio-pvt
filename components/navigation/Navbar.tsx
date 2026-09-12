'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sun, Moon, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isVisible: boolean;
}

export function Navbar({ isVisible }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useEffect(() => setMounted(true), []);

  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 50);
  });

  // Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  if (!isVisible) return null;

  return (
    <>
      <motion.header
        id="navbar"
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        role="banner"
      >
        {/* ============================================================
            NAVBAR BACKGROUND & AMBIENT SPIDER-WEB TEXTURE
            ============================================================ */}
        <div
          className="absolute inset-0 transition-all duration-300 pointer-events-none"
          style={{
            background: scrolled ? 'rgba(5, 5, 7, 0.92)' : 'rgba(6, 6, 8, 0.65)',
            backdropFilter: scrolled ? 'blur(24px) saturate(190%)' : 'blur(16px) saturate(160%)',
            WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(190%)' : 'blur(16px) saturate(160%)',
            borderBottom: scrolled
              ? '1px solid rgba(255, 255, 255, 0.08)'
              : '1px solid rgba(255, 255, 255, 0.04)',
          }}
        >
          {/* Subtle gossamer spider-web detail in top-left corner */}
          <svg
            viewBox="0 0 260 80"
            className="absolute top-0 left-0 h-full w-[260px] opacity-25 select-none pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M 0 0 L 220 75" stroke="rgba(255, 50, 65, 0.45)" strokeWidth="0.75" />
            <path d="M 0 25 L 180 80" stroke="rgba(240, 245, 255, 0.35)" strokeWidth="0.65" />
            <path d="M 0 50 L 120 80" stroke="rgba(240, 245, 255, 0.3)" strokeWidth="0.6" />
            <path d="M 50 15 Q 70 35 60 55" stroke="rgba(255, 50, 65, 0.35)" strokeWidth="0.6" />
            <path d="M 110 32 Q 135 55 120 75" stroke="rgba(240, 245, 255, 0.3)" strokeWidth="0.6" />
            <circle cx="50" cy="15" r="1.2" fill="#FF4050" opacity="0.7" />
            <circle cx="110" cy="32" r="1.2" fill="#FFFFFF" opacity="0.6" />
          </svg>

          {/* Subtle gossamer spider-web detail in top-right corner */}
          <svg
            viewBox="0 0 260 80"
            className="absolute top-0 right-0 h-full w-[260px] opacity-25 select-none pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M 260 0 L 40 75" stroke="rgba(0, 185, 255, 0.4)" strokeWidth="0.75" />
            <path d="M 260 25 L 80 80" stroke="rgba(240, 245, 255, 0.35)" strokeWidth="0.65" />
            <path d="M 260 50 L 140 80" stroke="rgba(240, 245, 255, 0.3)" strokeWidth="0.6" />
            <path d="M 210 15 Q 190 35 200 55" stroke="rgba(0, 185, 255, 0.35)" strokeWidth="0.6" />
            <path d="M 150 32 Q 125 55 140 75" stroke="rgba(240, 245, 255, 0.3)" strokeWidth="0.6" />
            <circle cx="210" cy="15" r="1.2" fill="#00B4FF" opacity="0.7" />
            <circle cx="150" cy="32" r="1.2" fill="#FFFFFF" opacity="0.6" />
          </svg>

          {/* Elegant hairline red glow along bottom border */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(225, 6, 0, 0.15) 25%, rgba(225, 6, 0, 0.45) 50%, rgba(0, 168, 255, 0.25) 75%, transparent 100%)',
            }}
          />
        </div>

        {/* ============================================================
            MAIN CONTENT BAR (Aligned pixel-perfectly with Hero padding)
            ============================================================ */}
        <div className="relative w-full max-w-[1640px] mx-auto px-4 sm:px-8 md:px-12 lg:px-14 xl:px-18">
          <div
            className="flex items-center justify-between transition-all duration-300"
            style={{
              height: scrolled ? '68px' : '84px',
            }}
          >
            {/* =========================================================
                BRAND LOGO — Crystalline Spider-Man H Logo (MUCH BIGGER)
                ========================================================= */}
            <Link
              href="/"
              id="navbar-logo"
              className="flex items-center gap-3 sm:gap-4 group select-none shrink-0"
              aria-label="HARIHARAN D — Home"
              style={{ textDecoration: 'none' }}
            >
              <div className="relative flex items-center justify-center">
                {/* Subtle backglow behind logo */}
                <div
                  className="absolute inset-0 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300 blur-md pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 40%, rgba(225, 6, 0, 0.45) 0%, rgba(0, 168, 255, 0.35) 60%, transparent 80%)',
                  }}
                />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/logo.png"
                  alt="Hariharan D Crystalline Logo"
                  aria-hidden="true"
                  width={46}
                  height={60}
                  className="
                    relative
                    z-10
                    w-[36px]
                    h-[48px]
                    sm:w-[44px]
                    sm:h-[58px]
                    object-contain
                    transition-all
                    duration-300
                    ease-out
                    group-hover:scale-105
                  "
                  style={{
                    filter:
                      'drop-shadow(0 0 10px rgba(225, 6, 0, 0.5)) drop-shadow(0 0 18px rgba(0, 168, 255, 0.35))',
                  }}
                />
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col justify-center">
                <span
                  className="
                    text-[14px]
                    sm:text-[16px]
                    font-bold
                    tracking-[0.14em]
                    text-white
                    transition-colors
                    duration-200
                    group-hover:text-white
                  "
                  style={{
                    lineHeight: 1.15,
                  }}
                >
                  HARIHARAN D
                </span>
                <span
                  className="
                    text-[10px]
                    sm:text-[11px]
                    font-semibold
                    tracking-[0.22em]
                    transition-colors
                    duration-200
                  "
                  style={{
                    color: '#FF2E3E',
                    lineHeight: 1.25,
                    marginTop: '2px',
                  }}
                >
                  PORTFOLIO
                </span>
              </div>
            </Link>

            {/* =========================================================
                DESKTOP NAVIGATION LINKS — Much Bigger, Sharper, Professional
                ========================================================= */}
            <nav
              className="hidden md:flex items-center gap-1.5 lg:gap-2.5"
              role="menubar"
              aria-label="Desktop menu"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                const isHovered = hoveredLink === link.label;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    id={`nav-${link.label.toLowerCase()}`}
                    role="menuitem"
                    className="
                      relative
                      px-4
                      py-2
                      rounded-lg
                      text-[15px]
                      lg:text-[16px]
                      font-semibold
                      tracking-[0.06em]
                      transition-all
                      duration-200
                      select-none
                    "
                    style={{
                      color: isActive ? '#FFFFFF' : '#C2C5CC',
                      textDecoration: 'none',
                      textShadow: isActive
                        ? '0 0 12px rgba(255, 45, 60, 0.7)'
                        : isHovered
                        ? '0 0 10px rgba(255, 255, 255, 0.5)'
                        : 'none',
                      background: isHovered
                        ? 'rgba(225, 6, 0, 0.08)'
                        : isActive
                        ? 'rgba(255, 255, 255, 0.04)'
                        : 'transparent',
                      border: isHovered
                        ? '1px solid rgba(225, 6, 0, 0.28)'
                        : isActive
                        ? '1px solid rgba(255, 255, 255, 0.08)'
                        : '1px solid transparent',
                    }}
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    {link.label.toUpperCase()}

                    {/* Active section glowing red underline */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavLine"
                        className="absolute bottom-0.5 left-3 right-3 h-[2.5px] rounded-full pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(90deg, transparent 0%, #E10600 25%, #FF3D4D 50%, #E10600 75%, transparent 100%)',
                          boxShadow: '0 0 10px rgba(225, 6, 0, 0.95)',
                        }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* =========================================================
                RIGHT ACTIONS — Theme Toggle & Mobile Menu
                ========================================================= */}
            <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
              {/* Theme toggle button */}
              {mounted && (
                <button
                  id="theme-toggle"
                  onClick={toggleTheme}
                  className="
                    relative
                    flex
                    items-center
                    justify-center
                    w-10
                    h-10
                    sm:w-11
                    sm:h-11
                    rounded-xl
                    transition-all
                    duration-200
                    shrink-0
                  "
                  style={{
                    color: '#D7D9DC',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    background: 'rgba(255, 255, 255, 0.03)',
                  }}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FFFFFF';
                    e.currentTarget.style.borderColor = 'rgba(225, 6, 0, 0.5)';
                    e.currentTarget.style.background = 'rgba(225, 6, 0, 0.08)';
                    e.currentTarget.style.boxShadow = '0 0 14px rgba(225, 6, 0, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#D7D9DC';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <AnimatePresence mode="wait">
                    {theme === 'dark' ? (
                      <motion.div
                        key="moon"
                        initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
                        transition={{ duration: 0.22 }}
                      >
                        <Moon size={17} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="sun"
                        initial={{ opacity: 0, rotate: 30, scale: 0.7 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: -30, scale: 0.7 }}
                        transition={{ duration: 0.22 }}
                      >
                        <Sun size={17} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              )}

              {/* Mobile hamburger button */}
              <button
                id="mobile-menu-toggle"
                className="
                  md:hidden
                  flex
                  items-center
                  justify-center
                  w-10
                  h-10
                  sm:w-11
                  sm:h-11
                  rounded-xl
                  transition-all
                  duration-200
                  shrink-0
                "
                style={{
                  color: '#D7D9DC',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  background: 'rgba(255, 255, 255, 0.03)',
                }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                  e.currentTarget.style.borderColor = 'rgba(225, 6, 0, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#D7D9DC';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div
                      key="close"
                      initial={{ opacity: 0, rotate: -45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 45 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* ============================================================
          MOBILE NAVIGATION DRAWER — Premium Spider-Man Atmosphere
          ============================================================ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col items-center justify-center md:hidden px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(5, 5, 7, 0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Ambient Red Atmospheric Bloom in Mobile Menu */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(225, 6, 0, 0.18) 0%, transparent 70%)',
              }}
            />

            {/* Mobile Header Brand Icon */}
            <div className="relative mb-10 flex flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/logo.png"
                alt="Hariharan D Logo"
                width={54}
                height={72}
                className="w-[50px] h-[66px] object-contain mb-3"
                style={{
                  filter:
                    'drop-shadow(0 0 12px rgba(225, 6, 0, 0.6)) drop-shadow(0 0 20px rgba(0, 168, 255, 0.4))',
                }}
              />
              <span className="text-lg font-bold tracking-[0.14em] text-white">
                HARIHARAN D
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FF2E3E]">
                PORTFOLIO
              </span>
            </div>

            {/* Mobile Nav Links */}
            <nav className="relative z-10 flex flex-col items-center gap-6 w-full max-w-xs">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.href.replace('#', '');

                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    id={`mobile-nav-${link.label.toLowerCase()}`}
                    className="
                      flex
                      items-center
                      justify-center
                      w-full
                      py-3.5
                      rounded-xl
                      text-xl
                      font-bold
                      tracking-wide
                      transition-all
                      duration-200
                    "
                    style={{
                      color: isActive ? '#FFFFFF' : '#C2C5CC',
                      background: isActive
                        ? 'rgba(225, 6, 0, 0.12)'
                        : 'rgba(255, 255, 255, 0.03)',
                      border: isActive
                        ? '1px solid rgba(225, 6, 0, 0.45)'
                        : '1px solid rgba(255, 255, 255, 0.07)',
                      textDecoration: 'none',
                    }}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label.toUpperCase()}
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
