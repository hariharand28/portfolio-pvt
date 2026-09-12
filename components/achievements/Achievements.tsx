'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { achievements } from '@/data/achievements';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding relative"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="mb-16">
          <p className="section-label">Recognition</p>
          <h2
            id="achievements-heading"
            className="text-heading-xl"
            style={{ color: 'var(--silver-bright)' }}
          >
            Competitive proof.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {achievements.map((item, i) => (
            <AchievementCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({
  item,
  index,
}: {
  item: (typeof achievements)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-5% 0px', once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <div
        className="group flex flex-col md:flex-row md:items-start gap-6 p-6 md:p-8 border relative transition-all duration-300"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--surface)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-bronze)';
          (e.currentTarget as HTMLElement).style.background = 'var(--surface-elevated)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
        }}
      >
        {/* Left — rank badge */}
        <div className="shrink-0 flex flex-col items-start md:items-center md:w-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.15, ease: [0.175, 0.885, 0.32, 1.275] }}
          >
            <div
              className="font-bold leading-none mb-1"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                color: 'var(--bronze-light)',
                letterSpacing: '-0.04em',
              }}
            >
              {item.rank}
            </div>
            <div
              className="text-label"
              style={{ color: 'var(--silver-muted)', fontSize: '0.62rem' }}
            >
              {item.rankLabel.toUpperCase()}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div
          className="hidden md:block w-px self-stretch"
          style={{ background: 'var(--border)' }}
        />

        {/* Right — content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3
              className="font-semibold text-lg"
              style={{ color: 'var(--silver-bright)', lineHeight: 1.25 }}
            >
              {item.title}
            </h3>
            <span
              className="text-label shrink-0"
              style={{ color: 'var(--silver-muted)', fontSize: '0.65rem' }}
            >
              {item.period}
            </span>
          </div>
          <p
            className="text-label mb-3"
            style={{ color: 'var(--bronze)', fontSize: '0.68rem' }}
          >
            {item.organizer}
          </p>
          <p className="text-body" style={{ color: 'var(--text-secondary)' }}>
            {item.description}
          </p>
        </div>

        {/* Top border accent */}
        <div
          className="absolute top-0 right-0 w-12 h-px transition-all duration-300 group-hover:w-24"
          style={{ background: 'var(--bronze)' }}
        />
      </div>
    </motion.div>
  );
}
