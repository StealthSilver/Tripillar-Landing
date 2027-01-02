import Image from "next/image";
import { collegeEmblems } from "@/lib/site";

function Colleges({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 items-center ${copy ? "ticker-copy" : ""}`}>
      {collegeEmblems.map(({ name, rest, src, width, height }) => (
        <li key={src} className="flex shrink-0 items-center gap-3 px-5 sm:px-6">
          {/* Eager so none pop in as they scroll into view, but after everything that matters more. */}
          <Image src={src} alt="" width={width} height={height} loading="eager" fetchPriority="low" className="h-9 w-auto max-w-none sm:h-10" />
          <span className="whitespace-nowrap leading-tight">
            <span className="block text-[0.9375rem] font-semibold tracking-tight">{name}</span>{" "}
            <span className="block text-xs text-ink/75">{rest}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CollegeTicker() {
  return (
    <div className="wrap relative flex flex-col gap-3 pb-6 pt-2 md:flex-row md:items-center md:gap-8 lg:px-30">
      <p className="shrink-0 text-center text-[0.8125rem] leading-snug text-ink/75 md:w-36 md:text-left">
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
