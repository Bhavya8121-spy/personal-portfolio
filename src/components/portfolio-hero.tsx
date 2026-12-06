import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";

export function PortfolioHero() {
  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-[#05090C] text-[#f2f3f6]">
      <picture>
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/rover-workbench.webp`} width={1440} height={804} alt="Concept illustration of a wheeled rover navigating a laboratory maze" fetchPriority="high" className="pointer-events-none absolute inset-0 size-full object-cover object-[73%_center] md:object-center" />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30 md:via-black/40 md:to-transparent" />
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
            <a href="#rover-lab" className="inline-flex min-h-11 items-center rounded-full border border-[#454c5b] px-5 text-sm font-medium hover:border-[#b7bdca]">
              Try the rover lab
            </a>
          </div>
        </div>
      </div>
      <a href="#selected-work" aria-label="Scroll to selected projects" className="absolute bottom-6 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full text-[#b7bdca] hover:text-white lg:grid">
        <ArrowDown className="size-5" aria-hidden="true" />
      </a>
    </section>
  );
}
