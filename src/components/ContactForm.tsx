"use client";

import { startTransition, useActionState } from "react";
import { sendEnquiry, type EnquiryResult } from "@/app/contact/actions";
import { contact } from "@/lib/site";

const field =
  "mt-2 block min-h-12 w-full rounded-md border border-ink/50 bg-white px-4 py-2.5 text-[max(1rem,16px)] font-normal focus-visible:outline-offset-0";

const problems = {
  invalid: "Please check your name, email address and message, then send it again.",
  busy: "You have sent several messages in a short time. Please wait a few minutes, or write to us directly at",
  failed: "Your message was not sent. Please try again, or write to us directly at",
};

export function ContactForm() {
  const [result, send, sending] = useActionState<EnquiryResult | null, FormData>(async (_, data) => {
    try {
      return await sendEnquiry(data);
    } catch {
      // No connection, or the site was updated while this page was open.
      return { status: "failed" };
    }
  }, null);

  if (result?.status === "sent") {
    return (
      <div ref={(el) => el?.focus()} tabIndex={-1} className="py-10 text-center outline-none">
        <p className="text-[1.625rem] font-[350] leading-tight tracking-[-0.035em] lg:text-[2rem]">Thank you for writing</p>
        <p className="mx-auto mt-4 max-w-[36ch] text-balance leading-relaxed text-ink/75">
          Your message has been sent to our team. We will reply to the email address you gave us.
        </p>
      </div>
    );
  }

  return (
    <form
      action={send}
      onSubmit={(e) => {
        // Sent by hand because React empties a form after its action, and a message that fails should stay.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (!sending) startTransition(() => send(data));
      }}
      className="grid w-full gap-6 sm:grid-cols-2"
    >
      <label className="font-semibold">
        Name
        <input name="name" maxLength={100} autoComplete="name" required className={field} />
      </label>
      <label className="font-semibold">
        Email
        <input name="email" maxLength={200} type="email" autoComplete="email" required className={field} />
      </label>
      <label className="font-semibold">
        Phone (optional)
        <input name="phone" maxLength={40} type="tel" autoComplete="tel" className={field} />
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
        <textarea name="message" maxLength={5000} rows={5} required className={field} />
      </label>
      {/* A trap for spam programs, which fill in every field. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" aria-disabled={sending} className="btn btn-ink aria-disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="mt-4 leading-relaxed text-ink/80 empty:hidden">
          {!sending && result && problems[result.status as keyof typeof problems]}
          {!sending && result && result.status !== "invalid" && (
            <>
              {" "}
              <a href={`mailto:${contact.email}`} className="font-medium underline underline-offset-4">
                {contact.email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
