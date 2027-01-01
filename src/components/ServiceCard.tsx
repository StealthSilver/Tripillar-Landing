import Link from "next/link";
import type { Service } from "@/lib/site";
import { ArrowRight } from "./icons";
import { Iso } from "./Iso";
import { Pill } from "./Threads";

/** A training or software page on the home page, in its own colour. */
export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  return (
    <Link
      href={service.href}
      style={{ "--c": service.color } as React.CSSProperties}
      className={`step step-link group relative flex h-full flex-col items-center rounded-2xl border px-6 pb-8 pt-14 text-center text-ink ${compact ? "xl:px-7" : "lg:px-8 lg:pb-10"}`}
    >
      <Pill name={service.label} color={service.color} />
      <Iso
        scene={service.scene}
        color={service.color}
        className={`w-full transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none ${compact ? "h-40" : "h-44 lg:h-56"}`}
      />
      <h3 className={`mt-9 text-balance font-[350] leading-tight tracking-[-0.035em] ${compact ? "text-[1.625rem]" : "text-[1.75rem] lg:text-[2rem]"}`}>
        {service.cardTitle}
      </h3>
      <p className="mb-7 mt-3 max-w-[34ch] text-balance leading-relaxed text-ink/75">{service.summary}</p>
      <span className="step-arrow mt-auto grid size-11 place-items-center rounded-full border">
        <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </span>
    </Link>
  );
}
