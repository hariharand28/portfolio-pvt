'use client';

import { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Lenis from 'lenis';
import { HelloIntro } from '@/components/intro/HelloIntro';
import { Navbar } from '@/components/navigation/Navbar';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { SkillsMarquee } from '@/components/skills/SkillsMarquee';
import { Experience } from '@/components/experience/Experience';
import { Projects } from '@/components/projects/Projects';
import { Achievements } from '@/components/achievements/Achievements';
import { Contact } from '@/components/contact/Contact';
import { Footer } from '@/components/footer/Footer';
import type { GitHubStats } from '@/lib/github';

// Lazy-load heavy client-only components
const CrystalCursor = dynamic(
  () => import('@/components/brand/CrystalCursor').then((m) => ({ default: m.CrystalCursor })),
  { ssr: false }
);

const GitHubContributions = dynamic(
  () => import('@/components/stats/GitHubContributions').then((m) => ({ default: m.GitHubContributions })),
  { ssr: false }
);

interface ClientPageProps {
  leetcode: {
    totalSolved: number;
    rank: string;
    contestRating?: number;
    isFallback: boolean;
  };
  github: GitHubStats;
}

export function ClientPage({ leetcode, github }: ClientPageProps) {
  const [introActive, setIntroActive] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('skipIntro')) {
      setIntroActive(false);
      setHeroVisible(true);
    }
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroActive(false);
    setTimeout(() => setHeroVisible(true), 80);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHeroVisible(false);
    setIntroActive(true);
  }, []);

  return (
    <>
      {/* Custom reactive cursor */}
      <CrystalCursor />

      {/* Apple Hello Intro Overlay */}
      {introActive && <HelloIntro onComplete={handleIntroComplete} />}

      {/* Main portfolio surface */}
      <div
        className="grain min-h-screen bg-[#050505] text-[#F2F2F0]"
        style={{
          opacity: introActive ? 0 : 1,
          transition: 'opacity 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Navigation */}
        <Navbar isVisible={!introActive} />

        {/* Main Content Sections */}
        <main id="main-content">
          {/* Hero Section */}
          <Hero isVisible={heroVisible} />

          {/* About + Education */}
          <About />

          {/* Technical Arsenal Marquee */}
          <SkillsMarquee />

          {/* Experience Timeline */}
          <Experience />

          {/* Featured Projects */}
          <Projects />

          {/* Live GitHub Heatmap */}
          <GitHubContributions data={github} />

          {/* Hackathons & Achievements */}
          <Achievements />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer with replay option */}
        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </>
  );
}
