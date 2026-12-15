'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const SNAP_EASING = (t: number) => 1 - Math.pow(1 - t, 4);

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    const syncScrollLock = () => {
      const locked =
        document.documentElement.dataset.pageLoading === 'true' ||
        document.documentElement.dataset.themeTransitioning === 'true';
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
        requestAnimationFrame(() => lenis.resize());
      }
    };

    syncScrollLock();

    window.addEventListener('page-loader:lock', syncScrollLock);
    window.addEventListener('page-loader:unlock', syncScrollLock);
    window.addEventListener('theme-transition:lock', syncScrollLock);
    window.addEventListener('theme-transition:unlock', syncScrollLock);

    return () => {
      window.removeEventListener('page-loader:lock', syncScrollLock);
      window.removeEventListener('page-loader:unlock', syncScrollLock);
      window.removeEventListener('theme-transition:lock', syncScrollLock);
      window.removeEventListener('theme-transition:unlock', syncScrollLock);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  // Magnetic scroll-pop between Hero and Navbar+Landing on the home route.
  useEffect(() => {
    if (pathname !== '/') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = lenisRef.current;
    if (!lenis) return;

    let settleTimer: number | null = null;
    let prevScroll = lenis.scroll;
    let lastDirection: 'down' | 'up' = 'down';
    let isAutoSnapping = false;

    const clearTimer = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const cancelSnap = () => {
      isAutoSnapping = false;
    };

    const handleThemeLock = () => {
      clearTimer();
      isAutoSnapping = false;
    };

    const attemptSnap = () => {
      if (
        document.documentElement.dataset.pageLoading === 'true' ||
        document.documentElement.dataset.themeTransitioning === 'true'
      ) {
        return;
      }

      const navbar = document.getElementById('site-navbar');
      if (!navbar) return;

      const navTop = navbar.offsetTop;
      if (navTop <= 20) return;

      const scroll = lenis.scroll;
      // Only snap while inside the Hero -> Navbar transition zone.
      if (scroll <= 2 || scroll >= navTop - 2) return;

      const threshold = Math.min(36, navTop * 0.06);
      let target: number;

      if (lastDirection === 'down') {
        target = scroll >= threshold ? navTop : 0;
      } else {
        target = scroll <= navTop - threshold ? 0 : navTop;
      }

      if (Math.abs(scroll - target) < 3) return;

      isAutoSnapping = true;
      lenis.scrollTo(target, {
        duration: 0.72,
        easing: SNAP_EASING,
        lock: false,
        onComplete: () => {
          isAutoSnapping = false;
        },
      });
    };

    const handleScroll = ({ scroll }: { scroll: number }) => {
      if (scroll > prevScroll + 0.5) {
        lastDirection = 'down';
      } else if (scroll < prevScroll - 0.5) {
        lastDirection = 'up';
      }
      prevScroll = scroll;

      if (isAutoSnapping) return;

      clearTimer();
      settleTimer = window.setTimeout(attemptSnap, 130);
    };

    const unsubscribe = lenis.on('scroll', handleScroll);
    window.addEventListener('wheel', cancelSnap, { passive: true });
    window.addEventListener('touchstart', cancelSnap, { passive: true });
    window.addEventListener('theme-transition:lock', handleThemeLock);

    return () => {
      clearTimer();
      unsubscribe();
      window.removeEventListener('wheel', cancelSnap);
      window.removeEventListener('touchstart', cancelSnap);
      window.removeEventListener('theme-transition:lock', handleThemeLock);
    };
  }, [pathname]);

  return null;
}
