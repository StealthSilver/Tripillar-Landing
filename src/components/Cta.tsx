import { ButtonLink } from "./ButtonLink";
import { Monument } from "./Monument";

/** Closes every page: the hero's sky the other way up, from white down to the cream of the footer. */
export function Cta({
  title,
  text = "Tell us about your students and what you want for them. We will suggest a program that fits.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-sky relative isolate overflow-hidden" aria-labelledby="cta-title">
      <div aria-hidden className="wrap absolute inset-0 -z-10">
        <div className="hero-grid hero-grid-low size-full" />
      </div>
      <div className="wrap flex flex-col items-center pt-[clamp(5rem,3.5rem+5vw,8rem)] text-center">
        <h2 id="cta-title" className="statement statement-lg">
          {title ? (
            <strong>{title}</strong>
          ) : (
            <>
              Bring Tripillar <strong>to your campus</strong>
            </>
          )}
        </h2>
        <p className="mt-6 max-w-[46ch] text-balance text-lg leading-relaxed text-ink/75">{text}</p>
        <ButtonLink href="/contact" className="mt-9">
          Contact us
        </ButtonLink>
        <Monument className="mt-8 h-[23rem] w-full sm:h-[32rem] lg:mt-9 lg:h-[38rem]" />
      </div>
    </section>
  );
}
