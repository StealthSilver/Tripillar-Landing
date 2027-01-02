import { about } from "@/lib/site";
import { Art, type ArtName } from "./Art";
import { CountUp, Reveal } from "./Motion";
import { Line, Pill, Split } from "./Threads";

/** Three cards under the splitting line, each with a 3D object: towers one, two and three blocks high unless told otherwise. */
export function TowerCards({
  items,
  as: List = "ol",
}: {
  items: { label: string; color: string; title: string; text: string; art?: ArtName }[];
  as?: "ol" | "ul";
}) {
  return (
    <>
      <Split columns={3} />
      <List className="md:grid md:grid-cols-3">
        {items.map((step, i) => (
          <Reveal as="li" key={step.title} i={i} className="flex flex-col md:px-1.5 lg:px-2" style={{ "--c": step.color } as React.CSSProperties}>
            {/* On small screens the line runs on from card to card. */}
            {i > 0 && <Line className="h-14 md:hidden" />}
            <div className="step relative flex flex-1 flex-col items-center rounded-3xl border px-6 pb-9 pt-8 text-center md:px-4 lg:px-8 lg:pb-12 lg:pt-10">
              <Pill name={step.label} color={step.color} />
              <Art name={step.art ?? `blocks-${i + 1}-${step.color.slice(1)}`} show="15rem" className="h-52 w-auto lg:h-68" />
              <h3 className="mt-5 text-balance text-[1.5rem] sm:text-[1.75rem] font-[350] leading-tight tracking-[-0.035em] md:max-lg:text-2xl xl:text-[2rem]">{step.title}</h3>
              <p className="mt-3 max-w-[36ch] text-balance leading-relaxed text-ink/75">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </List>
    </>
  );
}

export function Numbers() {
  return (
    <dl className="mt-14 grid grid-cols-2 gap-y-12 md:grid-cols-4 lg:mt-20">
      {about.numbers.map((item, i) => (
        <div key={item.label} className="relative flex flex-col-reverse justify-end px-3 text-center lg:px-6">
          {i > 0 && (
            <span
              aria-hidden
              className={`thread absolute inset-y-0 left-0 w-px overflow-hidden ${i === 2 ? "max-md:hidden" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
            />
          )}
          <dt className="mx-auto mt-3 max-w-[22ch] text-balance leading-snug text-ink/75">{item.label}</dt>
          <dd className="text-5xl sm:text-6xl font-[350] leading-none tracking-[-0.05em] lg:text-[5rem]">
            <CountUp value={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Books, a laptop and a briefcase, as on the hero's three pillars. */
const art = ["train", "practice", "hired"] as const;

export function Steps() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-4 sm:px-8 lg:px-17.5 lg:pb-6">
      <TowerCards items={about.steps.map((step, i) => ({ ...step, label: step.name, art: art[i] }))} />
      <Numbers />
    </div>
  );
}
