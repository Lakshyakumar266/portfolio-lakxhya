import type { MetadataRoute } from 'next';
import { getCmsBlogPosts } from '@/lib/cms';
import { absoluteUrl, PERSON, resolvePostOgImage } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date('2026-12-12T00:00:00.000Z');
  const { items: posts } = await getCmsBlogPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        PERSON.avatarUrl,
        PERSON.portraitUrl,
        absoluteUrl('/og-image.png'),
      ],
    },
    {
      url: absoluteUrl('/work'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [absoluteUrl('/og-image.png')],
    },
    {
      url: absoluteUrl('/blog'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [absoluteUrl('/og-image.png')],
    },
    {
      url: absoluteUrl('/resume'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/experimental'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: absoluteUrl('/llms.txt'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: absoluteUrl('/llms-full.txt'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.55,
    },
    {
      url: absoluteUrl('/feed.xml'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.publishedAt ? new Date(post.publishedAt) : lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
    images: [resolvePostOgImage(post.thumbnailUrl)],
  }));

  return [...staticRoutes, ...blogRoutes];
}
