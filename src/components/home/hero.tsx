'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { LinkPreview } from '@/components/ui/link-preview';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Introduction"
      className="mx-auto flex min-h-[calc(100svh-8.5rem)] w-full max-w-3xl flex-col justify-center px-3 py-8 sm:min-h-[calc(100svh-10.5rem)] sm:px-6 sm:py-10"
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, transform: 'translateY(12px)' }
        }
        animate={{ opacity: 1, transform: 'translateY(0px)' }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
        className="max-w-[60ch] font-sans text-[17px] leading-[1.68] font-normal tracking-[-0.015em] text-foreground sm:text-[21px] sm:leading-[1.72]"
      >
        <div className="text-pretty">
          hello, i&apos;m lakshya —{' '}
          <span className="text-foreground/45">
            most people online know me as lakxhya.
          </span>{' '}
          a self-taught builder obsessing over systems from the ground up,
          currently co-founder &amp; cto at{' '}
          <LinkPreview
            url="https://hermesworkspace.com"
            className="inline-flex items-center gap-1.5 rounded-[5px] bg-amber-200/80 px-1.5 py-0.5 font-medium text-amber-950 transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 active:scale-[0.98] dark:bg-amber-400/20 dark:text-amber-200 dark:hover:brightness-125"
          >
            <Image
              src="/images/hermesworkspace-logo.png"
              alt="HermesWorkspace logo"
              width={20}
              height={20}
              className="size-[1.05em] shrink-0 rounded-full bg-white/95 p-[1.5px]"
            />
            <span>hermesworkspace.com</span>
          </LinkPreview>
          <span className="text-foreground/45">
            , engineering classroom-scale webrtc &amp; distributed real-time
            infra, for the milliseconds people actually feel.
          </span>{' '}
          i keep my shipped builds in{' '}
          <Link
            href="/work"
            className="inline-block rounded-[5px] bg-sky-200/80 px-1.5 py-0.5 font-medium text-sky-950 transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 active:scale-[0.98] dark:bg-sky-400/20 dark:text-sky-200 dark:hover:brightness-125"
          >
            proof of work
          </Link>
          , think out loud in{' '}
          <Link
            href="/blog"
            className="inline-block rounded-[5px] bg-rose-200/80 px-1.5 py-0.5 font-medium text-rose-950 transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 active:scale-[0.98] dark:bg-rose-400/20 dark:text-rose-200 dark:hover:brightness-125"
          >
            writing
          </Link>
          , and live on{' '}
          <LinkPreview
            url="https://x.com/lakshyakumar266"
            isStatic
            imageSrc="/linkPreviews/X.png"
            className="inline-block rounded-[5px] bg-emerald-200/80 px-1.5 py-0.5 font-medium text-emerald-950 transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 active:scale-[0.98] dark:bg-emerald-400/20 dark:text-emerald-200 dark:hover:brightness-125"
          >
            x
          </LinkPreview>{' '}
          and{' '}
          <LinkPreview
            url="https://github.com/Lakshyakumar266"
            isStatic
            imageSrc="/linkPreviews/githubProfile.png"
            className="inline-block rounded-[5px] bg-violet-200/80 px-1.5 py-0.5 font-medium text-violet-950 transition-[filter,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:brightness-95 active:scale-[0.98] dark:bg-violet-400/20 dark:text-violet-200 dark:hover:brightness-125"
          >
            github
          </LinkPreview>
          .
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Renders the editorial Hero exclusively on `/` before the Navbar.
 */
export function HomeHero() {
  const pathname = usePathname();
  if (pathname !== '/') return null;
  return <Hero />;
}
