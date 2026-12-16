import type { Payload } from 'payload';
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
} from '@/lib/site';

let seedPromise: Promise<void> | null = null;

export async function seedPayloadCollections(payload: Payload): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      // 1. Ensure Languages exist and build slug/name -> ID map
      const languageIdByKey = new Map<string, string | number>();
      const existingLangs = await payload.find({
        collection: 'languages',
        limit: 200,
      });
      for (const doc of existingLangs.docs) {
        const d = doc as unknown as {
          id: string | number;
          slug: string;
          name: string;
        };
        languageIdByKey.set(d.slug.toLowerCase(), d.id);
        languageIdByKey.set(d.name.toLowerCase(), d.id);
      }

      for (const lang of SEED_LANGUAGES) {
        if (!languageIdByKey.has(lang.slug.toLowerCase())) {
          const created = await payload.create({
            collection: 'languages',
            data: {
              name: lang.name,
              slug: lang.slug,
              color: lang.color,
              iconKey: lang.iconKey,
            },
          });
          languageIdByKey.set(lang.slug.toLowerCase(), created.id);
          languageIdByKey.set(lang.name.toLowerCase(), created.id);
        }
      }

      // 2. Sync Work Experiences (ensure freelance-engineering isCurrent + Present)
      const existingWork = await payload.find({
        collection: 'work-experiences',
        limit: 50,
      });

      if (existingWork.totalDocs === 0) {
        for (const exp of WORK_EXPERIENCES) {
          await payload.create({
            collection: 'work-experiences',
            data: {
              slug: exp.slug,
              company: exp.company,
              companyUrl: exp.companyUrl ?? '',
              location: exp.location,
              workMode: exp.workMode,
              isCurrent: exp.isCurrent,
              positions: exp.positions.map((pos) => ({
                title: pos.title,
                employmentType: pos.employmentType,
                period: pos.period,
                duration: pos.duration ?? '',
                icon: pos.icon,
                bullets: pos.bullets.map((text) => ({ text })),
                skills: pos.skills.map((label) => ({ label })),
              })),
              published: true,
            },
          });
        }
      } else {
        const freelanceSeed = WORK_EXPERIENCES.find(
          (w) => w.slug === 'freelance-engineering',
        );
        if (freelanceSeed) {
          const freelanceDoc = existingWork.docs.find(
            (d) =>
              (d as unknown as { slug?: string }).slug ===
              'freelance-engineering',
          );
          if (freelanceDoc) {
            await payload.update({
              collection: 'work-experiences',
              id: freelanceDoc.id,
              data: {
                isCurrent: true,
                positions: freelanceSeed.positions.map((pos) => ({
                  title: pos.title,
                  employmentType: pos.employmentType,
                  period: pos.period,
                  duration: pos.duration ?? '',
                  icon: pos.icon,
                  bullets: pos.bullets.map((text) => ({ text })),
                  skills: pos.skills.map((label) => ({ label })),
                })),
              },
            });
          }
        }
      }

      // 3. Remove hermesworkspace if present and seed default projects if collection empty
      await payload.delete({
        collection: 'projects',
        where: { slug: { equals: 'hermesworkspace' } },
      });

      const existingProjects = await payload.find({
        collection: 'projects',
        limit: 1,
      });

      if (existingProjects.totalDocs === 0) {
        for (const proj of PROJECTS) {
          const resolvedLangIds = proj.stack
            .map((s) => languageIdByKey.get(s.toLowerCase()))
            .filter((id): id is string | number => id !== undefined);

          await payload.create({
            collection: 'projects',
            data: {
              slug: proj.slug,
              title: proj.title,
              projectKind: proj.projectKind,
              year: proj.year,
              category: proj.category,
              role: proj.role,
              description: proj.description,
              thumbnailUrl: proj.thumbnailUrl ?? '',
              liveUrl: proj.liveUrl ?? '',
              repoUrl: proj.repoUrl ?? '',
              languages: resolvedLangIds,
              stack: proj.stack.map((label) => ({ label })),
              featured: proj.featured,
              published: true,
            },
          });
        }
      }

      // 4. Seed Blog Posts if empty
      const existingPosts = await payload.find({
        collection: 'posts',
        limit: 1,
      });

      if (existingPosts.totalDocs === 0) {
        for (const post of DUMMY_BLOG_POSTS) {
          await payload.create({
            collection: 'posts',
            data: {
              slug: post.slug,
              title: post.title,
              excerpt: post.excerpt,
              markdownBody: post.markdownBody,
              thumbnailUrl: post.thumbnailUrl,
              tags: post.tags.map((label) => ({ label })),
              readTime: post.readTime,
              isDummy: false,
              status: 'published',
              publishedAt: `${post.publishedAt}T00:00:00.000Z`,
            },
          });
        }
      }

      // 5. Seed Experiments if empty
      const existingExps = await payload.find({
        collection: 'experiments',
        limit: 1,
      });
      if (existingExps.totalDocs === 0) {
        for (const exp of EXPERIMENTS) {
          await payload.create({
            collection: 'experiments',
            data: {
              slug: exp.slug,
              name: exp.name,
              tagline: exp.tagline,
              description: exp.description,
              url: exp.url,
              tags: exp.tags.map((label) => ({ label })),
              published: true,
            },
          });
        }
      }

      // 5b. Seed Music tracks if empty
      const existingMusic = await payload.find({
        collection: 'music',
        limit: 1,
      });
      if (existingMusic.totalDocs === 0) {
        for (const track of MUSIC_TRACKS) {
          await payload.create({
            collection: 'music',
            data: {
              slug: track.slug,
              title: track.title,
              artist: track.artist,
              audioUrl: track.audioUrl,
              artworkUrl: track.artworkUrl,
              originalUrl: track.originalUrl ?? '',
              published: true,
            },
          });
        }
      }

      // 6. Repair invalid/missing fractional _order keys & stale list sort prefs
      const BASE36 = '0123456789abcdefghijklmnopqrstuvwxyz';
      const toOrderKey = (idx: number) => {
        if (idx < 36) return `a${BASE36[idx]}`;
        const q = Math.floor((idx - 36) / 36);
        const r = (idx - 36) % 36;
        return `b${BASE36[q]}${BASE36[r]}`;
      };

      const orderableCollections: Array<{
        slug:
          'projects' | 'work-experiences' | 'posts' | 'experiments' | 'music';
        preferredOrder: readonly string[];
      }> = [
        { slug: 'projects', preferredOrder: PROJECTS.map((p) => p.slug) },
        {
          slug: 'work-experiences',
          preferredOrder: WORK_EXPERIENCES.map((w) => w.slug),
        },
        { slug: 'posts', preferredOrder: DUMMY_BLOG_POSTS.map((p) => p.slug) },
        {
          slug: 'experiments',
          preferredOrder: EXPERIMENTS.map((e) => e.slug),
        },
        {
          slug: 'music',
          preferredOrder: MUSIC_TRACKS.map((m) => m.slug),
        },
      ];

      for (const { slug: colSlug, preferredOrder } of orderableCollections) {
        const allDocs = await payload.find({
          collection: colSlug,
          limit: 200,
          depth: 0,
        });

        const hasBadKey = allDocs.docs.some((doc) => {
          const ord = (doc as unknown as { _order?: string | null })._order;
          return !ord || /^\d+$/.test(ord);
        });

        if (hasBadKey) {
          const rankMap = new Map(preferredOrder.map((s, i) => [s, i]));
          const sortedDocs = [...allDocs.docs].sort((a, b) => {
            const da = a as unknown as { slug?: string; _order?: string };
            const db = b as unknown as { slug?: string; _order?: string };
            const na = /^\d+$/.test(da._order ?? '')
              ? Number(da._order)
              : (rankMap.get(da.slug ?? '') ?? 999);
            const nb = /^\d+$/.test(db._order ?? '')
              ? Number(db._order)
              : (rankMap.get(db.slug ?? '') ?? 999);
            if (na !== nb) return na - nb;
            return (
              (rankMap.get(da.slug ?? '') ?? 999) -
              (rankMap.get(db.slug ?? '') ?? 999)
            );
          });

          for (const [idx, doc] of sortedDocs.entries()) {
            await payload.update({
              collection: colSlug,
              id: doc.id,
              data: { _order: toOrderKey(idx) },
              depth: 0,
            });
          }
        }
      }

      // Reset stale list sort preferences (e.g. legacy 'sortOrder' or '-createdAt')
      const listPrefs = await payload.find({
        collection: 'payload-preferences',
        where: {
          key: {
            in: [
              'collection-projects',
              'collection-work-experiences',
              'collection-posts',
              'collection-experiments',
              'collection-music',
            ],
          },
        },
        limit: 50,
      });

      for (const pref of listPrefs.docs) {
        const val = pref.value as Record<string, unknown> | undefined;
        if (val && typeof val.sort === 'string' && val.sort !== '_order') {
          await payload.update({
            collection: 'payload-preferences',
            id: pref.id,
            data: {
              value: {
                ...val,
                sort: '_order',
              },
            },
          });
        }
      }

      // 6. Seed SiteProfile global (including shortBioPoints & longBio if missing)
      const currentProfile = (await payload.findGlobal({
        slug: 'site-profile',
      })) as unknown as {
        shortBio?: string;
        shortBioPoints?: unknown[];
        longBio?: unknown[];
      };

      const hasShortPoints =
        Array.isArray(currentProfile?.shortBioPoints) &&
        currentProfile.shortBioPoints.length > 0;
      const hasLongBio =
        Array.isArray(currentProfile?.longBio) &&
        currentProfile.longBio.length > 0;

      if (!currentProfile?.shortBio || !hasShortPoints || !hasLongBio) {
        await payload.updateGlobal({
          slug: 'site-profile',
          data: {
            name: PERSON.name,
            handle: PERSON.handle,
            jobTitle: PERSON.jobTitle,
            headline: PERSON.headline,
            shortBio: PERSON.shortBio,
            shortBioPoints: DEFAULT_SHORT_BIO_POINTS.map((text) => ({ text })),
            longBio: DEFAULT_LONG_BIO.map((paragraph) => ({ paragraph })),
            aboutSubtitle:
              'The path from tinkering to owning production systems end to end.',
            quoteText:
              'The impediment to action advances action. What stands in the way becomes the way.',
            quoteAuthor: 'Marcus Aurelius',
            resumePdfUrl: PERSON.resumePdfUrl,
          },
        });
      }
    } catch (error) {
      console.error('[payload seed]', error);
    }
  })();

  return seedPromise;
}
