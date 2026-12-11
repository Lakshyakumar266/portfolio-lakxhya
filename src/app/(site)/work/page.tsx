import { ProofOfWorkView } from '@/components/work/proof-of-work-view';
import { getCmsProjects, getCmsWorkExperiences } from '@/lib/cms';
import { buildWorkJsonLd, serializeJsonLd } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function WorkPage() {
  const [{ items: experiences }, { items: projects }] = await Promise.all([
    getCmsWorkExperiences(),
    getCmsProjects(),
  ]);
  const workJsonLd = buildWorkJsonLd(
    projects.filter((p) => p.projectKind === 'main'),
  );

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-3 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(workJsonLd) }}
      />

      <header className="mb-7 space-y-2">
        <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
          Proof of Work
        </p>
        <h1 className="font-sans text-2xl font-bold leading-[1.2] tracking-tight text-balance text-foreground sm:text-3xl">
          Selected work &amp; experience
        </h1>
        <p className="max-w-[60ch] font-sans text-[15px] leading-[1.55] text-pretty text-muted-foreground">
          Production systems, real-time infrastructure, and client engineering
          shipped across web and mobile.
        </p>
      </header>

      <ProofOfWorkView experiences={experiences} projects={projects} />
    </main>
  );
}
