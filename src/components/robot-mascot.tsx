"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export type RobotMood = "idle" | "wave" | "think" | "happy";

/**
 * Original hover-bot mascot drawn in SVG. Eyes track the pointer and blink,
 * the antenna pulses, the thruster flickers, and the pose changes with `mood`.
 */
export function RobotMascot({
  mood = "idle",
  className,
  label = "Hovering robot mascot",
}: {
  mood?: RobotMood;
  className?: string;
  label?: string;
}) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const [blink, setBlink] = useState(false);

  // Eye tracking
  const ex = useMotionValue(0);
  const ey = useMotionValue(0);
  const eyeX = useSpring(ex, { stiffness: 220, damping: 18 });
  const eyeY = useSpring(ey, { stiffness: 220, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    function onMove(e: PointerEvent) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.35);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400);
      ex.set((dx / d) * 7 * k);
      ey.set((dy / d) * 5 * k);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, ex, ey]);

  useEffect(() => {
    if (mood === "think") { ex.set(6); ey.set(-4); }
  }, [mood, ex, ey]);

  // Blink at irregular intervals
  useEffect(() => {
    if (reduce) return;
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 130);
        loop();
      }, 2200 + Math.random() * 3200);
    };
    loop();
    return () => window.clearTimeout(t);
  }, [reduce]);

  const happy = mood === "happy";
  const eyeColor = happy ? "#ffd59a" : "#8fd3ff";
  const g = (n: string) => `${uid}-${n}`;

  return (
    <svg ref={ref} viewBox="0 0 200 250" role="img" aria-label={label} className={cn("overflow-visible", className)}>
      <defs>
        <linearGradient id={g("shell")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7fa" />
          <stop offset="1" stopColor="#aeb9c6" />
        </linearGradient>
        <linearGradient id={g("visor")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a2430" />
          <stop offset="1" stopColor="#05090c" />
        </linearGradient>
        <radialGradient id={g("glow")}>
          <stop offset="0" stopColor={eyeColor} stopOpacity=".9" />
          <stop offset="1" stopColor={eyeColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("flame")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4e4" />
          <stop offset=".4" stopColor="#edb774" />
          <stop offset="1" stopColor="#edb774" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ground shadow breathes with the hover */}
      <motion.ellipse
        cx="100" cy="238" rx="46" ry="7" fill="#000" opacity=".45"
        animate={reduce ? undefined : { rx: [46, 38, 46], opacity: [0.45, 0.28, 0.45] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.g
        animate={reduce ? undefined : { y: happy ? [0, -16, 0] : [0, -8, 0] }}
        transition={{ duration: happy ? 0.6 : 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Thruster */}
        <motion.path
          d="M88 208 Q100 248 112 208 Z"
          fill={`url(#${g("flame")})`}
          style={{ transformOrigin: "100px 208px" }}
          animate={reduce ? undefined : { scaleY: [1, 0.7, 1.15, 0.85, 1], opacity: [0.9, 0.7, 1, 0.8, 0.9] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        <rect x="86" y="196" width="28" height="14" rx="5" fill="#38424e" />

        {/* Left arm (static) */}
        <motion.g style={{ transformOrigin: "62px 148px" }} animate={{ rotate: happy ? 38 : -12 }} transition={{ type: "spring", stiffness: 160, damping: 12 }}>
          <rect x="34" y="144" width="30" height="14" rx="7" fill={`url(#${g("shell")})`} />
          <circle cx="34" cy="151" r="8" fill="#38424e" />
        </motion.g>

        {/* Right arm: waves */}
        <motion.g
          style={{ transformOrigin: "138px 148px" }}
          animate={
            mood === "wave" && !reduce ? { rotate: [-65, -100, -65, -100, -65] }
              : happy ? { rotate: -38 }
              : mood === "think" ? { rotate: -125 }
              : { rotate: 12 }
          }
          transition={mood === "wave" ? { duration: 1.4, repeat: Infinity, repeatDelay: 0.6 } : { type: "spring", stiffness: 160, damping: 12 }}
        >
          <rect x="136" y="144" width="30" height="14" rx="7" fill={`url(#${g("shell")})`} />
          <circle cx="166" cy="151" r="8" fill="#38424e" />
        </motion.g>

        {/* Body */}
        <rect x="60" y="134" width="80" height="66" rx="22" fill={`url(#${g("shell")})`} />
        <rect x="76" y="150" width="48" height="30" rx="8" fill="#0b1118" />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.rect
            key={i}
            x={82 + i * 8} width="5" rx="1.5" fill="#82aaff"
            initial={{ y: 166, height: 8 }}
            animate={reduce ? undefined : { y: [168, 156, 164, 158, 168], height: [6, 18, 10, 16, 6] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
          />
        ))}
        <rect x="92" y="124" width="16" height="14" rx="4" fill="#38424e" />

        {/* Head tilts a little when thinking */}
        <motion.g style={{ transformOrigin: "100px 120px" }} animate={{ rotate: mood === "think" ? -8 : 0 }} transition={{ type: "spring", stiffness: 120, damping: 12 }}>
          {/* Antenna */}
          <rect x="98" y="16" width="4" height="26" rx="2" fill="#6c7886" />
          <motion.circle
            cx="100" cy="14" r="7" fill="#edb774"
            animate={reduce ? undefined : { opacity: [1, 0.45, 1] }}
            transition={{ duration: mood === "think" ? 0.5 : 1.8, repeat: Infinity }}
          />
          <circle cx="100" cy="14" r="14" fill="#edb774" opacity=".18" />

          {/* Ear pods */}
          <circle cx="40" cy="82" r="13" fill="#38424e" />
          <circle cx="40" cy="82" r="5" fill="#82aaff" />
          <circle cx="160" cy="82" r="13" fill="#38424e" />
          <circle cx="160" cy="82" r="5" fill="#82aaff" />

          {/* Head shell + visor */}
          <rect x="42" y="38" width="116" height="88" rx="36" fill={`url(#${g("shell")})`} />
          <rect x="54" y="54" width="92" height="56" rx="24" fill={`url(#${g("visor")})`} />
          <path d="M66 62 Q90 56 112 60" stroke="#fff" strokeOpacity=".18" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Eyes */}
          <motion.g style={{ x: eyeX, y: eyeY }}>
            <ellipse cx="100" cy="84" rx="40" ry="20" fill={`url(#${g("glow")})`} opacity=".35" />
            {happy ? (
              <g stroke={eyeColor} strokeWidth="5" strokeLinecap="round" fill="none">
                <path d="M72 88 Q80 76 88 88" />
                <path d="M112 88 Q120 76 128 88" />
              </g>
            ) : (
              <g fill={eyeColor}>
                <motion.rect x="72" y="72" width="16" height="22" rx="8" style={{ transformOrigin: "80px 83px" }} animate={{ scaleY: blink ? 0.1 : 1 }} transition={{ duration: 0.08 }} />
                <motion.rect x="112" y="72" width="16" height="22" rx="8" style={{ transformOrigin: "120px 83px" }} animate={{ scaleY: blink ? 0.1 : 1 }} transition={{ duration: 0.08 }} />
              </g>
            )}
          </motion.g>
          {/* Mouth */}
          <path d={happy ? "M90 100 Q100 108 110 100" : "M93 101 Q100 104 107 101"} stroke={happy ? "#ffd59a" : "#4b5a6a"} strokeWidth="3" strokeLinecap="round" fill="none" />
        </motion.g>

        {/* Thinking dots */}
        {mood === "think" && !reduce && (
          <g fill="#b6ceff">
            {[0, 1, 2].map((i) => (
              <motion.circle key={i} cx={168 + i * 12} cy={30 - i * 6} r={3 + i}
                animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
            ))}
          </g>
        )}
      </motion.g>
    </svg>
  );
}
