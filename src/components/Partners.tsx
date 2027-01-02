import Image from "next/image";
import { about, collegeLogos, companies, partnerColors } from "@/lib/site";
import { Cube } from "./Block";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Motion";
import { Line, Pill } from "./Threads";

export function CollegeLogos() {
  return (
    <ul className="mt-9 flex w-full flex-wrap justify-center gap-(--gap) [--gap:0.625rem] [--cols:2] sm:[--gap:0.75rem] md:[--cols:3] lg:mt-11 lg:[--cols:4]">
      {collegeLogos.map(({ name, src, width, height }, i) => (
        <Reveal as="li" key={src} i={i % 4} className="grid h-20 w-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols)-0.01px)] place-items-center rounded-xl border border-ink/8 bg-white px-4 sm:h-30 sm:px-7">
          <Image src={src} alt={name} width={width} height={height} unoptimized className="max-h-11 sm:max-h-13 w-auto max-w-full object-contain" />
        </Reveal>
      ))}
    </ul>
  );
}

/** A card at the end of the centre line, labelled by the pill on its top edge, like the steps above it. */
export function Panel({
  name,
  color,
  value,
  text,
  href,
  link,
  children,
}: {
  name: string;
  color: string;
  /** A large number the text carries on from. */
  value?: number;
  text: string;
  href?: string;
  link?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      style={{ "--c": color } as React.CSSProperties}
      className="step relative flex flex-col items-center rounded-3xl border px-4 pb-10 pt-14 sm:px-8 lg:px-10 lg:pb-14 lg:pt-16"
    >
      <Pill as="h3" name={name} color={color} />
      <p className="max-w-[24ch] text-balance text-center text-[1.4375rem] sm:text-[1.625rem] font-[350] leading-tight tracking-[-0.035em] sm:max-w-[30ch] lg:text-[2rem]">
        {value && <span className="mb-3 block text-[5rem] font-medium leading-none tracking-[-0.06em] text-(--c) sm:text-[6.5rem] lg:text-[8rem]">{value}</span>}{" "}
        {text}
      </p>
      {children}
      {href && (
        <ButtonLink href={href} className="mt-9 lg:mt-11">
          {link}
        </ButtonLink>
      )}
    </Reveal>
  );
}

export function Partners() {
  return (
    <section id="partners" className="wrap lg:px-17.5 pb-10 pt-14 lg:pb-14 lg:pt-16" aria-labelledby="partners-title">
      <Line className="h-20 lg:h-28" />
      <Reveal className="mt-10 lg:mt-14">
        <h2 id="partners-title" className="statement text-center">
          The colleges and <strong>companies we work with</strong>
        </h2>
      </Reveal>
      <Line className="mt-10 h-20 lg:mt-14 lg:h-28" />

      <Panel
        name="College partners"
        color={partnerColors.college}
        text="20 colleges in 8 cities train their students with us"
        href="/partners/college"
        link="Partner as a college"
      >
        <CollegeLogos />
      </Panel>

      <Line className="h-16 lg:h-24" />

      <Panel
        name="Industry partners"
        color={partnerColors.industry}
        value={companies}
        text="companies offer our students jobs and internships"
        href="/partners/industry"
        link="Partner as a company"
      >
        {/* One cube for each company, which stay unnamed. */}
        <div aria-hidden className="mt-9 flex max-w-[17.5rem] flex-wrap justify-center gap-1.5 sm:max-w-[30rem] sm:gap-2 lg:mt-11 lg:max-w-[56rem] lg:gap-2.5">
          {Array.from({ length: companies }, (_, i) => (
            <Cube key={i} color={about.subjects[(i * 7 + Math.floor(i / 19) * 5) % about.subjects.length].color} className="size-5.5 sm:size-7 lg:size-9" />
          ))}
        </div>
      </Panel>
    </section>
  );
}
