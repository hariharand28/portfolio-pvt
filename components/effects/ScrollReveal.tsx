'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 30,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: '-5% 0px' });
  const controls = useAnimation();

  const getInitial = useCallback(() => {
    const base = { opacity: 0 };
    if (direction === 'up') return { ...base, y: distance };
    if (direction === 'down') return { ...base, y: -distance };
    if (direction === 'left') return { ...base, x: distance };
    if (direction === 'right') return { ...base, x: -distance };
    return base;
  }, [direction, distance]);

  const getAnimate = useCallback(() => ({ opacity: 1, x: 0, y: 0 }), []);

  useEffect(() => {
    if (isInView) {
      controls.start(getAnimate());
    } else if (!once) {
      controls.start(getInitial());
    }
  }, [isInView, controls, once, getInitial, getAnimate]);

  return (
    <motion.div
      ref={ref}
      initial={getInitial()}
      animate={controls}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
