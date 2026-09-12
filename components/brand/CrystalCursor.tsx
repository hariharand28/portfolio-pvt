'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { clamp } from '@/lib/utils';

/* ============================================================
   CONSTANTS
   ============================================================ */

// The provided SVG viewBox is 0 0 120 160.
// Tip of the crystal is at (60, 10) in SVG coordinates.
// At rendered height of 48px, that tip is at:
//   x = (60/120) * 36 = 18px from left (50% of width)
//   y = (10/160) * 48 = 3px from top
const CURSOR_HEIGHT = 64;
const CURSOR_WIDTH = Math.round(CURSOR_HEIGHT * (120 / 160)); // 48px
const TIP_OFFSET_X = CURSOR_WIDTH / 2; // 18px — center horizontally
const TIP_OFFSET_Y = Math.round((10 / 160) * CURSOR_HEIGHT); // 3px from top

// Interactive element selectors
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

const MAGNETIC_SELECTOR = '[data-cursor-magnetic]';
const MAGNETIC_DISTANCE = 80; // px proximity threshold
const MAGNETIC_STRENGTH = 0.25; // pull fraction

// Movement smoothing — GSAP quickTo config
const FOLLOW_DURATION = 0.45;
const FOLLOW_EASE = 'power3';

// Tilt range (degrees)
const MAX_TILT = 7;

// Click physics
const CLICK_SCALE_DOWN = 0.9;
const CLICK_REBOUND_SCALE = 1.08;

// Hover scale
const HOVER_SCALE = 1.15;

// Ripple pool
const MAX_RIPPLES = 3;

/* ============================================================
   COMPONENT
   ============================================================ */

export function CrystalCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const localLightRef = useRef<HTMLDivElement>(null);
  const crystalRef = useRef<HTMLImageElement>(null);
  const hoverRingRef = useRef<HTMLDivElement>(null);
  const rippleContainerRef = useRef<HTMLDivElement>(null);

  // Mutable state — never triggers React re-renders
  const state = useRef({
    mouseX: 0,
    mouseY: 0,
    prevX: 0,
    prevY: 0,
    velocityX: 0,
    velocityY: 0,
    speed: 0,
    isHovering: false,
    isPressed: false,
    isVisible: false,
    isActive: false, // false until intro completes
    reducedMotion: false,
    rippleCount: 0,
  });

  useEffect(() => {
    // ── Capability detection ──
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!pointerQuery.matches) return; // Touch device — bail completely

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    state.current.reducedMotion = reducedMotionQuery.matches;

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      state.current.reducedMotion = e.matches;
    };
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    const container = containerRef.current;
    const glow = glowRef.current;
    const localLight = localLightRef.current;
    const crystal = crystalRef.current;
    const hoverRing = hoverRingRef.current;
    const rippleContainer = rippleContainerRef.current;
    if (!container || !glow || !localLight || !crystal || !hoverRing || !rippleContainer) return;

    // Cleanup registry
    const cleanupFns: (() => void)[] = [];

    // ── Intro detection ──
    // HelloIntro renders a fixed overlay with role="presentation" + aria-label containing "intro".
    // Detect its presence and wait for it to unmount before activating the cursor.
    const INTRO_SELECTOR = '[role="presentation"][aria-label*="intro"]';

    const activateCursor = () => {
      state.current.isActive = true;
      document.body.classList.add('custom-cursor-enabled');
    };

    const introOverlay = document.querySelector(INTRO_SELECTOR);
    if (introOverlay) {
      // Watch for intro removal
      const observer = new MutationObserver(() => {
        const stillPresent = document.querySelector(INTRO_SELECTOR);
        if (!stillPresent) {
          activateCursor();
          observer.disconnect();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      // Cleanup on unmount
      const disconnectObserver = () => observer.disconnect();
      cleanupFns.push(disconnectObserver);
    } else {
      // No intro — activate immediately
      activateCursor();
    }



    // ── GSAP quickTo for smooth position interpolation ──
    const quickX = gsap.quickTo(container, 'x', {
      duration: state.current.reducedMotion ? 0 : FOLLOW_DURATION,
      ease: FOLLOW_EASE,
    });
    const quickY = gsap.quickTo(container, 'y', {
      duration: state.current.reducedMotion ? 0 : FOLLOW_DURATION,
      ease: FOLLOW_EASE,
    });

    // Also move local light (same position but larger)
    const quickLightX = gsap.quickTo(localLight, 'x', {
      duration: state.current.reducedMotion ? 0 : 0.6,
      ease: 'power2',
    });
    const quickLightY = gsap.quickTo(localLight, 'y', {
      duration: state.current.reducedMotion ? 0 : 0.6,
      ease: 'power2',
    });

    // Set initial transforms to avoid FOUC
    gsap.set(container, { x: -200, y: -200, opacity: 0 });
    gsap.set(localLight, { x: -200, y: -200, opacity: 0 });

    // ── Magnetic elements tracking ──
    let activeMagneticEl: HTMLElement | null = null;

    // ── Mouse event handlers ──
    const onMouseMove = (e: MouseEvent) => {
      const s = state.current;
      s.mouseX = e.clientX;
      s.mouseY = e.clientY;

      if (!s.isVisible && s.isActive) {
        s.isVisible = true;
        gsap.to(container, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(localLight, { opacity: 1, duration: 0.5, ease: 'power2.out' });
      }

      // Position cursor — offset so tip aligns with mouse
      const targetX = e.clientX - TIP_OFFSET_X;
      const targetY = e.clientY - TIP_OFFSET_Y;
      quickX(targetX);
      quickY(targetY);

      // Local light centered on mouse
      quickLightX(e.clientX - 60); // half of 120px light div
      quickLightY(e.clientY - 60);

      // ── Magnetic proximity check ──
      const magneticEls = document.querySelectorAll(MAGNETIC_SELECTOR);
      let closest: HTMLElement | null = null;
      let closestDist = Infinity;

      magneticEls.forEach((el) => {
        const rect = (el as HTMLElement).getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist < MAGNETIC_DISTANCE && dist < closestDist) {
          closest = el as HTMLElement;
          closestDist = dist;
        }
      });

      if (closest && !s.reducedMotion) {
        const rect = (closest as HTMLElement).getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pullX = (e.clientX - cx) * MAGNETIC_STRENGTH;
        const pullY = (e.clientY - cy) * MAGNETIC_STRENGTH;
        gsap.to(closest, {
          x: clamp(pullX, -10, 10),
          y: clamp(pullY, -10, 10),
          duration: 0.4,
          ease: 'power2.out',
        });
        activeMagneticEl = closest;
      } else if (activeMagneticEl) {
        gsap.to(activeMagneticEl, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
        activeMagneticEl = null;
      }
    };

    const onMouseLeave = () => {
      state.current.isVisible = false;
      gsap.to(container, { opacity: 0, duration: 0.3, ease: 'power2.in' });
      gsap.to(localLight, { opacity: 0, duration: 0.3, ease: 'power2.in' });
    };

    const onMouseEnter = () => {
      if (state.current.isActive) {
        state.current.isVisible = true;
        gsap.to(container, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.to(localLight, { opacity: 1, duration: 0.5, ease: 'power2.out' });
      }
    };

    // ── Hover detection (event delegation) ──
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(INTERACTIVE_SELECTOR)) {
        if (!state.current.isHovering) {
          state.current.isHovering = true;
          gsap.to(crystal, {
            scale: HOVER_SCALE,
            duration: 0.35,
            ease: 'power2.out',
          });
          gsap.to(glow, {
            opacity: 0.45,
            scale: 1.3,
            duration: 0.35,
            ease: 'power2.out',
          });
          gsap.to(hoverRing, {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
          });
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const relatedTarget = e.relatedTarget as HTMLElement | null;
      // Only unhover if we're not moving to another interactive element
      if (!relatedTarget || !relatedTarget.closest?.(INTERACTIVE_SELECTOR)) {
        if (state.current.isHovering) {
          state.current.isHovering = false;
          gsap.to(crystal, {
            scale: 1,
            duration: 0.35,
            ease: 'power2.out',
          });
          gsap.to(glow, {
            opacity: 0.2,
            scale: 1,
            duration: 0.35,
            ease: 'power2.out',
          });
          gsap.to(hoverRing, {
            scale: 0.6,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
          });
        }
      }
    };

    // ── Click physics ──
    const onMouseDown = () => {
      state.current.isPressed = true;
      const s = state.current;

      // Crystal compresses
      gsap.to(crystal, {
        scale: s.isHovering ? HOVER_SCALE * CLICK_SCALE_DOWN : CLICK_SCALE_DOWN,
        duration: 0.12,
        ease: 'power2.out',
      });

      // Glow pulse
      gsap.to(glow, {
        opacity: 0.6,
        scale: 1.4,
        duration: 0.12,
        ease: 'power2.out',
      });

      // Brightness on crystal
      gsap.to(crystal, {
        filter: 'brightness(1.25)',
        duration: 0.12,
        ease: 'power2.out',
      });
    };

    const onMouseUp = (e: MouseEvent) => {
      const s = state.current;
      s.isPressed = false;

      // Spring rebound
      gsap.to(crystal, {
        scale: s.isHovering ? HOVER_SCALE : 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      });

      // Glow settles
      gsap.to(glow, {
        opacity: s.isHovering ? 0.45 : 0.2,
        scale: s.isHovering ? 1.3 : 1,
        duration: 0.5,
        ease: 'power2.out',
      });

      // Brightness reset
      gsap.to(crystal, {
        filter: 'brightness(1)',
        duration: 0.4,
        ease: 'power2.out',
      });

      // ── Click ripple ──
      if (s.rippleCount < MAX_RIPPLES && !s.reducedMotion) {
        spawnRipple(e.clientX, e.clientY);
      }
    };

    // ── Ripple spawner ──
const spawnRipple = (x: number, y: number) => {
  const s = state.current;
  s.rippleCount++;

  const web = document.createElement('img');

  web.src = '/images/effects/click-web.png';
  web.alt = '';
  web.setAttribute('aria-hidden', 'true');

  web.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
width: 70px;
height: 70px;
margin-left: -43px;
margin-top: -40px;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
    transform-origin: center center;
    will-change: transform, opacity, filter;
    z-index: 199;
    opacity: 0;
  `;

  rippleContainer.appendChild(web);

  gsap.fromTo(
    web,
    {
      scale: 0.12,
      rotation: -8,
      opacity: 0,
      filter: 'brightness(1.15)',
    },
    {
      scale: 1,
      rotation: 8,
      opacity: 0.9,
      duration: 0.18,
      ease: 'power2.out',
    }
  );

  gsap.to(web, {
    scale: 1.7,
    rotation: 22,
    opacity: 0,
    duration: 0.65,
    delay: 0.12,
    ease: 'power2.out',
    onComplete: () => {
      web.remove();
      s.rippleCount--;
    },
  });
};

    // ── GSAP ticker for continuous velocity / tilt / glow updates ──
    const onTick = () => {
      const s = state.current;
      if (!s.isVisible || !s.isActive) {
        s.prevX = s.mouseX;
        s.prevY = s.mouseY;
        return;
      }

      // Compute velocity
      const dx = s.mouseX - s.prevX;
      const dy = s.mouseY - s.prevY;
      s.velocityX = dx;
      s.velocityY = dy;
      s.speed = Math.hypot(dx, dy);
      s.prevX = s.mouseX;
      s.prevY = s.mouseY;

      if (s.reducedMotion) return; // No tilt/speed effects in reduced motion

      // Directional tilt — based on horizontal velocity
      const targetRotation = clamp(dx * 0.6, -MAX_TILT, MAX_TILT);
      gsap.to(crystal, {
        rotation: targetRotation,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      // Speed-reactive glow intensity
      const speedFactor = clamp(s.speed * 0.012, 0, 0.15);
      const baseGlowOpacity = s.isHovering ? 0.45 : 0.2;
      if (!s.isPressed) {
        gsap.to(glow, {
          opacity: baseGlowOpacity + speedFactor,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    gsap.ticker.add(onTick);

    // ── Attach events ──
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    // ── Cleanup ──
    return () => {
      gsap.ticker.remove(onTick);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.body.classList.remove('custom-cursor-enabled');
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);

      // Reset any magnetic elements
      if (activeMagneticEl) {
        gsap.set(activeMagneticEl, { x: 0, y: 0 });
      }

      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  // ── Render ──
  // Uses pointer-events: none on the entire cursor layer.
  // The page remains fully interactive beneath.
  return (
    <>
      {/* Cursor container — positioned with GSAP transforms */}
      <div
        ref={containerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: CURSOR_WIDTH,
          height: CURSOR_HEIGHT,
          pointerEvents: 'none',
          zIndex: 200,
          willChange: 'transform',
          opacity: 0,
        }}
      >
        {/* Layer 1: Ambient glow aura — soft, behind crystal */}
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 28,
            height: 28,
            marginLeft: -14,
            marginTop: -14,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(215,217,220,0.35) 0%, rgba(192,124,93,0.12) 40%, transparent 70%)',
            opacity: 0.2,
            filter: 'blur(8px)',
            willChange: 'transform, opacity',
            pointerEvents: 'none',
          }}
        />

        {/* Layer 2: Hover ring — only visible on interactive elements */}
        <div
          ref={hoverRingRef}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 0,
            height: 0,
            marginLeft: -26,
            marginTop: -26,
            borderRadius: '50%',
            border: '1px solid rgba(215,217,220,0.15)',
            opacity: 0,
            transform: 'scale(0.6)',
            willChange: 'transform, opacity',
            pointerEvents: 'none',
          }}
        />

        {/* Layer 3: Crystal SVG — the provided asset, untouched */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={crystalRef}
          src="/cursor/crystal-cursor.svg"
          alt=""
          aria-hidden="true"
          width={CURSOR_WIDTH}
          height={CURSOR_HEIGHT}
          draggable={false}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: CURSOR_WIDTH,
            height: CURSOR_HEIGHT,
            willChange: 'transform, filter',
            pointerEvents: 'none',
            transformOrigin: `${TIP_OFFSET_X}px ${TIP_OFFSET_Y}px`,
            userSelect: 'none',
          }}
        />
      </div>

      {/* Local light — larger, softer radial that follows the cursor */}
      <div
        ref={localLightRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 120,
          height: 120,
          pointerEvents: 'none',
          zIndex: 199,
          willChange: 'transform',
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(215,217,220,0.045) 0%, rgba(192,124,93,0.015) 35%, transparent 65%)',
          borderRadius: '50%',
          filter: 'blur(4px)',
        }}
      />

      {/* Ripple container — ripples are appended here dynamically */}
      <div
        ref={rippleContainerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          pointerEvents: 'none',
          zIndex: 199,
        }}
      />
    </>
  );
}
