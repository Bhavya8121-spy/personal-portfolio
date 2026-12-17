import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectDemo } from "@/components/project-demos";
import { ProjectAnimation } from "@/components/project-animation";
import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { projects, getProject } from "@/content/projects";
import { ProjectSpecs } from "@/components/project-specs";
import { SplitReveal, WipeReveal } from "@/components/motion-kit";
import { FadeIn, ScrollReveal } from "@/components/animations";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const position = projects.findIndex(item => item.slug === project.slug);
  const next = projects[(position + 1) % projects.length];
  return (
    <article className="min-h-screen">
      <section className="py-12 px-6 md:py-20">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>

          <header className="mb-8">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-[#ffd29c]">Project 0{position + 1} / 0{projects.length}</p>
            <SplitReveal as="h1" text={project.title} by="word" stagger={0.07} className="block font-display font-light text-[clamp(1.65rem,8vw,3rem)] md:text-6xl lg:text-7xl leading-[1.1] tracking-[-0.04em] text-foreground text-balance mb-6" />
            <FadeIn delay={0.45} className="font-sans text-xl text-muted-foreground leading-relaxed max-w-3xl mb-10">
              {project.shortDescription}
            </FadeIn>
          </header>

          {(project.link || project.github) && (
            <div className="flex flex-wrap gap-4 mb-12">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-full font-sans text-sm font-medium hover:bg-accent/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Project
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-full font-sans text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                >
                  <GitBranch className="w-4 h-4" />
                  View Source
                </a>
              )}
            </div>
          )}

          {project.animation && (
            <WipeReveal className="mb-10">
              <ProjectAnimation animation={project.animation} className="rounded-2xl border border-border" />
            </WipeReveal>
          )}

          {(project.slug === "rag-engine" || project.slug === "transfer-pathway-optimizer") && (
            <WipeReveal className="mb-10 flex"><ProjectDemo kind={project.slug} /></WipeReveal>
          )}

          <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-[1.4fr_1fr]">
            <ScrollReveal>
              <h2 className="mb-4 text-2xl font-medium tracking-tight">How it works</h2>
              <div className="text-lg leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: project.description }} />
            </ScrollReveal>
            <FadeIn delay={0.2} className="max-w-md">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-foreground mb-2">Project details</p>
              <ProjectSpecs project={project} maxStack={project.tags.length} wrap className="border-t border-white/[0.07]" />
            </FadeIn>
          </div>
          <footer className="mt-16 border-t border-border pt-8">
            <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Next project</span>
                <p className="mt-2 text-2xl font-medium tracking-tight group-hover:text-[#ffd29c] md:text-4xl">{next.title}</p>
              </div>
              <ArrowRight className="size-7 shrink-0 text-[#ffd29c] motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          </footer>
        </div>
      </section>
    </article>
  );
}
