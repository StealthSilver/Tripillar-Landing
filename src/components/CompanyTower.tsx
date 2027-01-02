"use client";

import { useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { Cube } from "./Block";
import { useLift } from "./useLift";

/**
 * One cube for each company on the industry page. As the page scrolls they gather into nine clusters, and the clusters
 * slide together into a stepped tower, which is complete by the time it reaches the middle of the screen. The steps, 6 × 6, 4 × 4, 2 × 2 and 1, come to exactly 57. If the number of companies
 * changes, the steps have to change with it.
 */
const steps = [6, 4, 2, 1];

/** Blues from the page's own colour, two to a step so that neighbours differ, under a single orange cube. */
const tones = [
  ["#2456c4", "#2f6fed"],
  ["#4f86f2", "#6a9af5"],
  ["#8fb3f8", "#a9c5fa"],
  ["#ec7a28", "#ec7a28"],
];

/**
 * How far each cluster stands from its place in the tower, for wide and for narrow screens. All distances here are in
 * cube units: a cube is 20 wide. The bottom two steps split into quarters, and the top two stay together.
 */
const clusters = {
  right: { wide: [45, 22], tall: [20, 27] },
  left: { wide: [-45, 22], tall: [-20, 27] },
  front: { wide: [0, 32], tall: [0, 47] },
  back: { wide: [0, -32], tall: [0, -47] },
  right2: { wide: [38, -20], tall: [32, -16] },
  left2: { wide: [-38, -20], tall: [-32, -16] },
  front2: { wide: [118, -14], tall: [64, 74] },
  back2: { wide: [-118, 6], tall: [-64, 92] },
  top: { wide: [0, 20], tall: [0, 20] },
};
const names = Object.keys(clusters) as (keyof typeof clusters)[];

const cubes = steps.flatMap((size, step) => {
  const middle = (size - 1) / 2;
  const all = Array.from({ length: size * size }, (_, n) => ({ a: (n % size) - middle, b: Math.floor(n / size) - middle }));
  // From the back to the front, so nearer cubes are drawn over farther ones.
  all.sort((p, q) => p.a + p.b - (q.a + q.b) || p.a - q.a);
  return all.map(({ a, b }) => {
    const side = a > 0 ? (b > 0 ? "front" : "right") : b > 0 ? "left" : "back";
    const cluster: keyof typeof clusters = step > 1 ? "top" : step === 1 ? `${side}2` : side;
    return { x: (a - b) * 10, y: (a + b) * 5 - step * 10, step, cluster, color: tones[step][(a + b + 2 * middle) % 2] };
  });
});

const styles = cubes.map(({ x, y, step, cluster }, i) => {
  const { wide, tall } = clusters[cluster];
  // Spread evenly over an oval: each cube turns by the golden angle from the one before.
  const place = (i * 23) % cubes.length;
  const turn = place * 2.39996;
  const out = Math.sqrt((place + 0.5) / cubes.length);
  return {
    "--x": x,
    "--y": y,
    "--wx": wide[0],
    "--wy": wide[1],
    "--tx": tall[0],
    "--ty": tall[1],
    "--ox": (Math.cos(turn) * out).toFixed(3),
    "--oy": (Math.sin(turn) * out).toFixed(3),
    "--group": names.indexOf(cluster),
    "--step": step,
  } as React.CSSProperties;
});

export function CompanyTower() {
  const stage = useRef<HTMLDivElement>(null);
  const [box, handlers] = useLift(0.9);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 0.74", "center 0.54"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });

  // --p runs from 0, scattered, to 1, the finished tower. Without scripts or motion it is never set, and the tower just stands.
  useEffect(() => {
    const element = box.current;
    if (!element || reduced) return;
    const show = (p: number) => element.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    show(progress.get());
    const stop = progress.on("change", show);
    return () => {
      stop();
      element.style.removeProperty("--p");
    };
  }, [box, progress, reduced]);

  return (
    <div ref={stage} aria-hidden className="company-stage relative mt-4 w-full lg:mt-6">
      <div ref={box} {...handlers} className="company-tower">
        {styles.map((style, i) => (
          <span key={i} className="tower-cube" style={style}>
            <span className="company-cube block size-full">
              <Cube color={cubes[i].color} className="size-full" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
