'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ChevronsUpDown,
  Code2,
  FolderKanban,
  Layers,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from '@/components/icons/github-icon';
import {
  LanguageIcon,
  type LanguageItem,
} from '@/components/icons/language-icons';
import { cn } from '@/lib/utils';
import type {
  ExperiencePosition,
  ProjectEntry,
  WorkExperienceEntry,
} from '@/lib/site';

type WorkTab = 'experience' | 'projects';

const POSITION_ICONS = {
  code: Code2,
  layers: Layers,
  briefcase: Briefcase,
  terminal: Terminal,
} as const;

function ExperiencePositionRow({
  position,
  defaultOpen,
  isLast,
  shouldReduceMotion,
}: {
  position: ExperiencePosition;
  defaultOpen: boolean;
  isLast: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const Icon = POSITION_ICONS[position.icon] ?? Code2;

  return (
    <div className={cn('relative pl-9', !isLast && 'pb-5')}>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-7 bottom-0 left-[11px] w-px bg-border/80"
        />
      )}

      <span
        aria-hidden="true"
        className="absolute top-0.5 left-0 flex size-6 items-center justify-center rounded-md border border-neutral-300/80 bg-neutral-100 text-muted-foreground dark:border-neutral-800 dark:bg-neutral-900"
      >
        <Icon className="size-3.5" />
      </span>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group flex w-full cursor-pointer items-start justify-between gap-3 rounded-lg py-0.5 text-left transition-colors [-webkit-tap-highlight-color:transparent]"
      >
        <div className="min-w-0 space-y-0.5">
          <h3 className="font-sans text-[15px] font-semibold leading-[1.3] text-foreground transition-colors group-hover:text-foreground/85">
            {position.title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
            <span>{position.employmentType}</span>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span className="font-mono tabular-nums">{position.period}</span>
            {position.duration && (
              <>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="font-mono text-[11px] text-muted-foreground/85">
                  {position.duration}
                </span>
              </>
            )}
          </div>
        </div>

        <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors group-hover:bg-neutral-200/60 group-hover:text-foreground dark:group-hover:bg-neutral-800/70">
          <ChevronsUpDown className="size-3.5" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { height: 'auto', opacity: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-3">
              {position.bullets.length > 0 && (
                <ul className="space-y-1.5 text-[14px] leading-[1.6] text-pretty text-muted-foreground">
                  {position.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.58em] size-1 shrink-0 rounded-full bg-muted-foreground/60"
                      />
                      <span className="min-w-0 wrap-anywhere">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {position.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {position.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-neutral-200 bg-neutral-100/80 px-2 py-0.5 font-mono text-[11px] text-muted-foreground dark:border-neutral-800 dark:bg-neutral-900/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function resolveCardLanguages(project: ProjectEntry): LanguageItem[] {
  if (project.languages && project.languages.length > 0) {
    return project.languages.map((lang) => ({
      slug: lang.slug,
      name: lang.name,
      color: lang.color,
      iconKey: lang.iconKey,
      customSvg: lang.customSvg,
      iconUrl: lang.iconUrl,
    }));
  }
  return project.stack.map((label) => ({
    slug: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: label,
  }));
}

function ProjectCard({
  project,
  idx,
  shouldReduceMotion,
}: {
  project: ProjectEntry;
  idx: number;
  shouldReduceMotion: boolean | null;
}) {
  const icons = resolveCardLanguages(project);
  const primaryHref = project.liveUrl || project.repoUrl || null;
  const showSeparateRepo =
    Boolean(project.repoUrl) && project.repoUrl !== primaryHref;

  const thumbnailNode = project.thumbnailUrl ? (
    <Image
      src={project.thumbnailUrl}
      alt={`${project.title} overview`}
      fill
      sizes="(max-width: 640px) 100vw, 360px"
      className="object-cover object-center transition-transform duration-300 ease-out group-hover/card:scale-[1.06]"
    />
  ) : (
    <div className="flex size-full items-center justify-center font-mono text-xs text-muted-foreground">
      {project.title}
    </div>
  );

  return (
    <motion.article
      id={project.slug}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.3,
              delay: idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className="group/card relative flex h-full min-w-0 flex-col rounded-xl border border-neutral-200/90 bg-neutral-50/50 p-1.5 shadow-xs transition-[border-color,box-shadow] duration-200 ease-out hover:border-neutral-400/90 hover:shadow-md dark:border-neutral-800/90 dark:bg-[#0e0e0f] dark:hover:border-neutral-700"
    >
      {primaryHref ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="relative aspect-video w-full overflow-hidden rounded-[calc(0.75rem-0.25rem)] bg-[#0b0b0c] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:-ring-offset-1 after:ring-black/10 dark:after:ring-white/10"
        >
          {thumbnailNode}
        </a>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden rounded-[calc(0.75rem-0.25rem)] bg-[#0b0b0c] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:-ring-offset-1 after:ring-black/10 dark:after:ring-white/10">
          {thumbnailNode}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 px-2 pt-2.5 pb-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 font-sans text-base font-semibold leading-tight text-balance wrap-anywhere text-foreground">
            {primaryHref ? (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
            {project.year}
          </span>
        </div>

        <p className="line-clamp-2 text-[13px] leading-[1.55] text-pretty wrap-anywhere text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <ul
            aria-label="Technologies"
            className="flex flex-wrap items-center gap-2.5"
          >
            {icons.map((lang) => (
              <LanguageIcon
                key={`${project.slug}-${lang.slug}-${lang.name}`}
                item={lang}
              />
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            {showSeparateRepo && project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="relative z-10 inline-flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-3.5" />
              </a>
            )}
            {primaryHref && (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="inline-flex items-center text-muted-foreground opacity-0 transition-[opacity,transform] duration-150 ease-out group-hover/card:translate-x-0.5 group-hover/card:opacity-100"
              >
                <ArrowRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function MiniProjectAccordionRow({
  project,
  defaultOpen,
  shouldReduceMotion,
}: {
  project: ProjectEntry;
  defaultOpen: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const icons = resolveCardLanguages(project);

  return (
    <li
      id={project.slug}
      className="border-b border-dashed border-neutral-300 dark:border-neutral-800"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group/row flex w-full cursor-pointer items-center gap-4 py-3 text-left outline-none [-webkit-tap-highlight-color:transparent] focus-visible:bg-muted/50"
      >
        <span className="min-w-0 flex-1 truncate font-sans text-base font-semibold leading-[1.35] text-foreground transition-colors group-hover/row:text-foreground/85">
          {project.title}
        </span>
        <span className="shrink-0 font-mono text-sm tabular-nums text-muted-foreground">
          {project.year}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { height: 'auto', opacity: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4">
              <p className="max-w-[65ch] text-sm leading-[1.6] text-pretty text-muted-foreground">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 rounded-lg border border-neutral-300 bg-background px-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 rounded-lg border border-neutral-300 bg-background px-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
                    >
                      <span>Source code</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>
                  )}
                </div>

                {icons.length > 0 && (
                  <ul
                    aria-label="Technologies"
                    className="flex flex-wrap items-center gap-2"
                  >
                    {icons.map((lang) => (
                      <LanguageIcon
                        key={`${project.slug}-${lang.slug}-${lang.name}`}
                        item={lang}
                      />
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function ProofOfWorkView({
  experiences,
  projects,
}: {
  experiences: readonly WorkExperienceEntry[];
  projects: readonly ProjectEntry[];
}) {
  const [activeTab, setActiveTab] = React.useState<WorkTab>('projects');
  const shouldReduceMotion = useReducedMotion();

  const mainProjects = projects.filter((p) => p.projectKind !== 'mini');
  const miniProjects = projects.filter((p) => p.projectKind === 'mini');

  return (
    <div className="space-y-6">
      {/* 2 Separated Tabs: Projects | Experience */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Proof of work sections"
          className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-dashed border-neutral-300 bg-neutral-100/60 p-1 font-mono text-xs dark:border-neutral-800 dark:bg-neutral-900/40"
        >
          {(
            [
              { id: 'projects', label: 'Projects', icon: FolderKanban },
              { id: 'experience', label: 'Experience', icon: Briefcase },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 select-none [-webkit-tap-highlight-color:transparent]',
                  'transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]',
                  active
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="work-section-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-lg bg-background shadow-xs ring-1 ring-border/70"
                  />
                )}
                <Icon className="relative z-10 size-3.5 shrink-0" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {activeTab === 'experience' ? (
          <motion.section
            key="experience"
            aria-label="Work Experience"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="divide-y divide-dashed divide-neutral-300 border-y border-dashed border-neutral-300 dark:divide-neutral-800 dark:border-neutral-800"
          >
            {experiences.length === 0 ? (
              <p className="py-8 text-center font-mono text-xs text-muted-foreground">
                No work experience entries published yet.
              </p>
            ) : (
              experiences.map((exp, expIdx) => (
                <motion.article
                  key={exp.slug}
                  id={exp.slug}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.28,
                          delay: expIdx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="space-y-5 py-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="flex size-6 shrink-0 items-center justify-center rounded-md border border-neutral-300 bg-neutral-100 font-mono text-[11px] font-semibold text-foreground dark:border-neutral-800 dark:bg-neutral-900"
                      >
                        {exp.company.slice(0, 1).toUpperCase()}
                      </span>

                      <h2 className="min-w-0 font-sans text-[17px] font-semibold leading-[1.25] tracking-tight wrap-anywhere text-foreground">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-1 hover:underline underline-offset-4"
                          >
                            <span className="min-w-0 wrap-anywhere">
                              {exp.company}
                            </span>
                            <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
                          </a>
                        ) : (
                          exp.company
                        )}
                      </h2>

                      {exp.isCurrent && (
                        <span
                          title="Ongoing role"
                          aria-label="Ongoing role"
                          className="relative flex size-2 shrink-0 items-center justify-center"
                        >
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/75" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                        </span>
                      )}
                    </div>

                    <p className="font-mono text-xs text-muted-foreground">
                      {exp.location} · {exp.workMode}
                    </p>
                  </div>

                  <div className="space-y-0">
                    {exp.positions.map((pos, posIdx) => (
                      <ExperiencePositionRow
                        key={`${exp.slug}-${pos.title}-${posIdx}`}
                        position={pos}
                        defaultOpen={expIdx === 0 || posIdx === 0}
                        isLast={posIdx === exp.positions.length - 1}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    ))}
                  </div>
                </motion.article>
              ))
            )}
          </motion.section>
        ) : (
          <motion.section
            key="projects"
            aria-label="Projects"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="space-y-10"
          >
            {/* Featured Projects Grid */}
            {mainProjects.length === 0 && miniProjects.length === 0 ? (
              <p className="rounded-xl border border-dashed border-neutral-300 py-10 text-center font-mono text-xs text-muted-foreground dark:border-neutral-800">
                No projects published yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {mainProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    idx={idx}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            )}

            {/* Mini / Side projects collapsible list matching ramx.in/projects */}
            {miniProjects.length > 0 && (
              <div className="space-y-3 pt-2">
                <h2 className="font-sans text-xl font-bold leading-[1.2] tracking-tight text-foreground">
                  Mini / Side projects
                </h2>

                <ul className="border-t border-dashed border-neutral-300 dark:border-neutral-800">
                  {miniProjects.map((project, idx) => (
                    <MiniProjectAccordionRow
                      key={project.slug}
                      project={project}
                      defaultOpen={idx === 0}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  ))}
                </ul>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
