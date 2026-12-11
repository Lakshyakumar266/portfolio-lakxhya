'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function BlogPostMotion({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="space-y-8"
    >
      {children}
    </motion.article>
  );
}
