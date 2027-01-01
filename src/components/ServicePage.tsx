import type { Metadata } from "next";
import Link from "next/link";
import { softwareList, trainingList, type Service } from "@/lib/site";
import { Cta } from "./Cta";
import { ArrowRight } from "./icons";
import { PageHero } from "./PageHero";
import { Sections } from "./Sections";

export const serviceMetadata = (service: Service): Metadata => ({
  title: service.metaTitle,
  description: service.lead,
  alternates: { canonical: service.href },
  openGraph: { title: service.metaTitle, description: service.lead, url: service.href },
});

/** Shared layout for every training and software page. Its content is in lib/site.ts. */
export function ServicePage({ service }: { service: Service }) {
  const isTraining = trainingList.includes(service);
  const others = (isTraining ? trainingList : softwareList).filter((item) => item !== service);

  return (
    <main>
      <PageHero color={service.color} title={service.title} lead={service.lead} scene={service.scene}>
        <Link href="/contact" className="btn btn-ink">
          Contact us
        </Link>
      </PageHero>
      <Sections sections={service.sections} />
      <nav aria-label={isTraining ? "Other training" : "Other software services"} className="wrap">
        <div className="grid border-t border-ink/12 gap-x-16 gap-y-6 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
          <h2 className="text-2xl font-semibold tracking-tight">{isTraining ? "We also train" : "We also build"}</h2>
          <ul className="border-b border-ink/15">
            {others.map((item) => (
              <li key={item.href} className="border-t border-ink/15">
                <Link href={item.href} className="group flex items-center justify-between gap-6 py-5">
                  <span className="text-xl font-semibold tracking-tight">{item.label.replace("For ", "").replace(/^./, (c) => c.toUpperCase())}</span>
                  <ArrowRight className="text-red transition-transform group-hover:translate-x-1.5 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <Cta title={service.cta} text="Tell us what you are looking for and we will get back to you with the next step." />
    </main>
  );
}
