"use client";

import { Check } from "@/stageshow/parts/Check";
import { Meter } from "@/stageshow/parts/Meter";
import { Stage } from "@/stageshow/stage";
import { Text, Window } from "@/stageshow/window";
import type { Act } from "@/stageshow/act";
import { Cube } from "./Block";

/**
 * A small product window for the custom software card. A system builds itself once as it scrolls in, one step for each
 * stage of a project: empty slots, then a plan, colour, working parts, and live.
 * Built with the stageshow kit in src/stageshow. The stage names are those on the custom software page.
 */
const stages = ["Understand", "Plan", "Design", "Build and test", "Launch"];
const parts = [
  { name: "Enterprise systems", color: "#ea8a14" },
  { name: "Cloud", color: "#2f6fed" },
  { name: "AI", color: "#7a4be0" },
  { name: "Connected devices", color: "#12927a" },
];
/** Each bar's height, and the height it moves to while the card is hovered, in percent */
const bars = [
  [38, 52],
  [56, 44],
  [47, 68],
  [70, 58],
  [60, 82],
  [84, 72],
  [76, 96],
];

type State = { done: number };

async function play(act: Act<State>) {
  await act.wait(600);
  for (let done = 1; done <= stages.length; done++) {
    await act.set({ done });
    await act.wait(850);
  }
}

export function SoftwareDemo({ color }: { color: string }) {
  return (
    <div aria-hidden className="software-demo">
      <Stage<State>
        width={660}
        height={480}
        compact={{ below: 480, width: 358, height: 350 }}
        fill
        initial={{ done: 0 }}
        poster={{ done: stages.length }}
        play="once"
        script={play}
        accent={color}
      >
        {({ done }, _, layout) => {
          const live = done === stages.length;
          return (
            <Window
              title="Your system"
              className="demo-window"
              sidebarWidth={176}
              toolbar={
                <span className="demo-status" data-live={live || undefined}>
                  <i />
                  {live ? "Live" : stages[done]}
                </span>
              }
              sidebar={
                layout === "wide" ? (
                  <div className="demo-side">
                    {stages.map((stage, i) => (
                      <span key={stage} data-on={i === Math.min(done, stages.length - 1) || undefined} data-done={i < done || undefined}>
                        <Check size={18} on={i < done} pending={i === done} />
                        <Text>{stage}</Text>
                      </span>
                    ))}
                  </div>
                ) : undefined
              }
            >
              <div className="demo-main" data-step={done} data-live={live || undefined}>
                <Meter value={done / stages.length} />
                <div className="demo-slot demo-chart" data-on={done >= 2 || undefined}>
                  {bars.map(([h, hover], i) => (
                    <i key={i} data-up={done >= 4 || undefined} style={{ "--h": `${h}%`, "--hover": `${hover}%`, "--i": i } as React.CSSProperties} />
                  ))}
                </div>
                <div className="demo-parts">
                  {parts.map((part, i) => (
                    <div
                      key={part.name}
                      className="demo-slot demo-part"
                      data-on={done >= 2 || undefined}
                      data-color={done >= 3 || undefined}
                      style={{ "--p": part.color, "--i": i } as React.CSSProperties}
                    >
                      <Cube color="var(--part)" className="demo-cube" />
                      <Text>{part.name}</Text>
                    </div>
                  ))}
                </div>
              </div>
            </Window>
          );
        }}
      </Stage>
    </div>
  );
}
