const W = 130; // half the width of a pillar's top, in viewBox units
const D = W * Math.tan(Math.PI / 6); // half its depth
const LENGTH = 1600; // runs past the bottom of the hero, which crops it

/** x and y are the front corner of each pillar's top. Listed front to back. */
type PillarProps = { label: string; x: number; y: number };

const steps: PillarProps[] = [
  { label: "Train", x: 150, y: 640 },
  { label: "Practise", x: 314, y: 455 },
  { label: "Place", x: 478, y: 270 },
];

function Pillar({ label, x, y, large }: PillarProps & { large: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 ${-W} ${-D}V${LENGTH}H0z`} fill="url(#pillar-shade)" />
      <path d={`M0 0 ${W} ${-D}V${LENGTH}H0z`} fill="url(#pillar-light)" />
      <path d={`M0 0 ${W} ${-D} 0 ${-2 * D} ${-W} ${-D}z`} fill="#fff" />
      <text
        transform="matrix(0.866 -0.5 0 1 0 0)"
        x={large ? 75 : 18}
        y={large ? 128 : 50}
        textAnchor={large ? "middle" : "start"}
        className={`fill-ink font-semibold tracking-tight ${large ? "text-[130px]" : "text-[32px]"}`}
      >
        {label}
      </text>
    </g>
  );
}

/** Three isometric pillars, rising like steps by default. They stand in where the browser can't draw 3D. */
export function Pillars({
  pillars = steps,
  large = false,
  label = "Three rising pillars labelled Train, Practise and Place",
  className = "",
}: {
  pillars?: PillarProps[];
  /** One big character per pillar instead of a small label */
  large?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 -50 630 850"
      role="img"
      aria-label={label}
      className={`overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id="pillar-light" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="620">
          <stop stopColor="#fddcc0" />
          <stop offset="1" stopColor="#f6b27c" />
        </linearGradient>
        <linearGradient id="pillar-shade" gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="560">
          <stop stopColor="#f8bd8c" />
          <stop offset="1" stopColor="#e06d1e" />
        </linearGradient>
      </defs>

      {/* Back to front, so nearer pillars overlap the ones behind */}
      {pillars.map((_, i) => pillars.length - 1 - i).map((i) => (
        <g key={i} className="pillar-rise" style={{ "--i": i } as React.CSSProperties}>
          <Pillar {...pillars[i]} large={large} />
        </g>
      ))}
    </svg>
  );
}
