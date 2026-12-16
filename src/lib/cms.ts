import configPromise from '@payload-config';
import { getPayload } from 'payload';
import {
  DEFAULT_LONG_BIO,
  DEFAULT_SHORT_BIO_POINTS,
  DUMMY_BLOG_POSTS,
  EXPERIMENTS,
  MUSIC_TRACKS,
  PERSON,
  PROJECTS,
  SEED_LANGUAGES,
  WORK_EXPERIENCES,
  type BlogPostEntry,
  type ExperimentEntry,
  type LanguageSpec,
  type MusicTrackEntry,
  type ProjectEntry,
  type WorkExperienceEntry,
} from '@/lib/site';

export interface CmsSiteProfile {
  name: string;
  handle: string;
  jobTitle: string;
  headline: string;
  shortBio: string;
  shortBioPoints: string[];
  longBio: string[];
  aboutSubtitle: string;
  highlights: string[];
  quoteText: string;
  quoteAuthor: string;
  resumePdfUrl: string;
}

export const DEFAULT_CMS_PROFILE: CmsSiteProfile = {
  name: PERSON.name,
  handle: PERSON.handle,
  jobTitle: PERSON.jobTitle,
  headline: PERSON.headline,
  shortBio: PERSON.shortBio,
  shortBioPoints: [...DEFAULT_SHORT_BIO_POINTS],
  longBio: [...DEFAULT_LONG_BIO],
  aboutSubtitle:
    'The path from tinkering to owning production systems end to end.',
  highlights: [
    'Co-Founder & CTO · HermesWorkspace',
    'Ranchi, Jharkhand, India',
  ],
  quoteText:
    'The impediment to action advances action. What stands in the way becomes the way.',
  quoteAuthor: 'Marcus Aurelius',
  resumePdfUrl: PERSON.resumePdfUrl,
};

function hasDbEnv(): boolean {
  return Boolean(process.env.DIRECT_URL || process.env.DATABASE_URL);
}

const LANGUAGE_LOOKUP = new Map<string, LanguageSpec>(
  SEED_LANGUAGES.flatMap((lang) => [
    [lang.slug.toLowerCase(), lang],
    [lang.name.toLowerCase(), lang],
  ]),
);

function resolveFallbackLanguage(label: string): LanguageSpec {
  const known = LANGUAGE_LOOKUP.get(label.toLowerCase());
  if (known) return known;
  return {
    slug: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: label,
    color: '#a1a1aa',
    iconKey: 'custom',
  };
}

export async function getCmsSiteProfile(): Promise<CmsSiteProfile> {
  if (!hasDbEnv()) return DEFAULT_CMS_PROFILE;
  try {
    const payload = await getPayload({ config: configPromise });
    const doc = (await payload.findGlobal({
      slug: 'site-profile',
    })) as unknown as Record<string, unknown>;

    const rawShortPoints = Array.isArray(doc.shortBioPoints)
      ? doc.shortBioPoints
          .map((item) => String((item as { text?: string }).text ?? '').trim())
          .filter(Boolean)
      : [];

    const rawLongBio = Array.isArray(doc.longBio)
      ? doc.longBio
          .map((item) =>
            String((item as { paragraph?: string }).paragraph ?? '').trim(),
          )
          .filter(Boolean)
      : [];

    return {
      name: (doc.name as string) || DEFAULT_CMS_PROFILE.name,
      handle: (doc.handle as string) || DEFAULT_CMS_PROFILE.handle,
      jobTitle: (doc.jobTitle as string) || DEFAULT_CMS_PROFILE.jobTitle,
      headline: (doc.headline as string) || DEFAULT_CMS_PROFILE.headline,
      shortBio: (doc.shortBio as string) || DEFAULT_CMS_PROFILE.shortBio,
      shortBioPoints:
        rawShortPoints.length > 0
          ? rawShortPoints
          : DEFAULT_CMS_PROFILE.shortBioPoints,
      longBio: rawLongBio.length > 0 ? rawLongBio : DEFAULT_CMS_PROFILE.longBio,
      aboutSubtitle:
        (doc.aboutSubtitle as string) || DEFAULT_CMS_PROFILE.aboutSubtitle,
      highlights: DEFAULT_CMS_PROFILE.highlights,
      quoteText: (doc.quoteText as string) || DEFAULT_CMS_PROFILE.quoteText,
      quoteAuthor:
        (doc.quoteAuthor as string) || DEFAULT_CMS_PROFILE.quoteAuthor,
      resumePdfUrl:
        (doc.resumePdfUrl as string) || DEFAULT_CMS_PROFILE.resumePdfUrl,
    };
  } catch {
    return DEFAULT_CMS_PROFILE;
  }
}

export async function getCmsWorkExperiences(): Promise<{
  items: WorkExperienceEntry[];
  source: 'payload' | 'fallback';
}> {
  if (!hasDbEnv()) {
    return { items: [...WORK_EXPERIENCES], source: 'fallback' };
  }
  try {
    const payload = await getPayload({ config: configPromise });
    const res = await payload.find({
      collection: 'work-experiences',
      where: { published: { equals: true } },
      sort: '_order',
      limit: 50,
    });
    if (!res.docs || res.docs.length === 0) {
      return { items: [...WORK_EXPERIENCES], source: 'fallback' };
    }

    return {
      source: 'payload',
      items: res.docs.map((doc) => {
        const d = doc as unknown as Record<string, unknown>;
        const rawPositions = Array.isArray(d.positions) ? d.positions : [];
        return {
          slug: String(d.slug ?? ''),
          company: String(d.company ?? ''),
          companyUrl: d.companyUrl ? String(d.companyUrl) : null,
          location: String(d.location ?? ''),
          workMode: String(d.workMode ?? 'Remote'),
          isCurrent: Boolean(d.isCurrent),
          positions: rawPositions.map((pos) => {
            const p = pos as Record<string, unknown>;
            const rawBullets = Array.isArray(p.bullets) ? p.bullets : [];
            const rawSkills = Array.isArray(p.skills) ? p.skills : [];
            return {
              title: String(p.title ?? ''),
              employmentType: String(p.employmentType ?? 'Full-time'),
              period: String(p.period ?? ''),
              duration: p.duration ? String(p.duration) : null,
              icon: (['code', 'layers', 'briefcase', 'terminal'].includes(
                String(p.icon),
              )
                ? String(p.icon)
                : 'code') as 'code' | 'layers' | 'briefcase' | 'terminal',
              bullets: rawBullets.map((b) =>
                typeof b === 'string'
                  ? b
                  : String((b as { text?: string }).text ?? ''),
              ),
              skills: rawSkills.map((s) =>
                typeof s === 'string'
                  ? s
                  : String((s as { label?: string }).label ?? ''),
              ),
            };
          }),
        };
      }),
    };
  } catch {
    return { items: [...WORK_EXPERIENCES], source: 'fallback' };
  }
}

export async function getCmsProjects(): Promise<{
  items: ProjectEntry[];
  source: 'payload' | 'fallback';
}> {
  const withFallbackIcons = (
    projects: readonly ProjectEntry[],
  ): ProjectEntry[] =>
    projects.map((proj) => ({
      ...proj,
      languages:
        proj.languages && proj.languages.length > 0
          ? proj.languages
          : proj.stack.map(resolveFallbackLanguage),
    }));

  if (!hasDbEnv()) {
    return { items: withFallbackIcons(PROJECTS), source: 'fallback' };
  }
  try {
    const payload = await getPayload({ config: configPromise });
    const res = await payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      sort: '_order',
      depth: 1,
      limit: 50,
    });
    if (!res.docs || res.docs.length === 0) {
      return { items: withFallbackIcons(PROJECTS), source: 'fallback' };
    }

    const mapped: ProjectEntry[] = res.docs
      .filter(
        (doc) =>
          String((doc as unknown as { slug?: string }).slug ?? '') !==
          'hermesworkspace',
      )
      .map((doc) => {
        const d = doc as unknown as Record<string, unknown>;
        const rawStack = Array.isArray(d.stack) ? d.stack : [];
        const stackLabels = rawStack
          .map((s) =>
            typeof s === 'string'
              ? s
              : String((s as { label?: string }).label ?? ''),
          )
          .filter(Boolean);

        const rawLangDocs = Array.isArray(d.languages) ? d.languages : [];
        const parsedLangs: LanguageSpec[] = rawLangDocs
          .map((item): LanguageSpec | null => {
            if (!item || typeof item !== 'object') return null;
            const l = item as Record<string, unknown>;
            if (!l.name) return null;
            return {
              slug: String(l.slug ?? ''),
              name: String(l.name ?? ''),
              color: String(l.color ?? '#a1a1aa'),
              iconKey: String(l.iconKey ?? 'custom'),
              customSvg: l.customSvg ? String(l.customSvg) : null,
              iconUrl: l.iconUrl ? String(l.iconUrl) : null,
            };
          })
          .filter((item): item is LanguageSpec => item !== null);

        const languages =
          parsedLangs.length > 0
            ? parsedLangs
            : stackLabels.map(resolveFallbackLanguage);

        return {
          slug: String(d.slug ?? ''),
          title: String(d.title ?? ''),
          projectKind: d.projectKind === 'mini' ? 'mini' : 'main',
          year: String(d.year ?? '2026'),
          category: String(d.category ?? 'Systems & Software'),
          role: String(d.role ?? 'Creator'),
          description: String(d.description ?? ''),
          thumbnailUrl: d.thumbnailUrl ? String(d.thumbnailUrl) : null,
          liveUrl: d.liveUrl ? String(d.liveUrl) : null,
          repoUrl: d.repoUrl ? String(d.repoUrl) : null,
          stack:
            stackLabels.length > 0 ? stackLabels : languages.map((l) => l.name),
          languages,
          featured: Boolean(d.featured),
        };
      });

    return { source: 'payload', items: mapped };
  } catch {
    return { items: withFallbackIcons(PROJECTS), source: 'fallback' };
  }
}

export async function getCmsBlogPosts(): Promise<{
  items: BlogPostEntry[];
  source: 'payload' | 'fallback';
}> {
  if (!hasDbEnv()) {
    return { items: [...DUMMY_BLOG_POSTS], source: 'fallback' };
  }
  try {
    const payload = await getPayload({ config: configPromise });
    const res = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '_order',
      limit: 50,
    });
    if (!res.docs || res.docs.length === 0) {
      return { items: [...DUMMY_BLOG_POSTS], source: 'fallback' };
    }

    return {
      source: 'payload',
      items: res.docs.map((doc) => {
        const d = doc as unknown as Record<string, unknown>;
        const rawTags = Array.isArray(d.tags) ? d.tags : [];
        const rawDate = d.publishedAt
          ? new Date(String(d.publishedAt)).toISOString().slice(0, 10)
          : '2026-12-01';
        return {
          slug: String(d.slug ?? ''),
          title: String(d.title ?? ''),
          excerpt: String(d.excerpt ?? ''),
          markdownBody: String(d.markdownBody ?? ''),
          contentLexical: d.content ?? null,
          thumbnailUrl: String(d.thumbnailUrl ?? ''),
          tags: rawTags.map((t) =>
            typeof t === 'string'
              ? t
              : String((t as { label?: string }).label ?? ''),
          ),
          readTime: String(d.readTime ?? '4 min read'),
          isDummy: Boolean(d.isDummy),
          publishedAt: rawDate,
        };
      }),
    };
  } catch {
    return { items: [...DUMMY_BLOG_POSTS], source: 'fallback' };
  }
}

export async function getCmsBlogPostBySlug(
  slug: string,
): Promise<BlogPostEntry | null> {
  const { items } = await getCmsBlogPosts();
  return items.find((post) => post.slug === slug) ?? null;
}

export async function getCmsExperiments(): Promise<{
  items: ExperimentEntry[];
  source: 'payload' | 'fallback';
}> {
  if (!hasDbEnv()) {
    return { items: [...EXPERIMENTS], source: 'fallback' };
  }
  try {
    const payload = await getPayload({ config: configPromise });
    const res = await payload.find({
      collection: 'experiments',
      where: { published: { equals: true } },
      sort: '_order',
      limit: 50,
    });
    if (!res.docs || res.docs.length === 0) {
      return { items: [...EXPERIMENTS], source: 'fallback' };
    }

    return {
      source: 'payload',
      items: res.docs.map((doc) => {
        const d = doc as unknown as Record<string, unknown>;
        const rawTags = Array.isArray(d.tags) ? d.tags : [];
        return {
          slug: String(d.slug ?? ''),
          name: String(d.name ?? ''),
          tagline: String(d.tagline ?? ''),
          description: String(d.description ?? ''),
          url: String(d.url ?? ''),
          tags: rawTags.map((t) =>
            typeof t === 'string'
              ? t
              : String((t as { label?: string }).label ?? ''),
          ),
        };
      }),
    };
  } catch {
    return { items: [...EXPERIMENTS], source: 'fallback' };
  }
}

export async function getCmsMusicTracks(): Promise<{
  items: MusicTrackEntry[];
  source: 'payload' | 'fallback';
}> {
  if (!hasDbEnv()) {
    return { items: [...MUSIC_TRACKS], source: 'fallback' };
  }
  try {
    const payload = await getPayload({ config: configPromise });
    const res = await payload.find({
      collection: 'music',
      where: { published: { equals: true } },
      sort: '_order',
      limit: 100,
    });
    if (!res.docs || res.docs.length === 0) {
      return { items: [...MUSIC_TRACKS], source: 'fallback' };
    }

    return {
      source: 'payload',
      items: res.docs.map((doc) => {
        const d = doc as unknown as Record<string, unknown>;
        return {
          slug: String(d.slug ?? ''),
          title: String(d.title ?? ''),
          artist: String(d.artist ?? ''),
          artworkUrl: String(d.artworkUrl ?? ''),
          audioUrl: String(d.audioUrl ?? ''),
          originalUrl: d.originalUrl ? String(d.originalUrl) : null,
        };
      }),
    };
  } catch {
    return { items: [...MUSIC_TRACKS], source: 'fallback' };
  }
}
