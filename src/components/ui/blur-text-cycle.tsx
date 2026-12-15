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

function renderSizerTokens(text: string) {
  return text.split(/(\s+)/).map((token, idx) =>
    /^\s+$/.test(token) ? (
      <React.Fragment key={idx}>{token}</React.Fragment>
    ) : (
      <span key={idx} className="inline-block max-w-full wrap-anywhere">
        {token}
      </span>
    ),
  );
}

/**
 * Character-by-character blurInUp tagline cycler (jdhruv.dev style),
 * tuned for Motion 13 WAAPI acceleration via explicit `transform` strings,
 * fast asymmetric enter/exit timing, and light blur (<= 6px).
 * Uses an invisible CSS grid sizer across all items so height never shifts on wrap.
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

  const currentText =
    items.length > 0 ? (items[index % items.length] ?? '') : '';
  const tokens = React.useMemo(() => currentText.split(/(\s+)/), [currentText]);
  const charCount = React.useMemo(
    () => Array.from(currentText).length,
    [currentText],
  );

  if (items.length === 0) return null;

  const enterStagger = Math.min(0.016, 0.32 / Math.max(charCount, 1));
  const exitStagger = Math.min(0.008, 0.14 / Math.max(charCount, 1));

  return (
    <div className="grid min-w-0">
      {/* Reserve the tallest item's height at the current width to prevent CLS */}
      {items.map((item, idx) => (
        <span
          key={`sizer-${idx}`}
          aria-hidden="true"
          className={cn(
            'pointer-events-none invisible col-start-1 row-start-1 block min-w-0 leading-snug whitespace-pre-wrap text-pretty select-none',
            className,
          )}
        >
          {renderSizerTokens(item)}
        </span>
      ))}

      {shouldReduceMotion ? (
        <p
          className={cn(
            'col-start-1 row-start-1 min-w-0 leading-snug whitespace-pre-wrap text-pretty',
            className,
          )}
        >
          {renderSizerTokens(currentText)}
        </p>
      ) : (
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
              'col-start-1 row-start-1 block min-w-0 leading-snug whitespace-pre-wrap text-pretty',
              className,
            )}
          >
            <span className="sr-only">{currentText}</span>
            {tokens.map((token, tokenIdx) =>
              /^\s+$/.test(token) ? (
                <React.Fragment key={`${currentText}-s-${tokenIdx}`}>
                  {token}
                </React.Fragment>
              ) : (
                <span
                  key={`${currentText}-w-${tokenIdx}`}
                  aria-hidden="true"
                  className="inline-block max-w-full wrap-anywhere"
                >
                  {Array.from(token).map((char, charIdx) => (
                    <motion.span
                      key={`${currentText}-${tokenIdx}-${charIdx}`}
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
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ),
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </div>
  );
}
