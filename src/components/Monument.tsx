"use client";

import { useEffect, useRef } from "react";
import type { TimeOfDay } from "@/lib/monument";

/** Decorative 3D scene. Loads three.js only when it comes near the viewport. */
export function Monument({ time = "day", className = "" }: { time?: TimeOfDay; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let scene: ReturnType<typeof import("@/lib/monument").createMonument> | undefined;
    let loading = false;
    let gone = false;
    let near = false;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        near = entry.isIntersecting;
        if (near && !scene && !loading) {
          loading = true;
          try {
            const { createMonument } = await import("@/lib/monument");
            if (gone) return;
            const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
            scene = createMonument(canvas, { time, still });
            canvas.dataset.ready = "";
          } catch {
            return; // No WebGL: the section's gradient stands on its own.
          }
        }
        scene?.setRunning(near);
      },
      { rootMargin: "100px" },
    );
    observer.observe(canvas);

    const move = (e: PointerEvent) => scene?.setPointer((e.clientX / innerWidth) * 2 - 1);
    addEventListener("pointermove", move, { passive: true });

    return () => {
      gone = true;
      observer.disconnect();
      removeEventListener("pointermove", move);
      scene?.dispose();
    };
  }, [time]);

  return <canvas ref={ref} aria-hidden="true" className={`monument ${className}`} />;
}
