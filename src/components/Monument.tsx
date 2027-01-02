"use client";

import { useEffect, useRef, useState } from "react";
import { about } from "@/lib/site";
import { Art } from "./Art";

/** The 3D pillars in the closing section. Loaded just before they scroll into view. */
export function Monument({ className = "" }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("@/lib/monument")
          .then(({ mountMonument }) => {
            if (!cancelled) dispose = mountMonument(
              element,
              about.steps.map((step) => step.color),
            );
          })
          .catch(() => {
            if (!cancelled) setFailed(true);
          });
      },
      { rootMargin: "400px" },
    );
    near.observe(element);
    return () => {
      cancelled = true;
      near.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none relative ${className}`}>
      <div ref={stage} className="stage-3d absolute inset-0">
        {failed && <Art name="monument" show="32rem" className="size-full" />}
      </div>
    </div>
  );
}
