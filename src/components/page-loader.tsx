'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function PageLoader() {
  const [visible, setVisible] = React.useState(true);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useLayoutEffect(() => {
    if (!visible) return;
    document.documentElement.dataset.pageLoaderActive = 'true';
  }, [visible]);

  React.useEffect(() => {
    if (!visible) {
      delete document.documentElement.dataset.pageLoading;
      window.dispatchEvent(new Event('page-loader:unlock'));

      const fallback = window.setTimeout(() => {
        delete document.documentElement.dataset.pageLoaderActive;
        window.dispatchEvent(new Event('page-loader:done'));
      }, 1200);
      return () => window.clearTimeout(fallback);
    }

    document.documentElement.dataset.pageLoading = 'true';
    document.documentElement.dataset.pageLoaderActive = 'true';
    window.dispatchEvent(new Event('page-loader:lock'));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const immediate = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(immediate);
    }

    // Matches animeshh.me timing (~2.5s loader + 200ms settle before 1.1s exit)
    const timer = window.setTimeout(() => setVisible(false), 2700);
    return () => window.clearTimeout(timer);
  }, [visible]);

  React.useEffect(() => {
    return () => {
      delete document.documentElement.dataset.pageLoading;
      delete document.documentElement.dataset.pageLoaderActive;
      window.dispatchEvent(new Event('page-loader:unlock'));
      window.dispatchEvent(new Event('page-loader:done'));
    };
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        delete document.documentElement.dataset.pageLoaderActive;
        window.dispatchEvent(new Event('page-loader:done'));
      }}
    >
      {visible && (
        <motion.div
          key="page-loader"
          aria-hidden="true"
          initial={false}
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-background overscroll-none touch-none"
        >
          <video
            ref={videoRef}
            width={256}
            height={192}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="aspect-4/3 w-64"
          >
            <source src="/loader.mp4" type="video/mp4" />
          </video>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
