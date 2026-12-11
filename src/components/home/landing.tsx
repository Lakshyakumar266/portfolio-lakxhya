'use client';

import { motion, useReducedMotion } from 'motion/react';
import { About } from './about';
import Player from './Player';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="w-full border-t border-dashed border-neutral-300/80 dark:border-neutral-800/80"
    />
  );
}

export function Landing({
  aboutSubtitle,
  highlights,
  shortBioPoints,
  longBio,
}: {
  aboutSubtitle?: string;
  highlights?: readonly string[];
  shortBioPoints?: readonly string[];
  longBio?: readonly string[];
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
      className="w-full bg-background transition-colors duration-300"
    >
      {/* ABOUT SECTION */}
      <About
        subtitle={aboutSubtitle}
        highlights={highlights}
        shortBioPoints={shortBioPoints}
        longBio={longBio}
      />

      <SectionDivider />

      {/* VINYL PLAYER SECTION */}
      <Player />

      <SectionDivider />
    </motion.section>
  );
}
