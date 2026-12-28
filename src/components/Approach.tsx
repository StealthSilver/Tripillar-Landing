import { pillars } from "@/lib/site";

const Fact = ({ children }: { children: React.ReactNode }) => (
  <strong className="font-semibold whitespace-nowrap text-red">{children}</strong>
);

export function Approach() {
  return (
    <section id="approach" className="overflow-x-clip pt-20 lg:pt-32">
      <div className="wrap">
        <p className="max-w-[24ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.06] tracking-[-0.025em] sm:max-w-[31ch]">
          In 2023–24, our learners went into placements and internships at <Fact>57 companies</Fact>. We work with{" "}
          <Fact>20 colleges</Fact> across <Fact>8 cities</Fact> and <Fact>4 states</Fact>, and ran
          more than <Fact>20 skill programs</Fact> that year.
        </p>

        <div className="mt-24 lg:mt-36 lg:max-w-[60%]">
          <h2 className="display">Three pillars hold it all up</h2>
          <p className="mt-6 max-w-[32rem] text-xl text-ink-soft">
            Every Tripillar program stands on the same three things: current technology, hands-on practice and a way
            into work.
          </p>
        </div>
      </div>

      <div className="wrap mt-12 lg:-mt-32">
        <ul className="grid lg:grid-cols-3 lg:items-end">
          {pillars.map((p, i) => (
            <li key={p.title} className={`pillar pillar-${i + 1}`}>
              <h3 className="text-3xl lg:text-[2.35rem]">{p.title}</h3>
              <p className="mt-4 text-xl leading-snug">{p.body}</p>
              <p className="mt-4 text-[1.0625rem]">{p.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
