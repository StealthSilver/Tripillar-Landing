import { testimonials } from "@/lib/site";
import { Cube } from "./Block";
import { Reveal } from "./Motion";
import { Line } from "./Threads";

export function Testimonials() {
  return (
    <section className="wrap pb-16 pt-10 lg:px-17.5 lg:pb-20 lg:pt-14" aria-labelledby="testimonials-title">
      <Line className="mb-9 h-16 lg:mb-12 lg:h-20" />
      <Reveal>
        <h2 id="testimonials-title" className="statement text-center">
          What our <strong>students say</strong>
        </h2>
      </Reveal>
      <ul className="mx-auto mt-10 grid max-w-[64rem] gap-3.5 md:grid-cols-2 lg:mt-14 lg:gap-4">
        {testimonials.map(({ name, color, quote }, i) => (
          <Reveal as="li" key={name} i={i % 2}>
            <figure style={{ "--c": color } as React.CSSProperties} className="quote flex h-full flex-col justify-between gap-6 rounded-2xl border p-5 sm:p-6">
              <blockquote className="leading-relaxed text-ink/75">“{quote}”</blockquote>
              <figcaption className="flex items-center gap-2 text-[0.9375rem] font-medium">
                <Cube color={color} className="size-4.5" />
                {name}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
