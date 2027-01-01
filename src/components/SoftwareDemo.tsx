"use client";

import { Check } from "@/stageshow/parts/Check";
import { Meter } from "@/stageshow/parts/Meter";
import { Stage } from "@/stageshow/stage";
import { Bar, Text, Window } from "@/stageshow/window";
import type { Act } from "@/stageshow/act";

/**
 * A small product window for the custom software card: the five stages of a project, ticked off once as it scrolls in.
 * Built with the stageshow kit in src/stageshow. The stage names are those on the custom software page.
 */
const stages = ["Understand", "Plan", "Design", "Build and test", "Launch"];
const widths = [92, 64, 108, 78, 88];

type State = { done: number };

async function play(act: Act<State>) {
  await act.wait(700);
  for (let done = 2; done <= stages.length; done++) {
    await act.set({ done });
    await act.wait(620);
  }
}

export function SoftwareDemo({ color }: { color: string }) {
  return (
    <div aria-hidden className="software-demo">
      <Stage<State>
        width={660}
        height={500}
        compact={{ below: 480, width: 358, height: 340 }}
        fill
        initial={{ done: 1 }}
        poster={{ done: stages.length }}
        play="once"
        script={play}
        accent={color}
      >
        {(state, _, layout) => (
          <Window
            title="Custom software"
            className="demo-window"
            sidebarWidth={168}
            sidebar={
              layout === "wide" ? (
                <div className="demo-side">
                  {[58, 74, 46, 66].map((w, i) => (
                    <span key={w} data-on={i === 1 || undefined}>
                      <Bar w={12} h={12} r={4} tone={i === 1 ? 4 : 2} />
                      <Bar w={w} h={6} tone={i === 1 ? 4 : 2} />
                    </span>
                  ))}
                </div>
              ) : undefined
            }
          >
            <div className="demo-list">
              <Meter value={state.done / stages.length} />
              {stages.map((stage, i) => (
                <div key={stage} className="demo-row">
                  <Check size={20} on={i < state.done} pending={i === state.done} />
                  <Text>{stage}</Text>
                  <Bar w={widths[i]} h={6} tone={2} />
                </div>
              ))}
            </div>
          </Window>
        )}
      </Stage>
    </div>
  );
}
