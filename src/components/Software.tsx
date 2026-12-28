import { software } from "@/lib/site";

export function Software() {
  return (
    <section id="software" className="py-20 lg:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="display">We also build software</h2>
          <p className="mt-6 max-w-[26rem] text-xl text-ink-soft">
            Alongside training, our development team designs and builds software for clients.
          </p>
        </div>
        <ul className="border-t-2 border-ink">
          {software.map((s) => (
            <li key={s.title} className="border-b border-line">
              <a
                href={s.href}
                className="group grid gap-2 py-7 sm:grid-cols-2 sm:gap-8 lg:py-9"
              >
                <h3 className="text-[1.75rem] decoration-orange decoration-2 underline-offset-[0.25em] group-hover:underline lg:text-[2rem]">
                  {s.title}
                </h3>
                <p className="text-ink-soft">{s.body}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
