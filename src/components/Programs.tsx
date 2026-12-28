"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programs } from "@/lib/site";

const TONES = ["bg-marigold", "bg-sky", "bg-orange", "bg-red text-white"];

export function Programs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const last = programs.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="programs" className="py-20 lg:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="display">Who are you here for?</h2>
          <div
            role="tablist"
            aria-label="Programs by audience"
            onKeyDown={onKeyDown}
            className="mt-8 grid grid-cols-2 gap-x-5 lg:mt-14 lg:grid-cols-1"
          >
            {programs.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-controls={`panel-${p.id}`}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`border-t-2 pt-3.5 pb-2 text-left text-2xl font-semibold tracking-tight transition-colors lg:pt-5 lg:pb-3.5 lg:text-4xl ${
                  active === i ? "border-ink" : "border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {p.audience}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {programs.map((p, i) => (
            <div
              key={p.id}
              role="tabpanel"
              id={`panel-${p.id}`}
              aria-labelledby={`tab-${p.id}`}
              inert={active !== i}
              className={`col-start-1 row-start-1 flex flex-col p-7 transition-opacity duration-300 sm:p-10 lg:p-14 ${TONES[i]} ${
                active === i ? "" : "opacity-0"
              }`}
            >
              <h3 className="text-4xl lg:text-5xl">{p.title}</h3>
              <p className="mt-4 max-w-[34rem] text-xl leading-snug">{p.body}</p>
              <div className="mt-8 mb-10 grid gap-x-8 gap-y-7 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
                {p.groups.map((g) => (
                  <div key={g.name ?? p.id}>
                    {g.name && <h4 className="mb-2 font-semibold">{g.name}</h4>}
                    <ul
                      className={
                        g.name
                          ? "space-y-1 text-[1.0625rem] leading-snug"
                          : "divide-y divide-current/25 border-y border-current/25 text-xl *:pt-3 *:pb-2"
                      }
                    >
                      {g.items.map((item) =>
                        typeof item === "string" ? (
                          <li key={item}>{item}</li>
                        ) : (
                          <li key={item.name}>
                            <strong className="font-semibold">{item.name}</strong>
                            <span className="block text-[1.0625rem] leading-snug">{item.note}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                ))}
              </div>
              <a
                href={p.href}
                className="mt-auto self-start font-semibold underline decoration-2 underline-offset-[0.3em] hover:decoration-4"
              >
                More about {p.title.toLowerCase()}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
