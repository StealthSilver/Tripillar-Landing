"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "bg-paper shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#main" aria-label="Tripillar, back to top">
          <Logo className="h-7 w-auto lg:h-8" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.label} href={item.href} className="pt-1 font-medium underline-offset-8 hover:underline">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-ink ml-2 min-h-11! px-5!">
            Talk to us
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 pt-1 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="wrap pb-6 lg:hidden">
        {[...nav, { label: "Talk to us", href: "#contact" }].map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setOpen(false)}
            className="block border-t border-line py-3 text-2xl font-semibold"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
