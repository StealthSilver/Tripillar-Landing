import Image from "next/image";
import Link from "next/link";
import { contact, LMS_URL, nav, social } from "@/lib/site";
import { Cube } from "./Block";
import { SocialIcon } from "./icons";
import { Line } from "./Threads";

const link = "inline-block py-1.5 text-ink/75 underline-offset-4 transition-colors hover:text-ink hover:underline";

function Column({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="flex items-center gap-2 font-medium">
        <Cube color={color} className="size-4.5" />
        {title}
      </h2>
      <ul className="mt-2.5">{children}</ul>
    </div>
  );
}

/** The last card on the centre line, with the logo in its pill. */
export function Footer() {
  return (
    <footer className="bg-cream pb-4 sm:pb-8">
      <Line className="h-16 lg:h-20" />
      <div className="wrap">
        <div className="relative flex flex-col items-center rounded-2xl border border-ink/12 bg-white px-6 pb-8 pt-16 sm:px-10 lg:px-14 lg:pt-20">
          <Link href="/" className="absolute top-0 -translate-y-1/2 rounded-full border border-ink/12 bg-white px-6 py-3.5">
            <Image src="/logo.svg" alt="Tripillar home" width={128} height={24} className="h-5.5 w-auto lg:h-6" />
          </Link>

          <div className="grid w-full gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="max-w-[18ch] text-balance text-[1.4375rem] sm:text-[1.625rem] font-[350] leading-tight tracking-[-0.035em]">From the classroom to the first job</p>
              <a href={contact.phoneHref} className={`${link} mt-4`}>
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
              <ul className="mt-5 flex gap-2.5">
                {social.map(({ name, icon, href, color }) => {
                  const away = href.startsWith("http");
                  return (
                    <li key={name}>
                      <a
                        href={href}
                        {...(away && { target: "_blank", rel: "noopener" })}
                        style={{ "--c": color } as React.CSSProperties}
                        className="step-arrow grid size-11 place-items-center rounded-full border"
                      >
                        <SocialIcon name={icon} />
                        <span className="sr-only">
                          {name}
                          {away && " (opens in a new tab)"}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
              {nav.map((group) => (
                <Column key={group.label} title={group.label} color={group.color}>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={link}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </Column>
              ))}
              <Column title="More" color="#7a4be0">
                <li>
                  <Link href="/contact" className={link}>
                    Contact us
                  </Link>
                </li>
                <li>
                  <a href={LMS_URL} target="_blank" rel="noopener" className={link}>
                    LMS login<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </Column>
            </nav>
          </div>

          <div className="mt-12 flex w-full flex-col gap-6 border-t border-ink/12 pt-7 text-sm text-ink/75 max-lg:items-center max-lg:text-center lg:mt-14 lg:flex-row lg:gap-14">
            {contact.offices.map((office) => (
              <address key={office.name} className="not-italic leading-relaxed">
                <span className="font-medium text-ink">{office.name}</span>
                <br />
                {office.lines.join(", ")}
              </address>
            ))}
            <p className="lg:ml-auto lg:self-end">© Tripillar. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
