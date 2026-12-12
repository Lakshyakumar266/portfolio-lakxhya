'use client';

import * as React from 'react';
import { playClickSfx, preloadClickSfx } from '@/lib/theme-sound';

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
  color: string;
}

const SPARK_COUNT = 12;
const SPARK_SIZE = 11;
const SPARK_RADIUS = 24;
const DURATION_MS = 400;
const EXTRA_SCALE = 1.0;
const MAX_SPARKS = 240;

export function ClickParticles() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    const sparks: Spark[] = [];
    let rafId: number | null = null;

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timestamp: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        const elapsed = timestamp - spark.startTime;

        if (elapsed >= DURATION_MS) {
          sparks.splice(i, 1);
          continue;
        }

        const progress = elapsed / DURATION_MS;
        const eased = progress * (2 - progress);
        const distance = eased * SPARK_RADIUS * EXTRA_SCALE;
        const lineLength = SPARK_SIZE * (1 - eased);

        const cos = Math.cos(spark.angle);
        const sin = Math.sin(spark.angle);
        const x1 = spark.x + distance * cos;
        const y1 = spark.y + distance * sin;
        const x2 = spark.x + (distance + lineLength) * cos;
        const y2 = spark.y + (distance + lineLength) * sin;

        ctx.save();
        ctx.globalAlpha = 1 - Math.pow(progress, 2.2);
        ctx.strokeStyle = spark.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }

      if (sparks.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      if (document.documentElement.dataset.pageLoading === 'true') return;

      playClickSfx();

      if (reducedMotionQuery.matches) return;

      const isDark = document.documentElement.classList.contains('dark');
      const color = isDark ? '#ffffff' : '#18181b';
      const now = performance.now();

      for (let i = 0; i < SPARK_COUNT; i++) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          angle: (2 * Math.PI * i) / SPARK_COUNT,
          startTime: now,
          color,
        });
      }

      if (sparks.length > MAX_SPARKS) {
        sparks.splice(0, sparks.length - MAX_SPARKS);
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    preloadClickSfx();
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointerdown', handlePointerDown, {
        capture: true,
      });
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-click-particles=""
      className="pointer-events-none fixed inset-0 z-[2147483645]"
    />
  );
}
