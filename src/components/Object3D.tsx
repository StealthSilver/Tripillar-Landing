"use client";

import { useCallback } from "react";
import type { Scene } from "@/lib/site";
import { Art } from "./Art";
import { Live } from "./Live";

/** A live 3D object in the page's colour. */
export function Object3D({ scene, color, className = "" }: { scene: Scene; color: string; className?: string }) {
  const mount = useCallback(async (stage: HTMLElement) => (await import("@/lib/objects")).mountObject(stage, scene, color), [scene, color]);
  return (
    <div aria-hidden className={`pointer-events-none ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Live mount={mount} still={<Art name={scene} show="34rem" className="size-full" />} />
    </div>
  );
}
