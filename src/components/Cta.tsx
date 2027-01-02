import type { Heading } from "@/lib/pages";
import { ButtonLink } from "./ButtonLink";
import { Monument } from "./Monument";
import { Reveal } from "./Motion";

/** Closes every page: the hero's sky the other way up, from white down to the cream of the footer. */
export function Cta({
  title = ["Bring Tripillar", "to your campus"],
  text = "Tell us about your students and what you want for them. We will suggest a program that fits.",
}: {
  title?: Heading;
  text?: string;
}) {
  return (
    <section className="cta-sky relative isolate overflow-hidden" aria-labelledby="cta-title">
      <div aria-hidden className="wrap absolute inset-0 -z-10">
        <div className="hero-grid hero-grid-low size-full" />
      </div>
      <div className="wrap flex flex-col items-center pt-[clamp(5rem,3.5rem+5vw,8rem)] text-center">
        <Reveal className="flex flex-col items-center">
          <h2 id="cta-title" className="statement statement-lg">
            {title[0]} <strong>{title[1]}</strong>
          </h2>
          <p className="mt-6 max-w-[46ch] text-balance text-lg leading-relaxed text-ink/75">{text}</p>
          <ButtonLink href="/contact" className="mt-9">
            Contact us
          </ButtonLink>
        </Reveal>
        <Monument className="mt-8 h-[23rem] w-full sm:h-[32rem] lg:mt-9 lg:h-[38rem]" />
      </div>
    </section>
  );
}
