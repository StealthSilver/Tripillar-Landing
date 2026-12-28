"use client";

import { useState, type FormEvent } from "react";
import { contact, programs } from "@/lib/site";

const field =
  "mt-1.5 block w-full border-0 border-b-2 border-ink/30 bg-transparent pt-2 pb-1.5 text-xl text-ink outline-none transition-colors focus:border-red";

/** There is no backend yet, so this opens the visitor's own email app with the enquiry filled in. */
export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `Training enquiry from ${get("name")}`;
    const body = [get("message"), "", get("name"), get("about"), get("phone")].join("\n");
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 bg-paper p-7 text-ink sm:grid-cols-2 sm:p-10 lg:p-12">
      <label className="font-medium">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="font-medium">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="font-medium sm:col-span-2">
        I&rsquo;m writing for
        <select name="about" className={field}>
          {programs.map((p) => (
            <option key={p.id}>{p.audience}</option>
          ))}
          <option>A software project</option>
        </select>
      </label>
      <label className="font-medium sm:col-span-2">
        What do you need?
        <textarea name="message" required rows={3} className={`${field} resize-y`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-ink w-full sm:w-auto">
          Write the email
        </button>
        <p role="status" className="mt-4 text-base text-ink-soft">
          {opened
            ? `Your email app should now be open with the message ready to send. If it isn’t, write to ${contact.email}.`
            : "This opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
