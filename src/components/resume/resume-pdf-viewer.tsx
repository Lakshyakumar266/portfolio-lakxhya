'use client';

import { PDFViewer } from '@/components/extend/pdf-viewer';
import { useCallback, useEffect, useState } from 'react';

export function ResumePdfViewer({
  src,
  fileName = 'lakshya_kumar_resume.pdf',
}: {
  src: string;
  fileName?: string;
}) {
  const [isMobile, setIsMobile] = useState(false);

  const resolveScrollAreaViewport = useCallback((container: HTMLDivElement) => {
    const viewport = container.querySelector<HTMLDivElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    viewport?.setAttribute('data-lenis-prevent', '');
    return viewport;
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const updateMobileState = () => setIsMobile(mediaQuery.matches);
    updateMobileState();
    mediaQuery.addEventListener('change', updateMobileState);
    return () => mediaQuery.removeEventListener('change', updateMobileState);
  }, []);

  return (
    <PDFViewer
      src={src}
      className="h-[calc(100svh-14rem)] min-h-112 max-h-160 sm:h-160 sm:min-h-0"
      showUpload={false}
      showRotateControls={false}
      defaultZoom={1.25}
      fileName={fileName}
      showSearchControls={false}
      showToolbar={!isMobile}
      resolveScrollAreaViewport={resolveScrollAreaViewport}
    />
  );
}
