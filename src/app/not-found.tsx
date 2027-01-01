import type { Metadata } from "next";
import Link from "next/link";
import { HeroTower } from "@/components/HeroTower";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

/** The hero again, with 404 on its three pillars. */
export default function NotFound() {
  return (
    <main className="sky relative isolate flex min-h-svh flex-col overflow-hidden pt-14 [--sky-end:var(--color-cream)]">
      <div aria-hidden className="wrap absolute inset-x-0 bottom-0 top-14 -z-10">
        <div className="hero-grid size-full" />
      </div>
      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col lg:grid lg:grid-cols-[1.12fr_1fr] lg:content-center lg:items-center lg:px-20">
        <div className="flex flex-col items-center px-4 pt-12 text-center lg:items-start lg:pl-10 lg:pr-0 lg:pt-0 lg:text-left">
          <p className="hero-in rounded-full border border-ink/12 bg-white px-4 py-2 text-sm font-medium">Error 404</p>
          <h1 className="statement hero-title hero-in mt-6 [--i:1]">
            We can’t find <strong>that page</strong>
          </h1>
          <p className="hero-in mt-6 max-w-[42ch] text-balance text-lg leading-relaxed text-ink/75 [--i:2]">
            The address may have changed, or it was typed slightly wrong. The rest of the site is still here.
          </p>
          <div className="hero-in mt-9 flex flex-wrap justify-center gap-3 [--i:3]">
            <Link href="/" className="btn btn-ink group gap-2.5">
              Go to the home page
              <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact us
            </Link>
          </div>
        </div>
        <HeroTower digits="404" />
      </div>
    </main>
  );
}
