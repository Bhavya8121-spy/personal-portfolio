"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function ProjectFilm({ name }: { name: "signal" | "orbit" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const base = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/${name}`;

  useEffect(() => {
    const video = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let enabled = !reduced.matches;
    function sync() {
      if (!visible || document.hidden || !enabled) {
        video.pause();
        return;
      }
      void video.play().catch(() => {});
    }
    function preference() {
      enabled = !reduced.matches;
      sync();
    }
    function toggle() {
      enabled = video.paused;
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    const button = buttonRef.current;
    button?.addEventListener("click", toggle);
    reduced.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      button?.removeEventListener("click", toggle);
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <div className={`relative mx-auto aspect-video w-full ${name === "orbit" ? "max-w-lg" : "max-w-sm"}`}>
      <video
        ref={ref}
        muted loop playsInline preload="none" aria-hidden="true"
        src={`${base}.mp4`} poster={`${base}.png`}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        className="size-full [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_74%)]"
      />
      {!failed && (
        <button
          ref={buttonRef}
          type="button"
          aria-label={playing ? "Pause animation" : "Play animation"}
          className="absolute right-0 bottom-0 grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-white/10 hover:text-white focus-visible:outline-accent"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  );
}
