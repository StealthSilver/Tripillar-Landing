import { contact, nav, programs } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Logo } from "./Logo";
import { Monument } from "./Monument";

export function Contact() {
  return (
    <section id="contact" className="dusk text-white">
      <div className="wrap grid gap-12 pt-20 lg:grid-cols-[5fr_6fr] lg:gap-20 lg:pt-32">
        <div>
          <h2 className="display">Tell us who you want to train</h2>
          <p className="mt-6 text-2xl leading-relaxed font-medium">
            <a href={`mailto:${contact.email}`} className="link decoration-marigold!">
              {contact.email}
            </a>
            <br />
            <a href={contact.phoneHref} className="link decoration-marigold!">
              {contact.phone}
            </a>
          </p>
          <div className="mt-10 grid gap-7 sm:grid-cols-2">
            {contact.offices.map((o) => (
              <address key={o.name} className="not-italic">
                <strong className="font-semibold">{o.name}</strong>
                {o.lines.map((line) => (
                  <span key={line} className="block text-white/85">
                    {line}
                  </span>
                ))}
              </address>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>

      <Monument time="dusk" className="mt-6 h-[22rem]! sm:h-[32rem]! lg:h-[42rem]!" />

      <footer className="bg-ink">
        <div className="wrap flex flex-col gap-10 py-14 lg:flex-row lg:justify-between lg:py-16">
          <div>
            <Logo onDark className="h-9 w-auto" />
            <p className="mt-5 text-base text-white/75">© Tripillar Solutions LLP. All rights reserved.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-1 text-[1.0625rem] sm:gap-x-20">
            <ul>
              {programs.map((p) => (
                <li key={p.id}>
                  <a href={p.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
            <ul>
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </section>
  );
}
