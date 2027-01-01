import type { Scene } from "@/lib/site";

/** Small isometric scenes built from boxes, in the same style as the hero's pillars. */

const tones = {
  // [top, right face, left face]
  light: ["#ffffff", "#fdebdc", "#f4b685"],
  orange: ["#f9b27a", "#ec7a28", "#c65d14"],
  red: ["#e25a45", "#c42d1b", "#8f1d10"],
  ink: ["#4a3038", "#2f1a20", "#1c0d11"],
} as const;

type Tone = keyof typeof tones;

/** The same four tones, made from any one colour. */
const tintsOf = (color: string): Record<Tone, readonly string[]> => {
  const mix = (amount: number, other = "#fff") => `color-mix(in oklab, ${color} ${amount}%, ${other})`;
  return {
    light: ["#fff", mix(14), mix(36)],
    orange: [mix(40), mix(56), mix(72)],
    red: [mix(74), color, mix(80, "#000")],
    ink: tones.ink,
  };
};

/** x, y, z, then size along each. x runs down-right, y down-left, z up. */
type Box = [x: number, y: number, z: number, w: number, d: number, h: number, tone?: Tone];

const grid = (xs: number[], ys: number[], make: (x: number, y: number) => Box) => xs.flatMap((x) => ys.map((y) => make(x, y)));

const scenes: Record<Scene, Box[]> = {
  college: [
    [0, 0, 0, 240, 240, 14],
    [14, 14, 14, 212, 212, 14],
    [60, 60, 28, 120, 120, 120, "red"],
    ...grid([28, 108, 188], [28, 108, 188], (x, y): Box => [x, y, 28, 24, 24, 120]).filter(([x, y]) => x === 188 || y === 188),
    [14, 14, 148, 212, 212, 20],
    [44, 44, 168, 152, 152, 20],
    [80, 80, 188, 80, 80, 20],
  ],
  company: [
    [0, 0, 0, 84, 84, 300],
    [112, 0, 0, 84, 84, 210, "red"],
    [0, 112, 0, 84, 84, 160],
    [112, 112, 0, 84, 84, 96],
  ],
  steps: [0, 1, 2, 3, 4].map((i): Box => [(4 - i) * 52, 0, 0, 52, 170, (i + 1) * 48, i === 4 ? "red" : "light"]),
  briefcase: [
    [0, 0, 0, 90, 260, 170],
    [34, 84, 170, 22, 14, 30, "red"],
    [34, 162, 170, 22, 14, 30, "red"],
    [34, 84, 200, 22, 92, 14, "red"],
    [90, 0, 92, 5, 260, 8, "red"],
    [90, 112, 74, 12, 36, 42, "red"],
  ],
  servers: [0, 1, 2].flatMap((i): Box[] => [
    [0, 0, i * 82, 210, 210, 48, i === 2 ? "red" : "light"],
    [210, 24, i * 82 + 17, 5, 14, 14, i === 2 ? "light" : "red"],
    [210, 48, i * 82 + 17, 5, 14, 14, i === 2 ? "light" : "red"],
    [210, 100, i * 82 + 17, 5, 86, 14, i === 2 ? "light" : "ink"],
  ]),
  phone: [
    [0, 0, 0, 26, 170, 320],
    [26, 12, 14, 3, 146, 292, "ink"],
    [29, 26, 206, 10, 118, 84, "red"],
    [29, 26, 158, 8, 118, 30],
    [29, 26, 114, 8, 118, 30],
    [29, 26, 34, 8, 52, 62],
    [29, 92, 34, 8, 52, 62],
  ],
  browser: [
    [0, 0, 0, 22, 320, 230],
    [22, 0, 194, 5, 320, 36, "ink"],
    [22, 24, 84, 10, 130, 92, "red"],
    [22, 180, 150, 7, 116, 20, "orange"],
    [22, 180, 118, 7, 116, 14, "orange"],
    [22, 180, 84, 7, 70, 20, "ink"],
    [22, 24, 22, 7, 80, 42, "orange"],
    [22, 120, 22, 7, 80, 42, "orange"],
    [22, 216, 22, 7, 80, 42, "orange"],
  ],
  factory: [
    [0, 0, 0, 250, 150, 110],
    [24, 30, 110, 36, 36, 150, "red"],
    [92, 30, 110, 36, 36, 104, "red"],
    [160, 0, 110, 90, 150, 46],
    [0, 150, 0, 150, 80, 56],
    [250, 52, 0, 5, 50, 66, "ink"],
  ],
};

const K = Math.cos(Math.PI / 6);
const point = (x: number, y: number, z: number): [number, number] => [(x - y) * K, (x + y) / 2 - z];
const path = (points: [number, number][]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** True when a sits entirely behind, beside or below b, so a must be drawn first. */
const before = (a: Box, b: Box) => a[0] + a[3] <= b[0] || a[1] + a[4] <= b[1] || a[2] + a[5] <= b[2];

function sortBackToFront(boxes: Box[]) {
  const done: Box[] = [];
  const seen = new Set<Box>();
  const visit = (box: Box) => {
    if (seen.has(box)) return;
    seen.add(box);
    for (const other of boxes) if (other !== box && before(other, box) && !before(box, other)) visit(other);
    done.push(box);
  };
  boxes.forEach(visit);
  return done;
}

export function Iso({
  scene,
  base = "light",
  color,
  className = "",
}: {
  scene: Scene;
  /** Main colour of the scene. Use orange on white or cream, light on orange or ink. */
  base?: "light" | "orange";
  /** Paints the scene in tints of one colour instead. */
  color?: string;
  className?: string;
}) {
  const boxes = sortBackToFront(scenes[scene]);
  const corners = boxes.flatMap(([x, y, z, w, d, h]) => [
    point(x, y, z + h),
    point(x + w, y, z),
    point(x, y + d, z),
    point(x + w, y + d, z),
  ]);
  const xs = corners.map((c) => c[0]);
  const ys = corners.map((c) => c[1]);
  const [left, top] = [Math.min(...xs), Math.min(...ys)];
  const viewBox = [left, top, Math.max(...xs) - left, Math.max(...ys) - top].map((n) => n.toFixed(1)).join(" ");

  return (
    <svg viewBox={viewBox} aria-hidden className={className}>
      {boxes.map(([x, y, z, w, d, h, tone = "light"], i) => {
        const painted = color && tintsOf(color)[tone];
        const swapped = base === "orange" ? { light: "orange", orange: "light", red: "red", ink: "ink" }[tone] : tone;
        const [topFill, right, leftFill] = painted || tones[swapped as Tone];
        const [x1, y1, z1] = [x + w, y + d, z + h];
        return (
          <g key={i} strokeWidth="0.6" strokeLinejoin="round">
            <polygon points={path([point(x, y1, z), point(x1, y1, z), point(x1, y1, z1), point(x, y1, z1)])} style={{ fill: leftFill, stroke: leftFill }} />
            <polygon points={path([point(x1, y, z), point(x1, y1, z), point(x1, y1, z1), point(x1, y, z1)])} style={{ fill: right, stroke: right }} />
            <polygon points={path([point(x, y, z1), point(x1, y, z1), point(x1, y1, z1), point(x, y1, z1)])} style={{ fill: topFill, stroke: topFill }} />
          </g>
        );
      })}
    </svg>
  );
}
