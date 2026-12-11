import { ArrowUpRight } from 'lucide-react';
import { ResumePdfViewer } from '@/components/resume/resume-pdf-viewer';
import {
  getCmsProjects,
  getCmsSiteProfile,
  getCmsWorkExperiences,
} from '@/lib/cms';
import { PERSON, buildResumeJsonLd, serializeJsonLd } from '@/lib/site';

export const revalidate = 3600;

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
    </main>
  );
}
