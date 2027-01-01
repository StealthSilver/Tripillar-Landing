"use client";

import { m } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Subject as SubjectType } from "@/lib/site";
import { Cube } from "./Block";
import { SETTLE } from "./Motion";

/** Closest the details card gets to the edge of the screen. */
const MARGIN = 16;
const NAVBAR = 56;

/**
 * A subject on one of the lines, in its own colour. Hover, focus or tap shows a short description.
 * x and y are percentages, used on large screens only. Without them it sits in the normal flow.
 */
export function Subject({ name, text, color, x, y }: SubjectType & { x?: number; y?: number }) {
  const id = useId();
  const root = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState({ shift: 0, above: false });

  /** Centres the card under the pill, then keeps it on screen. */
  const show = () => {
    if (root.current && card.current) {
      const pill = root.current.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = card.current;
      const left = pill.left + pill.width / 2 - width / 2;
      const kept = Math.max(MARGIN, Math.min(document.documentElement.clientWidth - width - MARGIN, left));
      const above = pill.bottom + height > innerHeight && pill.top - height > NAVBAR;
      setPlace({ shift: kept - left, above });
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPointerDown);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <li
      ref={root}
      style={{ "--x": `${x}%`, "--y": `${y}%`, "--c": color } as React.CSSProperties}
      className={`relative ${x === undefined ? "" : "lg:absolute lg:left-(--x) lg:top-(--y) lg:-translate-x-1/2"} ${open ? "z-20" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        show();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={() => !hovering.current && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={id}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && show()}
        // Hover has already opened it for a mouse, so a mouse click must not close it again.
        onClick={() => (open && !hovering.current ? setOpen(false) : show())}
        className={`subject flex items-center gap-2 whitespace-nowrap rounded-full border py-2 pl-2.5 pr-4 text-sm font-medium ${open ? "subject-open" : ""}`}
      >
        <Cube color={color} className="size-5" />
        {name}
      </button>

      {/* The padding bridges the gap, so the card stays open as the mouse moves onto it. */}
      <m.div
        ref={card}
        initial={false}
        animate={
          open
            ? { opacity: 1, scale: 1, visibility: "visible", transition: { duration: 0.24, ease: SETTLE } }
            : { opacity: 0, scale: 0.95, transition: { duration: 0.13, ease: "easeIn" }, transitionEnd: { visibility: "hidden" } }
        }
        className={`absolute left-1/2 w-72 max-w-[calc(100vw-2rem)] ${place.above ? "bottom-full origin-bottom pb-2.5" : "top-full origin-top pt-2.5"}`}
        style={{ marginLeft: place.shift, x: "-50%" }}
      >
        <div className="flex gap-3.5 rounded-xl border border-ink/10 bg-white p-4 text-left shadow-[0_20px_40px_-16px_rgb(28_13_17/0.28)]">
          <Cube color={color} className="size-9 shrink-0" />
          <div>
            <p aria-hidden className="font-semibold leading-tight">
              {name}
            </p>
            <p id={id} className="mt-1.5 text-sm leading-relaxed text-ink/75">
              {text}
            </p>
          </div>
        </div>
      </m.div>
    </li>
  );
}
