'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface HelloIntroProps {
  onComplete: () => void;
}

// Path data from the canonical SF-Hello repository (JaceThings/SF-Hello)
// These are the authentic Apple Macintosh "hello" cursive vector paths.
const HELLO_PATH_1 =
  'M-109.06069946289062,95.92639923095703 C1.9544999599456787,157.6403045654297 103.11389923095703,236.9969940185547 217.881103515625,372.07550048828125 C296,464.2846984863281 337.9999084472656,569.5725708007812 340,642.1939697265625 C341,696.1920166015625 314.6702880859375,737.156005859375 266,737.156005859375 C212,737.156005859375 178,696.1920166015625 157,602.1610107421875 C134,498.82000732421875 117,380.239990234375 74,0';

const HELLO_PATH_2 =
  'M78.21453094482422,37.160953521728516 C100.22924041748047,230.68260192871094 184,372 291,372 C355,372 395.6745910644531,321 384.1253967285156,248 C377.6238098144531,205 370.0873107910156,161 361.3063049316406,110 C351.0714111328125,46 380.3254089355469,-4 468.96173095703125,-4 C598.2246704101562,-4 739.2435302734375,67.83381652832031 811.4124145507812,179.0941619873047 C836,217 846,251 847,284 C848,344 814,389 754,389 C678,389 620,303 620,193 C620,75 684,-8 819.9180908203125,-8 C1004.7244873046875,-8 1209.4246826171875,213.84754943847656 1303.4808349609375,461.42327880859375 C1330.037353515625,531.3258056640625 1340,596.2349243164062 1340,641.593994140625 C1340,695.3764038085938 1323,736.673583984375 1275,736.673583984375 C1228,736.673583984375 1197,700.1784057617188 1169,642.5543823242188 C1136.1939697265625,575.7216186523438 1111.927734375,479.32598876953125 1102,370.3599853515625 C1077,96.94000244140625 1133,-4 1266.152099609375,-4 C1427.6083984375,-4 1607.1151123046875,220.92921447753906 1698.771728515625,462.18878173828125 C1725.037353515625,531.3258056640625 1735,596.2349243164062 1735,641.593994140625 C1735,695.3764038085938 1718,736.673583984375 1670,736.673583984375 C1623,736.673583984375 1592,700.1784057617188 1564,642.5543823242188 C1531.1939697265625,575.7216186523438 1506.927734375,479.32598876953125 1497,370.3599853515625 C1472,96.94000244140625 1528,-4 1646.906005859375,-4 C1765.623779296875,-4 1830.114990234375,99.48485565185547 1868.77880859375,209.3712158203125 C1907,318 1954,385 2052,385 C2133,385 2197,325 2197,212 C2197,87 2115.90087890625,-7 2013.41845703125,-8 C1923.234130859375,-9 1864,64 1870,174 C1877,296 1951,385 2048,385 C2104,385 2151.03564453125,360.1071472167969 2188,333 C2288.21435546875,259.8928527832031 2365.4287109375,305.0714416503906 2395,377.3571472167969';

// ViewBox expanded with 130px padding on all sides to prevent stroke/glow/blur clipping.
// Original was pixel-exact to path coords: '-109.06 -9 2504.06 746.156'
// Stroke (56px → 28px each side) + glow (100px → 50px) + blur(30px → ~60px) = ~110px overflow
const VIEWBOX = '-240 -140 2770 1020';
const TRANSFORM = 'scale(1, -1) translate(0, -728.156005859375)';

/**
 * Apple-inspired "hello" hand-drawn animation intro.
 *
 * Animated with GSAP stroke-dasharray/dashoffset for an authentic
 * continuous hand-drawn calligraphic reveal on a pure black screen.
 */
export function HelloIntro({ onComplete }: HelloIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const path1Ref = useRef<SVGPathElement>(null);
  const path2Ref = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGGElement>(null);

  const [isDone, setIsDone] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isFinishingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const handleFinish = useCallback(() => {
    if (isFinishingRef.current) return;
    isFinishingRef.current = true;

    // Kill any running timeline
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }

    // Cinematic exit — respects reduced motion
    const container = containerRef.current;
    const prefersReducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (container) {
      gsap.to(container, {
        opacity: 0,
        ...(prefersReducedMotion ? {} : { scale: 1.08, filter: 'blur(12px)' }),
        duration: prefersReducedMotion ? 0.5 : 0.9,
        ease: 'power2.inOut',
        onComplete: () => {
          setIsDone(true);
          onCompleteRef.current();
        },
      });
    } else {
      setIsDone(true);
      onCompleteRef.current();
    }
  }, []);

  // ESC / Space / Click to skip
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        handleFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFinish]);

  // Main animation
  useEffect(() => {
    // Respect reduced motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Show the completed state immediately
      const p1 = path1Ref.current;
      const p2 = path2Ref.current;
      if (p1) {
        const len1 = p1.getTotalLength();
        p1.style.strokeDasharray = `${len1}`;
        p1.style.strokeDashoffset = '0';
        p1.style.opacity = '1';
      }
      if (p2) {
        const len2 = p2.getTotalLength();
        p2.style.strokeDasharray = `${len2}`;
        p2.style.strokeDashoffset = '0';
        p2.style.opacity = '1';
      }
      // Hold briefly, then exit
      const timer = setTimeout(() => handleFinish(), 1800);
      return () => clearTimeout(timer);
    }

    const path1 = path1Ref.current;
    const path2 = path2Ref.current;
    const glow = glowRef.current;

    if (!path1 || !path2) return;

    // Get exact path lengths for precise dash animation
    const len1 = path1.getTotalLength();
    const len2 = path2.getTotalLength();

    // Initialize: fully hidden
    gsap.set(path1, {
      strokeDasharray: len1,
      strokeDashoffset: len1,
      opacity: 1,
    });

    gsap.set(path2, {
      strokeDasharray: len2,
      strokeDashoffset: len2,
      opacity: 1,
    });

    if (glow) {
      gsap.set(glow, { opacity: 0 });
    }

    // Build the master timeline
    const tl = gsap.timeline({
      onComplete: () => {
        handleFinish();
      },
    });

    tlRef.current = tl;

    // Phase 1: Brief cinematic darkness
    tl.to({}, { duration: 0.5 });

    // Phase 2: Draw the h-stem (ascending stroke)
    // Starts with a slow, deliberate gesture that accelerates — 
    // like a pen touching paper and gaining confidence
    tl.to(path1, {
      strokeDashoffset: 0,
      duration: 1.1,
      ease: 'power2.inOut',
    });

    // Phase 3: Draw the continuous cursive body (h-bowl → e → l → l → o)
    // Overlaps the h-stem slightly for visual continuity.
    // Uses inOut easing for natural acceleration/deceleration:
    // - accelerates through the middle (e, l, l)
    // - decelerates elegantly on the final "o" flourish
    tl.to(
      path2,
      {
        strokeDashoffset: 0,
        duration: 2.6,
        ease: 'power1.inOut',
      },
      '-=0.12',
    );

    // Phase 4: Subtle glow bloom after the word is complete
    if (glow) {
      tl.to(
        glow,
        {
          opacity: 0.10,
          duration: 0.5,
          ease: 'power2.out',
        },
        '-=0.2',
      );

      // Glow settles to a subtle ambient level
      tl.to(glow, {
        opacity: 0.12,
        duration: 1.0,
        ease: 'power2.inOut',
      });
    }

    // Phase 5: Hold the completed word — let it breathe
    tl.to({}, { duration: 1.5 });

    // Phase 7: Cinematic exit handled by handleFinish via onComplete

    return () => {
      tl.kill();
    };
  }, [handleFinish]);

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleFinish}
      className="fixed inset-0 z-[9999] flex items-center justify-center select-none overflow-hidden"
      style={{
        backgroundColor: '#000000',
        cursor: 'pointer',
        willChange: 'opacity, transform, filter',
      }}
      aria-label="Hello intro animation. Press Escape or click to skip."
      role="presentation"
    >
      {/* SVG Canvas — the canonical Apple hello paths */}
      <video
        src="/videos/hello-spiderman.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          minWidth: '100%',
          minHeight: '100%',
          objectFit: 'cover',
          filter: 'blur(7px)',
          transform: 'scale(1.35)',
          opacity: 0.45,
          zIndex: 0,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.22 ), rgba(0,0,0,0.32))',
          zIndex: 1,
        }}
      />
      <svg
        viewBox={VIEWBOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: 'min(90vw, 880px)',
          height: 'auto',
        }}
      >
        <defs>
          {/* Subtle warm-white gradient — NOT gold/bronze */}
  <linearGradient id="helloStroke" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stopColor="#B51224" />
  <stop offset="25%" stopColor="#E31B2F" />
  <stop offset="50%" stopColor="#FF3B4F" />
  <stop offset="75%" stopColor="#E31B2F" />
  <stop offset="100%" stopColor="#B51224" />
</linearGradient>
        </defs>

        <g transform={TRANSFORM}>
          {/* Glow layer (behind the main strokes) — creates soft ambient light */}
          <g ref={glowRef} style={{ opacity: 0 }}>
            <path
              d={HELLO_PATH_1}
              fill="none"
              stroke="rgba(255, 30, 50, 0.45)"
              strokeWidth="100"
              strokeLinecap="round"
              style={{ filter: 'blur(30px)' }}
            />
            <path
              d={HELLO_PATH_2}
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="100"
              strokeLinecap="round"
              style={{ filter: 'blur(30px)' }}
            />
          </g>

          {/* Path 1: h-stem (ascending loop stroke) */}
          <path
            ref={path1Ref}
            d={HELLO_PATH_1}
            fill="none"
            stroke="url(#helloStroke)"
            strokeWidth="56"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />

          {/* Path 2: Continuous cursive h-bowl → e → l → l → o flourish */}
          <path
            ref={path2Ref}
            d={HELLO_PATH_2}
            fill="none"
            stroke="url(#helloStroke)"
            strokeWidth="56"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
        </g>
      </svg>


    </div>
  );
}
