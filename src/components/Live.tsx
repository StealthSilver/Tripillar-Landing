"use client";

import { useEffect, useRef } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Slow connections, data savers and phones with little memory keep the still, which looks the same but doesn't move. */
function lite() {
  const { connection, deviceMemory } = navigator as Navigator & { connection?: Connection; deviceMemory?: number };
  return Boolean(connection?.saveData || (connection?.effectiveType ?? "4g") !== "4g" || (deviceMemory ?? 8) <= 2);
}

/**
 * A live 3D object over a still of itself. The still is in the page from the start and shows if the live one is not
 * ready in time; createStage then fades from one to the other. It also stays if 3D can't run at all.
 * `mount` must keep its identity between renders.
 */
export function Live({ mount, still, children }: { mount: (stage: HTMLElement) => Promise<() => void>; still: React.ReactNode; children?: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element || lite()) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // Never fires for an object hidden at this screen size, so nothing is fetched for it.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        mount(element)
          .then((stop) => {
            if (cancelled) stop();
            else dispose = stop;
          })
          .catch(() => {});
      },
      { rootMargin: "600px" },
    );
    near.observe(element);
    return () => {
      cancelled = true;
      near.disconnect();
      dispose?.();
      delete element.dataset.live;
    };
  }, [mount]);

  return (
    <>
      <div ref={stage} data-stage className="stage-3d absolute inset-0" />
      <div data-still className="absolute inset-0">
        {still}
      </div>
      {children}
    </>
  );
}
