import { Monument } from "./Monument";

export function Hero() {
  return (
    <section className="hero relative isolate flex min-h-[max(100svh,46rem)] flex-col overflow-hidden">
      <Monument className="absolute inset-0 -z-10" />
      <div className="wrap pt-28 lg:pt-[clamp(8rem,19vh,12rem)]">
        <div className="hero-copy max-w-[35rem] lg:max-w-[min(38rem,46vw)]">
          <h1 className="text-[clamp(2.9rem,6.3vw,5.9rem)] leading-[0.94]">
            From the classroom to the first day at work
          </h1>
          <p className="mt-5 max-w-[30rem] text-xl leading-snug lg:mt-7 lg:text-2xl lg:leading-snug">
            Tripillar trains students and teams in the technologies companies hire for, then runs the campus drives that
            get students placed.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-9">
            <a href="#contact" className="btn btn-ink">
              Talk to us
            </a>
            <a href="#programs" className="link">
              Find a program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
