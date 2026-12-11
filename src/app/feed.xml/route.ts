import {
  absoluteUrl,
  DUMMY_BLOG_POSTS,
  PERSON,
  PROJECTS,
  SITE_URL,
} from '@/lib/site';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const projectItems = PROJECTS.filter((p) => p.projectKind === 'main').map(
    (project) => `    <item>
      <title>${escapeXml(`${project.title} — ${project.category}`)}</title>
      <link>${escapeXml(absoluteUrl(`/work#${project.slug}`))}</link>
      <guid isPermaLink="true">${escapeXml(absoluteUrl(`/work#${project.slug}`))}</guid>
      <pubDate>${new Date('2026-10-01T00:00:00.000Z').toUTCString()}</pubDate>
      <description>${escapeXml(project.description)}</description>
    </item>`,
  );

  const blogItems = DUMMY_BLOG_POSTS.map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(absoluteUrl(`/blog/${post.slug}`))}</link>
      <guid isPermaLink="true">${escapeXml(absoluteUrl(`/blog/${post.slug}`))}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`,
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${PERSON.name} — Proof of Work & Writing`)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(PERSON.shortBio)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date('2026-12-12T00:00:00.000Z').toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(absoluteUrl('/feed.xml'))}" rel="self" type="application/rss+xml" />
${[...blogItems, ...projectItems].join('\n')}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
