import type { Section } from "@/lib/site";

/** Title on the left, what it includes on the right. */
export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="wrap section-y space-y-20 lg:space-y-32">
      {sections.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.title} className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
            <div className="self-start lg:sticky lg:top-28">
              <h2 className="heading-2 max-w-[14ch]">{section.title}</h2>
              {section.intro && <p className="mt-5 max-w-[38ch] text-lg leading-relaxed">{section.intro}</p>}
            </div>
            <List className="grid gap-x-10 self-start border-b border-ink/15 sm:grid-cols-2">
              {section.items.map((item, i) => (
                <li key={item.name} className="flex gap-4 border-t border-ink/15 py-6">
                  {section.ordered && (
                    <span aria-hidden className="w-6 shrink-0 text-xl font-semibold tabular-nums text-red">
                      {i + 1}
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-semibold leading-snug tracking-tight">{item.name}</h3>
                    {item.text && <p className="mt-1.5 leading-relaxed text-ink/80">{item.text}</p>}
                  </div>
                </li>
              ))}
            </List>
          </section>
        );
      })}
    </div>
  );
}
