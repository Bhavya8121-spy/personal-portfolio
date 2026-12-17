"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useSpring, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/content/projects";
import { ProjectAnimation } from "./project-animation";
import { ProjectSpecs } from "./project-specs";

const projects = getFeaturedProjects();
const count = projects.length;
const wrap = (i: number) => ((i % count) + count) % count;

export function ProjectGallery() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const origin = useRef<number | null>(null);
  const dragged = useRef(false);
  const offsetX = useSpring(0, { stiffness: 400, damping: 34 });
  const current = projects[index];
  const move = (step: number) => setIndex(i => wrap(i + step));
  const controls = "grid size-12 place-items-center rounded-full border border-border hover:text-background hover:bg-foreground focus-visible:outline-accent transition-colors";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="relative grid place-items-center overflow-clip py-5 [perspective:1250px]">
        <div className="aspect-video w-[80%] md:w-[57%]" />
        {projects.map((project, i) => {
          const slot = wrap(i - index + Math.floor(count / 2)) - Math.floor(count / 2);
          const active = slot === 0;
          return (
            <motion.div
              key={project.slug}
              initial={false}
              animate={{
                x: slot * 86 + "%",
                rotateY: reduce ? 0 : -slot * 29,
                scale: active ? 1 : 0.81,
                opacity: active ? 1 : 0.52,
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 185, damping: 26 }}
              style={{ zIndex: active ? 2 : 1 }}
              className="absolute w-[80%] md:w-[57%]"
            >
              <motion.div
                style={{ x: active && !reduce ? offsetX : 0 }}
                className="relative touch-pan-y select-none overflow-hidden rounded-xl border border-white/20 bg-card shadow-2xl md:rounded-2xl"
              >
                {project.animation && <ProjectAnimation animation={project.animation} decorative className="pointer-events-none" />}
                {active ? (
                  <Link href={`/projects/${project.slug}`} draggable={false} aria-label={`Open ${project.title}`}
                    onPointerDown={event => {
                      if (!event.isPrimary || event.button !== 0) return;
                      dragged.current = false;
                      origin.current = event.clientX;
                      event.currentTarget.setPointerCapture(event.pointerId);
                    }}
                    onPointerMove={event => {
                      if (origin.current === null || !event.isPrimary) return;
                      const dx = event.clientX - origin.current;
                      if (Math.abs(dx) > 8) dragged.current = true;
                      offsetX.set(dx * 0.3);
                    }}
                    onPointerUp={event => {
                      if (origin.current === null || !event.isPrimary) return;
                      const dx = event.clientX - origin.current;
                      origin.current = null;
                      offsetX.set(0);
                      if (Math.abs(dx) > 36) {
                        dragged.current = true;
                        move(dx < 0 ? 1 : -1);
                      }
                    }}
                    onPointerCancel={() => {
                      origin.current = null;
                      offsetX.set(0);
                    }}
                    onClick={event => {
                      if (dragged.current && event.detail > 0) event.preventDefault();
                    }}
                    className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent" />
                ) : (
                  <button type="button" aria-label={`Show ${project.title}`} tabIndex={-1}
                    className="absolute inset-0 cursor-pointer hover:bg-white/10" onClick={() => setIndex(i)} />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      <div className="mx-auto mt-4 flex max-w-3xl items-center justify-between gap-4 border-b border-border pb-5">
        <button type="button" className={controls} onClick={() => move(-1)} aria-label="Previous project"><ArrowLeft size={20} /></button>
        <div className="grid justify-items-center gap-2">
          <span className="font-mono text-xs tracking-widest text-accent">0{index + 1} / 0{count}</span>
          <div className="flex gap-1.5" aria-hidden="true">
            {projects.map((p, i) => <span key={p.slug} className={`h-0.5 motion-safe:transition-all ${i === index ? "w-10 bg-accent" : "w-4 bg-border"}`} />)}
          </div>
        </div>
        <button type="button" className={controls} onClick={() => move(1)} aria-label="Next project"><ArrowRight size={20} /></button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <motion.div key={current.slug} initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}
          className="mx-auto mt-6 grid min-h-52 max-w-3xl md:min-h-40 gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Link href={`/projects/${current.slug}`} className="group inline-flex items-start gap-2 hover:text-accent">
              <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{current.title}</h3>
              <ArrowUpRight className="mt-1 shrink-0 text-accent motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-muted-foreground">{current.shortDescription}</p>
          </div>
          <ProjectSpecs project={current} wrap />
        </motion.div>
      </div>
    </div>
  );
}

export function StackPanel({ children, index, last }: { children: React.ReactNode; index: number; last: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "start 15%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);
  return (
    <div ref={ref} className={`relative ${last ? "" : "project-stack-panel"}`} style={{ zIndex: index + 1 }}>
      <motion.div style={reduce ? undefined : { scale, rotateX, transformPerspective: 1100 }} className="rounded-2xl bg-card shadow-2xl">
        {children}
      </motion.div>
    </div>
  );
}
