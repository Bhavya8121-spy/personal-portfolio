"use client";

import { ProjectFilm } from "@/components/project-film";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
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
  return (
    <div className="relative aspect-video overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#1b2333,#0e1016_70%)]">
      <div className="absolute inset-0 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 grid place-items-center">
        <Code2 className="size-10 text-[#82aaff]/50 transition-transform duration-500 group-hover:scale-110 group-hover:text-[#82aaff]" aria-hidden="true" />
      </div>
    </div>
  );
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
      <section className="py-20 px-6 md:py-32">
        <div className="max-w-7xl mx-auto mb-16 grid items-center gap-6 md:grid-cols-2">
          <div>
            <motion.span
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-xs font-medium text-accent uppercase tracking-[0.18em]"
            >
              Projects · {allProjects.length}
            </motion.span>
            <SplitReveal as="h1" text="My Projects" by="letter" stagger={0.04} delay={0.1} className="block font-display font-light text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[-0.05em] text-foreground mt-4" />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.5 }}
              className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed"
            >
              Explore my work in AI reliability, observability, local document search, and data analysis.
            </motion.p>
          </div>
          <ProjectFilm name="orbit" />
        </div>

        <div aria-label="Technologies used across projects" className="mb-20 border-y border-[var(--border)] py-5 font-mono text-xs uppercase tracking-[0.16em] text-[#8a91a0]">
          <Marquee items={tags} reverse />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          <div className="mb-24">
            <SplitReveal as="h2" inView text="Featured" className="mb-10 block font-display font-medium text-2xl text-foreground" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  className={index === 0 ? "lg:col-span-2" : undefined}
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, ease, delay: (index % 2) * 0.1 }}
                >
                  <SpotlightCard tilt={index === 0 ? 2 : 4} className="rounded-2xl h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`group grid h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/40 ${index === 0 ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}
                    >
                      <div className="overflow-hidden [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]">
                        <Thumb project={project} />
                      </div>
                      <div className="flex flex-col p-6 md:p-8">
                        <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a91a0]">0{index + 1} · {project.year}</span>
                        <h3 className="font-display font-medium text-xl md:text-3xl tracking-tight text-foreground mb-2 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-sans text-muted-foreground leading-relaxed mb-5 line-clamp-3">{project.shortDescription}</p>
                        <ProjectSpecs project={project} maxStack={4} className="mb-5" />
                        <div className="mt-auto flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                          <span>Read the story</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Index with animated filter */}
          <div>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SplitReveal as="h2" inView text="Project index" className="block font-display font-medium text-2xl text-foreground" />
              <LayoutGroup id="project-filter">
                <div role="group" aria-label="Filter projects" className="flex gap-1 rounded-full border border-border bg-card p-1">
                  {filters.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      aria-pressed={filter === f.id}
                      className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${filter === f.id ? "text-[#05090C]" : "text-muted-foreground hover:text-foreground"}`}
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

            <motion.ul layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-live="polite">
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
                    <SpotlightCard className="rounded-2xl h-full">
                      <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/40">
                        <div className="overflow-hidden"><Thumb project={project} /></div>
                        <div className="p-5">
                          <h3 className="font-display font-medium text-lg md:text-xl tracking-tight text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-1">
                            {project.title}
                          </h3>
                          <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">{project.shortDescription}</p>
                          <ProjectSpecs project={project} maxStack={2} />
                        </div>
                      </Link>
                    </SpotlightCard>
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
