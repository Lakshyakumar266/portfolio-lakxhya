import Link from 'next/link';
import { BlogDirectoryView } from '@/components/blog/blog-directory-view';
import { getCmsBlogPosts } from '@/lib/cms';
import { buildBlogJsonLd, serializeJsonLd } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const { items: posts } = await getCmsBlogPosts();
  const blogJsonLd = buildBlogJsonLd(posts);

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-3 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogJsonLd) }}
      />

      <header className="mb-7 space-y-2">
        <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
          Writing
        </p>
        <h1 className="font-sans text-2xl font-bold leading-[1.2] tracking-tight text-balance text-foreground sm:text-3xl">
          Engineering notes &amp; essays
        </h1>
        <p className="max-w-[60ch] font-sans text-[15px] leading-[1.55] text-pretty text-muted-foreground">
          Deep dives on distributed systems, real-time WebRTC architecture, and
          production AI engineering.
        </p>
      </header>

      <BlogDirectoryView posts={posts} />

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-neutral-300 pt-6 text-xs text-muted-foreground dark:border-neutral-800">
        <span>
          Follow updates via{' '}
          <a
            href="/feed.xml"
            className="font-medium text-foreground underline underline-offset-4"
          >
            RSS feed
          </a>{' '}
          or browse{' '}
          <Link
            href="/work"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Proof of Work
          </Link>
          .
        </span>
      </footer>
    </main>
  );
}
