'use client';

import { CrystalLogoCompact } from '@/components/brand/CrystalLogo';
import { profile } from '@/data/profile';
import { Mail, Code2 } from 'lucide-react';
import { Github, Linkedin } from '@/components/icons/Icons';

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative"
      style={{ borderTop: '1px solid var(--border)' }}
      role="contentinfo"
    >
      <div className="container py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left — Identity */}
          <div className="flex items-center gap-3">
            <CrystalLogoCompact size={24} />
            <div>
              <div
                className="font-semibold text-sm tracking-wider"
                style={{ color: 'var(--silver)', letterSpacing: '0.12em' }}
              >
                HARIHARAN D
              </div>
              <div
                className="text-label mt-0.5"
                style={{ color: 'var(--silver-muted)', fontSize: '0.62rem' }}
              >
                Computer Science Engineering
              </div>
            </div>
          </div>

          {/* Center — social links */}
          <div className="flex items-center gap-5">
            <FooterLink href={profile.github} id="footer-github" label="GitHub" icon={<Github size={14} />} />
            <FooterLink href={profile.linkedin} id="footer-linkedin" label="LinkedIn" icon={<Linkedin size={14} />} />
            <FooterLink href={profile.leetcode} id="footer-leetcode" label="LeetCode" icon={<Code2 size={14} />} />
            <FooterLink href={`mailto:${profile.email}`} id="footer-email" label="Email" icon={<Mail size={14} />} />
          </div>

          {/* Right — byline */}
          <div className="text-right">
            <div
              className="text-label"
              style={{ color: 'var(--silver-muted)', fontSize: '0.65rem' }}
            >
              Built with precision.
            </div>
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="mt-2 text-xs font-mono text-[#B8975A] hover:text-[#D4AF6E] underline underline-offset-4 tracking-wider transition-colors"
              >
                ↻ Replay Intro
              </button>
            )}
            <div
              className="text-label mt-1"
              style={{ color: 'var(--text-tertiary)', fontSize: '0.6rem' }}
            >
              © {year} Hariharan D
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  id,
  label,
  icon,
}: {
  href: string;
  id: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      id={id}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
      aria-label={label}
      className="flex items-center transition-colors duration-200"
      style={{ color: 'var(--silver-muted)' }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.color = 'var(--bronze-light)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = 'var(--silver-muted)';
      }}
    >
      {icon}
    </a>
  );
}
