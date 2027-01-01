import { trainingList } from "@/lib/site";
import { Reveal } from "./Motion";
import { ServiceCard } from "./ServiceCard";
import { Line } from "./Threads";

export function Training() {
  return (
    <section id="training" className="wrap pb-16 pt-10 lg:px-17.5 lg:pb-20 lg:pt-14" aria-labelledby="training-title">
      <Line className="mb-9 h-16 lg:mb-12 lg:h-20" />
      <Reveal className="text-center">
        <h2 id="training-title" className="statement">
          Training for <strong>every side of hiring</strong>
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-balance text-lg leading-relaxed text-ink/75">
          Colleges, companies, professionals and job seekers each get a program of their own.
        </p>
      </Reveal>
      {/* Wide and narrow tiles swap sides from one row to the next. */}
      <ul className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:auto-rows-[26rem] lg:grid-cols-12 lg:gap-4">
        {trainingList.map((program, i) => {
          const wide = i % 3 === 0;
          return (
            <Reveal as="li" key={program.href} i={i % 2} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
              <ServiceCard service={program} wide={wide} />
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
