'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, Home, Mail } from 'lucide-react';
import { Dock, DockIcon } from '@/components/magicui/dock';
import { GithubIcon } from '@/components/icons/github-icon';
import { ModeToggle } from '@/components/theme-toogle';
import { PERSON } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface DockNavPost {
  slug: string;
  title: string;
}

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DockTooltip({ label }: { label: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 max-w-[200px] truncate whitespace-nowrap rounded-md border border-dashed border-neutral-300 bg-background/95 px-2 py-0.5 font-mono text-[10.5px] text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover/dock-item:opacity-100 dark:border-neutral-700 dark:bg-neutral-900/95"
    >
      {label}
    </span>
  );
}

function DockDivider() {
  return (
    <span
      aria-hidden="true"
      className="mx-0.5 h-5 w-px shrink-0 border-l border-dashed border-neutral-300 dark:border-neutral-800"
    />
  );
}

const ITEM_BTN_CLASS =
  'group/dock-item relative flex size-full items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors duration-150 hover:border-neutral-300/80 hover:bg-neutral-100/80 hover:text-foreground dark:hover:border-neutral-800 dark:hover:bg-neutral-900/80';

export function BlogPostDock({
  prevPost,
  nextPost,
}: {
  prevPost: DockNavPost | null;
  nextPost: DockNavPost | null;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label="Blog article navigation dock"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 max-w-[calc(100vw-1rem)]"
    >
      <Dock
        iconSize={36}
        iconMagnification={50}
        iconDistance={110}
        className="overflow-visible px-2 sm:px-2.5"
      >
        {/* Previous Post Arrow */}
        <DockIcon>
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              aria-label={`Previous: ${prevPost.title}`}
              className={ITEM_BTN_CLASS}
            >
              <DockTooltip label={`← ${prevPost.title}`} />
              <ArrowLeft className="size-4" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="group/dock-item relative flex size-full cursor-not-allowed items-center justify-center rounded-xl text-muted-foreground/30"
            >
              <DockTooltip label="Oldest / Start" />
              <ArrowLeft className="size-4" />
            </span>
          )}
        </DockIcon>

        <DockDivider />

        {/* Home & All Blogs */}
        <DockIcon>
          <Link href="/" aria-label="Home" className={ITEM_BTN_CLASS}>
            <DockTooltip label="Home" />
            <Home className="size-4" />
          </Link>
        </DockIcon>

        <DockIcon>
          <Link href="/blog" aria-label="All blogs" className={ITEM_BTN_CLASS}>
            <DockTooltip label="Blogs" />
            <BookOpen className="size-4" />
          </Link>
        </DockIcon>

        <DockDivider />

        {/* Socials: GitHub, LinkedIn, X, Mail */}
        <DockIcon>
          <a
            href={PERSON.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={ITEM_BTN_CLASS}
          >
            <DockTooltip label="GitHub" />
            <GithubIcon className="size-4" />
          </a>
        </DockIcon>

        <DockIcon>
          <a
            href={PERSON.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={ITEM_BTN_CLASS}
          >
            <DockTooltip label="LinkedIn" />
            <LinkedInMark className="size-4" />
          </a>
        </DockIcon>

        <DockIcon>
          <a
            href={PERSON.social.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className={ITEM_BTN_CLASS}
          >
            <DockTooltip label="X" />
            <XMark className="size-3.5" />
          </a>
        </DockIcon>

        <DockIcon>
          <a
            href="mailto:lakshyakumar0098@gmail.com"
            aria-label="Email Lakshya"
            className={ITEM_BTN_CLASS}
          >
            <DockTooltip label="Mail" />
            <Mail className="size-4" />
          </a>
        </DockIcon>

        <DockDivider />

        {/* Theme Switch */}
        <DockIcon>
          <div className="group/dock-item relative flex size-full items-center justify-center">
            <DockTooltip label="Theme" />
            <ModeToggle
              className={cn(
                'size-full rounded-xl p-0 hover:bg-neutral-100/80 dark:hover:bg-neutral-900/80',
              )}
              iconClassName="size-4"
            />
          </div>
        </DockIcon>

        <DockDivider />

        {/* Next Post Arrow */}
        <DockIcon>
          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              aria-label={`Next: ${nextPost.title}`}
              className={ITEM_BTN_CLASS}
            >
              <DockTooltip label={`${nextPost.title} →`} />
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="group/dock-item relative flex size-full cursor-not-allowed items-center justify-center rounded-xl text-muted-foreground/30"
            >
              <DockTooltip label="Latest / End" />
              <ArrowRight className="size-4" />
            </span>
          )}
        </DockIcon>
      </Dock>
    </motion.nav>
  );
}
