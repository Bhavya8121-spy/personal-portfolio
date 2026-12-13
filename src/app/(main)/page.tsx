"use client";

import { profile } from "@/content/profile";
import Link from "next/link";
import { ProjectGallery } from "@/components/project-gallery";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { PortfolioHero } from "@/components/portfolio-hero";
import { InteractiveTerminal } from "@/components/interactive-terminal";
import { ProjectDemo } from "@/components/project-demos";
import { SandToSilicon } from "@/components/sand-to-silicon";
import { SkillKeycaps } from "@/components/skill-keycaps";
import { SplitReveal, WipeReveal } from "@/components/motion-kit";


export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip bg-[var(--background)]">
      <PortfolioHero />

      <div className="flex-1">
        {/* Selected Work Section */}
        <section id="selected-work" className="scroll-mt-16 py-14 md:py-20 px-6 md:px-12 lg:px-16 border-y border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto">
            <ScrollReveal className="mb-16">
              <span className="font-mono text-xs font-medium text-[var(--accent)] uppercase tracking-[0.18em]">
                01 / Portfolio
              </span>
              <SplitReveal as="h2" inView text="Selected projects" className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-[var(--foreground)] mt-2 text-balance" />
            </ScrollReveal>

            <ProjectGallery />

            <div className="text-center mt-10">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-4 sm:px-8 py-3 border border-[var(--border)] rounded-full font-sans font-medium text-base text-muted-foreground hover:text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--muted)]/10 transition-all"
              >
                View all projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="inside-projects" className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-16">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 / Interactive demos</span>
          <SplitReveal as="h2" id="inside-projects" inView text="Try a project" className="scroll-mt-28 mt-2 mb-8 block font-display text-3xl font-medium tracking-tight md:text-5xl" />
          <div className="grid gap-6 lg:grid-cols-2">
            <WipeReveal className="flex"><ProjectDemo kind="rag-engine" showLink /></WipeReveal>
            <WipeReveal className="flex" delay={0.15}><ProjectDemo kind="transfer-pathway-optimizer" showLink /></WipeReveal>
          </div>
        </section>
        <SandToSilicon />

        {/* Interactive Terminal Section */}
        <section id="home-terminal" className="scroll-mt-16 py-14 md:py-20 px-6 md:px-12 lg:px-16 border-y border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto">
            <ScrollReveal className="mb-12 text-center">
              <span className="font-mono text-xs font-medium text-[var(--accent)] uppercase tracking-[0.18em]">
                03 / Terminal
              </span>
              <SplitReveal as="h2" inView text="Navigate by command" className="block font-display font-medium text-3xl md:text-4xl lg:text-5xl text-[var(--foreground)] mt-2 text-balance" />
              <p className="font-sans text-lg text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
                Type a command and press Enter. Use Tab to complete a command or ↑ to recall one.
              </p>
            </ScrollReveal>

            <div className="max-w-2xl mx-auto">
              <ScrollReveal delay={0.2}>
                <InteractiveTerminal autoRun="help" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Experience & Skills Section */}
        <section className="py-14 md:py-20 px-6 md:px-12 lg:px-16 border-y border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto">
            <ScrollReveal className="mb-16">
              <span className="font-mono text-xs font-medium text-[var(--accent)] uppercase tracking-[0.18em]">
                04 / Toolkit
              </span>
              <SplitReveal as="h2" inView text="Technical skills" className="block font-display font-medium text-3xl md:text-4xl lg:text-5xl text-[var(--foreground)] mt-2 text-balance" />
            </ScrollReveal>

            <ScrollReveal>
              <SkillKeycaps
                categories={[
                {
                  title: "Languages",
                  items: ["Python", "C++", "JavaScript", "HTML", "CSS"],
                },
                {
                  title: "Frameworks",
                  items: ["React", "Flask", "Streamlit", "REST APIs", "WebSockets"],
                },
                {
                  title: "Tools & Platforms",
                  items: ["Git", "Docker Compose", "Linux", "PostgreSQL", "SQLite", "Pandas"],
                },
                {
                  title: "AI & Retrieval",
                  items: ["Ollama", "Gemini API", "ChromaDB", "Vector Embeddings", "RAG"],
                },
              ]}
              />
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-14 md:py-20 px-6 md:px-12 lg:px-16 border-y border-[var(--border)]">
          <div className="max-w-[1440px] mx-auto text-center">
            <ScrollReveal className="mb-12">
              <SplitReveal as="h2" inView text="Let's connect." by="letter" stagger={0.035} className="block font-display font-medium text-4xl md:text-6xl lg:text-7xl tracking-[-0.05em] text-[var(--foreground)] text-balance mb-6" />
              <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Have a project in mind or a question about my work?
              </p>
            </ScrollReveal>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="shine group inline-flex items-center gap-2 px-8 py-3 bg-[var(--accent)] text-[var(--accent-foreground)] rounded-full font-sans font-medium text-base hover:bg-[var(--accent)]/90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 transition-all"
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-4 sm:px-8 py-3 border border-[var(--border)] rounded-full font-sans font-medium text-base text-muted-foreground hover:text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--muted)]/10 transition-all"
              >
                {profile.email}
              </a>
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}