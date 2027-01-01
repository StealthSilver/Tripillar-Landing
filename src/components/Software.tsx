import { softwareList } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";
import { Line, Split } from "./Threads";

export function Software() {
  return (
    <section id="software" className="wrap pb-16 pt-16 lg:px-17.5 lg:pb-20 lg:pt-20" aria-labelledby="software-title">
      <div className="text-center">
        <h2 id="software-title" className="statement">
          We build <strong>software too</strong>
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-balance text-lg leading-relaxed text-ink/75">
          The same company that trains developers also designs and builds software for businesses.
        </p>
      </div>
      <Line className="mt-10 h-20 lg:mt-12 lg:h-16" />
      <Split columns={3} />
      <ul className="grid gap-y-12 lg:grid-cols-3">
        {softwareList.map((service) => (
          <li key={service.href} className="lg:px-2.5">
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </section>
  );
}
