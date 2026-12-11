import type { Payload } from 'payload';
import {
  DEFAULT_LONG_BIO,
  DEFAULT_SHORT_BIO_POINTS,
  DUMMY_BLOG_POSTS,
  EXPERIMENTS,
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
        for (const [idx, exp] of WORK_EXPERIENCES.entries()) {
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
              sortOrder: idx + 1,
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

      // 3. Remove hermesworkspace from projects and sync updated projects
      await payload.delete({
        collection: 'projects',
        where: { slug: { equals: 'hermesworkspace' } },
      });

      const existingProjects = await payload.find({
        collection: 'projects',
        limit: 100,
      });
      const existingBySlug = new Map(
        existingProjects.docs.map((doc) => [
          String((doc as unknown as { slug?: string }).slug ?? ''),
          doc.id,
        ]),
      );

      for (const [idx, proj] of PROJECTS.entries()) {
        const resolvedLangIds = proj.stack
          .map((s) => languageIdByKey.get(s.toLowerCase()))
          .filter((id): id is string | number => id !== undefined);

        const dataPayload = {
          slug: proj.slug,
          title: proj.title,
          projectKind: proj.projectKind,
          year: proj.year,
          category: proj.category,
          role: proj.role,
          description: proj.description,
          thumbnailUrl: proj.thumbnailUrl,
          liveUrl: proj.liveUrl,
          repoUrl: proj.repoUrl ?? '',
          languages: resolvedLangIds,
          stack: proj.stack.map((label) => ({ label })),
          featured: proj.featured,
          sortOrder: idx + 1,
          published: true,
        };

        const existingId = existingBySlug.get(proj.slug);
        if (existingId) {
          await payload.update({
            collection: 'projects',
            id: existingId,
            data: dataPayload,
          });
        } else {
          await payload.create({
            collection: 'projects',
            data: dataPayload,
          });
        }
      }

      // 4. Seed & sync Blog Posts cleanly (remove any dummy flag / text)
      const existingPosts = await payload.find({
        collection: 'posts',
        limit: 50,
      });
      const postIdBySlug = new Map(
        existingPosts.docs.map((doc) => [
          String((doc as unknown as { slug?: string }).slug ?? ''),
          doc.id,
        ]),
      );

      if (existingPosts.totalDocs === 0) {
        for (const [idx, post] of DUMMY_BLOG_POSTS.entries()) {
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
              sortOrder: idx + 1,
            },
          });
        }
      } else {
        for (const post of DUMMY_BLOG_POSTS) {
          const existingPostId = postIdBySlug.get(post.slug);
          if (existingPostId) {
            await payload.update({
              collection: 'posts',
              id: existingPostId,
              data: {
                excerpt: post.excerpt,
                markdownBody: post.markdownBody,
                thumbnailUrl: post.thumbnailUrl,
                isDummy: false,
              },
            });
          }
        }
      }

      // 5. Seed Experiments if empty
      const existingExps = await payload.find({
        collection: 'experiments',
        limit: 1,
      });
      if (existingExps.totalDocs === 0) {
        for (const [idx, exp] of EXPERIMENTS.entries()) {
          await payload.create({
            collection: 'experiments',
            data: {
              slug: exp.slug,
              name: exp.name,
              tagline: exp.tagline,
              description: exp.description,
              url: exp.url,
              tags: exp.tags.map((label) => ({ label })),
              sortOrder: idx + 1,
              published: true,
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
