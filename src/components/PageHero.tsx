import type { Heading } from "@/lib/pages";
import type { Scene } from "@/lib/site";
import { Cube } from "./Block";
import { Leave } from "./Motion";
import { Object3D } from "./Object3D";

/** The top of every inner page: the home page's hero, with the page's own colour in the glow and the 3D object. */
export function PageHero({
  label,
  color,
  title,
  lead,
  scene,
  children,
}: {
  label: string;
  color: string;
  title: Heading;
  lead: string;
  scene: Scene;
  children: React.ReactNode;
}) {
  return (
    <section className="sky relative isolate overflow-hidden pt-14" style={{ "--glow": color, "--c": color } as React.CSSProperties}>
      <div aria-hidden className="wrap absolute inset-x-0 bottom-0 top-14 -z-10">
        <div className="hero-grid size-full" />
      </div>
      <div className="mx-auto grid w-full max-w-[90rem] items-center gap-y-4 px-4 pb-6 pt-12 sm:px-8 lg:min-h-[min(44rem,calc(100svh-3.5rem))] lg:grid-cols-[1.15fr_1fr] lg:gap-x-4 lg:px-20 lg:py-10">
        <Leave className="flex flex-col items-center text-center lg:items-start lg:pl-10 lg:text-left">
          <p className="subject hero-in flex items-center gap-2 rounded-full border py-1.5 pl-2.5 pr-4 text-left text-sm font-medium">
            <Cube color={color} className="size-5 shrink-0" />
            {label}
          </p>
          <h1 className="statement hero-title page-title hero-in mt-6 [--i:1] lg:mt-7">
            {title[0]} <strong>{title[1]}</strong>
          </h1>
          <p className="hero-in mt-6 max-w-[44ch] text-balance text-lg leading-relaxed text-ink/75 [--i:2]">{lead}</p>
          <div className="hero-in mt-9 flex flex-wrap justify-center gap-3 [--i:3] lg:justify-start">{children}</div>
        </Leave>
        <Leave>
          <Object3D scene={scene} color={color} className="h-72 w-full sm:h-96 lg:h-[34rem]" />
        </Leave>
      </div>
    </section>
  );
}
