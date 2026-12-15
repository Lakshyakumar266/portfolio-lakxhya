'use client';

import * as React from 'react';
import { ModeToggle } from './theme-toogle';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  ChevronDown,
  FileText,
  FlaskConical,
  RefreshCw,
  Star,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { BlurTextCycle } from '@/components/ui/blur-text-cycle';
import { playAvatarToggleSfx } from '@/lib/theme-sound';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Proof of Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
];

const MORE_DROPDOWN_ITEMS = [
  {
    label: 'Resume',
    href: '/resume',
    icon: FileText,
  },
  {
    label: 'Experimental',
    href: '/experimental',
    icon: FlaskConical,
  },
];

const AVATARS = [
  {
    src: '/avtar-cat.jpg',
    alt: 'Lakshya Kumar cat avatar',
  },
  {
    src: '/avtar-y2k.jpg',
    alt: 'Lakshya Kumar Y2K portrait',
  },
] as const;

const TAGLINES = [
  'System Architect',
  'Building Scalable SaaS Products',
  'Engineering AI-Powered Applications',
  'TypeScript | Bun | React',
  'WebRTC | Distributed Systems',
  'From Architecture to Production',
] as const;

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function NavUnderline({
  active = false,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  const line = (
    <svg width="100%" height="2" className="block overflow-visible">
      <line
        x1="0"
        y1="1"
        x2="100%"
        y2="1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
      />
    </svg>
  );

  if (active) {
    return (
      <motion.span
        layoutId="nav-underline"
        className={cn(
          'pointer-events-none absolute inset-x-2 -bottom-0.5 overflow-visible',
          className,
        )}
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 34,
        }}
      >
        {line}
      </motion.span>
    );
  }

  return (
    <span
      className={cn(
        'pointer-events-none absolute inset-x-2 -bottom-0.5 overflow-visible opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-70 dark:group-hover:opacity-50',
        className,
      )}
    >
      {line}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [avatarIndex, setAvatarIndex] = React.useState(0);
  const [glitching, setGlitching] = React.useState(false);
  const glitchTimerRef = React.useRef<number | null>(null);
  const swapTimerRef = React.useRef<number | null>(null);

  const isMoreActive = MORE_DROPDOWN_ITEMS.some(
    (item) => pathname === item.href,
  );

  React.useEffect(() => {
    return () => {
      if (glitchTimerRef.current !== null) {
        window.clearTimeout(glitchTimerRef.current);
      }
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
    };
  }, []);

  const toggleAvatar = React.useCallback(() => {
    if (glitchTimerRef.current !== null) {
      window.clearTimeout(glitchTimerRef.current);
    }
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
    }

    playAvatarToggleSfx();

    if (!shouldReduceMotion) {
      setGlitching(true);
      swapTimerRef.current = window.setTimeout(() => {
        setAvatarIndex((i) => (i + 1) % AVATARS.length);
        swapTimerRef.current = null;
      }, 150);
      glitchTimerRef.current = window.setTimeout(() => {
        setGlitching(false);
        glitchTimerRef.current = null;
      }, 450);
    } else {
      setAvatarIndex((i) => (i + 1) % AVATARS.length);
    }
  }, [shouldReduceMotion]);

  if (pathname.startsWith('/blog/') && pathname !== '/blog') {
    return null;
  }

  return (
    <header id="site-navbar" className="w-full">
      <div className="relative mx-auto max-w-3xl px-3 pt-6 pb-0 sm:px-6 sm:pt-10">
        {/* Centerpiece Profile Identity Row */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mb-5 flex flex-row items-center gap-4 sm:mb-6 sm:gap-5"
        >
          {/* animeshh.me-style Scanline Avatar with top-right hover switch button */}
          <div
            onClick={toggleAvatar}
            title="Click to change profile image"
            data-glitching={glitching ? 'true' : 'false'}
            className="avatar-glitch avatar-glitch__trigger group relative grid size-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-border bg-muted shadow-md outline-1 -outline-offset-1 outline-black/10 select-none [-webkit-tap-highlight-color:transparent] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] dark:outline-white/10 sm:size-24"
          >
            {AVATARS.map((item, idx) => (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 640px) 192px, 160px"
                priority={idx === 0}
                className={cn(
                  'pointer-events-none object-cover transition-[opacity,filter,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]',
                  idx === avatarIndex
                    ? 'opacity-100 blur-none'
                    : 'opacity-0 blur-[2px]',
                )}
              />
            ))}

            {/* Scanlines + moving CRT sweep bar (animeshh.me style) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl opacity-[0.18] transition-opacity duration-200 group-hover:opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%)',
                backgroundSize: '100% 4px',
              }}
            >
              <div className="animate-scanline absolute inset-x-0 top-0 h-full bg-linear-to-b from-transparent via-white/20 to-transparent blur-[1px]" />
            </div>

            {/* Glitch burst overlays on switch */}
            <div
              aria-hidden="true"
              className="avatar-glitch__scanlines pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="avatar-glitch__rgb pointer-events-none absolute inset-0"
            />

            {/* Top-right circular switch button (animeshh.me style) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleAvatar();
              }}
              aria-label="Switch profile image"
              className="absolute top-1.5 right-1.5 z-20 inline-flex size-6 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/85 text-muted-foreground opacity-0 shadow-sm backdrop-blur-sm transition-[color,opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 hover:scale-110 hover:text-foreground focus-visible:opacity-100 active:scale-95"
            >
              <RefreshCw size={10} strokeWidth={2} />
            </button>
          </div>

          {/* Centerpiece Name + Theme Toggle + Taglines */}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              {pathname === '/' ? (
                <h1 className="min-w-0 font-sans leading-[1.15] font-bold tracking-[-0.02em] wrap-anywhere text-foreground">
                  <span className="text-[22px] sm:text-[28px]">
                    Lakshya Kumar{' '}
                  </span>
                  <span className="inline-flex max-w-full flex-wrap items-baseline gap-1.5 font-normal">
                    <span className="font-sans text-xs font-medium text-muted-foreground sm:text-sm">
                      aka
                    </span>
                    <em className="font-serif text-[24px] font-medium italic text-foreground sm:text-[31px]">
                      Lakxhya
                    </em>
                  </span>
                </h1>
              ) : (
                <Link
                  href="/"
                  className="min-w-0 font-sans leading-[1.15] font-bold tracking-[-0.02em] wrap-anywhere text-foreground hover:opacity-90 transition-opacity"
                >
                  <span className="text-[22px] sm:text-[28px]">
                    Lakshya Kumar{' '}
                  </span>
                  <span className="inline-flex max-w-full flex-wrap items-baseline gap-1.5 font-normal">
                    <span className="font-sans text-xs font-medium text-muted-foreground sm:text-sm">
                      aka
                    </span>
                    <em className="font-serif text-[24px] font-medium italic text-foreground sm:text-[31px]">
                      Lakxhya
                    </em>
                  </span>
                </Link>
              )}

              <div className="flex shrink-0 items-center gap-1">
                <TooltipProvider delay={100}>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <a
                          href="https://github.com/Lakshyakumar266/portfolio-lakxhya"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Star this portfolio on GitHub"
                          className="hidden size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 sm:inline-flex"
                        />
                      }
                    >
                      <Star className="size-4" strokeWidth={1.85} />
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      sideOffset={6}
                      className="rounded-md border border-border/80 bg-popover/95 px-2.5 py-1 font-sans text-xs font-medium text-popover-foreground shadow-md backdrop-blur-md [&>div]:hidden"
                    >
                      star this portfolio
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <ModeToggle
                  className="size-8 shrink-0 rounded-lg hover:bg-foreground/5 sm:size-9"
                  iconClassName="size-4"
                />
              </div>
            </div>

            <div className="min-h-6 min-w-0">
              <BlurTextCycle
                items={TAGLINES}
                intervalMs={2800}
                className="font-mono text-sm font-medium tracking-tight text-muted-foreground sm:text-[15.5px]"
              />
            </div>
          </div>
        </motion.div>

        {/* Nav links */}
        <motion.nav
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
          className="flex flex-nowrap items-center justify-between gap-1.5 sm:gap-3"
          aria-label="Main navigation"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-x-0.5 gap-y-1 sm:gap-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'group relative shrink-0 whitespace-nowrap rounded-md px-2 py-1 font-inter text-xs select-none [-webkit-tap-highlight-color:transparent] sm:text-[13.5px]',
                    'transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
                    isActive
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground hover:bg-foreground/4.5 hover:text-foreground',
                  )}
                >
                  <NavUnderline active={isActive} />
                  {link.label}
                </Link>
              );
            })}

            {/* More dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                openOnHover
                delay={0}
                closeDelay={120}
                className={cn(
                  'group relative inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 font-inter text-xs outline-none select-none [-webkit-tap-highlight-color:transparent] sm:text-[13.5px]',
                  'transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
                  isMoreActive
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:bg-foreground/4.5 hover:text-foreground data-popup-open:bg-foreground/4.5 data-popup-open:text-foreground',
                )}
              >
                <NavUnderline
                  active={isMoreActive}
                  className={
                    !isMoreActive
                      ? 'group-data-popup-open:opacity-70 dark:group-data-popup-open:opacity-50'
                      : undefined
                  }
                />

                <span>More</span>
                <ChevronDown
                  strokeWidth={1.75}
                  className="size-3.5 opacity-70 transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-data-popup-open:rotate-180 group-data-popup-open:opacity-100"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="start"
                side="bottom"
                sideOffset={6}
                className="w-44 overscroll-contain rounded-[10px] border border-border/80 bg-popover/95 p-1 shadow-lg backdrop-blur-md"
              >
                {MORE_DROPDOWN_ITEMS.map((item) => {
                  const isItemActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem
                      key={item.href}
                      render={<Link href={item.href} />}
                      className={cn(
                        'flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1.5 font-mono text-[13px] tracking-tight select-none',
                        'transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]',
                        isItemActive
                          ? 'bg-foreground/[0.07] font-medium text-foreground'
                          : 'text-muted-foreground hover:bg-foreground/4.5 hover:text-foreground focus:bg-foreground/4.5 focus:text-foreground',
                      )}
                    >
                      <Icon strokeWidth={1.75} className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </motion.nav>

        <div className="mt-3.5 border-t border-dashed border-border/80 sm:mt-4" />
      </div>
    </header>
  );
}
