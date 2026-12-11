'use client';

import { forwardRef, useImperativeHandle, useCallback } from 'react';
import type { AnimatedIconHandle, AnimatedIconProps } from './types';
import { motion, useAnimate } from 'motion/react';

export const HomeIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  (
    { size = 20, color = 'currentColor', strokeWidth = 2, className = '' },
    ref,
  ) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        '.home-roof',
        { y: [0, -2, 0] },
        { duration: 0.4, ease: 'easeInOut' },
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate('.home-roof', { y: 0 }, { duration: 0.2, ease: 'easeOut' });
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
        <motion.path
          className="home-roof"
          d="M3 10.5L12 3l9 7.5"
          style={{ transformOrigin: 'center' }}
        />
        <path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5" />
        <path d="M9.5 21v-6a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v6" />
      </motion.svg>
    );
  },
);

HomeIcon.displayName = 'HomeIcon';
export default HomeIcon;
