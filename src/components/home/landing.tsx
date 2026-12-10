'use client';

import { motion, useReducedMotion } from 'motion/react';
import Player from './Player';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Landing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <motion.section
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, transform: 'translateY(24px)' }
        }
        whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="w-full bg-background transition-colors duration-300"
      >
        {/* VINYL PLAYER SECTION */}
        <Player />
      </motion.section>

      <motion.section
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, transform: 'translateY(24px)' }
        }
        whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-6 transition-colors duration-300"
      >
        <div className="border-y border-border px-4 py-8 text-center sm:px-10">
          <blockquote className="font-serif text-lg leading-8 text-foreground/85 italic sm:text-xl">
            &ldquo;The impediment to action advances action. What stands in the
            way becomes the way.&rdquo;
          </blockquote>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Marcus Aurelius
          </p>
        </div>
      </motion.section>
    </>
  );
}
