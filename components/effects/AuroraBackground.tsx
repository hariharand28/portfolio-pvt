'use client';

import { useEffect, useRef } from 'react';

interface AuroraBackgroundProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  fadeSpeed: number;
  color: string;
}

export function AuroraBackground({ className }: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const isVisible = useRef(true);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      canvas.style.background =
        'radial-gradient(ellipse 80% 60% at 25% 45%, rgba(120, 12, 18, 0.35) 0%, rgba(5, 5, 5, 0.95) 70%)';
      return;
    }

    const isMobile = window.innerWidth < 768;
    const quality = isMobile ? 0.5 : 0.8;

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * quality);
      canvas.height = Math.floor(window.innerHeight * quality);
      canvas.style.width = '100%';
      canvas.style.height = '100%';

      // Initialize particles
      const count = isMobile ? 22 : 45;
      particlesRef.current = [];
      for (let i = 0; i < count; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.2 - Math.random() * 0.45,
          size: 0.8 + Math.random() * 1.8,
          alpha: Math.random() * 0.5,
          maxAlpha: 0.25 + Math.random() * 0.45,
          fadeSpeed: 0.003 + Math.random() * 0.005,
          color: Math.random() > 0.4 ? '255, 60, 40' : '230, 210, 180',
        });
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      targetMouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener('mousemove', onMouseMove);

    const onVisibilityChange = () => {
      isVisible.current = !document.hidden;
      if (!document.hidden && rafRef.current === null) {
        rafRef.current = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let lastTime = 0;
    const TARGET_FPS = 32;
    const FRAME_INTERVAL = 1000 / TARGET_FPS;

    const render = (timestamp: number) => {
      if (!isVisible.current) {
        rafRef.current = null;
        return;
      }

      const delta = timestamp - lastTime;
      if (delta < FRAME_INTERVAL) {
        rafRef.current = requestAnimationFrame(render);
        return;
      }
      lastTime = timestamp - (delta % FRAME_INTERVAL);

      // Lerp mouse interaction
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.035;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.035;

      timeRef.current += 0.005;
      const t = timeRef.current;
      const { x: mx, y: my } = mouseRef.current;
      const W = canvas.width;
      const H = canvas.height;

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, W, H);

      // ── Layer 1: Volumetric Cinematic Aurora Layers (Spider-Man Crimson + Slate Night) ──
      const auroraLayers = [
        // Left dominant deep crimson bloom (behind typography)
        {
          cx: W * (0.22 + mx * 0.15 + Math.sin(t * 0.6) * 0.05),
          cy: H * (0.42 + my * 0.12 + Math.cos(t * 0.5) * 0.04),
          rx: W * 0.58,
          ry: H * 0.52,
          color1: 'rgba(145, 12, 18, 0.32)',
          color2: 'rgba(5, 5, 5, 0)',
        },
        // Midground warm vermilion atmospheric streak
        {
          cx: W * (0.35 + mx * 0.2 + Math.cos(t * 0.7) * 0.06),
          cy: H * (0.35 + my * 0.15 + Math.sin(t * 0.8) * 0.05),
          rx: W * 0.42,
          ry: H * 0.38,
          color1: 'rgba(180, 20, 20, 0.18)',
          color2: 'rgba(5, 5, 5, 0)',
        },
        // Right side cool moonlight / night city blue undertone (for cinematic depth contrast)
        {
          cx: W * (0.82 - mx * 0.12 + Math.sin(t * 0.5) * 0.04),
          cy: H * (0.55 - my * 0.1 + Math.cos(t * 0.6) * 0.04),
          rx: W * 0.48,
          ry: H * 0.45,
          color1: 'rgba(15, 32, 58, 0.22)',
          color2: 'rgba(5, 5, 5, 0)',
        },
        // Subtle center dark burgundy haze
        {
          cx: W * (0.55 + Math.sin(t * 0.4) * 0.06),
          cy: H * (0.65 + Math.cos(t * 0.3) * 0.05),
          rx: W * 0.5,
          ry: H * 0.35,
          color1: 'rgba(65, 8, 14, 0.22)',
          color2: 'rgba(5, 5, 5, 0)',
        },
      ];

      auroraLayers.forEach(({ cx, cy, rx, ry, color1, color2 }) => {
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);
        ctx.fillStyle = grad;
        ctx.save();
        ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
        ctx.beginPath();
        ctx.arc(cx * Math.max(rx, ry) / rx, cy * Math.max(rx, ry) / ry, Math.max(rx, ry), 0, Math.PI * 2);
        ctx.restore();
        ctx.fillRect(0, 0, W, H);
      });

      // ── Layer 2: Distant City Skyline Silhouettes (Subtle architectural background) ──
      ctx.save();
      ctx.fillStyle = 'rgba(7, 8, 11, 0.88)';

      // Draw stylized city buildings on the bottom & flanks
      const skylinePoints = [
        { x: 0, w: W * 0.12, h: H * 0.44, antenna: false },
        { x: W * 0.08, w: W * 0.09, h: H * 0.38, antenna: false },
        { x: W * 0.15, w: W * 0.07, h: H * 0.3, antenna: false },
        { x: W * 0.25, w: W * 0.06, h: H * 0.22, antenna: false },
        { x: W * 0.34, w: W * 0.08, h: H * 0.18, antenna: false },
        { x: W * 0.45, w: W * 0.07, h: H * 0.2, antenna: false },
        { x: W * 0.54, w: W * 0.09, h: H * 0.17, antenna: false },
        { x: W * 0.65, w: W * 0.08, h: H * 0.24, antenna: false },
        { x: W * 0.74, w: W * 0.1, h: H * 0.34, antenna: false },
        { x: W * 0.85, w: W * 0.08, h: H * 0.52, antenna: true },
        { x: W * 0.92, w: W * 0.1, h: H * 0.62, antenna: false },
      ];

      skylinePoints.forEach((b) => {
        ctx.fillStyle = 'rgba(7, 8, 11, 0.92)';
        ctx.fillRect(b.x, H - b.h, b.w, b.h);

        // Rooftop antenna with pulsing red beacon (matching reference image)
        if (b.antenna) {
          ctx.strokeStyle = 'rgba(100, 105, 115, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(b.x + b.w * 0.5, H - b.h);
          ctx.lineTo(b.x + b.w * 0.5, H - b.h - 28);
          ctx.stroke();

          // Pulsing red beacon
          const beaconAlpha = 0.6 + 0.4 * Math.sin(t * 3.5);
          ctx.fillStyle = `rgba(255, 30, 40, ${beaconAlpha})`;
          ctx.beginPath();
          ctx.arc(b.x + b.w * 0.5, H - b.h - 28, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle glowing window specks in distant architecture
        ctx.fillStyle = 'rgba(255, 190, 120, 0.09)';
        const winCols = Math.max(1, Math.floor(b.w / 14));
        const winRows = Math.max(2, Math.floor(b.h / 22));
        for (let r = 2; r < winRows; r++) {
          for (let c = 1; c < winCols; c++) {
            if ((r * 7 + c * 13) % 4 === 0) {
              ctx.fillRect(b.x + c * 13, H - b.h + r * 19, 2.5, 3.5);
            }
          }
        }
      });

      // Soft fog overlay over skyline bases
      const fogGrad = ctx.createLinearGradient(0, H * 0.55, 0, H);
      fogGrad.addColorStop(0, 'rgba(5, 5, 5, 0)');
      fogGrad.addColorStop(0.65, 'rgba(5, 5, 5, 0.75)');
      fogGrad.addColorStop(1, 'rgba(5, 5, 5, 0.98)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, H * 0.55, W, H * 0.45);
      ctx.restore();

      // ── Layer 3: Floating Cinematic Embers / Dust Particles ──
      ctx.save();
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t + i) * 0.15;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.y < 0) {
          p.y = H + 5;
          p.x = Math.random() * W;
        }
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.maxAlpha * (0.6 + 0.4 * Math.sin(t * 2 + i))})`;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.shadowBlur = p.size * 3;
        ctx.fill();
      }
      ctx.restore();

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className || ''}`}>
      {/* Dynamic Cinematic Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
        aria-hidden="true"
      />

      {/* Top-Left Corner Spider-Web (Directly matching reference image atmosphere) */}
      <div
        className="absolute top-0 left-0 w-[420px] h-[380px] pointer-events-none opacity-75 select-none z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 420 380" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="corner-web-fade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(240,245,255,0.75)" />
              <stop offset="40%" stopColor="rgba(255,50,65,0.55)" />
              <stop offset="80%" stopColor="rgba(215,220,230,0.25)" />
              <stop offset="100%" stopColor="rgba(215,220,230,0)" />
            </linearGradient>
            <linearGradient id="corner-web-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,40,50,0.85)" />
              <stop offset="60%" stopColor="rgba(225,20,30,0.45)" />
              <stop offset="100%" stopColor="rgba(225,20,30,0)" />
            </linearGradient>
          </defs>

          {/* Anchor spokes radiating from top-left origin (0, 0) */}
          <line x1="0" y1="0" x2="410" y2="50" stroke="url(#corner-web-fade)" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="360" y2="140" stroke="url(#corner-web-fade)" strokeWidth="1.1" />
          <line x1="0" y1="0" x2="290" y2="240" stroke="url(#corner-web-red)" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="180" y2="320" stroke="url(#corner-web-red)" strokeWidth="1.1" />
          <line x1="0" y1="0" x2="50" y2="360" stroke="url(#corner-web-fade)" strokeWidth="1.1" />
          <line x1="0" y1="0" x2="230" y2="120" stroke="url(#corner-web-red)" strokeWidth="1.3" />

          {/* Connecting catenary web arcs */}
          {/* Tier 1 */}
          <path d="M 60 8 Q 68 28 58 50 Q 42 62 10 70" stroke="rgba(255,160,170,0.45)" strokeWidth="0.9" />
          {/* Tier 2 */}
          <path d="M 135 18 Q 148 60 120 102 Q 88 135 24 150" stroke="rgba(255,130,140,0.42)" strokeWidth="0.9" />
          {/* Tier 3 */}
          <path d="M 220 28 Q 235 92 195 160 Q 148 220 38 240" stroke="rgba(240,245,255,0.38)" strokeWidth="0.95" />
          {/* Tier 4 */}
          <path d="M 315 40 Q 325 130 265 220 Q 195 295 55 330" stroke="rgba(240,245,255,0.3)" strokeWidth="0.95" />
          {/* Tier 5 outer perimeter */}
          <path d="M 390 48 Q 350 135 275 230" stroke="rgba(255,40,50,0.35)" strokeWidth="0.95" />

          {/* Tiny web junction dew nodes */}
          <circle cx="135" cy="18" r="1.8" fill="#FFFFFF" opacity="0.8" />
          <circle cx="195" cy="160" r="2.2" fill="#FF2636" opacity="0.9" />
          <circle cx="265" cy="220" r="1.8" fill="#FFFFFF" opacity="0.75" />
        </svg>
      </div>
    </div>
  );
}
