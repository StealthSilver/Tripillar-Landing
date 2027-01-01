"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { about } from "@/lib/site";

/** x, height, z of the back left corner at its foot, then the size along each, in cells. */
type Box = [x: number, y: number, z: number, w: number, h: number, d: number];

const H = 0.62;
const bricks: Box[] = [
  [0, -2 * H, 0, 3, H, 2],
  [0, -2 * H, 2, 1.5, H, 1],
  [1.5, -2 * H, 2, 1.5, H, 1],
  [0, -H, 0, 2, H, 2],
  [0, -H, 2, 2, H, 1],
  [2, -H, 0, 1, H, 3],
];
const blocks: Box[] = [1, 2, 3].flatMap((count, i) => Array.from({ length: count }, (_, n): Box => [i, n * H, 2 - i, 1, H, 1]));

const colors = blocks.map(([pillar]) => about.steps[pillar].color);

const Boxes = ({ boxes, className, colors }: { boxes: Box[]; className: string; colors?: string[] }) =>
  boxes.map(([x, y, z, w, h, d], i) => (
    <span
      key={i}
      className={`cube ${className}`}
      style={{ "--x": x, "--y": y, "--z": z, "--w": w, "--h": h, "--d": d, "--i": i, "--c": colors?.[i] } as React.CSSProperties}
    >
      <i />
      <i />
      <i />
    </span>
  ));

/** A small copy of the hero's tower in CSS 3D, so it can draw before any script has loaded. Sized by its font size. */
export function LoaderTower({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`loader-tower ${className}`}>
      <span className="loader-scene">
        <span className="loader-ground" />
        <Boxes boxes={bricks} className="cube-base" />
        <Boxes boxes={blocks} className="cube-pillar" colors={colors} />
      </span>
    </span>
  );
}

/** Covers the page on first load while the tower builds, then slides away. The timing is in globals.css. */
export function Loader() {
  const [mounted, setMounted] = useState(true);

  // Removed only after the hero has finished, because its timing depends on the loader being there.
  useEffect(() => {
    const timer = setTimeout(() => setMounted(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;
  return (
    <div aria-hidden className="loader sky pointer-events-none fixed inset-0 z-100 place-content-center justify-items-center">
      <div className="wrap absolute inset-0 -z-10">
        <div className="hero-grid size-full" />
      </div>
      <LoaderTower className="text-[3.25rem] sm:text-[4rem]" />
      <Image src="/logo.svg" alt="" width={160} height={30} loading="eager" className="mt-12 h-7 w-auto" />
      <span className="loader-progress mt-6 block h-px w-32 bg-ink/12" />
    </div>
  );
}
