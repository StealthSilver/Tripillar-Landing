"use client";

import { useEffect, useRef, useState } from "react";
import type { Scene } from "@/lib/site";
import { Art } from "./Art";

/** A live 3D object in the page's colour. Three.js is fetched after the page is interactive, and a still stands in without WebGL. */
export function Object3D({ scene, color, className = "" }: { scene: Scene; color: string; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/objects")
      .then(({ mountObject }) => {
        if (!cancelled && stage.current) dispose = mountObject(stage.current, scene, color);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [scene, color]);

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {failed ? <Art name={scene} className="size-full" /> : <div ref={stage} className="stage-3d size-full" />}
    </div>
  );
}
