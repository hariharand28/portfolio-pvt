'use client';

import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { GitHubStats } from '@/lib/github';
import { ScrollReveal } from '@/components/effects/ScrollReveal';

interface GitHubContributionsProps {
  data: GitHubStats;
}

const LEVEL_COLORS: Record<number, string> = {
  0: 'var(--surface-elevated)',
  1: 'rgba(139, 111, 58, 0.25)',
  2: 'rgba(184, 151, 90, 0.45)',
  3: 'rgba(184, 151, 90, 0.70)',
  4: 'rgba(212, 175, 110, 0.90)',
};

export function GitHubContributions({ data }: GitHubContributionsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [tooltip, setTooltip] = useState<{ date: string; count: number; x: number; y: number } | null>(null);

  const allDays = data.weeks.flatMap((w) => w.contributionDays).slice(-365);
  const weeks = [];
  for (let i = 0; i < allDays.length; i += 7) {
    weeks.push(allDays.slice(i, i + 7));
  }

  return (
    <section className="section-padding" aria-labelledby="github-heading">
      <div className="container">
        <ScrollReveal direction="up">
          <p className="section-label">GitHub Activity</p>
          <h2
            id="github-heading"
            className="text-heading-xl mb-4"
            style={{ color: 'var(--silver-bright)' }}
          >
            Consistent output.
          </h2>
        </ScrollReveal>

        {/* Stats row */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-wrap gap-8 mb-10">
            {!data.isFallback && (
              <>
                <StatItem value={data.totalContributions} label="Contributions (Last Year)" />
                <StatItem value={data.longestStreak} label="Longest Streak" suffix=" days" />
                <StatItem value={data.currentStreak} label="Current Streak" suffix=" days" />
              </>
            )}
            <a
              href="https://github.com/hariharand28"
              target="_blank"
              rel="noopener noreferrer"
              id="github-profile-link"
              className="text-label flex items-center gap-1.5 transition-colors duration-200 self-end pb-1"
              style={{ color: 'var(--bronze)', fontSize: '0.7rem', letterSpacing: '0.1em' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--bronze-light)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--bronze)'; }}
            >
              VIEW PROFILE →
            </a>
          </div>
        </ScrollReveal>

        {/* Contribution graph */}
        <motion.div
          ref={ref}
          className="relative overflow-x-auto pb-2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          {data.isFallback ? (
            <div
              className="text-label p-6 text-center"
              style={{
                color: 'var(--silver-muted)',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              Contribution data unavailable — view profile on GitHub
            </div>
          ) : (
            <div className="relative inline-flex gap-1 min-w-full">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-1">
                  {week.map((day, di) => (
                    <motion.div
                      key={day.date}
                      className="rounded-sm cursor-default"
                      style={{
                        width: 'clamp(8px, 1.4vw, 13px)',
                        height: 'clamp(8px, 1.4vw, 13px)',
                        background: LEVEL_COLORS[day.level] || LEVEL_COLORS[0],
                        border: '1px solid rgba(255,255,255,0.04)',
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.2,
                        delay: (wi * 7 + di) * 0.001,
                        ease: 'easeOut',
                      }}
                      onMouseEnter={(e) => {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        setTooltip({
                          date: day.date,
                          count: day.count,
                          x: rect.left,
                          y: rect.top - 36,
                        });
                        (e.currentTarget as HTMLElement).style.transform = 'scale(1.3)';
                      }}
                      onMouseLeave={(e) => {
                        setTooltip(null);
                        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Legend */}
        {!data.isFallback && (
          <div className="flex items-center gap-2 mt-4">
            <span className="text-label" style={{ color: 'var(--silver-muted)', fontSize: '0.62rem' }}>
              LESS
            </span>
            {[0, 1, 2, 3, 4].map((l) => (
              <div
                key={l}
                className="rounded-sm"
                style={{
                  width: 10,
                  height: 10,
                  background: LEVEL_COLORS[l],
                  border: '1px solid rgba(255,255,255,0.04)',
                }}
              />
            ))}
            <span className="text-label" style={{ color: 'var(--silver-muted)', fontSize: '0.62rem' }}>
              MORE
            </span>
          </div>
        )}

        {/* Tooltip */}
        {tooltip && (
          <div
            className="fixed pointer-events-none z-50 text-label px-3 py-1.5"
            style={{
              left: tooltip.x,
              top: tooltip.y,
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border)',
              fontSize: '0.65rem',
              color: 'var(--silver)',
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            {tooltip.count} contribution{tooltip.count !== 1 ? 's' : ''} on {tooltip.date}
          </div>
        )}
      </div>
    </section>
  );
}

function StatItem({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  return (
    <div>
      <div
        className="font-bold"
        style={{
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          color: 'var(--silver-bright)',
          letterSpacing: '-0.03em',
        }}
      >
        {value.toLocaleString()}{suffix}
      </div>
      <div className="text-label mt-1" style={{ color: 'var(--silver-muted)' }}>
        {label}
      </div>
    </div>
  );
}
