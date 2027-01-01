export type Shades = [top: string, left: string, right: string];

/** The lit, front and shaded sides of a block in any one colour. */
export const shadesOf = (color: string): Shades => [
  `color-mix(in oklab, ${color} 72%, #fff)`,
  color,
  `color-mix(in oklab, ${color} 80%, #000)`,
];

/** One isometric block. x, y is the front corner of its top; w is half its width. */
export function Block({ x, y, w, h, shades }: { x: number; y: number; w: number; h: number; shades: Shades }) {
  const d = w * 0.5;
  const paint = (color: string) => ({ fill: color, stroke: color });
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeWidth="1.500">
      <path d={`M0 0 ${-w} ${-d}V${h - d}L0 ${h}z`} style={paint(shades[1])} />
      <path d={`M0 0 ${w} ${-d}V${h - d}L0 ${h}z`} style={paint(shades[2])} />
      <path d={`M0 0 ${w} ${-d} 0 ${-2 * d} ${-w} ${-d}z`} style={paint(shades[0])} />
    </g>
  );
}

/** The small cube on the pills. */
export function Cube({ color, className }: { color: string; className: string }) {
  return (
    <svg viewBox="-12 -13 24 26" aria-hidden className={className}>
      <Block x={0} y={0} w={10} h={10} shades={shadesOf(color)} />
    </svg>
  );
}
