"use client";

import { StackPanel } from "@/components/project-gallery";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectAnimation } from "@/components/project-animation";
import { getFeaturedProjects, getAllProjects, type Project } from "@/content/projects";
import { ProjectSpecs } from "@/components/project-specs";
import { Marquee, SplitReveal, SpotlightCard } from "@/components/motion-kit";

const ease = [0.22, 1, 0.36, 1] as const;

const filters: { id: "all" | Project["category"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tool", label: "Developer tools" },
  { id: "web", label: "Web apps" },
];

function Thumb({ project }: { project: Project }) {
  if (project.animation) return <ProjectAnimation animation={project.animation} decorative />;
  return null;
}

export default function ProjectsPage() {
  const reduce = useReducedMotion();
  const featuredProjects = getFeaturedProjects();
  const allProjects = getAllProjects();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const shown = allProjects.filter((p) => filter === "all" || p.category === filter);
  const tags = [...new Set(allProjects.flatMap((p) => p.tags))];

  return (
    <div className="min-h-screen">
      <section className="py-12 px-6 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <motion.span
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-xs font-medium text-accent uppercase tracking-[0.18em]"
            >
              Portfolio / {allProjects.length} projects
            </motion.span>
            <SplitReveal as="h1" text="Projects" by="word" stagger={0.04} delay={0.1} className="block font-display font-medium text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[-0.05em] text-foreground mt-4" />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.5 }}
              className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed"
            >
              I build tools for tracing failures, checking AI decisions and finding answers in local files.
            </motion.p>
            <a href="#index" className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#ffd29c]">
              Browse all projects <ArrowRight size={15} className="rotate-90 motion-safe:transition-transform group-hover:translate-y-1" />
            </a>
          </div>
        </div>

        <div aria-label="Technologies used across projects" className="mb-20 border-y border-[var(--border)] py-5 font-mono text-xs uppercase tracking-[0.16em] text-[#8a91a0]">
          <Marquee items={tags} reverse />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          <div className="mb-16">
            <SplitReveal as="h2" inView text="Featured projects" className="mb-10 block font-display font-medium text-2xl text-foreground" />
            <div className="space-y-10">
              {featuredProjects.map((project, index) => (
                <StackPanel key={project.slug} index={index} last={index === featuredProjects.length - 1}>
                  <SpotlightCard tilt={index === 0 ? 2 : 4} className="rounded-2xl h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`group grid grid-cols-1 h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/40 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}
                    >
                      <div className="self-center overflow-hidden [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]">
                        <Thumb project={project} />
                      </div>
                      <div className="flex min-w-0 flex-col p-5 md:p-8">
                        <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a91a0]">0{index + 1} · {project.year}</span>
                        <h3 className="font-display font-medium text-xl md:text-3xl tracking-tight text-foreground mb-2 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-sans text-muted-foreground leading-relaxed mb-5 line-clamp-3">{project.shortDescription}</p>
                        <ProjectSpecs project={project} maxStack={4} wrap className="mb-5" />
                        <div className="mt-auto flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                          <span>View project</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </SpotlightCard>
                </StackPanel>
              ))}
            </div>
          </div>

          {/* Index with animated filter */}
          <div id="index" className="scroll-mt-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SplitReveal as="h2" inView text="All projects" className="block font-display font-medium text-2xl text-foreground" />
              <LayoutGroup id="project-filter">
                <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-2xl sm:rounded-full border border-border bg-card p-1">
                  {filters.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      aria-pressed={filter === f.id}
                      className={`relative rounded-full px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${filter === f.id ? "text-[#05090C]" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {filter === f.id && (
                        <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-[#f2f3f6]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                      )}
                      <span className="relative">{f.label}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
            </div>

            <motion.ul layout className="divide-y divide-border border-y border-border" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.map((project) => (
                  <motion.li
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.45, ease }}
                  >
                    <Link href={`/projects/${project.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-6 motion-safe:transition-colors hover:bg-white/[.035] md:grid-cols-[4rem_1fr_14rem_auto] md:px-4">
                      <span className="hidden font-mono text-xs text-muted-foreground md:block">{project.year}</span>
                      <div>
                        <h3 className="text-xl font-medium tracking-tight group-hover:text-[#ffd29c] md:text-2xl">{project.title}</h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{project.shortDescription}</p>
                      </div>
                      <span className="hidden font-mono text-xs leading-6 text-muted-foreground md:block">{project.tags.slice(0, 3).join(" · ")}</span>
                      <ArrowUpRight className="text-accent motion-safe:transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        </div>
      </section>
    </div>
  );
}
