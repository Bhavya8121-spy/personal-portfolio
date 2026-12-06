"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { RotatingWords, SplitReveal } from "@/components/motion-kit";

const ease = [0.22, 1, 0.36, 1] as const;

// Waypoints traced over the glowing floor dots in rover-workbench.webp (1440 × 804 image space).
const ROUTE =
  "M742 272 L770 285 L805 300 L830 315 L830 335 L797 355 L762 378 L722 400 L683 425 L643 452 L680 475 L718 500 L757 523 L797 548 L838 571 L879 543 L921 515 L962 487";
const SENSOR = { x: 985, y: 432 };

export function PortfolioHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll parallax: the scene sinks and zooms, the copy lifts and fades.
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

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
        transition={{ duration: 1.8, ease }}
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

          {/* Planned route, marching toward the rover */}
          <path d={ROUTE} fill="none" stroke="#edb774" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" className="hero-route" />

          {/* A packet travelling the route */}
          {!reduce && (
            <g>
              <circle r="9" fill="#f6c98f" filter="url(#glow)">
                <animateMotion dur="5.5s" repeatCount="indefinite" path={ROUTE} />
              </circle>
              <circle r="3.5" fill="#fff4e4">
                <animateMotion dur="5.5s" repeatCount="indefinite" path={ROUTE} />
              </circle>
            </g>
          )}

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
            transition={{ duration: 0.7, ease, delay: 1.2 }}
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
            transition={{ delay: 1.5 }}
          >
            ROVER-01 · TRACKING
          </motion.text>
        </svg>
      </motion.div>
      </motion.div>
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30 md:via-black/40 md:to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05090C] to-transparent" />
      {/* Scan line */}
      <div aria-hidden="true" className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#82aaff]/[0.07] to-transparent">
        <div className="absolute inset-x-0 bottom-1/2 h-px bg-[#82aaff]/25" />
      </div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] items-center px-6 py-20 md:px-12 lg:px-16"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="mb-5 flex items-center gap-2.5 text-sm font-medium text-[#b7bdca]"
          >
            <span className="relative flex size-2">
              <span className="hero-ping absolute inset-0 rounded-full bg-emerald-400" />
              <span className="relative size-2 rounded-full bg-emerald-400" />
            </span>
            Computer Science at Vanderbilt University
          </motion.p>
          <SplitReveal
            as="h1"
            text={profile.name}
            by="letter"
            stagger={0.045}
            delay={0.35}
            className="font-display text-[clamp(3.8rem,8.5vw,8rem)] font-medium leading-[0.92] tracking-[-0.075em]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.95 }}
            className="mt-7 max-w-xl text-balance text-xl leading-snug tracking-tight text-[#e0e3eb] md:text-[1.7rem]"
          >
            I build{" "}
            <RotatingWords
              words={["AI systems.", "developer tools.", "agent guardrails.", "offline search."]}
              className="text-[#b6ceff]"
            />
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.1 }}
            className="mt-4 max-w-[38ch] leading-relaxed text-[#b7bdca]"
          >
            My projects span agent security, real-time observability, and offline document search.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/projects" className="shine group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f2f3f6] px-5 text-sm font-semibold text-[#05090C] hover:bg-white">
              Explore My Work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#454c5b] bg-black/20 px-5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-[#edb774] hover:text-[#f6d6ab]">
              <span className="size-1.5 rounded-full bg-[#edb774] transition-transform group-hover:scale-150" aria-hidden="true" />
              Get in touch
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <a href="#selected-work" aria-label="Scroll to selected projects" className="absolute bottom-6 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full text-[#b7bdca] hover:text-white lg:grid">
        <ArrowDown className="scroll-cue size-5" aria-hidden="true" />
      </a>
    </section>
  );
}
