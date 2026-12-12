'use client';

import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '@/lib/utils';

export interface DockProps extends VariantProps<typeof dockVariants> {
  className?: string;
  style?: React.CSSProperties;
  iconSize?: number;
  iconMagnification?: number;
  iconDistance?: number;
  direction?: 'top' | 'middle' | 'bottom';
  children: React.ReactNode;
}

const DEFAULT_SIZE = 38;
const DEFAULT_MAGNIFICATION = 54;
const DEFAULT_DISTANCE = 120;

const dockVariants = cva(
  'mx-auto flex h-[54px] w-fit max-w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-neutral-300/90 bg-background/85 px-2.5 shadow-lg backdrop-blur-md dark:border-neutral-800 dark:bg-[#0e0e0e]/85',
);

interface ScrollState {
  overflowing: boolean;
  fadeLeft: boolean;
  fadeRight: boolean;
}

const INITIAL_SCROLL_STATE: ScrollState = {
  overflowing: false,
  fadeLeft: false,
  fadeRight: false,
};

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function getFinePointerServerSnapshot() {
  return true;
}

export const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  (
    {
      className,
      style,
      children,
      iconSize = DEFAULT_SIZE,
      iconMagnification = DEFAULT_MAGNIFICATION,
      iconDistance = DEFAULT_DISTANCE,
      direction = 'middle',
      ...props
    },
    ref,
  ) => {
    const innerRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => innerRef.current as HTMLDivElement, []);

    const mouseX = useMotionValue(Infinity);
    const isFinePointer = React.useSyncExternalStore(
      subscribeFinePointer,
      getFinePointerSnapshot,
      getFinePointerServerSnapshot,
    );
    const [scrollState, setScrollState] =
      useState<ScrollState>(INITIAL_SCROLL_STATE);

    const updateScrollState = useCallback(() => {
      const el = innerRef.current;
      if (!el) return;

      const overflowing = el.scrollWidth > el.clientWidth + 1;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const isRtl = getComputedStyle(el).direction === 'rtl';

      let fadeLeft = false;
      let fadeRight = false;

      if (overflowing) {
        if (!isRtl) {
          fadeLeft = el.scrollLeft > 2;
          fadeRight = el.scrollLeft < maxScroll - 2;
        } else {
          const sl = el.scrollLeft;
          if (sl <= 0) {
            const distFromStart = Math.abs(sl);
            fadeRight = distFromStart > 2;
            fadeLeft = distFromStart < maxScroll - 2;
          } else {
            fadeRight = sl < maxScroll - 2;
            fadeLeft = sl > 2;
          }
        }
      }

      setScrollState((prev) =>
        prev.overflowing === overflowing &&
        prev.fadeLeft === fadeLeft &&
        prev.fadeRight === fadeRight
          ? prev
          : { overflowing, fadeLeft, fadeRight },
      );
    }, []);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;

      const rafId = window.requestAnimationFrame(updateScrollState);
      const observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
      window.addEventListener('resize', updateScrollState);

      return () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener('resize', updateScrollState);
      };
    }, [children, iconSize, updateScrollState]);

    const canMagnify = isFinePointer && !scrollState.overflowing;

    useEffect(() => {
      if (!canMagnify) {
        mouseX.set(Infinity);
      }
    }, [canMagnify, mouseX]);

    const scrollMaskStyle: React.CSSProperties | undefined =
      scrollState.overflowing && (scrollState.fadeLeft || scrollState.fadeRight)
        ? (() => {
            const leftStop = scrollState.fadeLeft
              ? 'transparent, black 20px'
              : 'black, black';
            const rightStop = scrollState.fadeRight
              ? 'black calc(100% - 20px), transparent'
              : 'black, black';
            const mask = `linear-gradient(to right, ${leftStop}, ${rightStop})`;
            return { WebkitMaskImage: mask, maskImage: mask };
          })()
        : undefined;

    const renderChildren = () =>
      React.Children.map(children, (child) => {
        if (
          React.isValidElement<DockIconProps>(child) &&
          child.type === DockIcon
        ) {
          return React.cloneElement(child, {
            ...child.props,
            mouseX,
            size: iconSize,
            magnification: canMagnify ? iconMagnification : iconSize,
            distance: iconDistance,
          });
        }
        return child;
      });

    return (
      <motion.div
        ref={innerRef}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' && canMagnify) {
            mouseX.set(e.clientX);
          }
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        onPointerCancel={() => mouseX.set(Infinity)}
        onScroll={updateScrollState}
        {...props}
        style={{ ...style, ...scrollMaskStyle }}
        className={cn(
          dockVariants({ className }),
          scrollState.overflowing
            ? 'touch-pan-x justify-start overflow-x-auto overflow-y-hidden scroll-px-6 scrollbar-none [&::-webkit-scrollbar]:hidden'
            : 'overflow-visible',
          {
            'items-start': direction === 'top',
            'items-center': direction === 'middle',
            'items-end': direction === 'bottom',
          },
        )}
      >
        {renderChildren()}
      </motion.div>
    );
  },
);

Dock.displayName = 'Dock';

export interface DockIconProps {
  size?: number;
  magnification?: number;
  distance?: number;
  mouseX?: MotionValue<number>;
  className?: string;
  children?: React.ReactNode;
}

export const DockIcon = ({
  size = DEFAULT_SIZE,
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  mouseX,
  className,
  children,
}: DockIconProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const defaultMouseX = useMotionValue(Infinity);
  const isMagnifyEnabled = !shouldReduceMotion && magnification > size;

  const distanceCalc = useTransform(mouseX ?? defaultMouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, isMagnifyEnabled ? magnification : size, size],
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 14,
  });

  return (
    <motion.div
      ref={ref}
      style={isMagnifyEnabled ? { width } : { width: size }}
      className={cn(
        'flex aspect-square shrink-0 items-center justify-center rounded-xl',
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

DockIcon.displayName = 'DockIcon';
