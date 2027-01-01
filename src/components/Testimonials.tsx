import { testimonials } from "@/lib/site";
import { Line, Pill, Split } from "./Threads";

function Quote({ name, color, quote, lead = false }: (typeof testimonials)[number] & { lead?: boolean }) {
  return (
    <figure
      style={{ "--c": color } as React.CSSProperties}
      className={`step relative flex h-full flex-col items-center rounded-2xl border px-6 text-center ${lead ? "pb-12 pt-14 lg:px-16 lg:pb-16 lg:pt-18" : "pb-10 pt-12 lg:px-8"}`}
    >
      <Pill as="figcaption" name={name} color={color} />
      <blockquote
        className={`my-auto text-balance ${
          lead
            ? "max-w-[38ch] text-2xl font-[350] leading-snug tracking-[-0.03em] sm:text-[1.75rem] lg:text-[2.25rem] lg:leading-[1.25]"
            : "max-w-[36ch] text-lg leading-relaxed text-ink/80"
        }`}
      >
        “{quote}”
      </blockquote>
    </figure>
  );
}

export function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <section className="wrap pb-16 pt-16 lg:px-20 lg:pb-20 lg:pt-20" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="statement text-center">
        What our <strong>students say</strong>
      </h2>
      <Line className="mt-10 h-20 lg:mt-12 lg:h-24" />
      <Quote {...lead} lead />
      <Split columns={3} />
      <ul className="lg:-mx-2.5 lg:grid lg:grid-cols-3">
        {rest.map((item) => (
          <li key={item.name} className="flex flex-col lg:px-2.5">
            <Line className="h-14 shrink-0 lg:hidden" />
            <Quote {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
