"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { StackedWaveforms } from "@/components/stacked-waveforms";
import { CountUp, DrawLine, ScrollLitText, SplitReveal, SpotlightCard } from "@/components/motion-kit";
import { projects } from "@/content/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const aboutSections = [
  {
    title: "Education",
    content: "I am pursuing a B.S. in Computer Science at Vanderbilt University in Nashville, Tennessee. My GPA is 4.0 and I expect to graduate in May 2028."
  },
  {
    title: "What I build",
    content: "My projects cover AI agent authorization, real-time logging, and offline document search. I also build applications that turn unstructured inputs, such as bank statements and academic reports, into information people can use."
  },
  {
    title: "Technical skills",
    content: "I work with Python, C++, JavaScript, React, Flask, PostgreSQL, and Docker. My AI projects use tools such as Ollama, ChromaDB, vector embeddings, and the Gemini API."
  }
];

const stats = [
  { label: "GPA", value: 4.0, decimals: 1 },
  { label: "Expected graduation", value: 2028, decimals: 0 },
  { label: "Portfolio projects", value: projects.length, decimals: 0 },
];

export default function AboutPage() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  });

  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-16 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="lg:pl-8 lg:order-2">
              <motion.span {...rise(0.05)} className="block mb-4 font-mono text-xs font-medium text-[var(--accent)] uppercase tracking-[0.18em]">
                About
              </motion.span>
              <SplitReveal
                as="h1"
                text="I’m Bhavya Patel."
                delay={0.1}
                className="block mb-6 font-display font-medium text-4xl md:text-6xl leading-[1.02] tracking-[-0.05em] text-[var(--foreground)] text-balance"
              />
              <motion.p {...rise(0.45)} className="mb-8 max-w-xl font-sans text-lg md:text-xl leading-relaxed tracking-tight text-pretty">
                <span className="text-[var(--foreground)]">I study computer science at Vanderbilt University in Nashville.</span>{" "}
                <span className="text-muted-foreground">I like building tools that explain what happened when a service failed or why an AI agent took an action.</span>
              </motion.p>
              <motion.div {...rise(0.6)} className="flex flex-wrap items-center gap-4">
                <Link href="/projects" className="shine group inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#f2f3f6] font-sans font-semibold text-sm text-[#05090C]">
                  Explore my work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/now" className="inline-flex items-center gap-2 px-7 py-2.5 border border-[var(--border)] rounded-full font-sans font-medium text-sm text-muted-foreground hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all">
                  What I&apos;m up to
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="relative lg:order-1"
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease, delay: 0.2 }}
            >
              <div className="relative h-72 md:h-96 max-w-md mx-auto">
                <StackedWaveforms />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center">
                  <p className="font-sans text-xs text-muted-foreground">Move across the waves to scatter the particles</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats strip */}
          <dl className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.1 }}
              >
                <SpotlightCard className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{s.label}</dt>
                  <dd className="mt-2 font-display text-5xl font-medium tracking-[-0.05em] text-[#ffd29c]">
                    <CountUp to={s.value} decimals={s.decimals} duration={s.value > 100 ? 1.8 : 1.2} />
                  </dd>
                </SpotlightCard>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 px-6 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <span className="font-mono text-xs font-medium text-[var(--accent)] uppercase tracking-[0.18em]">Profile</span>
            <SplitReveal as="h2" inView text="Background and skills" className="block mt-4 font-display font-light text-4xl md:text-6xl leading-[1.1] text-[var(--foreground)] text-balance" />
          </div>

          <ol className="relative pl-10 md:pl-14">
            <DrawLine className="left-[11px] top-2 bottom-2 md:left-[15px]" />
            {aboutSections.map((section, index) => (
              <motion.li
                key={section.title}
                className="relative mb-16 last:mb-0"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease }}
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-10 top-1 grid size-6 place-items-center rounded-full border border-[#82aaff] bg-[var(--background)] font-mono text-[10px] text-[#b6ceff] md:-left-14 md:size-8 md:text-xs"
                  initial={reduce ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.span>
                <h3 className="font-display font-medium text-2xl md:text-3xl text-[var(--foreground)] mb-6 pb-4 border-b border-[var(--border)]">
                  {section.title}
                </h3>
                <ScrollLitText text={section.content} className="font-sans text-lg leading-relaxed text-[var(--foreground)]" />
              </motion.li>
            ))}
          </ol>

          <div className="mt-20 pt-12 border-t border-[var(--border)] text-center">
            <p className="font-sans text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Reach out if you would like to discuss a project or an opportunity.
            </p>
            <Link href="/contact" className="group inline-flex items-center gap-2 mt-6 font-sans text-sm font-medium text-[var(--accent)]">
              <span className="link-sweep">Get in touch</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
