'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface LanguageItem {
  slug: string;
  name: string;
  color?: string | null;
  iconKey?: string | null;
  customSvg?: string | null;
  iconUrl?: string | null;
}

const BUILTIN_SVGS: Record<string, React.ReactNode> = {
  typescript: (
    <svg viewBox="0 0 128 128" className="size-4">
      <path fill="#fff" d="M22.67 47h99.67v73.67H22.67z" />
      <path
        fill="#3178C6"
        d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z"
      />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 128 128" className="size-4">
      <rect width="128" height="128" rx="16" fill="#F7DF1E" />
      <path
        fill="#000"
        d="M55.7 104.2c0 9.6-5.6 14-13.8 14-7.4 0-11.7-3.8-13.9-8.4l7.5-4.5c1.5 2.6 2.8 4.8 6 4.8 3.1 0 5-1.2 5-6V64h9.2zm34.4-5.7c0-8.1-4.8-11.5-16.1-16.3l-3-.1c-8.7-3.7-12.5-6.1-12.5-12 0-4.4 3.4-7.8 8.7-7.8 3.8 0 6.5 1.3 8.5 4.8l7-4.5c-2.9-5.2-7-7.9-15.5-7.9-10.6 0-17.4 6.8-17.4 15.7 0 9.7 5.7 14.3 15.2 18.4l3 1.3c5.8 2.5 9.1 4.8 9.1 9.8 0 5.4-4.2 8.4-9.9 8.4-6.9 0-10.9-3.6-13.4-8.4l-7.9 4.5c3.5 7 9.9 11.7 21.6 11.7 11.5 0 20.1-6 20.1-17.6z"
      />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#3776AB"
        d="M11.9 2C7.3 2 7.6 4 7.6 4v2.1h4.4v.6H5.9S3 6.4 3 10.9s2.5 4.3 2.5 4.3h1.5v-2.2s-.1-2.5 2.5-2.5h4.2s2.4.1 2.4-2.3V4.4S16.5 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c4.6 0 4.3-2 4.3-2v-2.1H12v-.6h6.1s2.9.3 2.9-4.2-2.5-4.3-2.5-4.3H17V11s.1 2.5-2.5 2.5h-4.2S7.9 13.4 7.9 15.8v3.8S7.5 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
      />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 128 128" className="size-4">
      <circle
        cx="64"
        cy="64"
        r="62"
        fill="#111"
        stroke="#3f3f46"
        strokeWidth="4"
      />
      <path
        fill="#fff"
        d="M104 109.5 49.5 39H39v50h8.5V49.6L97.8 114a60 60 0 0 0 6.2-4.5zM81 39h8.5v50H81z"
      />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        stroke="#61DAFB"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        stroke="#61DAFB"
        strokeWidth="1.4"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        stroke="#61DAFB"
        strokeWidth="1.4"
        transform="rotate(120 12 12)"
      />
    </svg>
  ),
  bun: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#FBF0DF"
        stroke="#D4A373"
        strokeWidth="1.2"
        d="M12 3.5c-5.2 0-9.2 3.4-9.2 7.8 0 4.8 4.1 8.5 9.2 8.5s9.2-3.7 9.2-8.5c0-4.4-4-7.8-9.2-7.8z"
      />
      <circle cx="9.2" cy="11.2" r="1.1" fill="#18181b" />
      <circle cx="14.8" cy="11.2" r="1.1" fill="#18181b" />
      <ellipse cx="12" cy="13.5" rx="1.6" ry="1" fill="#F472B6" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#5FA04E"
        d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3 6.5 3.7v7.5L12 19.2l-6.5-3.7V8L12 4.3z"
      />
      <path
        fill="#5FA04E"
        d="M12 7.6c-2.2 0-3.6 1.1-3.6 2.7 0 1.8 1.5 2.3 3.4 2.7 1.7.3 2 .7 2 1.2s-.6.9-1.6.9c-1.2 0-2-.5-2.3-1.2l-1.5.9c.6 1.2 2 2 3.8 2 2.2 0 3.7-1.1 3.7-2.8 0-1.6-1.1-2.3-3.5-2.7-1.5-.3-1.9-.6-1.9-1.1s.5-.8 1.4-.8c1 0 1.6.4 2 1l1.5-.9c-.6-1.2-1.8-1.9-3.4-1.9z"
      />
    </svg>
  ),
  express: (
    <svg viewBox="0 0 24 24" className="size-4">
      <rect width="24" height="24" rx="5" fill="#27272a" />
      <path
        fill="#fff"
        d="M4.2 12c0-2.8 1.8-4.7 4.2-4.7 2.2 0 3.6 1.6 3.6 4.4v.6H5.7c.2 1.5 1.3 2.5 2.7 2.5 1 0 1.8-.4 2.3-1.2l1.1.8c-.8 1.1-2 1.7-3.4 1.7-2.5 0-4.2-1.7-4.2-4.1zm6.3-.9c-.1-1.4-1-2.4-2.1-2.4-1.3 0-2.2.9-2.6 2.4h4.7zm2.8-3.6h1.7l2 3 2-3h1.6l-2.7 4.1 2.9 4.3H19l-2.1-3.2-2.2 3.2h-1.6l2.9-4.3-2.7-4.1z"
      />
    </svg>
  ),
  fastify: (
    <svg viewBox="0 0 24 24" className="size-4">
      <rect
        width="24"
        height="24"
        rx="5"
        fill="#18181b"
        stroke="#3f3f46"
        strokeWidth="1"
      />
      <path
        fill="#fff"
        d="M5 7.5h14l-2 2.8H8.6l-.8 1.4h6.8l-1.9 2.7H6.2L5 16.5l1.8-9z"
      />
    </svg>
  ),
  postgres: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#336791"
        d="M17.3 4.2c-1.8-.4-3.7.3-4.7 1.3-1.1-.4-2.5-.5-3.7 0-1.7.7-3.1 2.2-3 4.7.1 2.9 1.6 7.5 3.6 8.3.9.4 1.8-.2 2.4-.9v2.8c0 1.4.8 2.1 2.1 2 1.2-.1 2.1-.9 2.3-2.9l.2-2.6c1.1 0 2.3-.4 2.9-1.2.4-.6-.3-1.2-1.5-.9l-.8.2c1.9-2.8 3.2-6.8 2.2-9-.5-1.1-1.3-1.6-2-1.8z"
      />
      <circle cx="9.6" cy="9.2" r="1" fill="#fff" />
      <circle cx="14.5" cy="9.2" r="1" fill="#fff" />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path fill="#DC382D" d="M12 14.5 2 10.6 12 6.8l10 3.8-10 3.9z" />
      <path
        fill="#A41E11"
        d="M2 13.7 12 17.5l10-3.8v2.6L12 20.1 2 16.3v-2.6z"
      />
      <circle cx="12" cy="10.4" r="1.4" fill="#fff" />
      <polygon points="7,10.5 8.8,9.8 8.8,11.2" fill="#fff" />
    </svg>
  ),
  prisma: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#5A67D8"
        d="M21 17.2 12.6 2.8a1.1 1.1 0 0 0-1.9 0L3.3 15.8c-.3.5-.1 1.1.4 1.4l7.6 4.4a1.1 1.1 0 0 0 1-.04l8.3-3.1c.6-.2.8-.8.4-1.3zm-8.9 1.5-5.8-3.3 5.8-9.7v13z"
      />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#2496ED"
        d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 3h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm5.2 2.2c-.5-.4-1.4-.5-2.1-.3-.2-.8-.7-1.4-1.3-1.8l-.4-.3-.3.4c-.5.6-.6 1.5-.4 2.2-.4.2-1 .3-1.6.3H2.6c-.2 2.4.7 4.7 2.5 6.2 1.6 1.3 3.7 1.9 5.9 1.9 5 0 9.1-2.5 10.9-7.1.7 0 2.1 0 2.8-1.4l.1-.3-.6-.8z"
      />
    </svg>
  ),
  webrtc: (
    <svg viewBox="0 0 24 24" className="size-4">
      <circle cx="12" cy="5.5" r="2.8" fill="#FF6D00" />
      <circle cx="6.2" cy="15.5" r="2.8" fill="#00B0FF" />
      <circle cx="17.8" cy="15.5" r="2.8" fill="#00E676" />
      <path
        stroke="#94a3b8"
        strokeWidth="1.5"
        d="m10.4 7.8-2.6 5.2m6.6-5.2 2.6 5.2M9 15.5h6"
      />
    </svg>
  ),
  threejs: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none">
      <path
        stroke="#e2e8f0"
        strokeWidth="1.7"
        strokeLinejoin="round"
        d="M5 4.5 19.5 8.8 8.6 19.5 5 4.5Z"
      />
      <path stroke="#38bdf8" strokeWidth="1.4" d="m12.2 6.6-1.8 6.8 5.2-1.5" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#38BDF8"
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.49 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.49 12 7 12z"
      />
    </svg>
  ),
  vite: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#646CFF"
        d="m21 5.3-8.6 15.2a.7.7 0 0 1-1.2 0L2.7 5.3a.7.7 0 0 1 .7-1l8.6 1.5a.7.7 0 0 0 .2 0l8.2-1.5a.7.7 0 0 1 .6 1z"
      />
      <path
        fill="#FFD62E"
        d="m15.7 3.2-6 1.2v6l3.2-.8-1.4 6.1 4.6-6.9-2.8.6 2.4-6.2z"
      />
    </svg>
  ),
  websockets: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none">
      <path
        stroke="#34d399"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 8 3 12l4 4M17 8l4 4-4 4M14 5l-4 14"
      />
    </svg>
  ),
  mqtt: (
    <svg viewBox="0 0 24 24" className="size-4">
      <rect width="24" height="24" rx="5" fill="#660066" />
      <path
        stroke="#F472B6"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        d="M6 18A12 12 0 0 1 18 6M10 18A8 8 0 0 1 18 10M14.5 18a3.5 3.5 0 0 1 3.5-3.5"
      />
    </svg>
  ),
  clerk: (
    <svg viewBox="0 0 24 24" className="size-4">
      <rect width="24" height="24" rx="5" fill="#6C47FF" />
      <circle cx="12" cy="12" r="4.5" fill="#fff" />
      <circle cx="13.5" cy="12" r="2.2" fill="#6C47FF" />
    </svg>
  ),
  razorpay: (
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#3395FF"
        d="m14.8 3-4.6 15H6.5L11 3h3.8zm3.7 4.5-3.4 10.5h-3.6l3.4-10.5h3.6z"
      />
    </svg>
  ),
  n8n: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none">
      <circle cx="5.5" cy="12" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
      <circle cx="12" cy="7" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
      <circle cx="18.5" cy="12" r="2.5" stroke="#EA4B71" strokeWidth="1.8" />
      <path stroke="#EA4B71" strokeWidth="1.6" d="M8 11.2 10 8m4 0 2 3.2" />
    </svg>
  ),
};

const ALIAS_MAP: Record<string, string> = {
  ts: 'typescript',
  typescript: 'typescript',
  js: 'javascript',
  javascript: 'javascript',
  py: 'python',
  python: 'python',
  'next.js': 'nextjs',
  nextjs: 'nextjs',
  next: 'nextjs',
  react: 'react',
  'react native': 'react',
  'react 19': 'react',
  bun: 'bun',
  'node.js': 'nodejs',
  nodejs: 'nodejs',
  node: 'nodejs',
  express: 'express',
  fastify: 'fastify',
  postgresql: 'postgres',
  postgres: 'postgres',
  neon: 'postgres',
  asyncpg: 'postgres',
  redis: 'redis',
  prisma: 'prisma',
  docker: 'docker',
  webrtc: 'webrtc',
  mediasoup: 'webrtc',
  'three.js': 'threejs',
  threejs: 'threejs',
  vrm: 'threejs',
  tailwind: 'tailwind',
  'tailwind css': 'tailwind',
  vite: 'vite',
  websockets: 'websockets',
  websocket: 'websockets',
  mqtt: 'mqtt',
  aiograpi: 'mqtt',
  clerk: 'clerk',
  razorpay: 'razorpay',
  n8n: 'n8n',
  'pdf-lib': 'typescript',
  'slate.js': 'react',
  whisper: 'python',
};

function sanitizeSvgMarkup(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().startsWith('<svg')) return null;
  if (/<script|on\w+\s*=|javascript:/i.test(trimmed)) return null;
  return trimmed;
}

export function LanguageIcon({
  item,
  className,
}: {
  item: LanguageItem;
  className?: string;
}) {
  const key =
    (item.iconKey && item.iconKey !== 'custom' ? item.iconKey : null) ??
    ALIAS_MAP[item.slug.toLowerCase()] ??
    ALIAS_MAP[item.name.toLowerCase()];

  const customSvg = item.customSvg ? sanitizeSvgMarkup(item.customSvg) : null;
  const fallbackColor = item.color || '#a1a1aa';

  return (
    <li
      title={item.name}
      className={cn(
        'group/lang relative inline-flex size-4 items-center justify-center [&>svg]:size-4',
        className,
      )}
    >
      <span className="sr-only">{item.name}</span>

      {customSvg ? (
        <span
          aria-hidden="true"
          className="inline-flex size-4 items-center justify-center [&>svg]:size-4"
          dangerouslySetInnerHTML={{ __html: customSvg }}
        />
      ) : item.iconUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.iconUrl}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          className="size-4 object-contain"
        />
      ) : key && BUILTIN_SVGS[key] ? (
        BUILTIN_SVGS[key]
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex size-4 items-center justify-center rounded-sm border border-white/15 font-mono text-[9px] font-bold uppercase"
          style={{
            backgroundColor: `${fallbackColor}22`,
            color: fallbackColor,
          }}
        >
          {item.name.slice(0, 2)}
        </span>
      )}

      {/* Subtle hover tooltip matching MagicUI / ramx micro-label */}
      <span
        role="tooltip"
        className="pointer-events-none invisible absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-neutral-300 bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] text-neutral-100 opacity-0 shadow-xs transition-[opacity,visibility] duration-150 group-first/lang:left-0 group-first/lang:translate-x-0 group-hover/lang:visible group-hover/lang:opacity-100 dark:border-neutral-700"
      >
        {item.name}
      </span>
    </li>
  );
}
