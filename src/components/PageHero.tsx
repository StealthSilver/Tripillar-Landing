import type { Scene } from "@/lib/site";
import { Iso } from "./Iso";

/** The top of every inner page: the home page's pale sky, with the page's own colour in the glow and the drawing. */
export function PageHero({
  color,
  title,
  lead,
  scene,
  children,
}: {
  color: string;
  title: string;
  lead: string;
  scene: Scene;
  children?: React.ReactNode;
}) {
  return (
    <section className="sky relative isolate overflow-hidden pt-14" style={{ "--glow": color } as React.CSSProperties}>
      <div aria-hidden className="wrap absolute inset-x-0 bottom-0 top-14 -z-10">
        <div className="hero-grid size-full" />
      </div>
      <div className="wrap grid items-center gap-x-12 gap-y-12 py-14 sm:grid-cols-[1.5fr_1fr] lg:min-h-[38rem] lg:grid-cols-[1.25fr_1fr] lg:px-30 lg:py-20">
        <div>
          <h1 className="heading-1 max-w-[17ch]">{title}</h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-ink/75 lg:text-xl lg:leading-relaxed">{lead}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
        <Iso scene={scene} color={color} className="h-60 w-full sm:h-72 lg:h-[25rem]" />
      </div>
    </section>
  );
}
