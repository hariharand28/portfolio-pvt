'use client';

import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { clamp } from '@/lib/utils';

const MAX_ROTATE = 3.2;
const DEPTH_DURATION = 0.65;
const REVEAL_DURATION = 0.7;
const EXIT_DURATION = 0.45;

interface HeroPortraitProps {
  isVisible: boolean;
}

export function HeroPortrait({ isVisible }: HeroPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const suspensionGroupRef = useRef<HTMLDivElement>(null);
  const techLayerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const edgeGlowRef = useRef<HTMLDivElement>(null);

  const state = useRef({
    isHovered: false,
    gifLoaded: false,
    gifPreloading: false,
    mouseXInPortrait: 50,
    mouseYInPortrait: 50,
    isTouchDevice: false,
    techToggled: false,
    reducedMotion: false,
  });

  const quickRotateX = useRef<gsap.QuickToFunc | null>(null);
  const quickRotateY = useRef<gsap.QuickToFunc | null>(null);

  /*
   * ------------------------------------------------------------
   * PRELOAD TECH GIF
   * ------------------------------------------------------------
   */

  const preloadGif = useCallback(() => {
    const s = state.current;

    if (s.gifLoaded || s.gifPreloading) return;

    s.gifPreloading = true;

    const img = new Image();

    img.onload = () => {
      s.gifLoaded = true;
      s.gifPreloading = false;
    };

    img.onerror = () => {
      s.gifPreloading = false;
    };

    img.src = '/images/profile/hariharan-tech-hover.gif';
  }, []);

  /*
   * ------------------------------------------------------------
   * INTERACTION / MOTION
   * ------------------------------------------------------------
   */

  useEffect(() => {
    if (!isVisible) return;

    const container = containerRef.current;
    const suspensionGroup = suspensionGroupRef.current;
    const techLayer = techLayerRef.current;
    const glow = glowRef.current;
    const edgeGlow = edgeGlowRef.current;

    if (
      !container ||
      !suspensionGroup ||
      !techLayer ||
      !glow ||
      !edgeGlow
    ) {
      return;
    }

    const s = state.current;

    s.isTouchDevice = window.matchMedia('(hover: none)').matches;
    s.reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    preloadGif();

    /*
     * Physical depth movement.
     *
     * The entire portrait + web assembly moves together,
     * so the web never feels detached from the portrait.
     */
    if (!s.reducedMotion) {
      quickRotateX.current = gsap.quickTo(
        suspensionGroup,
        'rotateX',
        {
          duration: DEPTH_DURATION,
          ease: 'power2.out',
        }
      );

      quickRotateY.current = gsap.quickTo(
        suspensionGroup,
        'rotateY',
        {
          duration: DEPTH_DURATION,
          ease: 'power2.out',
        }
      );
    }

    gsap.set(techLayer, {
      clipPath: 'circle(0% at 50% 50%)',
      opacity: 1,
    });

    /*
     * ----------------------------------------------------------
     * MOUSE MOVE
     * ----------------------------------------------------------
     */

    const handleMouseMove = (e: MouseEvent) => {
      if (s.reducedMotion) return;

      const rect = container.getBoundingClientRect();

      const nx =
        (e.clientX - rect.left) / rect.width - 0.5;

      const ny =
        (e.clientY - rect.top) / rect.height - 0.5;

      s.mouseXInPortrait =
        ((e.clientX - rect.left) / rect.width) * 100;

      s.mouseYInPortrait =
        ((e.clientY - rect.top) / rect.height) * 100;

      const rotX = clamp(
        ny * -MAX_ROTATE * 2,
        -MAX_ROTATE,
        MAX_ROTATE
      );

      const rotY = clamp(
        nx * MAX_ROTATE * 2,
        -MAX_ROTATE,
        MAX_ROTATE
      );

      if (quickRotateX.current) {
        quickRotateX.current(rotX);
      }

      if (quickRotateY.current) {
        quickRotateY.current(rotY);
      }

      /*
       * Cursor-following rim light.
       */
      gsap.to(edgeGlow, {
        background: `
          radial-gradient(
            ellipse at
            ${s.mouseXInPortrait}%
            ${s.mouseYInPortrait}%,
            rgba(255,255,255,0.13) 0%,
            rgba(225,6,0,0.07) 32%,
            rgba(0,150,255,0.045) 52%,
            transparent 72%
          )
        `,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    /*
     * ----------------------------------------------------------
     * MOUSE ENTER
     * ----------------------------------------------------------
     */

    const handleMouseEnter = (e: MouseEvent) => {
      if (s.isTouchDevice) return;

      s.isHovered = true;

      const rect = container.getBoundingClientRect();

      const entryX =
        ((e.clientX - rect.left) / rect.width) * 100;

      const entryY =
        ((e.clientY - rect.top) / rect.height) * 100;

      /*
       * Slightly stronger atmospheric light on hover.
       */
      gsap.to(glow, {
        opacity: 0.9,
        scale: 1.08,
        duration: 0.4,
        ease: 'power2.out',
      });

      if (!s.gifLoaded) {
        preloadGif();
      }

      /*
       * Reveal the technology GIF from the point
       * where the cursor enters the portrait.
       */
      if (s.reducedMotion) {
        gsap.set(techLayer, {
          clipPath: 'circle(100% at 50% 50%)',
        });
      } else {
        gsap.fromTo(
          techLayer,
          {
            clipPath: `circle(0% at ${entryX}% ${entryY}%)`,
          },
          {
            clipPath: `circle(150% at ${entryX}% ${entryY}%)`,
            duration: REVEAL_DURATION,
            delay: 0.03,
            ease: 'power2.out',
          }
        );
      }
    };

    /*
     * ----------------------------------------------------------
     * MOUSE LEAVE
     * ----------------------------------------------------------
     */

    const handleMouseLeave = () => {
      if (s.isTouchDevice) return;

      s.isHovered = false;

      /*
       * Return the suspended assembly to neutral.
       */
      if (quickRotateX.current) {
        quickRotateX.current(0);
      }

      if (quickRotateY.current) {
        quickRotateY.current(0);
      }

      /*
       * Return atmospheric glow to normal.
       */
      gsap.to(glow, {
        opacity: 0.68,
        scale: 1,
        duration: 0.45,
        ease: 'power2.out',
      });

      gsap.to(edgeGlow, {
        background: `
          radial-gradient(
            ellipse at 50% 25%,
            rgba(242,242,240,0.06) 0%,
            transparent 58%
          )
        `,
        duration: 0.6,
        ease: 'power2.out',
      });

      if (!s.gifLoaded) return;

      /*
       * Reverse the GIF reveal.
       */
      if (s.reducedMotion) {
        gsap.set(techLayer, {
          clipPath: 'circle(0% at 50% 50%)',
        });
      } else {
        gsap.to(techLayer, {
          clipPath: `
            circle(
              0%
              at
              ${s.mouseXInPortrait}%
              ${s.mouseYInPortrait}%
            )
          `,
          duration: EXIT_DURATION,
          ease: 'power2.inOut',
        });
      }
    };

    /*
     * ----------------------------------------------------------
     * TOUCH
     * ----------------------------------------------------------
     */

    const handleTouchEnd = (e: TouchEvent) => {
      if (!s.isTouchDevice || !s.gifLoaded) return;

      const touch = e.changedTouches[0];

      if (!touch) return;

      s.techToggled = !s.techToggled;

      if (s.techToggled) {
        gsap.to(techLayer, {
          clipPath: 'circle(150% at 50% 50%)',
          duration: s.reducedMotion ? 0 : 0.6,
          ease: 'power2.out',
        });

        gsap.to(glow, {
          opacity: 0.85,
          scale: 1.08,
          duration: 0.35,
        });
      } else {
        gsap.to(techLayer, {
          clipPath: 'circle(0% at 50% 50%)',
          duration: s.reducedMotion ? 0 : 0.5,
          ease: 'power2.inOut',
        });

        gsap.to(glow, {
          opacity: 0.68,
          scale: 1,
          duration: 0.35,
        });
      }
    };

    container.addEventListener(
      'mousemove',
      handleMouseMove,
      { passive: true }
    );

    container.addEventListener(
      'mouseenter',
      handleMouseEnter
    );

    container.addEventListener(
      'mouseleave',
      handleMouseLeave
    );

    container.addEventListener(
      'touchend',
      handleTouchEnd
    );

    return () => {
      container.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      container.removeEventListener(
        'mouseenter',
        handleMouseEnter
      );

      container.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );

      container.removeEventListener(
        'touchend',
        handleTouchEnd
      );
    };
  }, [isVisible, preloadGif]);

  /*
   * ============================================================
   * RENDER
   * ============================================================
   */

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="
        relative
        flex
        items-center
        justify-center
        lg:justify-end
        w-full
      "
      data-cursor="interactive"
      style={{
        perspective: '1400px',
        overflow: 'visible',
      }}
    >
      <style>{`
        /*
         * Extremely subtle suspension movement.
         *
         * The movement is intentionally tiny.
         * The portrait should feel physically suspended,
         * not like it is bouncing.
         */
        @keyframes suspendedMotion {
          0%,
          100% {
            transform:
              translate3d(0, 0, 0)
              rotate(0deg);
          }

          50% {
            transform:
              translate3d(0, 4px, 0)
              rotate(0.18deg);
          }
        }

        .hero-suspension-assembly {
          animation:
            suspendedMotion
            8s
            ease-in-out
            infinite;
          transform-origin:
            50%
            8%;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-suspension-assembly {
            animation: none;
          }
        }

        /*
         * Mobile:
         * reduce the overall scale so the hero does not
         * create horizontal overflow.
         */
        @media (max-width: 767px) {
          .hero-suspension-assembly {
            transform-origin: 50% 10%;
          }
        }
      `}</style>

      {/*
       * ========================================================
       * MASTER ASSEMBLY
       *
       * 800 x 860 coordinate system.
       *
       * Portrait:
       *   left: 5%
       *   top: 7%
       *   width: 90%
       *
       * This makes the portrait substantially larger and,
       * most importantly, moves it UP.
       *
       * The web occupies the same coordinate system.
       * This is critical: the web and portrait are aligned
       * to one physical assembly instead of independently
       * positioned with arbitrary percentages.
       * ========================================================
       */}

      <div
        className="
          relative
          w-full
          max-w-[540px]
          sm:max-w-[610px]
          md:max-w-[670px]
          lg:max-w-[730px]
          xl:max-w-[800px]
          aspect-[800/860]
          hero-suspension-assembly
        "
        style={{
          overflow: 'visible',
        }}
      >
        {/*
 * ============================================================
 * REAL SPIDER WEB — SUSPENSION ASSET
 *
 * web.png is the actual realistic transparent spider web.
 *
 * Coordinate system:
 * - Portrait starts at 5% left / 7% top
 * - Portrait width = 90%
 * - Portrait top edge = 7%
 *
 * The web is positioned independently above the portrait,
 * but its LOWER ANCHOR is deliberately aligned with the
 * portrait's top-center.
 *
 * IMPORTANT:
 * Keep overflow visible so the web can extend above the
 * hero without being clipped.
 * ============================================================
 */}

        <div
          className="
    absolute
    pointer-events-none
    select-none
  "
          aria-hidden="true"
          style={{
            /*
             * WEB POSITION
             *
             * The portrait is:
             *   left = 5%
             *   top  = 7%
             *   width = 90%
             *
             * Therefore its horizontal center is 50%.
             *
             * The web is centered on exactly the same axis.
             */
            left: '8%',
            top: '-28%',
            width: '84%',
            height: '42%',

            overflow: 'visible',

            /*
             * Behind the portrait itself.
             * The web still remains visible above the portrait.
             */
            zIndex: 8,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/web.png"
            alt=""
            draggable={false}
            style={{
              position: 'absolute',

              /*
               * Fill the controlled web area.
               */
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',

              /*
               * Preserve the original transparent-web proportions.
               */
              objectFit: 'contain',

              /*
               * IMPORTANT:
               * The bottom of the web image is the suspension point.
               * This makes the lower end of the supplied web meet
               * the top of the portrait instead of floating somewhere.
               */
              objectPosition: 'center bottom',

              pointerEvents: 'none',
              userSelect: 'none',
              display: 'block',

              /*
               * Very restrained environmental illumination.
               * Do not turn the web into a glowing neon graphic.
               */
              filter: `
        drop-shadow(
          0 0 3px
          rgba(255,255,255,0.34)
        )
        drop-shadow(
          0 0 9px
          rgba(225,6,0,0.14)
        )
        drop-shadow(
          0 0 12px
          rgba(0,130,255,0.08)
        )
      `,

              opacity: 0.96,
            }}
          />
        </div>

        <div
          className="absolute pointer-events-none select-none z-[1]"
          aria-hidden="true"
          style={{
            top: '-11%',
            left: '12%',
            width: '75%',
            height: '75%',
            overflow: 'visible',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/web.png"
            alt=""
            draggable={false}
            style={{
              position: 'absolute',

              left: 0,
              top: 0,

              width: '100%',
              height: '100%',

              /*
               * Preserve the actual web proportions.
               */
              objectFit: 'contain',
              objectPosition: 'center bottom',

              pointerEvents: 'none',
              userSelect: 'none',

              display: 'block',

              /*
               * Very subtle environmental integration.
               *
               * The web itself remains mostly white/silver.
               * Red/blue atmosphere comes from the portrait
               * lighting and hero background.
               */
              filter: `
                drop-shadow(
                  0 0 5px
                  rgba(255,255,255,0.22)
                )
                drop-shadow(
                  0 0 11px
                  rgba(225,6,0,0.12)
                )
                drop-shadow(
                  0 0 14px
                  rgba(0,150,255,0.08)
                )
              `,

              opacity: 0.94,
            }}
          />
        </div>

        {/*
         * ======================================================
         * PORTRAIT SUSPENSION BODY
         *
         * BIG + HIGH + RIGHT.
         *
         * 90% diameter instead of the previous 82%.
         * Top moved from 20% -> 7%.
         * Left moved from 12% -> 5%.
         * ======================================================
         */}

        <div
          ref={suspensionGroupRef}
          className="absolute aspect-square rounded-full"
          style={{
            left: '18%',
            top: '31%',
            width: '67%',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            zIndex: 10,
          }}
        >
          {/*
           * ====================================================
           * ATMOSPHERIC GLOW
           * ====================================================
           */}

          <div
            ref={glowRef}
            style={{
              position: 'absolute',

              inset: '-16%',

              borderRadius: '50%',

              background: `
                radial-gradient(
                  ellipse 62% 68%
                  at 18% 50%,
                  rgba(225,6,0,0.40)
                  0%,
                  transparent 68%
                ),
                radial-gradient(
                  ellipse 62% 68%
                  at 82% 50%,
                  rgba(0,168,255,0.34)
                  0%,
                  transparent 68%
                )
              `,

              opacity: 0.68,

              filter: 'blur(52px)',

              pointerEvents: 'none',

              zIndex: 0,

              willChange: 'transform, opacity',
            }}
          />

          {/*
           * ====================================================
           * PORTRAIT FRAME
           * ====================================================
           */}

          <div
            className="
              relative
              w-full
              h-full
              rounded-full
            "
            style={{
              boxShadow: `
                -20px 0 58px
                rgba(225,6,0,0.50),

                20px 0 58px
                rgba(0,168,255,0.42),

                inset -5px 0 18px
                rgba(225,6,0,0.65),

                inset 5px 0 18px
                rgba(0,168,255,0.58)
              `,
            }}
          >
            {/*
             * ==================================================
             * DUAL-TONE BEZEL
             * ==================================================
             */}

            <div
              className="
                absolute
                -inset-[3px]
                rounded-full
                pointer-events-none
                z-10
              "
              style={{
                background: `
                  linear-gradient(
                    110deg,
                    rgba(255,35,45,0.98)
                    0%,

                    rgba(245,245,255,0.78)
                    46%,

                    rgba(0,185,255,0.98)
                    100%
                  )
                `,

                padding: '2.5px',

                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',

                WebkitMaskComposite: 'xor',

                maskComposite: 'exclude',
              }}
            />

            {/*
             * ==================================================
             * PORTRAIT APERTURE
             * ==================================================
             */}

            <div
              style={{
                position: 'absolute',

                inset: 0,

                borderRadius: '50%',

                overflow: 'hidden',

                backgroundColor: '#050505',

                WebkitMaskImage:
                  '-webkit-radial-gradient(white, black)',
              }}
            >
              {/*
               * =================================================
               * ACTUAL PROFILE PHOTO
               * =================================================
               *
               * Never modify the source image.
               * Only crop it professionally.
               */}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/profile/hariharan-profile.png"
                alt="Hariharan D — Computer Science Engineering student"
                width={800}
                height={800}
                loading="eager"
                style={{
                  position: 'absolute',

                  inset: 0,

                  width: '100%',
                  height: '100%',

                  objectFit: 'cover',

                  /*
                   * Keep the face slightly above centre.
                   */
                  objectPosition: 'center 16%',

                  pointerEvents: 'none',

                  userSelect: 'none',

                  display: 'block',
                }}
              />

              {/*
               * =================================================
               * CURSOR LIGHT
               * =================================================
               */}

              <div
                ref={edgeGlowRef}
                style={{
                  position: 'absolute',

                  inset: 0,

                  background: `
                    radial-gradient(
                      ellipse at 50% 25%,
                      rgba(242,242,240,0.06)
                      0%,
                      transparent 58%
                    )
                  `,

                  pointerEvents: 'none',

                  zIndex: 2,

                  borderRadius: '50%',
                }}
              />

              {/*
               * =================================================
               * TECH GIF HOVER LAYER
               * =================================================
               */}

              <div
                ref={techLayerRef}
                style={{
                  position: 'absolute',

                  inset: 0,

                  clipPath:
                    'circle(0% at 50% 50%)',

                  zIndex: 3,

                  willChange: 'clip-path',

                  backgroundColor: '#101726',

                  display: 'flex',

                  alignItems: 'center',

                  justifyContent: 'center',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile/hariharan-tech-hover.gif"
                  alt="Technology visualization"
                  aria-hidden="true"
                  width={800}
                  height={800}
                  loading="eager"
                  style={{
                    width: '92%',
                    height: '92%',

                    objectFit: 'contain',

                    objectPosition: 'center center',

                    pointerEvents: 'none',

                    userSelect: 'none',

                    display: 'block',
                  }}
                />

                {/*
                 * Subtle tech-layer vignette.
                 */}
                <div
                  style={{
                    position: 'absolute',

                    inset: 0,

                    background: `
                      radial-gradient(
                        circle at 50% 50%,
                        transparent 64%,
                        rgba(5,5,5,0.42)
                        100%
                      )
                    `,

                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>

            {/*
             * ==================================================
             * SPECULAR OUTER REFLECTION
             * ==================================================
             */}

            <div
              style={{
                position: 'absolute',

                inset: 0,

                borderRadius: '50%',

                border:
                  '1px solid rgba(255,255,255,0.17)',

                pointerEvents: 'none',

                zIndex: 6,
              }}
            />

            {/*
             * Very subtle secondary inner highlight.
             *
             * This makes the disc feel like a physical object
             * rather than a flat image.
             */}
            <div
              style={{
                position: 'absolute',

                inset: '1.5%',

                borderRadius: '50%',

                border:
                  '1px solid rgba(255,255,255,0.045)',

                pointerEvents: 'none',

                zIndex: 7,
              }}
            />
          </div>
        </div>

        {/*
         * ======================================================
         * IMPORTANT:
         *
         * NO SVG WEB HERE.
         *
         * The previous artificial foreground web paths have
         * intentionally been removed.
         *
         * web.png is now the actual environmental web.
         * ======================================================
         */}
      </div>
    </div>
  );
}