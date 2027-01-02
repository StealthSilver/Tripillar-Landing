import Link from "next/link";
import type { Service } from "@/lib/site";
import { Art } from "./Art";
import { Cube } from "./Block";
import { ArrowRight } from "./icons";

/**
 * A training or software page as a tile, in its own colour. Its 3D object runs off the corner.
 * `wide` puts the words beside the object on large screens. `banner` is for a tile that
 * fills a whole row on tablets. `children` takes the object's place.
 */
export function ServiceCard({
  service,
  wide = false,
  banner = false,
  children,
}: {
  service: Service;
  wide?: boolean;
  banner?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Link href={service.href} style={{ "--c": service.color } as React.CSSProperties} className="tile tile-link group flex h-full flex-col text-ink">
      <span className="step-arrow absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border bg-white lg:right-6 lg:top-6">
        <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </span>
      <div className={`relative z-10 flex flex-col items-start p-6 lg:p-8 ${wide ? "lg:max-w-[25rem]" : ""}`}>
        <p className="flex min-h-11 items-center gap-2 pr-14 text-sm font-medium lg:-mt-2">
          <Cube color={service.color} className="size-5" />
          {service.label}
        </p>
        <h3 className="mt-3 text-balance text-[1.5rem] sm:text-[1.75rem] font-[350] leading-[1.08] tracking-[-0.035em] lg:text-[2.125rem]">{service.cardTitle}</h3>
        <p className="mt-3 max-w-[32ch] leading-relaxed text-ink/75">{service.summary}</p>
      </div>
      {children ?? (
        <div
          className={`pointer-events-none mt-auto flex justify-end transition-transform duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] group-hover:-translate-y-2 motion-reduce:transition-none ${
            wide ? "lg:absolute lg:-bottom-12 lg:-right-8 lg:w-[58%]" : ""
          } ${banner ? "sm:max-lg:-mt-32" : ""}`}
        >
          <Art
            name={service.scene}
            show="28rem"
            className={`-mb-8 -mr-4 w-auto ${wide ? "h-60 max-lg:-mt-4 lg:m-0 lg:h-auto lg:w-full" : "-mt-4 h-60 lg:-mb-10 lg:-mr-6 lg:-mt-10 lg:h-54 xl:-mb-12 xl:-mr-8 xl:-mt-20 xl:h-[19.5rem]"}`}
          />
        </div>
      )}
    </Link>
  );
}
