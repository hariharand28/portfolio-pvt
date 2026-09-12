'use client';

import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { profile } from '@/data/profile';
import { Mail, Code2 } from 'lucide-react';
import { Github, Linkedin } from '@/components/icons/Icons';

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div
          className="line-separator mb-20"
          style={{ opacity: 0.3 }}
        />

        <div className="max-w-3xl">
          <ScrollReveal direction="up">
            <p className="section-label">Contact</p>
            <h2
              id="contact-heading"
              className="text-heading-xl mb-8"
              style={{ color: 'var(--silver-bright)' }}
            >
              Let&apos;s build something exceptional.
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <p className="text-body-lg mb-12" style={{ color: 'var(--text-secondary)', maxWidth: '48ch' }}>
              Open to software engineering opportunities, collaborations, and conversations about technology.
            </p>
          </ScrollReveal>

          {/* Primary email CTA */}
          <ScrollReveal direction="up" delay={0.2}>
            <MagneticButton>
              <a
                href={`mailto:${profile.email}`}
                id="contact-email-btn"
                className="inline-flex items-center gap-3 px-10 py-4 font-medium transition-all duration-300 mb-12 group"
                style={{
                  background: 'var(--surface-elevated)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--silver)',
                  letterSpacing: '0.04em',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--bronze)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--bronze-light)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--bronze-subtle)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-strong)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--silver)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--surface-elevated)';
                }}
              >
                <Mail size={16} />
                {profile.email}
              </a>
            </MagneticButton>
          </ScrollReveal>

          {/* Social links */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="flex flex-wrap gap-5">
              <SocialLink
                href={profile.github}
                id="contact-github"
                icon={<Github size={16} />}
                label="GitHub"
              />
              <SocialLink
                href={profile.linkedin}
                id="contact-linkedin"
                icon={<Linkedin size={16} />}
                label="LinkedIn"
              />
              <SocialLink
                href={profile.leetcode}
                id="contact-leetcode"
                icon={<Code2 size={16} />}
                label="LeetCode"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  id,
  icon,
  label,
}: {
  href: string;
  id: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <MagneticButton strength={0.25}>
      <a
        href={href}
        id={id}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-5 py-2.5 text-label transition-all duration-200"
        style={{
          border: '1px solid var(--border)',
          color: 'var(--silver-muted)',
          fontSize: '0.72rem',
          letterSpacing: '0.1em',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--bronze)';
          (e.currentTarget as HTMLElement).style.color = 'var(--bronze-light)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
          (e.currentTarget as HTMLElement).style.color = 'var(--silver-muted)';
        }}
      >
        {icon}
        {label.toUpperCase()}
      </a>
    </MagneticButton>
  );
}
