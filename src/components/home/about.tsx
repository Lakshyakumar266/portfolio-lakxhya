'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { LinkPreview } from '@/components/ui/link-preview';
import {
  DEFAULT_LONG_BIO,
  DEFAULT_SHORT_BIO_POINTS,
  type MusicTrackEntry,
} from '@/lib/site';
import Player from './Player';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type BioLength = 'long' | 'default';

const HIGHLIGHTS = [
  'Co-Founder & CTO · HermesWorkspace',
  'Ranchi, Jharkhand, India',
] as const;

function arrayMatches(a?: readonly string[], b?: readonly string[]): boolean {
  if (!a || !b || a.length !== b.length) return false;
  return a.every((v, idx) => v.trim() === b[idx].trim());
}

export function About({
  subtitle = 'The path from tinkering to owning production systems end to end.',
  highlights = HIGHLIGHTS,
  shortBioPoints,
  longBio,
  musicTracks,
}: {
  subtitle?: string;
  highlights?: readonly string[];
  shortBioPoints?: readonly string[];
  longBio?: readonly string[];
  musicTracks?: readonly MusicTrackEntry[];
}) {
  const [mode, setMode] = React.useState<BioLength>('default');
  const shouldReduceMotion = useReducedMotion();

  const useCustomShort =
    Boolean(shortBioPoints?.length) &&
    !arrayMatches(shortBioPoints, DEFAULT_SHORT_BIO_POINTS);
  const useCustomLong =
    Boolean(longBio?.length) && !arrayMatches(longBio, DEFAULT_LONG_BIO);

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, transform: 'translateY(20px)' }
      }
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="mx-auto w-full max-w-3xl px-3 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12"
    >
      {/* Header row aligned with Navbar & Hero */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2
            id="about-heading"
            className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            About
          </h2>
          {subtitle && (
            <p className="font-sans text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Bio length"
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-border/80 bg-muted/45 p-0.5 font-mono text-xs"
        >
          {(['default', 'long'] as const).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab)}
                className={cn(
                  'relative cursor-pointer rounded-[6px] px-2.5 py-1 capitalize select-none [-webkit-tap-highlight-color:transparent]',
                  'transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
                  active
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="about-bio-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-[6px] bg-background shadow-xs ring-1 ring-border/70"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless fused bio & vinyl player */}
      <div className="min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          {mode === 'long' ? (
            <motion.div
              key="long-bio"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, transform: 'translateY(6px)' }
              }
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, transform: 'translateY(-4px)' }
              }
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="max-w-[65ch] space-y-4 font-sans text-[15px] leading-[1.72] text-muted-foreground sm:text-[15.5px]"
            >
              {useCustomLong && longBio ? (
                longBio.map((paragraph, i) => (
                  <p key={i} className="text-pretty">
                    {paragraph}
                  </p>
                ))
              ) : (
                <>
                  <p className="text-pretty">
                    I&apos;m{' '}
                    <strong className="font-semibold text-foreground">
                      Lakshya Kumar
                    </strong>{' '}
                    (most folks online know me as{' '}
                    <span className="font-serif text-[1.06em] italic text-foreground">
                      Lakxhya
                    </span>
                    ) — a self-taught full-stack systems engineer based in{' '}
                    <strong className="font-medium text-foreground">
                      Ranchi, India
                    </strong>
                    . I got hooked on software by wanting to understand every
                    layer between a user&apos;s click and the metal, from crisp
                    interface motion all the way down to WebSockets, media
                    servers, and deployment pipelines.
                  </p>

                  <p className="text-pretty">
                    Currently, I&apos;m{' '}
                    <strong className="font-semibold text-foreground">
                      Co-Founder &amp; CTO
                    </strong>{' '}
                    at{' '}
                    <LinkPreview
                      url="https://hermesworkspace.com"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      HermesWorkspace
                    </LinkPreview>
                    , where I own the engineering architecture end to end. I
                    built our{' '}
                    <strong className="font-medium text-foreground">
                      TypeScript &amp; Fastify microservices backend
                    </strong>{' '}
                    powering 4 web apps and a React Native client, engineered a
                    classroom-scale{' '}
                    <strong className="font-medium text-foreground">
                      WebRTC + mediasoup SFU
                    </strong>{' '}
                    video system with simulcast and H.264, and designed our
                    Redis-backed pub/sub messaging and CI/CD infrastructure.
                  </p>

                  <p className="text-pretty">
                    Outside of HermesWorkspace, I spend my nights shipping
                    focused builds and wild experiments. Recent projects include{' '}
                    <LinkPreview
                      url="https://aiakari.tech"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      AiAkari
                    </LinkPreview>{' '}
                    (a slightly unhinged anime AI Assistant, pairing a 60fps
                    Three.js 3D VRM avatar with full-duplex WebSockets, live
                    Whisper ASR, multi-provider LLMs, and audio-reactive lip
                    sync) and{' '}
                    <LinkPreview
                      url="https://github.com/Lakshyakumar266/habitrace"
                      isStatic
                      imageSrc="/linkPreviews/githubProfile.png"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      HabitRace
                    </LinkPreview>{' '}
                    (competitive social habit streaks with Express, Prisma, and
                    live Redis leaderboards).
                  </p>

                  <p className="text-pretty">
                    I care about ownership, fast feedback loops, and building
                    products that feel intentional in every detail. You can
                    browse my{' '}
                    <Link
                      href="/work"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      proof of work
                    </Link>
                    , read my{' '}
                    <Link
                      href="/resume"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      resume
                    </Link>
                    , or catch me shipping late on{' '}
                    <LinkPreview
                      url="https://x.com/lakshyakumar266"
                      isStatic
                      imageSrc="/linkPreviews/X.png"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      X
                    </LinkPreview>{' '}
                    and{' '}
                    <LinkPreview
                      url="https://github.com/Lakshyakumar266"
                      isStatic
                      imageSrc="/linkPreviews/githubProfile.png"
                      className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      GitHub
                    </LinkPreview>
                    .
                  </p>
                </>
              )}
            </motion.div>
          ) : (
            <motion.ul
              key="default-bio"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, transform: 'translateY(6px)' }
              }
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, transform: 'translateY(-4px)' }
              }
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="max-w-[65ch] space-y-2.5 font-sans text-[15px] leading-[1.68] text-muted-foreground sm:text-[15.5px]"
            >
              {useCustomShort && shortBioPoints ? (
                shortBioPoints.map((text, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-foreground/50"
                    >
                      •
                    </span>
                    <span className="min-w-0 text-pretty wrap-anywhere">
                      {text}
                    </span>
                  </li>
                ))
              ) : (
                <>
                  <li className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-foreground/50"
                    >
                      •
                    </span>
                    <span className="min-w-0 wrap-anywhere">
                      <strong className="font-semibold text-foreground">
                        Co-Founder &amp; CTO at HermesWorkspace
                      </strong>{' '}
                      — architecting TypeScript/Fastify microservices, WebRTC +
                      mediasoup SFU video, and Redis real-time messaging.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-foreground/50"
                    >
                      •
                    </span>
                    <span className="min-w-0 wrap-anywhere">
                      Self-taught full-stack systems builder from Ranchi, India
                      — shipping end-to-end across TypeScript, React, Bun,
                      Python, and DevOps.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-foreground/50"
                    >
                      •
                    </span>
                    <span className="min-w-0 wrap-anywhere">
                      Always building — find recent builds in{' '}
                      <Link
                        href="/work"
                        className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        proof of work
                      </Link>{' '}
                      or reach me at{' '}
                      <a
                        href="mailto:lakshyakumar0098@gmail.com"
                        className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                      >
                        lakshyakumar0098@gmail.com
                      </a>
                      .
                    </span>
                  </li>
                </>
              )}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Grounded highlights strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {highlights.map((item) => (
            <span
              key={item}
              className="rounded-md border border-border/70 bg-muted/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Fused Original Vinyl Player */}
        <Player tracks={musicTracks} />
      </div>
    </motion.section>
  );
}
