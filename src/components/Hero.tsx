import Link from "next/link";
import { CollegeTicker } from "./CollegeTicker";
import { HeroTower } from "./HeroTower";
import { ArrowRight } from "./icons";

/** Fills one screen. Text and tower sit side by side, or stacked on small screens, with the ticker along the bottom. */
export function Hero() {
  return (
    <section className="sky relative isolate flex min-h-svh flex-col overflow-hidden pt-14">
      {/* The side lines and crosses start under the navbar. */}
      <div aria-hidden className="wrap absolute inset-x-0 bottom-0 top-14 -z-10">
        <div className="hero-grid size-full" />
      </div>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col lg:grid lg:grid-cols-[1.12fr_1fr] lg:content-center lg:px-20 lg:pb-[3svh]">
        <div className="relative z-10 flex flex-col items-center px-4 pt-[clamp(1.25rem,4.5svh,3.5rem)] text-center lg:items-start lg:self-start lg:pt-[4svh] lg:pl-10 lg:pr-0 lg:text-left">
          <Link
            href="/partners/industry"
            className="hero-in group flex items-center gap-2 rounded-full border border-ink/12 bg-white p-1 pr-3.5 text-left text-xs transition-colors hover:border-orange"
          >
            <span className="rounded-full bg-peach px-2.5 py-0.5 font-semibold text-ink">2025–26</span>
            <span>
              Placements and internships in <span className="underline decoration-ink/35 underline-offset-4 group-hover:decoration-ink">57 companies</span>
            </span>
          </Link>
          <h1 className="hero-in mt-[clamp(0.875rem,2svh,1.25rem)] text-[min(0.4rem+8.4vw,3rem)] font-[350] leading-none tracking-[-0.04em] [--i:1] sm:text-[clamp(2.75rem,min(4.7vw,7.6svh),5.25rem)] lg:mt-[3.5svh] lg:whitespace-nowrap lg:text-[min(4.6vw,11svh,4.5rem)]">
            <span className="text-ink/65">From the classroom</span> <br />
            to the first job.
          </h1>
          <p className="hero-in mt-[clamp(0.75rem,1.8svh,1.125rem)] max-w-[60ch] text-balance text-[0.9375rem] leading-normal text-ink/75 [--i:2] sm:text-lg sm:leading-normal lg:mt-[3.5svh] lg:max-w-[42ch] lg:leading-relaxed">
            We work with colleges to give students technical training, internships and placement drives, so they graduate ready to work.
          </p>
          <div className="hero-in mt-[clamp(1rem,2.6svh,1.75rem)] [--i:3] lg:mt-[5svh]">
            <Link href="/contact" className="btn btn-ink group gap-2.5">
              Partner with us
              <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>

        <HeroTower />
      </div>
      <CollegeTicker />
    </section>
  );
}
