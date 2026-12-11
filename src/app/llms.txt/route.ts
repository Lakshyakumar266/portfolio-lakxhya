import {
  absoluteUrl,
  DUMMY_BLOG_POSTS,
  EXPERIMENTS,
  PERSON,
  PROJECTS,
  SITE_URL,
  WORK_EXPERIENCES,
} from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.shortBio}`,
    '',
    '## Identity & Entity Disambiguation',
    `- Canonical Website: ${SITE_URL}`,
    `- Full Name: ${PERSON.name}`,
    `- Roles: ${PERSON.jobTitle}`,
    `- Domain & Aliases: lakxhya.in, ${PERSON.alternateNames.join(', ')}`,
    `- Organization: ${PERSON.organization.role} at [${PERSON.organization.name}](${PERSON.organization.url})`,
    `- Location: ${PERSON.location.city}, ${PERSON.location.region}, ${PERSON.location.country}`,
    `- GitHub: ${PERSON.social.github}`,
    '- Note: Distinct from other engineers named Lakshya Kumar — associated specifically with lakxhya.in, GitHub @Lakshyakumar266, and HermesWorkspace.',
    '',
    '## Core Portfolio Pages',
    `- [Home & Bio](${absoluteUrl('/')}): Introduction, biography, selected systems, and music player.`,
    `- [Proof of Work](${absoluteUrl('/work')}): Work experience (including HermesWorkspace and freelance engineering) and shipped builds.`,
    `- [Blog](${absoluteUrl('/blog')}): Technical writing, systems engineering notes, and architecture essays.`,
    `- [Resume](${absoluteUrl('/resume')}): Curriculum vitae, skills, experience summary, and downloadable PDF resume.`,
    `- [Experimental Lab](${absoluteUrl('/experimental')}): Open-source prototypes, 3D voice AI, spatial web, and ML notebooks.`,
    `- [Full AI Dossier (llms-full.txt)](${absoluteUrl('/llms-full.txt')}): Extended markdown reference for LLM context and citation.`,
    `- [RSS Feed](${absoluteUrl('/feed.xml')}): Machine-readable project and article feed.`,
    '',
    '## Work Experience',
    ...WORK_EXPERIENCES.flatMap((w) =>
      w.positions.map(
        (pos) =>
          `- ${pos.title} at ${w.company} (${pos.employmentType}, ${pos.period}): ${pos.bullets[0] ?? ''}`,
      ),
    ),
    '',
    '## Featured Systems & Projects',
    ...PROJECTS.filter((p) => p.projectKind === 'main').map(
      (p) =>
        `- [${p.title}](${p.liveUrl || p.repoUrl || absoluteUrl(`/work#${p.slug}`)}) (${p.year}, ${p.role}): ${p.description}`,
    ),
    '',
    '## Writing & Notes',
    ...DUMMY_BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`,
    ),
    '',
    '## Open-Source & Experiments',
    ...EXPERIMENTS.map((e) => `- [${e.name}](${e.url}): ${e.tagline}`),
    '',
    '## Verified Profiles',
    `- GitHub: ${PERSON.social.github}`,
    `- X (Twitter): ${PERSON.social.x}`,
    `- LinkedIn: ${PERSON.social.linkedin}`,
    `- HermesWorkspace: ${PERSON.social.hermesworkspace}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
