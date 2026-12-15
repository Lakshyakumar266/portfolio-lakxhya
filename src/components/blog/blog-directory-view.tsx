'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogPostEntry } from '@/lib/site';

type ViewMode = 'grid' | 'list';

export function BlogDirectoryView({
  posts,
}: {
  posts: readonly BlogPostEntry[];
}) {
  const [viewMode, setViewMode] = React.useState<ViewMode>('grid');
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      {/* Toolbar: count + Grid / List view switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'}
        </p>

        <div
          role="group"
          aria-label="Blog layout view"
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-dashed border-neutral-300 bg-neutral-100/60 p-0.5 font-mono text-xs dark:border-neutral-800 dark:bg-neutral-900/40"
        >
          {(
            [
              { id: 'grid', label: 'Grid', icon: LayoutGrid },
              { id: 'list', label: 'List', icon: List },
            ] as const
          ).map((opt) => {
            const active = viewMode === opt.id;
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setViewMode(opt.id)}
                className={cn(
                  'relative inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 select-none [-webkit-tap-highlight-color:transparent]',
                  'transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]',
                  active
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blog-view-mode"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-border/70"
                  />
                )}
                <Icon className="relative z-10 size-3.5" />
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Cards: Grid or List */}
      {posts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 py-10 text-center font-mono text-xs text-muted-foreground dark:border-neutral-800">
          No articles published yet.
        </p>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={viewMode}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
            className={cn(
              viewMode === 'grid'
                ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
                : 'flex flex-col gap-3',
            )}
          >
            {posts.map((post, idx) => (
              <motion.article
                key={post.slug}
                id={post.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.28,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className={cn(
                    'group flex min-w-0 rounded-xl border border-neutral-200/90 bg-neutral-50/50 transition-colors duration-200 hover:border-neutral-400/90 dark:border-neutral-800/90 dark:bg-[#0f0f0f]/80 dark:hover:border-neutral-700',
                    viewMode === 'grid'
                      ? 'h-full flex-col p-1.5'
                      : 'flex-col gap-3 p-2 sm:flex-row sm:items-center',
                  )}
                >
                  {/* Cover Thumbnail */}
                  <div
                    className={cn(
                      'relative overflow-hidden rounded-lg border border-neutral-200/70 bg-[#0c0c0c] dark:border-neutral-800/80 shrink-0',
                      viewMode === 'grid'
                        ? 'aspect-video w-full'
                        : 'aspect-video w-full sm:w-44',
                    )}
                  >
                    <Image
                      src={post.thumbnailUrl}
                      alt={`${post.title} cover thumbnail`}
                      fill
                      sizes={
                        viewMode === 'grid'
                          ? '(max-width: 640px) 100vw, 360px'
                          : '(max-width: 640px) 100vw, 176px'
                      }
                      className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Copy */}
                  <div
                    className={cn(
                      'flex min-w-0 flex-1 flex-col justify-between gap-2',
                      viewMode === 'grid' ? 'px-2 pt-3 pb-2' : 'px-1 py-1',
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
                        <span>
                          {post.publishedAt} · {post.readTime}
                        </span>
                        <ArrowUpRight className="size-3.5 shrink-0 opacity-50 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </div>

                      <h2 className="font-sans text-[15px] font-semibold leading-[1.3] tracking-tight text-balance wrap-anywhere text-foreground group-hover:underline underline-offset-4">
                        {post.title}
                      </h2>

                      <p className="font-sans text-[13px] leading-[1.55] text-pretty wrap-anywhere text-muted-foreground line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="max-w-full truncate rounded border border-neutral-200/80 bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground dark:border-neutral-800 dark:bg-neutral-900/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
