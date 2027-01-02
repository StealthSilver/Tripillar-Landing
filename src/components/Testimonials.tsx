import { testimonials } from "@/lib/site";
import { Art } from "./Art";
import { Cube } from "./Block";
import { Reveal } from "./Motion";
import { Line } from "./Threads";

function Quote({ name, color, quote, lead = false }: (typeof testimonials)[number] & { lead?: boolean }) {
  return (
    <figure style={{ "--c": color } as React.CSSProperties} className={`tile flex h-full flex-col justify-between gap-8 p-6 ${lead ? "tile-lead sm:p-8 xl:p-12" : "lg:p-7"}`}>
      <blockquote
        className={lead ? "text-[1.3125rem] font-[350] leading-snug tracking-[-0.03em] sm:text-[1.75rem] xl:text-[2.25rem] xl:leading-[1.22]" : "text-lg leading-relaxed text-ink/85 md:max-lg:text-base"}
      >
        “{quote}”
      </blockquote>
      {lead && <Art name="hired" show="18rem" className="absolute -bottom-14 right-6 h-80 w-auto max-xl:hidden" />}
      <figcaption className="relative flex items-center gap-2.5 font-medium">
        <Cube color={color} className={lead ? "size-7" : "size-5"} />
        {name}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <section className="wrap pb-16 pt-10 lg:px-17.5 lg:pb-20 lg:pt-14" aria-labelledby="testimonials-title">
      <Line className="mb-9 h-16 lg:mb-12 lg:h-20" />
      <Reveal>
        <h2 id="testimonials-title" className="statement text-center">
          What our <strong>students say</strong>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-3.5 lg:mt-16 lg:grid-cols-12 lg:gap-4">
        <Reveal className="lg:col-span-7">
          <Quote {...lead} lead />
        </Reveal>
        <ul className="grid gap-3.5 md:max-lg:grid-cols-3 lg:col-span-5 lg:gap-4">
          {rest.map((item, i) => (
            <Reveal as="li" key={item.name} i={i + 1}>
              <Quote {...item} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
