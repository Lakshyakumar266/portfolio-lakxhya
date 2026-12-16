'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { MusicTrackEntry } from '@/lib/site';
import { About } from './about';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Landing({
  aboutSubtitle,
  highlights,
  shortBioPoints,
  longBio,
  musicTracks,
}: {
  aboutSubtitle?: string;
  highlights?: readonly string[];
  shortBioPoints?: readonly string[];
  longBio?: readonly string[];
  musicTracks?: readonly MusicTrackEntry[];
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, transform: 'translateY(24px)' }
      }
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className="w-full bg-background"
    >
      {/* FUSED ABOUT & VINYL PLAYER SECTION */}
      <About
        subtitle={aboutSubtitle}
        highlights={highlights}
        shortBioPoints={shortBioPoints}
        longBio={longBio}
        musicTracks={musicTracks}
      />

      <div
        aria-hidden="true"
        className="w-full border-t border-dashed border-neutral-300/80 dark:border-neutral-800/80"
      />
    </motion.section>
  );
}
