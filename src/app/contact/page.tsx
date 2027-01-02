import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/Motion";
import { Object3D } from "@/components/Object3D";
import { Page as PageShell } from "@/components/Page";
import { Sections, SectionTitle } from "@/components/Sections";
import { Line, Pill, Split } from "@/components/Threads";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { contact } from "@/lib/site";

const description = "Talk to Tripillar about student training, campus placement drives, corporate training or software development.";

export const metadata = pageMetadata({ title: "Contact us", description, path: "/contact" });

const tint = (color: string) => ({ "--c": color }) as React.CSSProperties;

const ways = [
  { icon: "email", label: "Write to us", value: contact.email, href: `mailto:${contact.email}`, color: "#dd4527" },
  { icon: "phone", label: "Call us", value: contact.phone, href: contact.phoneHref, color: "#2f6fed" },
] as const;

const officeColors = ["#ec7a28", "#12927a"];

export default function Page() {
  return (
    <PageShell>
      <section className="sky relative isolate overflow-hidden pt-14">
        <div aria-hidden className="wrap absolute inset-x-0 bottom-0 top-14 -z-10">
          <div className="hero-grid size-full" />
        </div>
        <div className="mx-auto grid w-full max-w-[90rem] items-center gap-x-12 gap-y-16 px-4 pb-10 pt-12 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:px-20 lg:pb-12 lg:pt-20">
          <div className="flex flex-col items-center text-center lg:items-start lg:pl-10 lg:text-left">
            <h1 className="statement hero-title hero-in">
              Let’s talk about <strong>what you need</strong>
            </h1>
            <p className="hero-in mt-6 max-w-[38ch] text-balance text-lg leading-relaxed text-ink/75 [--i:1]">
              Training, campus placement or software: send us a message and we will take it from there.
            </p>
            <ul className="hero-in mt-9 flex flex-col gap-4 [--i:2]">
              {ways.map((way) => (
                <li key={way.icon}>
                  <a href={way.href} style={tint(way.color)} className="group flex items-center gap-4 text-left">
                    <span className="subject grid size-12 shrink-0 place-items-center rounded-full border text-(--c)">
                      <SocialIcon name={way.icon} />
                    </span>
                    <span>
                      <span className="block text-sm text-ink/75">{way.label}</span>
                      <span className="text-xl font-medium tracking-tight underline-offset-4 group-hover:underline">{way.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div style={tint("#ec7a28")} className="step hero-in relative flex flex-col items-center rounded-3xl border px-5 pb-8 pt-12 [--i:2] sm:px-10 sm:pb-10">
            {/* A letter leaning over the corner of the form */}
            <Object3D scene="letter" color="#ec7a28" className="absolute -right-9 -top-20 hidden size-44 xl:block" />
            <Pill name="Send a message" color="#ec7a28" as="h2" />
            <ContactForm />
          </div>
        </div>
      </section>

      <Sections sections={pages["/contact"]} color="#dd4527" />

      <section className="bg-linear-to-b from-white to-cream pb-20 lg:pb-28">
        <div className="wrap pt-14 lg:pt-20">
          <SectionTitle title={["Where to", "find us"]} />
          <div className="mx-auto max-w-4xl">
            <Line className="mt-10 h-20 sm:max-md:hidden lg:mt-12 lg:h-16" />
            <Split columns={2} />
          </div>
          <ul className="mx-auto grid max-w-4xl gap-x-5 gap-y-12 sm:max-md:mt-16 sm:grid-cols-2">
            {contact.offices.map((office, i) => (
              <Reveal as="li" key={office.name} i={i} style={tint(officeColors[i])} className="step relative flex flex-col items-center rounded-3xl border px-6 pb-9 pt-12 text-center">
                <Pill as="h3" name={office.name} color={officeColors[i]} />
                <address className="text-[1.3125rem] sm:text-2xl font-[350] not-italic leading-snug tracking-[-0.03em]">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.lines.join(", ").replace("#", ""))}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 py-1.5 font-medium underline decoration-ink/35 underline-offset-4 hover:decoration-ink"
                >
                  Open in Google Maps
                  <span className="sr-only">: {office.name} (opens in a new tab)</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
