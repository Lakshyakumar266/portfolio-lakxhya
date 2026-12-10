'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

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

    if (document.documentElement.dataset.pageLoading === 'true') {
      lenis.stop();
    }

    const handleLock = () => lenis.stop();
    const handleUnlock = () => {
      lenis.start();
      requestAnimationFrame(() => lenis.resize());
    };

    window.addEventListener('page-loader:lock', handleLock);
    window.addEventListener('page-loader:unlock', handleUnlock);

    return () => {
      window.removeEventListener('page-loader:lock', handleLock);
      window.removeEventListener('page-loader:unlock', handleUnlock);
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

  return null;
}
