import type { Heading, Item, Section } from "@/lib/pages";
import { about, companies, partnerColors, type Scene } from "@/lib/site";
import { Numbers, TowerCards } from "./AboutParts";
import { Art } from "./Art";
import { Cube } from "./Block";
import { CompanyTower } from "./CompanyTower";
import { Reveal } from "./Motion";
import { CollegeLogos, Panel } from "./Partners";
import { Subject } from "./Subject";
import { Testimonials } from "./Testimonials";
import { Line } from "./Threads";

const palette = ["#2f6fed", "#ec7a28", "#12927a", "#7a4be0", "#d23c80", "#1497c2", "#dd4527", "#d3a106"];

/** The page's own colour first, then the others in turn. Custom software's amber stands in for the orange it resembles. */
const colorsFrom = (color: string) => {
  const same = color === "#ea8a14" ? "#ec7a28" : color;
  const colors = [color, ...palette.filter((other) => other !== same)];
  return (i: number) => colors[i % colors.length];
};

const tint = (color: string) => ({ "--c": color }) as React.CSSProperties;

/** A centred two-tone heading at the end of a line. */
export function SectionTitle({ title, intro }: { title: Heading; intro?: string }) {
  return (
    <div className="text-center">
      <Line className="h-16 lg:h-20" />
      <Reveal className="mt-9 lg:mt-12">
        <h2 className="statement">
          {title[0]} <strong>{title[1]}</strong>
        </h2>
        {intro && <p className="mx-auto mt-6 max-w-[46ch] text-balance text-lg leading-relaxed text-ink/75">{intro}</p>}
      </Reveal>
    </div>
  );
}

/** How many items take a double tile, so that every row of the grid is full. */
const extra = (count: number, columns: number) => (columns - (count % columns)) % columns;

/** A bento grid. Double tiles start and end it, and the first of them shows the page's 3D object. */
function Cards({ items, columns, color, scene }: { items: Item[]; columns: 2 | 3 | 4; color: (i: number) => string; scene?: Scene }) {
  const doubles = extra(items.length, columns);
  return (
    <ul className={`mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:gap-4 ${{ 2: "", 3: "lg:grid-cols-3", 4: "xl:grid-cols-4" }[columns]}`}>
      {items.map((item, i) => {
        const first = doubles > 0 && i === 0;
        const double = first || (doubles > 1 && i === items.length - 1) || (doubles > 2 && i === Math.floor(items.length / 2));
        const pairUp = items.length % 2 === 1 && i === 0;
        const object = first && scene;
        return (
          <Reveal
            as="li"
            key={item.name}
            i={i % columns}
            className={`${double ? (columns === 4 ? "xl:col-span-2" : "lg:col-span-2") : ""} ${pairUp ? (columns === 4 ? "sm:max-xl:col-span-2" : "sm:max-lg:col-span-2") : ""}`}
          >
            <div style={tint(color(i))} className={`tile flex h-full sm:min-h-60 flex-col p-6 lg:p-7 ${double ? "tile-lead" : ""}`}>
              <div className={`flex h-full flex-col items-start ${object ? "max-sm:pb-44 sm:max-w-[54%]" : ""}`}>
                <h3 className="flex items-center gap-2.5 font-medium">
                  <Cube color={color(i)} className="size-6 shrink-0" />
                  {item.name}
                </h3>
                <p
                  className={`mt-auto pt-10 font-[350] leading-snug tracking-[-0.025em] ${double ? "max-w-[24ch] text-[1.4375rem] sm:text-[1.625rem] lg:text-[1.875rem]" : "max-w-[28ch] text-[1.375rem]"}`}
                >
                  {item.text}
                </p>
                {item.points && (
                  <ul className="mt-5 w-full border-t pt-4 leading-snug text-ink/75" style={{ borderColor: "color-mix(in oklab, var(--c) 22%, #fff)" }}>
                    {item.points.map((point) => (
                      <li key={point} className="py-1.5">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {object && <Art name={object} show="26rem" className="absolute -bottom-9 -right-7 h-60 w-auto sm:h-[108%] sm:max-w-[52%]" />}
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Cards take turns on each side of the centre line, each tied to it by a cube. */
function Journey({ items, color }: { items: Item[]; color: (i: number) => string }) {
  return (
    <div className="relative mx-auto max-w-5xl">
      <Line className="mt-10 h-16 lg:hidden" />
      <span aria-hidden className="thread absolute inset-y-0 left-1/2 hidden w-px overflow-hidden lg:block" />
      <ol className={`lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-y-8 lg:pt-16 ${items.length % 2 ? "lg:pb-10" : "lg:pb-32"}`}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.name} style={tint(color(i))} className="group relative lg:odd:pr-14 lg:even:top-24 lg:even:pl-14">
            {i > 0 && <Line className="h-10 lg:hidden" />}
            <span aria-hidden className="absolute top-14 hidden h-px w-14 bg-(--c) opacity-40 lg:block lg:group-odd:right-0 lg:group-even:left-0" />
            <span aria-hidden className="absolute top-14 hidden -translate-y-1/2 lg:block lg:group-odd:-right-3.5 lg:group-even:-left-3.5">
              <Cube color={color(i)} className="size-7" />
            </span>
            <div className="step flex h-full gap-5 rounded-3xl border p-6 sm:gap-7 sm:p-8">
              <span aria-hidden className="w-9 shrink-0 text-5xl font-[350] leading-none tracking-[-0.05em] text-(--c)">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[1.3125rem] sm:text-2xl font-[350] leading-tight tracking-[-0.03em] lg:text-[1.75rem]">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function Groups({ groups, color }: { groups: Extract<Section, { kind: "groups" }>["groups"]; color: (i: number) => string }) {
  return groups.map((group, g) => (
    <div key={group.name}>
      <Line className={g ? "h-16 lg:h-24" : "mt-10 h-20 lg:mt-12 lg:h-24"} />
      <Panel name={group.name} color={color(g)} text={group.text}>
        <ul className={`mt-9 grid w-full gap-2.5 sm:grid-cols-2 sm:gap-3 lg:mt-11 ${group.items.length === 8 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {group.items.map((item, i) => (
            <li key={item.name} className="rounded-xl border border-ink/8 bg-white p-5 lg:p-6">
              <h4 className="flex items-center gap-2.5 text-lg font-medium leading-snug tracking-[-0.01em]">
                <Cube color={color(g + i)} className="size-5.5 shrink-0" />
                {item.name}
              </h4>
              <p className="mt-2.5 leading-relaxed text-ink/75">{item.text}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  ));
}

function Faq({ items }: { items: Extract<Section, { kind: "faq" }>["items"] }) {
  return (
    <div className="mx-auto mt-12 max-w-3xl space-y-3 lg:mt-14">
      {items.map(({ question, answer }, i) => (
        <Reveal key={question} i={i}>
          <details className="faq rounded-2xl border border-ink/12 bg-white">
            <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-2xl px-5 py-5 text-lg font-medium leading-snug sm:px-7">
              {question}
              <svg viewBox="0 0 20 20" aria-hidden className="size-5 shrink-0 fill-none stroke-current stroke-[1.75]" strokeLinecap="round">
                <path d="M3.500 10h13" />
                <path d="M10 3.500v13" className="faq-plus" />
              </svg>
            </summary>
            <p className="max-w-[62ch] px-5 pb-6 leading-relaxed text-ink/75 sm:px-7">{answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

function Body({ section, color, scene }: { section: Exclude<Section, { kind: "testimonials" | "faq" }>; color: (i: number) => string; scene?: Scene }) {
  switch (section.kind) {
    case "cards":
      return <Cards items={section.items} columns={section.columns} color={color} scene={scene} />;
    case "journey":
      return <Journey items={section.items} color={color} />;
    case "towers":
      return (
        <>
          <Line className="mt-10 h-20 lg:mt-12 lg:h-16" />
          <div className="md:-mx-1.5 lg:-mx-2">
            <TowerCards as="ul" items={section.items.map((item, i) => ({ label: item.label, color: color(i), title: item.name, text: item.text }))} />
          </div>
        </>
      );
    case "groups":
      return <Groups groups={section.groups} color={color} />;
    case "subjects":
      return (
        <ul aria-label="Subjects we teach" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5 lg:mt-12 lg:gap-3.5">
          {about.subjects.map((subject) => (
            <Subject key={subject.name} {...subject} />
          ))}
        </ul>
      );
    case "colleges":
      return (
        <>
          <Line className="mt-10 h-20 lg:mt-12 lg:h-24" />
          <Panel name="College partners" color={partnerColors.college} text="20 colleges in 8 cities train their students with us">
            <CollegeLogos />
          </Panel>
          <Numbers />
        </>
      );
    case "companies":
      return (
        <>
          <Line className="mt-10 h-20 lg:mt-12 lg:h-24" />
          <Panel name="Industry partners" color={partnerColors.industry} value={companies} text="companies offer our students jobs and internships">
            <CompanyTower />
          </Panel>
        </>
      );
  }
}

/** Everything between an inner page's hero and its closing section. `scene` is the page's 3D object. */
export function Sections({ sections, color, scene }: { sections: Section[]; color: string; scene?: Scene }) {
  const colors = colorsFrom(color);
  return sections.map((section, i) => {
    if (section.kind === "testimonials") {
      return (
        <div key={i} className="pt-4 lg:pt-6">
          <Testimonials />
        </div>
      );
    }
    return (
      // Clipped because the subjects' hidden descriptions reach past the sides of a small screen.
      <section key={i} className="overflow-x-clip">
        <div className="wrap pt-14 lg:px-17.5 lg:pt-20">
          {section.kind === "faq" ? (
            <>
              <SectionTitle title={["Questions", "you may have"]} />
              <Faq items={section.items} />
            </>
          ) : (
            <>
              <SectionTitle title={section.title} intro={section.intro} />
              <Body section={section} color={colors} scene={scene} />
            </>
          )}
        </div>
      </section>
    );
  });
}
