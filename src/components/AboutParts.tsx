import { about } from "@/lib/site";
import { Block, shadesOf, type Shades } from "./Block";
import { Line, Pill, Split } from "./Threads";

/** A tower one, two or three blocks high, like the pillars in the hero. The newest block is the strongest colour. */
function Tower({ blocks, color }: { blocks: number; color: string }) {
  const tint = (amount: number) => `color-mix(in oklab, ${color} ${amount}%, #fff)`;
  const pale: Shades = [tint(20), tint(34), tint(50)];
  const top = 86 - (blocks - 1) * 37;
  return (
    <div className="flex h-44 items-end justify-center lg:h-48">
      <svg viewBox={`15 ${top - 1} 90 ${167 - top}`} aria-hidden className="w-25">
        {Array.from({ length: blocks }, (_, i) => (
          <Block key={i} x={60} y={130 - i * 37} w={44} h={34} shades={i === blocks - 1 ? shadesOf(color) : pale} />
        ))}
      </svg>
    </div>
  );
}

export function Steps() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-4 sm:px-8 lg:px-17.5 lg:pb-6">
      <Split columns={3} />
      <ol className="lg:grid lg:grid-cols-3">
        {about.steps.map((step, i) => (
          <li key={step.title} className="flex flex-col lg:px-2.5" style={{ "--c": step.color } as React.CSSProperties}>
            {/* On small screens the line runs on from card to card. */}
            {i > 0 && <Line className="h-14 lg:hidden" />}
            <div className="step relative flex flex-1 flex-col items-center rounded-2xl border px-6 pb-10 pt-12 text-center lg:px-8 lg:pb-12 lg:pt-14">
              <Pill name={step.name} color={step.color} />
              <Tower blocks={i + 1} color={step.color} />
              <h3 className="mt-9 text-balance text-[1.75rem] font-[350] leading-tight tracking-[-0.035em] lg:text-[2rem]">{step.title}</h3>
              <p className="mt-3 max-w-[36ch] text-balance leading-relaxed text-ink/75">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <dl className="mt-14 grid grid-cols-2 gap-y-12 lg:mt-20 lg:grid-cols-4">
        {about.numbers.map((item, i) => (
          <div key={item.label} className="relative flex flex-col-reverse justify-end px-3 text-center lg:px-6">
            {i > 0 && (
              <span
                aria-hidden
                className={`thread absolute inset-y-0 left-0 w-px overflow-hidden ${i === 2 ? "max-lg:hidden" : ""}`}
                style={{ "--i": i } as React.CSSProperties}
              />
            )}
            <dt className="mx-auto mt-3 max-w-[22ch] text-balance leading-snug text-ink/75">{item.label}</dt>
            <dd className="text-6xl font-[350] leading-none tracking-[-0.05em] lg:text-[5rem]">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
