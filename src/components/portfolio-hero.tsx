"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { getFeaturedProjects } from "@/content/projects";
const featured = getFeaturedProjects();

const ease = [0.22, 1, 0.36, 1] as const;

// Waypoints traced over the glowing floor dots in rover-workbench.webp (1440 × 804 image space).
const ROUTE =
  "M742 272 L770 285 L805 300 L830 315 L830 335 L797 355 L762 378 L722 400 L683 425 L643 452 L680 475 L718 500 L757 523 L797 548 L838 571 L879 543 L921 515 L962 487";
const SENSOR = { x: 985, y: 432 };

export function PortfolioHero() {
  const reduce = useReducedMotion();
  const [hidePreview, setHidePreview] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll parallax: the scene sinks and zooms, the copy lifts and fades.
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const progress = useTransform(scrollYProgress, [0, 0.85], [0.06, 1]);

  // Pointer parallax on the scene.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });

  function onPointerMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * -24);
    py.set(((e.clientY - r.top) / r.height - 0.5) * -16);
  }

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="home-title"
      className="relative isolate overflow-hidden bg-[#05090C] text-[#f2f3f6]"
    >
      {/* Scene: image + aligned SVG overlay move as one layer */}
      <motion.div className="pointer-events-none absolute inset-[-3%]" style={reduce ? undefined : { y: sceneY, scale: sceneScale }}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { x: sx, y: sy }}>
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { opacity: 0, scale: 1.12, filter: "blur(10px) brightness(.4)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
        transition={{ duration: 1.05, ease }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/rover-workbench.webp`}
          width={1440}
          height={804}
          alt="Concept illustration of a wheeled rover navigating a laboratory maze"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[73%_center] md:object-center"
        />
        <svg
          viewBox="0 0 1440 804"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 hidden size-full md:block"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cone" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${SENSOR.x} ${SENSOR.y}) scale(230 150)`}>
              <stop offset="0" stopColor="#edb774" stopOpacity=".55" />
              <stop offset="1" stopColor="#edb774" stopOpacity="0" />
            </radialGradient>
            <filter id="glow"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>

          <path d={ROUTE} fill="none" stroke="#edb774" strokeOpacity=".4" strokeWidth="2" strokeDasharray="3 9" />
          <motion.path d={ROUTE} fill="none" stroke="#ffce91" strokeWidth="2" strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, ease, delay: 0.12 }} />

          {/* Ultrasonic sensor: sweeping wedge + perspective pings */}
          <g transform={`translate(${SENSOR.x} ${SENSOR.y})`}>
            <g>
              <path d="M0 0 L-230 60 A240 160 0 0 1 -150 165 Z" fill="url(#cone)" opacity=".7">
                {!reduce && (
                  <animateTransform attributeName="transform" type="rotate" values="-22;18;-22" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" />
                )}
              </path>
            </g>
            {[0, 0.8, 1.6].map((d) => (
              <ellipse key={d} rx="60" ry="30" fill="none" stroke="#edb774" strokeWidth="1.5" className="hero-ping" style={{ animationDelay: `${d}s`, transformBox: "fill-box", transformOrigin: "center" }} />
            ))}
          </g>

          {/* Waypoint markers */}
          {[[742, 272], [643, 452], [838, 571]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="14" fill="none" stroke="#82aaff" strokeWidth="1.5" className="hero-ping" style={{ animationDelay: `${i * 0.6}s`, transformBox: "fill-box", transformOrigin: "center" }} />
              <circle r="3" fill="#b6ceff" />
            </g>
          ))}

          {/* Target bracket on the rover */}
          <motion.g
            initial={reduce ? false : { opacity: 0, scale: 1.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
            style={{ transformOrigin: "1060px 380px" }}
            stroke="#b6ceff"
            strokeWidth="2"
            fill="none"
          >
            <path d="M890 280 h-0 v28 M890 280 h28" />
            <path d="M1230 280 v28 M1230 280 h-28" />
            <path d="M890 505 v-28 M890 505 h28" />
            <path d="M1230 505 v-28 M1230 505 h-28" />
          </motion.g>
          <motion.text
            x="890"
            y="268"
            fill="#b6ceff"
            fontSize="15"
            fontFamily="ui-monospace, monospace"
            letterSpacing="2"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
          >
            ROVER-01 · ROUTE FOUND
          </motion.text>
        </svg>
      </motion.div>
      </motion.div>
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30 md:via-black/40 md:to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05090C] to-transparent" />
      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] items-center px-6 pt-12 pb-24 md:px-12 lg:px-16"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mb-5 flex items-center gap-2.5 text-sm font-medium text-[#b7bdca]"
          >
            <span className="relative flex size-2">
              <span className="hero-ping absolute inset-0 rounded-full bg-emerald-400" />
              <span className="relative size-2 rounded-full bg-emerald-400" />
            </span>
            Computer Science at Vanderbilt University
          </motion.p>
          <h1 id="home-title" className="text-[clamp(4rem,min(13vw,16svh),10rem)] font-medium leading-[0.93] tracking-[-0.075em]">
            {profile.name.split(" ").map((part, i) => (
              <span key={part} className="block overflow-hidden pb-[0.12em] -mb-[0.09em]">
                <motion.span
                  className={i ? "block pl-[0.26em] font-[Georgia,serif] italic text-[#ffd29c]" : "block"}
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.68, ease, delay: 0.08 + i * 0.14 }}
                >{part} </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.47 }} className="mt-7 max-w-md">
            <p className="text-xl tracking-tight md:text-2xl">I build AI systems and developer tools.</p>
            <div className="mt-2 flex flex-wrap gap-x-4">
              {featured.slice(0, 2).map(project => (
                <Link key={project.slug} href={`/projects/${project.slug}`}
                  onFocus={() => setHidePreview(false)}
                  onPointerEnter={() => setHidePreview(false)}
                  onKeyDown={event => { if (event.key === "Escape") setHidePreview(true); }}
                  className="group relative inline-flex min-h-11 items-center gap-1 text-sm text-[#bdd2ff] underline decoration-[#bdd2ff]/40 underline-offset-4 hover:text-white">
                  {project.title}<ArrowRight aria-hidden="true" className="size-3.5 -rotate-45" />
                  {project.animation && !hidePreview && (
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-0 z-10 hidden w-60 translate-y-3 overflow-hidden rounded-xl border border-white/20 bg-[#10141b] opacity-0 shadow-2xl motion-safe:transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block">
                      <span className="block aspect-video bg-cover" style={{ backgroundImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/projects/${project.animation.asset}.png)` }} />
                      <span className="block p-3 text-xs leading-relaxed text-white">{project.shortDescription}</span>
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
            className="mt-4 flex flex-wrap items-center gap-3"
          >
            <Link href="#selected-work" className="shine group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f2f3f6] px-5 text-sm font-semibold text-[#05090C] hover:bg-white">
              Explore My Work <ArrowDown className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-1" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#454c5b] bg-black/20 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-[#edb774] hover:text-[#f6d6ab]">
              <span className="size-1.5 rounded-full bg-[#edb774] transition-transform group-hover:scale-150" aria-hidden="true" />
              Get in touch
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <nav aria-label="Homepage sections" className="absolute inset-x-6 bottom-3 mx-auto flex max-w-[1312px] items-center gap-4 font-mono text-xs md:inset-x-12 lg:inset-x-16">
        <a className="py-4 text-[#ffd29c] hover:underline" href="#selected-work">Work</a>
        <span aria-hidden="true" className="h-px flex-1 bg-white/20">
          <motion.span className="block h-px origin-left bg-[#ffd29c]" style={{ scaleX: reduce ? 1 : progress }} />
        </span>
        <a className="py-4 hover:underline" href="#inside-projects">Demos</a>
        <a className="py-4 hover:underline" href="#home-terminal">Terminal</a>
      </nav>
    </section>
  );
}
