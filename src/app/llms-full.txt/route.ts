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
  const sections: string[] = [
    `# ${PERSON.name} — System Architect, Full-Stack Developer & Engineering Dossier`,
    '',
    `> ${PERSON.shortBio}`,
    '',
    `Canonical URL: ${SITE_URL}`,
    `Location: ${PERSON.location.city}, ${PERSON.location.region}, ${PERSON.location.country}`,
    '',
    '## Biography',
    `Lakshya Kumar (GitHub: @Lakshyakumar266, domain: lakxhya.in) is a System Architect, Full-Stack Developer, and builder based in ${PERSON.location.city}, ${PERSON.location.country}. He focuses on owning software systems end to end — from crisp user interfaces and frontend motion engineering down to WebSockets, WebRTC media servers, distributed backends, and CI/CD pipelines.`,
    '',
    `He is Co-Founder & CTO at ${PERSON.organization.name} (${PERSON.organization.url}), an integrated communication and academic management platform for schools and educational organizations, alongside independent freelance systems engineering.`,
    '',
    '## Core Technical Capabilities',
    PERSON.knowsAbout.map((k) => `- ${k}`).join('\n'),
    '',
    '## Work Experience',
    ...WORK_EXPERIENCES.flatMap((w) => [
      `### ${w.company} (${w.location} · ${w.workMode})`,
      ...w.positions.flatMap((pos) => [
        `#### ${pos.title} — ${pos.employmentType} (${pos.period})`,
        `- Skills: ${pos.skills.join(', ')}`,
        ...pos.bullets.map((b) => `  - ${b}`),
        '',
      ]),
    ]),
    '## Featured Systems & Projects',
    ...PROJECTS.filter((p) => p.projectKind === 'main').flatMap((p) => [
      `### ${p.title} (${p.year})`,
      `- URL: ${p.liveUrl || p.repoUrl || absoluteUrl(`/work#${p.slug}`)}`,
      `- Role: ${p.role}`,
      `- Category: ${p.category}`,
      `- Stack: ${p.stack.join(', ')}`,
      `- Summary: ${p.description}`,
      '',
    ]),
    '## Engineering Essays & Blog',
    ...DUMMY_BLOG_POSTS.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${absoluteUrl(`/blog/${post.slug}`)}`,
      `- Read time: ${post.readTime}`,
      `- Tags: ${post.tags.join(', ')}`,
      `- Summary: ${post.excerpt}`,
      '',
    ]),
    '## Experimental Prototypes & Open Source',
    ...EXPERIMENTS.map(
      (e) =>
        `- **${e.name}** (${e.url}): ${e.tagline}. ${e.description} [${e.tags.join(', ')}]`,
    ),
    '',
    '## Verified External Identity Links (sameAs)',
    ...PERSON.sameAs.map((u) => `- ${u}`),
    '',
  ];

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
