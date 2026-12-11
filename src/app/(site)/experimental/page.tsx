import { ArrowUpRight } from 'lucide-react';
import { getCmsExperiments } from '@/lib/cms';
import { buildExperimentalJsonLd, serializeJsonLd } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function ExperimentalPage() {
  const { items: experiments } = await getCmsExperiments();
  const experimentalJsonLd = buildExperimentalJsonLd(experiments);

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-1 flex-col px-3 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(experimentalJsonLd),
        }}
      />

      <header className="mb-6 space-y-1.5">
        <p className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
          R&amp;D &amp; Open Source
        </p>
        <h1 className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Experimental
        </h1>
        <p className="max-w-xl font-sans text-sm leading-relaxed text-muted-foreground">
          Playful technical explorations, voice AI experiments, spatial web
          prototypes, and late-night open-source builds.
        </p>
      </header>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {experiments.map((item) => (
          <article
            key={item.slug}
            className="flex flex-col justify-between rounded-2xl border border-dashed border-neutral-300 bg-neutral-100/40 p-5 dark:border-neutral-800 dark:bg-neutral-900/20"
          >
            <div>
              <h2 className="font-sans text-base font-semibold tracking-tight text-foreground">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </h2>
              <p className="mt-0.5 font-mono text-[11.5px] text-muted-foreground">
                {item.tagline}
              </p>
              <p className="mt-2.5 font-sans text-sm leading-[1.62] text-muted-foreground text-pretty">
                {item.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/70 bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
