"use client";

import { about } from "@/lib/site";
import { Art } from "./Art";
import { Live } from "./Live";

const mount = async (stage: HTMLElement) =>
  (await import("@/lib/monument")).mountMonument(
    stage,
    about.steps.map((step) => step.color),
  );

/** The 3D pillars in the closing section. */
export function Monument({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative ${className}`}>
      <Live mount={mount} still={<Art name="monument" show="32rem" className="size-full" />} />
    </div>
  );
}
