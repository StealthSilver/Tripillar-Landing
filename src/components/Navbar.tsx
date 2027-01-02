"use client";

import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LMS_URL, nav } from "@/lib/site";
import { Cube } from "./Block";
import { ArrowRight } from "./icons";
import { SETTLE } from "./Motion";

type NavGroup = (typeof nav)[number];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className={`size-3 fill-none stroke-current stroke-[1.5] ${className}`}>
      <path d="m2.5 4.5 3.500 3.500 3.500-3.500" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NewTabArrow({ className = "" }: { className?: string }) {
  return (
    <>
      <svg viewBox="0 0 10 10" aria-hidden className={`fill-none stroke-current stroke-[1.5] ${className}`}>
        <path d="M1.500 8.500 8.500 1.500M2.500 1.500h6v6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </>
  );
}

/** The menu drops in with its links just behind it, and leaves faster than it came. */
const menu = {
  open: { opacity: 1, y: 0, visibility: "visible", transition: { duration: 0.28, ease: SETTLE, staggerChildren: 0.035 } },
  closed: { opacity: 0, y: -8, transition: { duration: 0.14, ease: "easeIn" }, transitionEnd: { visibility: "hidden" } },
} as const;
const menuItem = {
  open: { opacity: 1, y: 0, transition: { duration: 0.3, ease: SETTLE } },
  closed: { opacity: 0, y: -6, transition: { duration: 0.14 } },
} as const;

/** The entry for the page being shown, if it is in this group */
const currentIn = (group: NavGroup, path: string) => group.items.find((item) => item.href === path);

const tint = (color?: string) => (color ? ({ "--c": color } as React.CSSProperties) : undefined);

const desktopItem = "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-current/10";

function Dropdown({ group, path }: { group: NavGroup; path: string }) {
  const current = currentIn(group, path);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const id = `menu-${group.label.toLowerCase()}`;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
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
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // Hover has already opened it for a mouse, so a mouse click must not close it again.
        onClick={(e) => setOpen(e.detail !== 0 && hovering.current ? true : !open)}
        style={tint(current?.color)}
        className={`${desktopItem} ${current ? "nav-current" : open ? "bg-current/10" : ""}`}
      >
        {group.label}
        {current && <span className="sr-only">(current section)</span>}
        <Chevron className={`transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>

      {/* The top padding bridges the gap, so the menu stays open as the mouse moves into it. */}
      <m.div id={id} variants={menu} initial={false} animate={open ? "open" : "closed"} className="absolute left-0 top-full w-60 pt-[0.8125rem]">
        {/* Hangs from the navbar's bottom line. */}
        <div className="overflow-hidden rounded-b-xl border border-t-0 border-ink/12 bg-white shadow-[0_24px_48px_-20px_rgb(28_13_17/0.25)]">
          <ul className="divide-y divide-ink/10">
            {group.items.map((item) => (
              <m.li key={item.label} variants={menuItem}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={item === current ? "page" : undefined}
                  style={tint(item.color)}
                  className={`group flex items-center gap-2.5 px-4 py-3 text-sm transition-colors focus-visible:-outline-offset-2 ${item === current ? "nav-current-item" : "hover:bg-cream"}`}
                >
                  <Cube color={item.color} className="size-4.5" />
                  {item.label}
                  <ArrowRight className="ml-auto size-4! -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none" />
                </Link>
              </m.li>
            ))}
          </ul>
        </div>
      </m.div>
    </li>
  );
}

const onScroll = (notify: () => void) => {
  addEventListener("scroll", notify, { passive: true });
  return () => removeEventListener("scroll", notify);
};

const mobileRow = "flex w-full items-center justify-between py-3.5 text-lg font-medium";

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const scrolled = useSyncExternalStore(
    onScroll,
    () => scrollY > 32,
    () => false,
  );
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      // Clear over the top of the page, then white once the page moves under it.
      className={`navbar fixed inset-x-0 top-0 z-50 border-b border-ink/12 transition-colors duration-300 motion-reduce:transition-none ${
        scrolled || open ? "bg-white" : ""
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-20">
        <Link href="/" onClick={() => setOpen(false)} className="justify-self-start rounded-md">
          <Image src="/logo.svg" alt="Tripillar home" width={128} height={24} loading="eager" className="h-5 w-auto lg:h-5.5" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {nav.map((group) => (
              <Dropdown key={group.label} group={group} path={path} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={LMS_URL}
            target="_blank"
            rel="noopener"
            className="group hidden h-8.5 items-center gap-2 rounded-md border border-current/20 px-3.5 text-sm font-semibold transition-colors hover:bg-current/10 lg:inline-flex"
          >
            LMS login
            <NewTabArrow className="size-2.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            aria-current={path === "/contact" ? "page" : undefined}
            className="relative inline-flex h-9 items-center rounded-md bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-ink/85 aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:-bottom-[0.6875rem] aria-[current]:after:h-[3px] aria-[current]:after:bg-orange lg:h-8.5 lg:aria-[current]:after:-bottom-3"
          >
            Contact us
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="relative size-9 rounded-md border border-current/20 lg:hidden"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 bg-current transition-transform motion-reduce:transition-none ${open ? "-translate-y-1/2 rotate-45" : "-translate-y-1"}`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 bg-current transition-transform motion-reduce:transition-none ${open ? "-translate-y-1/2 -rotate-45" : "translate-y-0.5"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { duration: 0.38, ease: SETTLE } }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.22, ease: "easeIn" } }}
            className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-ink/10 px-4 sm:px-8 lg:hidden"
          >
            <ul className="divide-y divide-ink/10 py-2">
              {nav.map((group) => (
                <li key={group.label}>
                  <details name="mobile-menu" open={Boolean(currentIn(group, path))} className="group">
                    <summary className={`${mobileRow} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                      {group.label}
                      <Chevron className="size-4! transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                    </summary>
                    <ul className="pb-3">
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={item.href === path ? "page" : undefined}
                            style={tint(item.color)}
                            className={`-mx-2.5 flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 ${item.href === path ? "nav-current-item" : ""}`}
                          >
                            <Cube color={item.color} className="size-5" />
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
              <li>
                <a href={LMS_URL} target="_blank" rel="noopener" className={mobileRow}>
                  LMS login
                  <NewTabArrow className="size-3.5" />
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
