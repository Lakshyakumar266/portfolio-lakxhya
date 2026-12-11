import type { MetadataRoute } from 'next';
import { SITE_URL, absoluteUrl } from '@/lib/site';

const AI_AND_SEARCH_BOTS = [
  '*',
  'Googlebot',
  'Google-Extended',
  'GoogleOther',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'DuckAssistBot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'cohere-ai',
  'Meta-ExternalAgent',
  'YouBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_SEARCH_BOTS.map((userAgent) => ({
      userAgent,
      allow: [
        '/',
        '/work',
        '/blog',
        '/resume',
        '/experimental',
        '/llms.txt',
        '/llms-full.txt',
        '/feed.xml',
      ],
      disallow: ['/api/'],
    })),
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  };
}
