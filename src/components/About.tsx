import { Steps } from "./AboutParts";
import { Reveal } from "./Motion";
import { Subject } from "./Subject";
import { about } from "@/lib/site";

/** Where the thread lines run on large screens, as a percentage of the width. */
const lines = [8, 13, 18, 23, 77, 82, 87, 92];

/** Each subject rides one of the lines, as [x, y] percentages. Between 36% and 66% they keep to the outer lines, clear of the heading. */
const places = [
  [18, 5], [82, 8], [13, 14], [88, 17], [23, 24], [77, 27], [12, 33],
  [88, 37], [18, 42], [82, 47], [12, 51], [88, 57], [18, 60],
  [82, 67], [12, 69], [78, 77], [18, 78], [13, 87], [88, 87],
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-x-clip pt-12 lg:pt-36">
      <div className="relative mx-auto max-w-[90rem] lg:grid lg:h-[135svh] lg:min-h-[68rem] lg:place-items-center xl:block xl:pt-[20rem]">
        {/* The lines fade in, clear of the logos above. */}
        <div aria-hidden className="absolute inset-0 hidden mask-[linear-gradient(transparent,#000_14rem)] lg:block">
          {lines.map((x, i) => (
            <span key={x} className="thread absolute inset-y-0 w-px overflow-hidden" style={{ left: `${x}%`, "--i": i } as React.CSSProperties} />
          ))}
        </div>

        {/* On wide screens this stays put while the subjects scroll past it. */}
        <div className="relative px-4 pt-20 text-center sm:px-8 lg:pt-0 xl:sticky xl:top-[calc(50svh-7rem)]">
          <h2 id="about-title" className="statement">
            We train people in <strong>what companies use</strong>
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-lg leading-relaxed text-ink/75">{about.intro}</p>
        </div>

        <ul
          aria-label="Subjects we teach"
          className="relative mt-10 flex flex-wrap justify-center gap-2.5 px-4 sm:px-8 lg:absolute lg:inset-0 lg:mt-0 lg:block lg:px-0"
        >
          {about.subjects.map((subject, i) => (
            <Subject key={subject.name} {...subject} x={places[i][0]} y={places[i][1]} />
          ))}
        </ul>
      </div>

      {/* The lines join into one */}
      <div aria-hidden className="relative mx-auto h-24 max-w-[90rem] lg:h-96">
        <span className="thread absolute inset-y-0 left-1/2 w-px overflow-hidden lg:hidden" />
        <svg viewBox="0 0 1440 384" preserveAspectRatio="none" className="hidden size-full fill-none lg:block">
          {lines.map((x, i) => {
            const d = `M${x * 14.4} 0C${x * 14.4} 210 720 130 720 384`;
            return (
              <g key={x}>
                <path d={d} className="thread-path" />
                <path d={d} pathLength={1} className="thread-run" style={{ "--i": i } as React.CSSProperties} />
              </g>
            );
          })}
        </svg>
      </div>

      <Reveal className="px-4 py-10 text-center sm:px-8 lg:py-14">
        <h3 className="statement">
          Then we bring <strong>companies to campus</strong>
        </h3>
        <p className="mx-auto mt-6 max-w-[46ch] text-lg leading-relaxed text-ink/75">{about.placement}</p>
      </Reveal>
      <div aria-hidden className="relative mx-auto h-20 lg:h-16">
        <span className="thread absolute inset-y-0 left-1/2 w-px overflow-hidden" />
      </div>

      <Steps />
    </section>
  );
}
