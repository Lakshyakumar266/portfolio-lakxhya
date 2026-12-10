'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export interface BlurTextCycleProps {
  items: readonly string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Character-by-character blurInUp tagline cycler (jdhruv.dev style),
 * tuned for Motion 13 WAAPI acceleration via explicit `transform` strings,
 * fast asymmetric enter/exit timing, and light blur (<= 6px).
 */
export function BlurTextCycle({
  items,
  intervalMs = 2800,
  className,
}: BlurTextCycleProps) {
  const [index, setIndex] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (shouldReduceMotion || items.length <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, items.length, shouldReduceMotion]);

  const currentText = items[index % items.length] ?? '';
  const chars = React.useMemo(() => Array.from(currentText), [currentText]);

  if (shouldReduceMotion) {
    return (
      <p className={cn('leading-snug text-pretty', className)}>{currentText}</p>
    );
  }

  const enterStagger = Math.min(0.016, 0.32 / Math.max(chars.length, 1));
  const exitStagger = Math.min(0.008, 0.14 / Math.max(chars.length, 1));

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={currentText}
        initial="hidden"
        animate="show"
        exit="exit"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: enterStagger,
            },
          },
          exit: {
            transition: {
              staggerChildren: exitStagger,
              staggerDirection: -1,
            },
          },
        }}
        aria-label={currentText}
        className={cn(
          'inline-block leading-snug whitespace-pre-wrap text-pretty',
          className,
        )}
      >
        <span className="sr-only">{currentText}</span>
        {chars.map((char, i) => (
          <motion.span
            key={`${currentText}-${i}`}
            aria-hidden="true"
            variants={{
              hidden: {
                opacity: 0,
                filter: 'blur(5px)',
                transform: 'translateY(12px)',
              },
              show: {
                opacity: 1,
                filter: 'blur(0px)',
                transform: 'translateY(0px)',
                transition: {
                  transform: { duration: 0.26, ease: EASE_OUT },
                  opacity: { duration: 0.28, ease: EASE_OUT },
                  filter: { duration: 0.24, ease: EASE_OUT },
                },
              },
              exit: {
                opacity: 0,
                filter: 'blur(4px)',
                transform: 'translateY(-8px)',
                transition: {
                  transform: { duration: 0.16, ease: EASE_OUT },
                  opacity: { duration: 0.15, ease: EASE_OUT },
                  filter: { duration: 0.15, ease: EASE_OUT },
                },
              },
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </AnimatePresence>
  );
}
