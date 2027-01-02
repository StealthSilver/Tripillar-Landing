import { softwareList } from "@/lib/site";
import { Reveal } from "./Motion";
import { ServiceCard } from "./ServiceCard";
import { SoftwareDemo } from "./SoftwareDemo";
import { Line } from "./Threads";

export function Software() {
  const [custom, ...rest] = softwareList;
  return (
    <section id="software" className="wrap pb-16 pt-10 lg:px-17.5 lg:pb-20 lg:pt-14" aria-labelledby="software-title">
      <Line className="mb-9 h-16 lg:mb-12 lg:h-20" />
      <Reveal className="text-center">
        <h2 id="software-title" className="statement">
          We build <strong>software too</strong>
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-balance text-lg leading-relaxed text-ink/75">
          The same company that trains developers also designs and builds software for businesses.
        </p>
      </Reveal>
      {/* One tall tile with a product window, and an object in each of the two beside it. */}
      <ul className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:grid-rows-[25rem_25rem] lg:gap-4">
        <Reveal as="li" className="sm:max-lg:col-span-2 lg:col-span-7 lg:row-span-2">
          <ServiceCard service={custom}>
            <SoftwareDemo color={custom.color} />
          </ServiceCard>
        </Reveal>
        {rest.map((service, i) => (
          <Reveal as="li" key={service.href} i={i + 1} className="lg:col-span-5">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
