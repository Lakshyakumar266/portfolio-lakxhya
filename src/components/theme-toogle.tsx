'use client';

import * as React from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  playThemeTransitionSound,
  preloadThemeAudio,
  stopThemeTransitionSound,
} from '@/lib/theme-sound';
import { lockThemeScroll, unlockThemeScroll } from '@/lib/theme-scroll-lock';

const DEFAULT_GIF_URL = '/animations/giphy-mask.gif';
const DEFAULT_MUSIC_URL = '/audio/shikanoko.mp3';
const DEFAULT_GIF_DURATION = 2600;
const BASE_STYLE_ID = 'theme-switch-base-style';
const ANIMATION_STYLE_ID = 'theme-switch-style';

const EXPO_IN_EASING =
  'linear(' +
  '0 0%, 0.0085 31.26%, 0.0167 40.94%, 0.0289 48.86%,' +
  '0.0471 55.92%, 0.0717 61.99%, 0.1038 67.32%,' +
  '0.1443 72.07%, 0.1989 76.7%, 0.2659 80.89%,' +
  '0.3465 84.71%, 0.4419 88.22%, 0.554 91.48%,' +
  '0.6835 94.51%, 0.8316 97.34%, 1 100%' +
  ')';

function injectBaseStyles() {
  if (typeof window === 'undefined' || document.getElementById(BASE_STYLE_ID)) {
    return;
  }

  const style = document.createElement('style');
  style.id = BASE_STYLE_ID;
  const isHighResolution =
    window.innerWidth >= 3000 || window.innerHeight >= 2000;

  style.textContent = `
    ::view-transition-old(root),
    ::view-transition-new(root) {
      animation: none;
      mix-blend-mode: normal;
      ${isHighResolution ? 'transform: translateZ(0);' : ''}
    }

    ${
      isHighResolution
        ? `
    ::view-transition-group(root),
    ::view-transition-image-pair(root),
    ::view-transition-old(root),
    ::view-transition-new(root) {
      backface-visibility: hidden;
      perspective: 1000px;
      transform: translate3d(0, 0, 0);
    }
    `
        : ''
    }
  `;

  document.head.appendChild(style);
}

/**
 * ThemeToggle — single button, no dropdown.
 * Clicking cycles: light <-> dark using a Custom GIF View Transition mask
 * (matching MinhOmega/react-theme-switch-animation).
 */
export interface ModeToggleProps extends React.ComponentProps<'button'> {
  variant?: 'outline' | 'ghost';
  iconClassName?: string;
  gifUrl?: string;
  musicUrl?: string;
  duration?: number;
}

const emptySubscribe = () => () => {};

export function ModeToggle({
  className,
  variant = 'ghost',
  iconClassName,
  gifUrl = DEFAULT_GIF_URL,
  musicUrl = DEFAULT_MUSIC_URL,
  duration: customDuration = DEFAULT_GIF_DURATION,
  onClick,
  ...props
}: ModeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const cleanupTimerRef = React.useRef<number | null>(null);
  const lockTokenRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    injectBaseStyles();

    // Warm browser cache for both the mask GIF and transition music.
    if (gifUrl) {
      const preload = new Image();
      preload.src = gifUrl;
    }
    if (musicUrl) {
      preloadThemeAudio(musicUrl);
    }

    return () => {
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
      if (lockTokenRef.current !== null) {
        unlockThemeScroll(lockTokenRef.current);
        lockTokenRef.current = null;
      }
      stopThemeTransitionSound();
    };
  }, [gifUrl, musicUrl]);

  const isDark = resolvedTheme === 'dark';

  const toggle = React.useCallback(
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;

      const currentlyDark = document.documentElement.classList.contains('dark');
      const willBeDark = !currentlyDark;
      const nextTheme = willBeDark ? 'dark' : 'light';

      if (
        typeof document === 'undefined' ||
        !document.startViewTransition ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        setTheme(nextTheme);
        return;
      }

      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
        cleanupTimerRef.current = null;
      }

      const existingStyle = document.getElementById(ANIMATION_STYLE_ID);
      if (existingStyle) {
        existingStyle.remove();
      }

      const isHighResolution =
        window.innerWidth >= 3000 || window.innerHeight >= 2000;
      const duration = isHighResolution
        ? Math.max(customDuration * 0.8, 500)
        : customDuration;

      // Keep the portrait dancer (~320x462) comfortably framed at ~46% viewport height
      // across phones, laptops, and large monitors instead of overflowing vertically.
      const maskWidth = Math.round(
        Math.max(
          180,
          Math.min(
            window.innerWidth * 0.56,
            window.innerHeight * 0.46 * (320 / 462),
            360,
          ),
        ),
      );
      const endMaskWidth = Math.round(
        Math.max(window.innerWidth, window.innerHeight) * 20,
      );

      const styleElement = document.createElement('style');
      styleElement.id = ANIMATION_STYLE_ID;
      styleElement.textContent = `
        ::view-transition-group(root) {
          animation-duration: ${duration}ms;
          animation-timing-function: ease;
          animation-timing-function: ${EXPO_IN_EASING};
        }

        ::view-transition-new(root) {
          mask: url('${gifUrl}') center / 0px no-repeat;
          animation: gifMaskScale ${duration}ms ease;
          animation: gifMaskScale ${duration}ms ${EXPO_IN_EASING};
          animation-fill-mode: both;
          will-change: mask-size;
        }

        ::view-transition-old(root),
        .dark::view-transition-old(root) {
          animation: gifMaskScale ${duration}ms ease;
          animation: gifMaskScale ${duration}ms ${EXPO_IN_EASING};
          animation-fill-mode: both;
          z-index: -1;
        }

        @keyframes gifMaskScale {
          0% {
            mask-size: 0px;
          }
          10% {
            mask-size: ${maskWidth}px;
          }
          90% {
            mask-size: ${maskWidth}px;
          }
          100% {
            mask-size: ${endMaskWidth}px;
          }
        }
      `;
      document.head.appendChild(styleElement);

      const lockToken = lockThemeScroll();
      lockTokenRef.current = lockToken;

      const releaseScrollLock = () => {
        unlockThemeScroll(lockToken);
        if (lockTokenRef.current === lockToken) {
          lockTokenRef.current = null;
        }
      };

      void playThemeTransitionSound({
        durationMs: duration,
        toDark: willBeDark,
        musicUrl,
      });

      let transition: ViewTransition | null = null;
      try {
        transition = document.startViewTransition(() => {
          flushSync(() => {
            setTheme(nextTheme);
          });
          document.documentElement.classList.toggle('dark', willBeDark);
        });
        await transition.ready;
      } catch {
        // Transition skipped or aborted; theme is still applied.
      }

      if (transition) {
        void transition.finished.then(releaseScrollLock, releaseScrollLock);
      } else {
        releaseScrollLock();
      }

      cleanupTimerRef.current = window.setTimeout(() => {
        document.getElementById(ANIMATION_STYLE_ID)?.remove();
        releaseScrollLock();
        cleanupTimerRef.current = null;
      }, duration);
    },
    [customDuration, gifUrl, musicUrl, onClick, setTheme],
  );

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        mounted
          ? isDark
            ? 'Switch to light mode'
            : 'Switch to dark mode'
          : 'Toggle theme'
      }
      suppressHydrationWarning
      className={cn(
        'inline-flex items-center justify-center text-sm font-medium',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        'disabled:pointer-events-none disabled:opacity-50',
        'overflow-hidden relative cursor-pointer transition-[color,background-color,transform] duration-150 active:scale-95',
        variant === 'ghost'
          ? 'rounded-lg text-muted-foreground hover:text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
          : 'rounded-md size-9 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        className,
      )}
      {...props}
    >
      <div className="relative size-full" aria-hidden="true">
        <span className="absolute inset-0 hidden items-center justify-center dark:flex">
          <Sun className={cn('size-[1.1rem]', iconClassName)} />
        </span>
        <span className="absolute inset-0 flex items-center justify-center dark:hidden">
          <Moon className={cn('size-[1.1rem]', iconClassName)} />
        </span>
      </div>
    </button>
  );
}
