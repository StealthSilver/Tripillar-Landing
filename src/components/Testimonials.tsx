import { testimonials } from "@/lib/site";

export function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <section aria-labelledby="testimonials-title" className="bg-marigold py-20 lg:py-32">
      <div className="wrap">
        <h2 id="testimonials-title" className="text-2xl tracking-tight">
          What learners say
        </h2>
        <figure className="mt-8">
          <blockquote className="max-w-[30ch] text-[clamp(1.9rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.025em]">
            <p>&ldquo;{lead.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-6 text-xl font-semibold">{lead.name}</figcaption>
        </figure>
        <div className="mt-16 grid gap-10 border-t border-ink/30 pt-8 md:grid-cols-3 lg:mt-24 lg:gap-14">
          {rest.map((t) => (
            <figure key={t.name} className="flex flex-col gap-4">
              <blockquote className="text-xl leading-snug">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="font-semibold">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
