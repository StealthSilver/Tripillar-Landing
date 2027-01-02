"use client";

import { animate, domAnimation, LazyMotion, m, MotionConfig, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/** Things settle softly, without a bounce. */
export const SETTLE = [0.25, 0.8, 0.25, 1] as const;

/** Loads Motion's small feature set once for the whole site, and follows the visitor's reduced motion setting. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

const tags = { div: m.div, li: m.li };

/** Rises into place the first time it scrolls into view. `i` is its place in a group: each waits a little for the one before. */
export function Reveal({
  as = "div",
  i = 0,
  className,
  style,
  children,
}: {
  as?: keyof typeof tags;
  i?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const Tag = tags[as];
  const delay = i * 0.08;
  return (
    <Tag
      data-reveal
      className={className}
      style={style}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ y: { duration: 0.8, ease: SETTLE, delay }, opacity: { duration: 0.4, ease: "easeOut", delay } }}
    >
      {children}
    </Tag>
  );
}

/** Lifts and fades as it leaves the top of the screen, over the second half of its way out. For things in a page's hero. */
export function Leave({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  // How far out it is, from 0 to 1. The hero starts at the top of the page, so its foot is also how far it has to scroll.
  const gone = useTransform(scrollY, (scrolled) => {
    const element = ref.current;
    if (!element) return 0;
    const foot = element.offsetTop + element.offsetHeight;
    return Math.min(1, Math.max(0, (scrolled / foot - 0.45) / 0.55));
  });
  const opacity = useTransform(gone, [0, 0.85], [1, 0]);
  const y = useTransform(gone, [0, 1], [0, -36]);
  return (
    <m.div ref={ref} className={className} style={{ opacity, y }}>
      {children}
    </m.div>
  );
}

/** A number that counts up once, when it is first seen. The page holds the final value from the start. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = ref.current;
    if (!element || !seen || reduced) return;
    const end = parseInt(value);
    const unit = value.slice(String(end).length);
    const counting = animate(0, end, {
      duration: 1.1,
      ease: SETTLE,
      onUpdate: (n) => {
        element.textContent = Math.round(n) + unit;
      },
    });
    return () => {
      counting.stop();
      element.textContent = value;
    };
  }, [seen, reduced, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
