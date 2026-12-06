"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "@/components/animations";
import { DrawLine, SplitReveal, SpotlightCard } from "@/components/motion-kit";
import { getNowItems, categoryLabels, categoryOrder, getLastUpdated } from "@/content/now";
import { BookOpen, Lightbulb, Compass, Sparkles, CheckCircle } from "lucide-react";
import { MicrobotSwarm } from "@/components/microbot-swarm";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "working-on": CheckCircle,
  "learning": Lightbulb,
  "reading": BookOpen,
  "exploring": Compass,
  "excited-about": Sparkles,
};

const categoryColors: Record<string, string> = {
  "working-on": "bg-blue-900/30 text-blue-300",
  "learning": "bg-purple-900/30 text-purple-300",
  "reading": "bg-green-900/30 text-green-300",
  "exploring": "bg-orange-900/30 text-orange-300",
  "excited-about": "bg-pink-900/30 text-pink-300",
};

export default function NowPage() {
  const reduce = useReducedMotion();
  const items = getNowItems();
  const lastUpdated = getLastUpdated();

  return (
    <div className="min-h-screen">
      {/* Microbot swarm - hero */}
      <section className="relative overflow-hidden px-6 pt-20 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <MicrobotSwarm className="h-[520px] md:h-[620px] lg:h-[700px]" />
        </div>
      </section>

      {/* Now Content */}
      <section className="py-20 px-6 md:py-32">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="mb-16">
            <span className="font-mono text-xs font-medium text-accent uppercase tracking-[0.18em]">
              Now
            </span>
            <SplitReveal as="h1" text="Recent project activity" className="block font-display font-light text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-[-0.04em] text-foreground mt-4 text-balance" />
            <p className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed">
              A snapshot of recent updates across my public GitHub projects.
            </p>
            <p className="font-sans text-sm text-muted-foreground mt-4">
              Latest repository update {lastUpdated}
            </p>
          </ScrollReveal>

          {categoryOrder.map((category) => {
            const categoryItems = items.filter((item) => item.category === category);
            const Icon = categoryIcons[category];
            const colorClass = categoryColors[category];

            if (categoryItems.length === 0) return null;

            return (
              <div key={category} className="mb-16">
                <ScrollReveal className="mb-8 flex items-center gap-3">
                  <div className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${colorClass}`}>
                    {categoryLabels[category]}
                  </div>
                  <motion.div
                    className="h-px w-full origin-left bg-border"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </ScrollReveal>
                <ol className="relative pl-8 md:pl-10">
                  <DrawLine className="left-[5px] top-3 bottom-3" />
                  {categoryItems.map((item, index) => (
                    <motion.li
                      key={item.id}
                      className="relative mb-6 last:mb-0"
                      initial={reduce ? false : { opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.06 }}
                    >
                      <span aria-hidden="true" className="absolute -left-8 top-8 flex size-[11px] md:-left-10">
                        {index === 0 && <span className="hero-ping absolute inset-0 rounded-full bg-[#82aaff]" />}
                        <span className="relative size-[11px] rounded-full border-2 border-[#82aaff] bg-[var(--background)]" />
                      </span>
                      <SpotlightCard tilt={2} className="bg-card border border-border rounded-2xl p-6 md:p-8 transition-colors duration-300 hover:border-accent/40">
                        <div className="flex flex-col md:flex-row md:items-start gap-6">
                          <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-display font-medium text-xl text-foreground mb-2">
                              {item.title}
                            </h3>
                            <p className="font-sans text-muted-foreground leading-relaxed mb-4">
                              {item.description}
                            </p>
                            <time dateTime={item.updatedAt} className="block font-mono text-xs text-muted-foreground/70">
                              Updated {formatDate(item.updatedAt)}
                            </time>
                            {item.link && (
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1 mt-3 font-sans text-sm font-medium text-accent"
                              >
                                <span className="link-sweep">View on GitHub</span>
                                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.li>
                  ))}
                </ol>
              </div>
            );
          })}

        </div>
      </section>
    </div>
  );
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}