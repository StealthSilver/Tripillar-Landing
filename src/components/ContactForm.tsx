"use client";

import { useState } from "react";
import { contact } from "@/lib/site";

const field =
  "mt-2 block min-h-12 w-full rounded-md border border-ink/50 bg-white px-4 py-2.5 text-[max(1rem,16px)] font-normal focus-visible:outline-offset-0";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  /** There is no form backend yet, so this opens a ready-written email in the visitor's own mail app. */
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (name: string) => String(data.get(name) ?? "").trim();
    const subject = `Enquiry from ${get("name")} (${get("type")})`;
    const body = [get("message"), "", get("name"), get("email"), get("phone")].filter((l, i) => l || i === 1).join("\n");
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <label className="font-semibold">
        Name
        <input name="name" autoComplete="name" required className={field} />
      </label>
      <label className="font-semibold">
        Email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>
      <label className="font-semibold">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="font-semibold">
        I am writing as
        <span className="relative block">
          <select name="type" className={`${field} appearance-none pr-11`} defaultValue="College">
            <option>College</option>
            <option>Company</option>
            <option>Student or job seeker</option>
            <option>Professional</option>
            <option>Something else</option>
          </select>
          <svg viewBox="0 0 12 12" aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-3.5 -translate-y-1/2 fill-none stroke-current stroke-[1.5]">
            <path d="m2 4 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </label>
      <label className="font-semibold sm:col-span-2">
        How can we help?
        <textarea name="message" rows={5} required className={field} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-ink">
          Write the email
        </button>
        <p role="status" className="mt-4 leading-relaxed text-ink/80">
          {sent
            ? `Your email app should now be open with the message ready to send. If it did not open, write to ${contact.email}.`
            : "This opens your email app with the message filled in, ready for you to send."}
        </p>
      </div>
    </form>
  );
}
