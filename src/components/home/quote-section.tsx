'use client';

import { motion, useReducedMotion } from 'motion/react';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function QuoteSection({
  quoteText = 'The impediment to action advances action. What stands in the way becomes the way.',
  quoteAuthor = 'Marcus Aurelius',
}: {
  quoteText?: string;
  quoteAuthor?: string;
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
      className="mx-auto w-full max-w-3xl px-4 py-8 text-center sm:px-6 sm:py-10"
    >
      <blockquote className="font-serif text-lg leading-8 text-foreground/85 italic sm:text-xl">
        &ldquo;{quoteText}&rdquo;
      </blockquote>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
        {quoteAuthor}
      </p>
    </motion.section>
  );
}
