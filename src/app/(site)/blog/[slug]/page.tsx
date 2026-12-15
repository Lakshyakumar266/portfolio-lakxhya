import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BlogPostDock } from '@/components/blog/blog-post-dock';
import { BlogPostMotion } from '@/components/blog/blog-post-motion';
import { getCmsBlogPostBySlug, getCmsBlogPosts } from '@/lib/cms';
import {
  PERSON,
  absoluteUrl,
  buildBlogPostJsonLd,
  serializeJsonLd,
  truncateMeta,
} from '@/lib/site';

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCmsBlogPostBySlug(slug);
  if (!post) {
    return {
      title: 'Post Not Found',
      robots: { index: false, follow: false },
    };
  }

  const metaTitle = truncateMeta(post.title, 44);
  const fullSocialTitle = truncateMeta(`${post.title} | ${PERSON.name}`, 60);
  const metaDescription = truncateMeta(post.excerpt, 155);
  const socialDescription = truncateMeta(post.excerpt, 125);
  const resolvedImage = post.thumbnailUrl
    ? post.thumbnailUrl.startsWith('http')
      ? post.thumbnailUrl
      : absoluteUrl(post.thumbnailUrl)
    : null;
  const ogImageUrl = resolvedImage ?? absoluteUrl('/opengraph-image');
  const twitterImageUrl = resolvedImage ?? absoluteUrl('/twitter-image');

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: fullSocialTitle,
      description: socialDescription,
      url: absoluteUrl(`/blog/${post.slug}`),
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [PERSON.name],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSocialTitle,
      description: socialDescription,
      images: [twitterImageUrl],
    },
  };
}

function hasLexicalChildren(content: unknown): boolean {
  if (!content || typeof content !== 'object') return false;
  const root = (content as { root?: { children?: unknown[] } }).root;
  return Array.isArray(root?.children) && root.children.length > 0;
}

function MarkdownFallback({ body }: { body: string }) {
  const blocks = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 font-sans text-[15px] leading-[1.7] text-muted-foreground">
      {blocks.map((block, idx) => {
        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="pt-3 font-sans text-xl font-semibold leading-[1.25] tracking-tight text-balance text-foreground"
            >
              {block.slice(3)}
            </h2>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3
              key={idx}
              className="pt-2 font-sans text-[17px] font-semibold leading-[1.3] tracking-tight text-foreground"
            >
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith('- ')) {
          const items = block
            .split('\n')
            .map((line) => line.replace(/^- /, '').trim())
            .filter(Boolean);
          return (
            <ul key={idx} className="space-y-2 pl-4">
              {items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="list-disc marker:text-muted-foreground/60 text-pretty"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        if (block.startsWith('```')) {
          const code = block
            .replace(/^```[^\n]*\n?/, '')
            .replace(/\n?```$/, '');
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-100/70 p-4 font-mono text-xs leading-relaxed text-foreground dark:border-neutral-800 dark:bg-neutral-900/70"
            >
              <code>{code}</code>
            </pre>
          );
        }
        return (
          <p key={idx} className="text-pretty">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [post, { items: allPosts }] = await Promise.all([
    getCmsBlogPostBySlug(slug),
    getCmsBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const currentIdx = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost =
    currentIdx > 0
      ? {
          slug: allPosts[currentIdx - 1].slug,
          title: allPosts[currentIdx - 1].title,
        }
      : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1
      ? {
          slug: allPosts[currentIdx + 1].slug,
          title: allPosts[currentIdx + 1].title,
        }
      : null;

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const postJsonLd = buildBlogPostJsonLd(post);
  const renderLexical = hasLexicalChildren(post.contentLexical);

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-3 pt-8 pb-28 sm:px-6 sm:pt-12 sm:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(postJsonLd) }}
      />

      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to writing</span>
        </Link>
      </div>

      <BlogPostMotion>
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-sans text-2xl font-bold leading-[1.2] tracking-tight text-balance wrap-anywhere text-foreground sm:text-3xl">
            {post.title}
          </h1>

          <p className="max-w-[65ch] font-sans text-[15px] leading-[1.6] text-pretty wrap-anywhere text-muted-foreground">
            {post.excerpt}
          </p>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-neutral-200 bg-neutral-100/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {post.thumbnailUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200 bg-[#0b0b0c] dark:border-neutral-800">
            <Image
              src={post.thumbnailUrl}
              alt={`${post.title} illustration`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="max-w-[68ch] border-t border-dashed border-neutral-300 pt-7 dark:border-neutral-800">
          {renderLexical ? (
            <RichText
              data={
                post.contentLexical as Parameters<typeof RichText>[0]['data']
              }
              className="space-y-5 font-sans text-[15px] leading-[1.7] wrap-anywhere text-muted-foreground [&>h2]:pt-3 [&>h2]:font-sans [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:tracking-tight [&>h2]:text-foreground [&>h3]:pt-2 [&>h3]:font-sans [&>h3]:text-[17px] [&>h3]:font-semibold [&>h3]:text-foreground [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&_pre]:overflow-x-auto [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:wrap-anywhere"
            />
          ) : (
            <MarkdownFallback body={post.markdownBody} />
          )}
        </div>
      </BlogPostMotion>

      {related.length > 0 && (
        <section
          aria-label="More articles"
          className="mt-12 border-t border-dashed border-neutral-300 pt-8 dark:border-neutral-800"
        >
          <p className="mb-4 font-mono text-xs tracking-wider uppercase text-muted-foreground">
            Continue reading
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex min-w-0 flex-col justify-between gap-2 rounded-xl border border-neutral-200/90 bg-neutral-50/40 p-4 transition-colors hover:border-neutral-400 dark:border-neutral-800/90 dark:bg-[#0f0f0f]/80 dark:hover:border-neutral-700"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
                  <span>{item.publishedAt}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
                <h2 className="font-sans text-[14px] font-semibold leading-[1.35] wrap-anywhere text-foreground group-hover:underline underline-offset-4">
                  {item.title}
                </h2>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* MagicUI Floating Dock navigation for Blog Post pages */}
      <BlogPostDock prevPost={prevPost} nextPost={nextPost} />
    </main>
  );
}
