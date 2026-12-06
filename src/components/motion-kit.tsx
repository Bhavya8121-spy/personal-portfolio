"use client";

import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ElementType, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** Thin bar pinned under the nav that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#82aaff] via-[#b6ceff] to-[#edb774]"
    />
  );
}

/**
 * Splits text into words (or letters) that rise out of a mask one after another.
 * The full string stays available to screen readers through aria-label.
 */
export function SplitReveal({
  text,
  as: Tag = "span",
  by = "word",
  delay = 0,
  stagger = 0.06,
  className,
  inView = false,
  id,
}: {
  id?: string;
  text: string;
  as?: ElementType;
  by?: "word" | "letter";
  delay?: number;
  stagger?: number;
  className?: string;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const play = inView ? seen : true;
  // Group letters by word so a line can only break between words, never mid-word.
  const words = text.split(" ");
  let index = 0;
  const piece = (content: string, key: string | number) => {
    const i = index++;
    return (
      <span key={key} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
        <motion.span
          className="inline-block will-change-transform"
          initial={reduce ? false : { y: "110%", opacity: 0, filter: "blur(6px)" }}
          animate={play ? { y: "0%", opacity: 1, filter: "blur(0px)" } : undefined}
          transition={{ duration: 0.8, ease, delay: delay + i * stagger }}
        >
          {content}
        </motion.span>
      </span>
    );
  };

  return (
    <Tag ref={ref} id={id} aria-label={text} className={className}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {by === "word" ? piece(word, 0) : Array.from(word).map((ch, c) => piece(ch, c))}
          </span>
          {w < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Cycles through words with a vertical slot-machine swap. */
export function RotatingWords({ words, interval = 2600, className }: { words: string[]; interval?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className={cn("relative inline-grid overflow-hidden align-bottom", className)}>
      {/* Invisible copies reserve the width of the longest word so the line never jumps. */}
      {words.map((w) => (
        <span key={w} aria-hidden="true" className="invisible col-start-1 row-start-1">{w}</span>
      ))}
      <motion.span
        key={words[index]}
        className="col-start-1 row-start-1"
        initial={reduce ? false : { y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.55, ease }}
      >
        {words[index]}
      </motion.span>
    </span>
  );
}

/** Card whose border and surface light up under the pointer, with a gentle 3D tilt. */
export function SpotlightCard({
  children,
  className,
  tilt = 5,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
  as?: ElementType;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  function move(e: PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (!reduce && e.pointerType === "mouse") {
      el.style.setProperty("--rx", `${(0.5 - y) * tilt}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * tilt}deg`);
    }
  }
  function leave() {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={cn("spotlight-card", className)}>
      {children}
    </Tag>
  );
}

/** Endless horizontal ticker. Pauses on hover. */
export function Marquee({ items, reverse = false, className }: { items: string[]; reverse?: boolean; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10">
          <span>{item}</span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#82aaff]/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee", reverse && "marquee-reverse", className)}>
      {row(false)}
      {row(true)}
    </div>
  );
}

function LitWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="inline">{word} </motion.span>;
}

/** Paragraph that lights up word by word as it scrolls through the viewport. */
export function ScrollLitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <LitWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

/** Number that counts up the first time it is seen. */
export function CountUp({ to, decimals = 0, duration = 1.4, className }: { to: number; decimals?: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!seen || reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      setValue(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, reduce, to, duration]);

  return <span ref={ref} className={cn("tabular-nums", className)}>{value.toFixed(decimals)}</span>;
}

/** Vertical rule that draws itself down as its section scrolls past. */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} aria-hidden="true" className={cn("absolute w-px bg-[var(--border)]", className)}>
      <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-[#82aaff] to-[#edb774]" />
    </div>
  );
}

/**
 * Reveals children with a clip-path wipe once in view. Visibility is measured on an
 * unclipped wrapper: a fully clipped element can read as never intersecting.
 */
export function WipeReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={className}>
      <motion.div
        className="flex w-full [&>*]:flex-1"
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0 round 1rem)", opacity: 0.4 }}
        animate={seen ? { clipPath: "inset(0 0% 0 0 round 1rem)", opacity: 1 } : undefined}
        transition={{ duration: 1, ease, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Hide the element while scrolling down, show it again on the way up. */
export function useHideOnScroll(threshold = 120) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > threshold && y > prev + 2 ? true : y < prev - 2 ? false : hidden);
  });
  return hidden;
}
