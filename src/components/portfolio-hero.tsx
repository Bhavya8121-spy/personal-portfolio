"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { profile } from "@/content/profile";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/filament-loop`;

export function PortfolioHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotion() {
      if (!player) return;
      if (preference.matches) {
        player.pause();
        player.removeAttribute("src");
        player.load();
      } else {
        player.src = media + ".mp4";
        void player.play().catch(() => {});
      }
    }
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) void player.play().catch(() => {});
    else player.pause();
  }

  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-[#05090C] text-[#f2f3f6]">
      <video
        ref={video}
        poster={media + ".jpg"}
        muted loop playsInline preload="none" aria-hidden="true"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="pointer-events-none absolute inset-0 size-full object-cover object-[74%_center] md:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10 md:via-black/20 md:to-transparent" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] items-center px-6 py-20 md:px-12 lg:px-16">
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-medium text-[#b7bdca]">Computer Science at Vanderbilt University</p>
          <h1 id="home-title" className="font-display text-[clamp(3.8rem,8.5vw,8rem)] font-medium leading-[0.92] tracking-[-0.075em]">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-lg text-balance text-xl leading-snug tracking-tight text-[#e0e3eb] md:text-[1.7rem]">
            I build AI systems and developer tools.
          </p>
          <p className="mt-4 max-w-[38ch] leading-relaxed text-[#b7bdca]">
            My projects span agent security, real-time observability, and offline document search.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f2f3f6] px-5 text-sm font-semibold text-[#05090C] hover:bg-white">
              Explore My Work <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full border border-[#454c5b] px-5 text-sm font-medium hover:border-[#b7bdca]">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
      <button type="button" onClick={togglePlayback}
        aria-label={playing ? "Pause background animation" : "Play background animation"}
        className="absolute bottom-6 right-6 grid size-11 place-items-center rounded-full border border-white/30 bg-black/60 hover:border-white motion-reduce:hidden">
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <a href="#home-terminal" aria-label="Scroll to the interactive terminal" className="absolute bottom-6 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full text-[#b7bdca] hover:text-white lg:grid">
        <ArrowDown className="size-5" aria-hidden="true" />
      </a>
    </section>
  );
}
