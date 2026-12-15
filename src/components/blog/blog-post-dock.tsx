'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Dock, DockIcon } from '@/components/magicui/dock';
import { ArrowLeftIcon } from '@/components/icons/arrow-left-icon';
import { ArrowRightIcon } from '@/components/icons/arrow-right-icon';
import { BookIcon } from '@/components/icons/book-icon';
import { GithubIcon } from '@/components/icons/github-icon';
import { HomeIcon } from '@/components/icons/home-icon';
import { LinkedinIcon } from '@/components/icons/linkedin-icon';
import { MailFilledIcon } from '@/components/icons/mail-filled-icon';
import { TwitterXIcon } from '@/components/icons/twitter-x-icon';
import type {
  AnimatedIconHandle,
  AnimatedIconProps,
} from '@/components/icons/types';
import { ModeToggle } from '@/components/theme-toogle';
import { PERSON } from '@/lib/site';
import { cn } from '@/lib/utils';

export interface DockNavPost {
  slug: string;
  title: string;
}

function DockTooltip({
  label,
  align = 'center',
}: {
  label: string;
  align?: 'center' | 'start' | 'end';
}) {
  return (
    <span
      role="tooltip"
      className={cn(
        'pointer-events-none invisible absolute -top-9 max-w-[min(200px,calc(100vw-2rem))] truncate whitespace-nowrap rounded-md border border-dashed border-neutral-300 bg-background/95 px-2 py-0.5 font-mono text-[10.5px] leading-normal text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-[opacity,visibility] duration-150 [@media(hover:hover)]:group-hover/dock-item:visible [@media(hover:hover)]:group-hover/dock-item:opacity-100 group-focus-visible/dock-item:visible group-focus-visible/dock-item:opacity-100 group-has-[:focus-visible]/dock-item:visible group-has-[:focus-visible]/dock-item:opacity-100 dark:border-neutral-700 dark:bg-neutral-900/95',
        align === 'start' && 'start-0',
        align === 'end' && 'end-0',
        align === 'center' && 'left-1/2 -translate-x-1/2',
      )}
    >
      {label}
    </span>
  );
}

function DockDivider({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'mx-0.5 h-5 w-px shrink-0 border-l border-dashed border-neutral-300 dark:border-neutral-800',
        className,
      )}
    />
  );
}

const ITEM_BTN_CLASS =
  'group/dock-item relative flex size-full items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-colors duration-150 hover:border-neutral-300/80 hover:bg-neutral-100/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-neutral-800 dark:hover:bg-neutral-900/80';

function DockAnimatedLink({
  href,
  external,
  label,
  tooltip,
  tooltipAlign,
  Icon,
}: {
  href: string;
  external?: boolean;
  label: string;
  tooltip: string;
  tooltipAlign?: 'center' | 'start' | 'end';
  Icon: React.ForwardRefExoticComponent<
    AnimatedIconProps & React.RefAttributes<AnimatedIconHandle>
  >;
}) {
  const iconRef = React.useRef<AnimatedIconHandle>(null);

  const handleEnter = () => iconRef.current?.startAnimation();
  const handleLeave = () => iconRef.current?.stopAnimation();

  if (external) {
    return (
      <a
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
        aria-label={label}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={ITEM_BTN_CLASS}
      >
        <DockTooltip label={tooltip} align={tooltipAlign} />
        <Icon ref={iconRef} size={17} strokeWidth={1.85} />
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={ITEM_BTN_CLASS}
    >
      <DockTooltip label={tooltip} align={tooltipAlign} />
      <Icon ref={iconRef} size={17} strokeWidth={1.85} />
    </Link>
  );
}

export function BlogPostDock({
  prevPost,
  nextPost,
}: {
  prevPost: DockNavPost | null;
  nextPost: DockNavPost | null;
}) {
  const shouldReduceMotion = useReducedMotion();

  const prevTitle = prevPost?.title.trim() || 'Previous post';
  const nextTitle = nextPost?.title.trim() || 'Next post';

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
      className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-2"
    >
      <Dock
        iconSize={36}
        iconMagnification={50}
        iconDistance={110}
        className="pointer-events-auto px-2 sm:px-2.5"
      >
        {/* Previous Post Arrow */}
        <DockIcon>
          {prevPost ? (
            <DockAnimatedLink
              href={`/blog/${prevPost.slug}`}
              label={`Previous: ${prevTitle}`}
              tooltip={`← ${prevTitle}`}
              tooltipAlign="start"
              Icon={ArrowLeftIcon}
            />
          ) : (
            <span
              aria-disabled="true"
              className="group/dock-item relative flex size-full cursor-not-allowed items-center justify-center rounded-xl text-muted-foreground/30"
            >
              <DockTooltip label="Start" align="start" />
              <ArrowLeftIcon size={17} strokeWidth={1.85} />
            </span>
          )}
        </DockIcon>

        <DockDivider />

        {/* Home & All Blogs */}
        <DockIcon>
          <DockAnimatedLink
            href="/"
            label="Home"
            tooltip="Home"
            Icon={HomeIcon}
          />
        </DockIcon>

        <DockIcon>
          <DockAnimatedLink
            href="/blog"
            label="All blogs"
            tooltip="Blogs"
            Icon={BookIcon}
          />
        </DockIcon>

        <DockDivider className="hidden sm:block" />

        {/* Socials (hidden on small screens so core nav fits comfortably) */}
        <DockIcon className="hidden sm:flex">
          <DockAnimatedLink
            href={PERSON.social.github}
            external
            label="GitHub"
            tooltip="GitHub"
            Icon={GithubIcon}
          />
        </DockIcon>

        <DockIcon className="hidden sm:flex">
          <DockAnimatedLink
            href={PERSON.social.linkedin}
            external
            label="LinkedIn"
            tooltip="LinkedIn"
            Icon={LinkedinIcon}
          />
        </DockIcon>

        <DockIcon className="hidden sm:flex">
          <DockAnimatedLink
            href={PERSON.social.x}
            external
            label="X"
            tooltip="X"
            Icon={TwitterXIcon}
          />
        </DockIcon>

        <DockIcon className="hidden sm:flex">
          <DockAnimatedLink
            href="mailto:lakshyakumar0098@gmail.com"
            external
            label="Email Lakshya"
            tooltip="Mail"
            Icon={MailFilledIcon}
          />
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
            <DockAnimatedLink
              href={`/blog/${nextPost.slug}`}
              label={`Next: ${nextTitle}`}
              tooltip={`${nextTitle} →`}
              tooltipAlign="end"
              Icon={ArrowRightIcon}
            />
          ) : (
            <span
              aria-disabled="true"
              className="group/dock-item relative flex size-full cursor-not-allowed items-center justify-center rounded-xl text-muted-foreground/30"
            >
              <DockTooltip label="Latest" align="end" />
              <ArrowRightIcon size={17} strokeWidth={1.85} />
            </span>
          )}
        </DockIcon>
      </Dock>
    </motion.nav>
  );
}
