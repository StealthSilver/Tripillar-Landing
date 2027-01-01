import { trainingList } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";
import { Line, Split } from "./Threads";

export function Training() {
  return (
    <section id="training" className="wrap pb-20 pt-16 lg:px-17.5 lg:pb-28 lg:pt-20" aria-labelledby="training-title">
      <div className="text-center">
        <h2 id="training-title" className="statement">
          Training for <strong>every side of hiring</strong>
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-balance text-lg leading-relaxed text-ink/75">
          Colleges, companies, professionals and job seekers each get a program of their own.
        </p>
      </div>
      <Line className="mt-10 h-20 sm:max-lg:hidden lg:mt-12 lg:h-16" />
      <Split columns={4} />
      <ul className="grid gap-y-12 sm:max-lg:mt-16 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-0">
        {trainingList.map((program) => (
          <li key={program.href} className="lg:px-2.5">
            <ServiceCard service={program} compact />
          </li>
        ))}
      </ul>
    </section>
  );
}
