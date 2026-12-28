import type { CSSProperties } from "react";
import { journey } from "@/lib/site";

export function Journey() {
  return (
    <section className="overflow-hidden bg-ink pt-20 text-white lg:pt-32">
      <div className="wrap">
        <h2 className="display max-w-[16ch]">One step at a time, all the way to a job</h2>
        <p className="mt-6 max-w-[34rem] text-xl text-white/80">
          This is the route a student takes through our institutional program, from the first workshop to well after the
          offer letter.
        </p>
      </div>
      <div className="wrap mt-12 pb-20 lg:-mt-10 lg:pb-0">
        <ol className="stairs">
          {journey.map((step, i) => (
            <li key={step.title} className="stair" style={{ "--i": i } as CSSProperties}>
              <div className="stair-text order-2">
                <h3 className="text-2xl lg:text-[1.375rem]">{step.title}</h3>
                <p className="mt-1.5 text-[1.0625rem] leading-snug text-white/75">{step.body}</p>
              </div>
              <div className="stair-block order-1" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
