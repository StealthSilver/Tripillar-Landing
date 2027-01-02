"use client";

import { useMemo, useRef } from "react";

/**
 * Raises the cubes near the pointer, or a finger, in a wave. Put the ref and handlers on the box that holds them.
 * Each child gets --up, from 0 at rest to 1 under the pointer; the .company-cube style does the moving.
 * `reach` is how far the wave spreads, in cube widths.
 */
export function useLift(reach: number) {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useMemo(() => {
    const lift = (event: React.PointerEvent) => {
      const box = ref.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const scale = rect.width / box.offsetWidth;
      const x = (event.clientX - rect.left) / scale;
      const y = (event.clientY - rect.top) / scale;
      // Offsets ignore the lift itself, so a raised cube doesn't slip out from under the pointer.
      for (const cube of box.children as HTMLCollectionOf<HTMLElement>) {
        const size = cube.offsetWidth;
        const away = Math.hypot(cube.offsetLeft + size / 2 - x, cube.offsetTop + size / 2 - y) / size;
        const up = Math.exp(-((away / reach) ** 2));
        cube.style.setProperty("--up", up < 0.03 ? "0" : up.toFixed(3));
      }
    };
    const settle = () => {
      for (const cube of (ref.current?.children ?? []) as HTMLCollectionOf<HTMLElement>) cube.style.removeProperty("--up");
    };
    return { onPointerDown: lift, onPointerMove: lift, onPointerLeave: settle, onPointerCancel: settle };
  }, [reach]);
  return [ref, handlers] as const;
}
