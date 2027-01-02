"use client";

import { useCallback, useRef } from "react";
import { about } from "@/lib/site";
import { Art } from "./Art";
import { Cube } from "./Block";
import { Live } from "./Live";
import { Leave } from "./Motion";

/** One note per pillar, in the colours of the three steps further down. Each appears when its pillar is built. */
const texts = ["Skill workshops", "Internships", "Campus placement"];
const colors = about.steps.map((step) => step.color);

/** Where each note's foot sits on the still, in percent from its left and bottom edges. */
const places = [
  { right: 65, bottom: 62 },
  { right: 41, bottom: 75 },
  { left: 52.5, bottom: 87.5 },
].map(({ left, right, bottom }) => ({ left: left && `${left}%`, right: right && `${right}%`, bottom: `${bottom}%` }));

function Note({ i, ref, style, className }: { i: number; ref?: React.Ref<HTMLDivElement>; style?: React.CSSProperties; className: string }) {
  return (
    <div
      ref={ref}
      style={{ "--c": colors[i], ...style } as React.CSSProperties}
      className={`subject absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border py-1 pl-1.5 pr-3 text-xs text-ink/75 ${className}`}
    >
      <Cube color={colors[i]} className="size-4" />
      <span className="font-semibold text-ink">{about.steps[i].name}</span>
      <span className="hidden sm:inline">{texts[i]}</span>
    </div>
  );
}

/** The 3D tower in the hero. With `digits`, the pillars carry those instead of notes, for the 404 page. */
export function HeroTower({ digits }: { digits?: string }) {
  const notes = useRef<(HTMLDivElement | null)[]>([]);
  const mount = useCallback(
    async (stage: HTMLElement) =>
      (await import("@/lib/tower")).mountTower(
        stage,
        notes.current.filter((n) => n !== null),
        colors,
        digits,
      ),
    [digits],
  );

  return (
    <Leave className="pointer-events-none relative min-h-64 w-full flex-1 max-lg:mt-5 lg:h-[min(68svh,50rem)]">
      <div aria-hidden className="absolute inset-x-0 top-1/2 h-[min(100%,25rem)] -translate-y-1/2 sm:h-[min(100%,36rem)] lg:h-full">
        <Live
          mount={mount}
          still={
            digits ? (
              <Art name="404" show="36rem" eager className="size-full" />
            ) : (
              <div className="relative mx-auto aspect-[5.5/6.6] h-full max-w-full">
                <Art name="tower" show="36rem" eager className="size-full" />
                {texts.map((text, i) => (
                  <Note key={text} i={i} style={places[i]} className="" />
                ))}
              </div>
            )
          }
        >
          {!digits &&
            texts.map((text, i) => (
              <Note
                key={text}
                i={i}
                ref={(el) => {
                  notes.current[i] = el;
                }}
                className="left-0 top-0 opacity-0"
              />
            ))}
        </Live>
      </div>
    </Leave>
  );
}
