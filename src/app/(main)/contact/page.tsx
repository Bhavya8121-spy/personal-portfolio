"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, GitBranch, Link2, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { SplitReveal, SpotlightCard } from "@/components/motion-kit";
import { RobotMascot } from "@/components/robot-mascot";

const ease = [0.22, 1, 0.36, 1] as const;

const contactLinks = [
  { name: "Email", href: `mailto:${profile.email}`, icon: Mail, description: "Questions and collaboration", color: "bg-blue-900/30 text-blue-300" },
  { name: "GitHub", href: profile.github, icon: GitBranch, description: "Code, projects, contributions", color: "bg-gray-800/40 text-gray-300" },
  { name: "LinkedIn", href: profile.linkedin, icon: Link2, description: "Professional background", color: "bg-sky-900/30 text-sky-300" },
];

export default function ContactPage() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Slow drifting glow behind the page */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(130,170,255,0.16),transparent_65%)] blur-2xl"
        animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <section className="py-10 px-6 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-14 text-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.3 }}
              className="mx-auto mb-6 w-20 md:w-24"
            >
              <RobotMascot mood={copied ? "happy" : "wave"} label={copied ? "Robot mascot cheering" : "Robot mascot waving hello"} />
            </motion.div>
            <motion.span initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-xs font-medium text-accent uppercase tracking-[0.18em]">
              Contact
            </motion.span>
            <SplitReveal as="h1" text="Let's talk." by="letter" stagger={0.04} delay={0.1} className="block font-display font-light text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-[-0.05em] text-foreground mt-4" />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.55 }}
              className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed"
            >
              For project questions, collaboration or opportunities, email me or connect on LinkedIn.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.7 }}
              className="mt-6 inline-flex max-w-full flex-col items-center gap-3 rounded-2xl border border-border bg-card/80 p-3 sm:flex-row sm:rounded-full sm:p-1 sm:pl-5"
            >
              <a className="break-all font-mono text-sm text-[#ffd29c] hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button
                onClick={copyEmail}
                className="relative inline-flex h-11 w-[6.5rem] items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#f2f3f6] text-[13px] font-semibold text-[#05090C] transition-colors hover:bg-white"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "done" : "copy"}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    {copied ? "Copied" : "Copy"}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span role="status" className="sr-only">{copied ? "Email address copied" : ""}</span>
            </motion.div>
          </div>

          <h2 className="sr-only">Quick links</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactLinks.map((link, index) => (
              <motion.li
                key={link.name}
                initial={reduce ? false : { opacity: 0, y: 30, rotateX: -12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.8 + index * 0.1 }}
                style={{ transformPerspective: 800 }}
              >
                <SpotlightCard className="h-full rounded-2xl">
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group relative block h-full bg-card border border-border rounded-2xl p-6 md:p-8 text-center transition-colors duration-300 hover:border-accent/40"
                  >
                    <ArrowUpRight className="absolute right-4 top-4 size-4 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" aria-hidden="true" />
                    <div className={`mx-auto mb-4 w-14 h-14 rounded-xl ${link.color} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
                      <link.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-display font-medium text-xl text-foreground mb-2">{link.name}</h3>
                    <p className="font-sans text-sm text-muted-foreground">{link.description}</p>
                  </a>
                </SpotlightCard>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
