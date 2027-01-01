"use client";

import { useEffect, useRef, useState } from "react";
import { about } from "@/lib/site";
import { Cube } from "./Block";
import { Pillars } from "./Pillars";

/** One note per pillar, in the colours of the three steps further down. Each appears when its pillar is built, and all three stay until the pillars have gone. */
const texts = ["Skill workshops", "Internships", "Campus placement"];
const colors = about.steps.map((step) => step.color);

/** The same pillars as a drawing, with a digit on each. */
const drawn = [
  { x: 150, y: 420 },
  { x: 314, y: 610 },
  { x: 478, y: 240 },
];

/**
 * The 3D tower in the hero. Three.js is fetched after the page is interactive,
 * and the plain SVG pillars stand in if the browser has no WebGL.
 * With `digits`, the pillars carry those instead of notes, for the 404 page.
 */
export function HeroTower({ digits }: { digits?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const noteRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/tower")
      .then(({ mountTower }) => {
        if (cancelled || !stage.current) return;
        dispose = mountTower(
          stage.current,
          noteRefs.current.filter((n) => n !== null),
          colors,
          digits,
        );
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [digits]);

  return (
    <div aria-hidden className="pointer-events-none relative min-h-64 w-full flex-1 max-lg:mt-5 lg:h-[min(64svh,48rem)]">
      <div className="absolute inset-x-0 top-1/2 h-[min(100%,25rem)] -translate-y-1/2 sm:h-[min(100%,36rem)] lg:h-full">
        {failed ? (
          <Pillars
            {...(digits && { pillars: drawn.map((at, i) => ({ ...at, label: digits[i] })), large: true })}
            className="tower-fallback mx-auto h-full"
          />
        ) : (
          <>
            <div ref={stage} className="tower-stage absolute inset-0" />
            {!digits &&
              about.steps.map((step, i) => (
                <div
                  key={step.name}
                  ref={(el) => {
                    noteRefs.current[i] = el;
                  }}
                  style={{ "--c": step.color } as React.CSSProperties}
                  className="subject absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border py-1 pl-1.5 pr-3 text-xs text-ink/75 opacity-0"
                >
                  <Cube color={step.color} className="size-4" />
                  <span className="font-semibold text-ink">{step.name}</span>
                  <span className="hidden sm:inline">{texts[i]}</span>
                </div>
              ))}
          </>
        )}
      </div>
    </div>
  );
}
