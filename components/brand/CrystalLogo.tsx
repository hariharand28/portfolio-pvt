'use client';

import { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CrystalLogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
  mouseX?: number;
  mouseY?: number;
}

export function CrystalLogo({
  size = 48,
  className,
  animated = false,
  mouseX = 0,
  mouseY = 0,
}: CrystalLogoProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!animated || !svgRef.current) return;
    const svg = svgRef.current;
    // Subtle lighting shift based on mouse position
    const rotX = mouseY * 8;
    const rotY = mouseX * -8;
    svg.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    svg.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)';
  }, [animated, mouseX, mouseY]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('crystal-logo', className)}
      aria-label="Hariharan D — Crystalline Logo"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <defs>
        {/* Silver gradient — primary facets */}
        <linearGradient id="silver-main" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A9DA3" />
          <stop offset="35%" stopColor="#D7D9DC" />
          <stop offset="65%" stopColor="#F2F2F0" />
          <stop offset="100%" stopColor="#6B6E74" />
        </linearGradient>

        {/* Bronze accent gradient */}
        <linearGradient id="bronze-accent" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B6F3A" />
          <stop offset="50%" stopColor="#D4AF6E" />
          <stop offset="100%" stopColor="#B8975A" />
        </linearGradient>

        {/* Dark fill for inner facets */}
        <linearGradient id="graphite-fill" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E0E0E" />
          <stop offset="100%" stopColor="#1C1C1E" />
        </linearGradient>

        {/* Bright highlight */}
        <linearGradient id="highlight" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ── OUTER FRAME — diamond/crystal silhouette ── */}
      {/* Main crystalline diamond shape */}
      <polygon
        points="50,4 92,28 92,72 50,96 8,72 8,28"
        fill="url(#graphite-fill)"
        stroke="url(#silver-main)"
        strokeWidth="0.8"
      />

      {/* ── TOP CROWN FACETS ── */}
      <polygon points="50,4 70,20 50,26 30,20" fill="url(#silver-main)" opacity="0.9" />
      <polygon points="50,4 92,28 70,20" fill="#D7D9DC" opacity="0.5" />
      <polygon points="50,4 8,28 30,20" fill="#9A9DA3" opacity="0.4" />

      {/* ── BOTTOM BASE FACETS ── */}
      <polygon points="50,96 70,80 50,74 30,80" fill="url(#silver-main)" opacity="0.7" />
      <polygon points="50,96 92,72 70,80" fill="#6B6E74" opacity="0.5" />
      <polygon points="50,96 8,72 30,80" fill="#9A9DA3" opacity="0.4" />

      {/* ── LEFT FACETS ── */}
      <polygon points="8,28 30,20 30,50 8,50" fill="#4A4D53" opacity="0.7" />
      <polygon points="8,50 30,50 30,80 8,72" fill="#2C2C2E" opacity="0.8" />

      {/* ── RIGHT FACETS ── */}
      <polygon points="92,28 70,20 70,50 92,50" fill="#D7D9DC" opacity="0.4" />
      <polygon points="92,50 70,50 70,80 92,72" fill="#9A9DA3" opacity="0.35" />

      {/* ── GEOMETRIC "H" HIDDEN INSIDE — using negative space ── */}
      {/* Left vertical bar of H */}
      <rect x="24" y="32" width="10" height="36" rx="1" fill="url(#graphite-fill)" opacity="0.95" />
      {/* Right vertical bar of H */}
      <rect x="66" y="32" width="10" height="36" rx="1" fill="url(#graphite-fill)" opacity="0.95" />
      {/* Crossbar of H — with bronze accent */}
      <rect x="24" y="46" width="52" height="8" rx="1" fill="url(#bronze-accent)" opacity="0.85" />

      {/* ── FACET HIGHLIGHTS ── */}
      {/* Top bright edge */}
      <line x1="50" y1="4" x2="70" y2="20" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.7" />
      <line x1="50" y1="4" x2="30" y2="20" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.4" />

      {/* Inner geometry lines */}
      <line x1="30" y1="20" x2="30" y2="80" stroke="url(#silver-main)" strokeWidth="0.5" opacity="0.3" />
      <line x1="70" y1="20" x2="70" y2="80" stroke="url(#silver-main)" strokeWidth="0.5" opacity="0.3" />
      <line x1="30" y1="50" x2="8" y2="50" stroke="url(#silver-main)" strokeWidth="0.4" opacity="0.25" />
      <line x1="70" y1="50" x2="92" y2="50" stroke="url(#silver-main)" strokeWidth="0.4" opacity="0.25" />

      {/* ── BRONZE CORNER ACCENTS ── */}
      <circle cx="50" cy="4" r="1.5" fill="url(#bronze-accent)" />
      <circle cx="50" cy="96" r="1.5" fill="url(#bronze-accent)" opacity="0.6" />

      {/* ── BRIGHT HIGHLIGHT — top left facet ── */}
      <polygon points="50,4 70,20 50,26 30,20" fill="url(#highlight)" opacity="0.3" />

      {/* ── OUTER EDGE ── */}
      <polygon
        points="50,4 92,28 92,72 50,96 8,72 8,28"
        fill="none"
        stroke="url(#silver-main)"
        strokeWidth="0.6"
        opacity="0.6"
      />
    </svg>
  );
}

// Compact version for navbar
export function CrystalLogoCompact({ size = 32, className }: { size?: number; className?: string }) {
  return <CrystalLogo size={size} className={className} />;
}
