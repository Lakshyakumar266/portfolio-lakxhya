'use client';

import { PDFViewer } from '@/components/extend/pdf-viewer';
import { useCallback, useSyncExternalStore } from 'react';

function useMediaMatch(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', onStoreChange);
      return () => mediaQuery.removeEventListener('change', onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function ResumePdfViewer({
  src,
  fileName = 'lakshya_kumar_resume.pdf',
}: {
  src: string;
  fileName?: string;
}) {
  const isMobile = useMediaMatch('(max-width: 639px)');
  const isCompact = useMediaMatch('(max-width: 767px)');

  const resolveScrollAreaViewport = useCallback((container: HTMLDivElement) => {
    const viewport = container.querySelector<HTMLDivElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    viewport?.setAttribute('data-lenis-prevent', '');
    return viewport;
  }, []);

  return (
    <PDFViewer
      key={isCompact ? 'fit-width' : 'desktop'}
      src={src}
      className="h-[calc(100svh-14rem)] min-h-112 max-h-160 sm:h-160 sm:min-h-0"
      showUpload={false}
      showRotateControls={false}
      defaultZoom={isCompact ? 'fit-width' : 1.15}
      fileName={fileName}
      showSearchControls={false}
      showToolbar={!isMobile}
      resolveScrollAreaViewport={resolveScrollAreaViewport}
    />
  );
}
