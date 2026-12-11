import { ArrowUpRight } from 'lucide-react';
import { ResumePdfViewer } from '@/components/resume/resume-pdf-viewer';
import {
  getCmsProjects,
  getCmsSiteProfile,
  getCmsWorkExperiences,
} from '@/lib/cms';
import { PERSON, buildResumeJsonLd, serializeJsonLd } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function ResumePage() {
  const [profile, { items: experiences }, { items: projects }] =
    await Promise.all([
      getCmsSiteProfile(),
      getCmsWorkExperiences(),
      getCmsProjects(),
    ]);
  const resumeJsonLd = buildResumeJsonLd();

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-3 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(resumeJsonLd) }}
      />

      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
            Curriculum Vitae
          </p>
          <h1 className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Resume
          </h1>
          <p className="max-w-md font-sans text-sm text-muted-foreground">
            View, inspect, or download the resume of {profile.name}.
          </p>
        </div>

        <a
          href={profile.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-neutral-300 bg-neutral-100/60 px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-foreground/50 dark:border-neutral-800 dark:bg-neutral-900/40"
        >
          <span>Open PDF</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </header>

      <ResumePdfViewer
        src={profile.resumePdfUrl}
        fileName="lakshya_kumar_resume.pdf"
      />

      {/* Structured HTML CV summary for accessibility & search/AI indexing */}
      <section
        aria-labelledby="cv-summary-heading"
        className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-100/40 p-5 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900/20"
      >
        <h2
          id="cv-summary-heading"
          className="font-sans text-lg font-semibold tracking-tight text-foreground"
        >
          Experience &amp; Technical Summary
        </h2>
        <p className="mt-2 font-sans text-sm leading-[1.68] text-muted-foreground text-pretty">
          {profile.shortBio}
        </p>

        <div className="mt-4 space-y-3 border-t border-dashed border-neutral-300 pt-4 dark:border-neutral-800">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Work Experience &amp; Key Systems
          </h3>
          {experiences.map((exp) =>
            exp.positions.map((pos) => (
              <div
                key={`${exp.slug}-${pos.title}-${pos.period}`}
                className="space-y-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-sans text-sm font-semibold text-foreground">
                    {exp.company} — {pos.title}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {pos.period}
                  </span>
                </div>
                {pos.bullets[0] && (
                  <p className="font-sans text-xs leading-relaxed text-muted-foreground">
                    {pos.bullets[0]}
                  </p>
                )}
              </div>
            )),
          )}
          {projects
            .filter((p) => p.slug !== 'hermesworkspace')
            .map((item) => (
              <div key={item.slug} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-sans text-sm font-semibold text-foreground">
                    {item.title} — {item.role}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {item.year}
                  </span>
                </div>
                <p className="font-sans text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
        </div>

        <div className="mt-4 border-t border-dashed border-neutral-300 pt-4 dark:border-neutral-800">
          <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Core Technologies
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {PERSON.knowsAbout.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-border/70 bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
