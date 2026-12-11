'use client';

import { forwardRef, useImperativeHandle, useCallback } from 'react';
import type { AnimatedIconHandle, AnimatedIconProps } from './types';
import { motion, useAnimate } from 'motion/react';

export const ArrowLeftIcon = forwardRef<AnimatedIconHandle, AnimatedIconProps>(
  (
    { size = 20, color = 'currentColor', strokeWidth = 2, className = '' },
    ref,
  ) => {
    const [scope, animate] = useAnimate();

    const start = useCallback(async () => {
      await animate(
        '.arrow-left-head',
        { x: [0, -3, 0] },
        { duration: 0.4, ease: 'easeInOut' },
      );
    }, [animate]);

    const stop = useCallback(() => {
      animate('.arrow-left-head', { x: 0 }, { duration: 0.2, ease: 'easeOut' });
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
        <motion.g className="arrow-left-head">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </motion.g>
      </motion.svg>
    );
  },
);

ArrowLeftIcon.displayName = 'ArrowLeftIcon';
export default ArrowLeftIcon;
