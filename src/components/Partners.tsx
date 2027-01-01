import Image from "next/image";
import Link from "next/link";
import { about, collegeLogos, colleges, industryPartners, partnerColors } from "@/lib/site";
import { Cube } from "./Block";
import { ArrowRight } from "./icons";
import { Line, Pill } from "./Threads";

export function CollegeList() {
  return (
    <ul className="grid gap-x-10 border-b border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
      {colleges.map((name) => (
        <li key={name} className="flex items-center border-t border-ink/15 py-3.5 font-medium leading-snug sm:py-5 sm:text-lg lg:min-h-22">
          {name}
        </li>
      ))}
    </ul>
  );
}

/** A card at the end of the centre line, labelled by the pill on its top edge, like the steps above it. */
function Panel({ name, color, text, href, link, children }: { name: string; color: string; text: string; href: string; link: string; children: React.ReactNode }) {
  return (
    <div
      style={{ "--c": color } as React.CSSProperties}
      className="step relative flex flex-col items-center rounded-2xl border px-4 pb-10 pt-14 sm:px-8 lg:px-10 lg:pb-14 lg:pt-16"
    >
      <Pill as="h3" name={name} color={color} />
      <p className="max-w-[24ch] text-balance text-center text-[1.625rem] font-[350] leading-tight tracking-[-0.035em] sm:max-w-[30ch] lg:text-[2rem]">
        {text}
      </p>
      {children}
      <Link href={href} className="btn btn-ink group mt-9 gap-2.5 lg:mt-11">
        {link}
        <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
      </Link>
    </div>
  );
}

export function Partners() {
  return (
    <section id="partners" className="wrap pb-10 pt-14 lg:pb-14 lg:pt-16" aria-labelledby="partners-title">
      <Line className="h-20 lg:h-28" />
      <h2 id="partners-title" className="statement mt-10 text-center lg:mt-14">
        The colleges and <strong>companies we work with</strong>
      </h2>
      <Line className="mt-10 h-20 lg:mt-14 lg:h-28" />

      <Panel
        name="College partners"
        color={partnerColors.college}
        text="20 colleges in 8 cities train their students with us"
        href="/partners/college"
        link="Partner as a college"
      >
        <ul className="mt-9 grid w-full grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:mt-11 lg:grid-cols-4">
          {collegeLogos.map(({ name, src, width, height }) => (
            <li key={src} className="grid h-24 place-items-center rounded-xl border border-ink/8 bg-white px-4 sm:h-30 sm:px-7">
              <Image src={src} alt={name} width={width} height={height} unoptimized className="max-h-13 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </Panel>

      <Line className="h-16 lg:h-24" />

      <Panel
        name="Industry partners"
        color={partnerColors.industry}
        text="57 companies offer our students jobs and internships"
        href="/partners/industry"
        link="Partner as a company"
      >
        <ul className="mt-9 flex max-w-4xl flex-wrap justify-center gap-2.5 sm:gap-3.5 lg:mt-11">
          {industryPartners.map((name, i) => {
            const { color } = about.subjects[i % about.subjects.length];
            return (
              <li
                key={name}
                style={{ "--c": color } as React.CSSProperties}
                className="subject flex items-center gap-2.5 whitespace-nowrap rounded-full border py-2.5 pl-3 pr-5 font-medium sm:py-3 sm:pl-4 sm:pr-6 sm:text-lg"
              >
                <Cube color={color} className="size-6" />
                {name}
              </li>
            );
          })}
        </ul>
      </Panel>
    </section>
  );
}
