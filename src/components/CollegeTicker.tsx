import Image from "next/image";
import { collegeEmblems } from "@/lib/site";

function Colleges({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 items-center ${copy ? "ticker-copy" : ""}`}>
      {collegeEmblems.map(({ name, rest, src, width, height }) => (
        <li key={src} className="flex shrink-0 items-center gap-3.5 px-6 sm:px-7">
          {/* Eager so none pop in as they scroll into view, but after everything that matters more. */}
          <Image src={src} alt="" width={width} height={height} loading="eager" fetchPriority="low" className="h-10.5 w-auto max-w-none sm:h-12" />
          <span className="whitespace-nowrap leading-tight">
            <span className="block text-[1.0625rem] font-semibold tracking-tight">{name}</span>{" "}
            <span className="block text-[0.8125rem] text-ink/75">{rest}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CollegeTicker() {
  return (
    <div className="wrap relative flex flex-col gap-4 pb-9 pt-2 md:flex-row md:items-center md:gap-8 lg:px-30 lg:pb-12">
      <p className="shrink-0 text-center text-[0.9375rem] font-semibold leading-snug md:w-44 md:text-left">
        Trusted by 20 colleges across 4 states
      </p>
      <div className="ticker min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex w-max">
          <Colleges />
          <Colleges copy />
        </div>
      </div>
    </div>
  );
}
