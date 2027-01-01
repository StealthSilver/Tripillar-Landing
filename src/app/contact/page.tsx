import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/lib/site";

const description = "Talk to Tripillar about student training, campus placement drives, corporate training or software development.";

export const metadata: Metadata = {
  title: "Contact us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact us", description, url: "/contact" },
};

export default function Page() {
  return (
    <main className="bg-cream pt-14">
      <div className="wrap grid gap-x-20 gap-y-14 py-14 lg:grid-cols-[1fr_1.2fr] lg:py-24">
        <div>
          <h1 className="heading-1">Let’s talk</h1>
          <p className="mt-6 max-w-[36ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            Training, campus placement or software: tell us what you need and we will take it from there.
          </p>
          <div className="mt-10 flex flex-col items-start text-xl font-semibold tracking-tight lg:text-2xl">
            <a href={`mailto:${contact.email}`} className="py-1.5 underline-offset-4 hover:underline">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="py-1.5 underline-offset-4 hover:underline">
              {contact.phone}
            </a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14">
            {contact.offices.map((office) => (
              <address key={office.name} className="border-t border-ink/15 pt-4 not-italic leading-relaxed">
                <span className="font-semibold">{office.name}</span>
                {office.lines.map((line) => (
                  <span key={line} className="block text-ink/80">
                    {line}
                  </span>
                ))}
              </address>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-ink/12 bg-white p-6 sm:p-10">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
