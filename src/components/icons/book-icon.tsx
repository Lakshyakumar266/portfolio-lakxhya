'use client';

import { forwardRef, useImperativeHandle, useCallback } from 'react';
import type { AnimatedIconHandle, AnimatedIconProps } from './types';
import { motion, useAnimate } from 'motion/react';

export const BookIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  (
    { size = 20, color = 'currentColor', strokeWidth = 2, className = '' },
    ref,
  ) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        '.book-spine',
        { scaleY: [1, 1.12, 1], rotate: [0, -3, 3, 0] },
        { duration: 0.45, ease: 'easeInOut' },
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate(
        '.book-spine',
        { scaleY: 1, rotate: 0 },
        { duration: 0.2, ease: 'easeOut' },
      );
    }, [animate]);

    useImperativeHandle(ref, () => ({
      startAnimation: start,
      stopAnimation: stop,
    }));

    return (
      <motion.svg
        ref={scope}
        onHoverStart={start}
        onHoverEnd={stop}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`inline-flex items-center justify-center ${className}`}
        style={{ overflow: 'visible' }}
      >
        <motion.g className="book-spine" style={{ transformOrigin: 'center' }}>
          <path d="M12 7v14" />
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </motion.g>
      </motion.svg>
    );
  },
);

BookIcon.displayName = 'BookIcon';
export default BookIcon;
