import { Cube } from "./Block";

/** The pieces that tie the home page sections together: thin lines with a spark running along them, ending in pills. */

const index = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** A straight piece of the centre line. Set its height with className. */
export function Line({ className }: { className: string }) {
  return <span aria-hidden className={`thread relative mx-auto block w-px overflow-hidden ${className}`} />;
}

/** The centre line splits into one line per column. From tablets up, above a grid with no gaps. */
export function Split({ columns }: { columns: number }) {
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden className="hidden h-32 w-full fill-none md:block lg:h-48">
      {Array.from({ length: columns }, (_, i) => {
        const x = (1200 / columns) * (i + 0.5);
        const d = `M600 0C600 120 ${x} 60 ${x} 200`;
        return (
          <g key={x}>
            <path d={d} className="thread-path" />
            <path d={d} pathLength={1} className="thread-run" style={index(i)} />
          </g>
        );
      })}
    </svg>
  );
}

/** A label on the top edge of a card, where a line arrives. */
export function Pill({ name, color, as: Tag = "p" }: { name: string; color: string; as?: "p" | "h2" | "h3" | "figcaption" }) {
  return (
    <Tag className="subject absolute top-0 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border py-2 pl-2.5 pr-4 text-sm font-medium text-ink">
      <Cube color={color} className="size-5" />
      {name}
    </Tag>
  );
}
