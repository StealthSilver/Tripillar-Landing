import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { softwareList, trainingList, type Service } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { Cta } from "./Cta";
import { PageHero } from "./PageHero";
import { Reveal } from "./Motion";
import { Page } from "./Page";
import { Sections, SectionTitle } from "./Sections";
import { ServiceCard } from "./ServiceCard";

export const serviceMetadata = ({ metaTitle, lead, href }: Service) => pageMetadata({ title: metaTitle, description: lead, path: href });

/** Shared layout for every training and software page. Its hero is in lib/site.ts, the rest in lib/pages.ts. */
export function ServicePage({ service }: { service: Service }) {
  const isTraining = trainingList.includes(service);
  const others = (isTraining ? trainingList : softwareList).filter((item) => item.href !== service.href);

  return (
    <Page>
      <PageHero label={service.metaTitle} color={service.color} title={service.title} lead={service.lead} scene={service.scene}>
        <ButtonLink href="/contact">Contact us</ButtonLink>
      </PageHero>
      <Sections sections={pages[service.href]} color={service.color} scene={service.scene} />
      <section className="wrap lg:px-17.5 pb-16 pt-14 lg:pb-20 lg:pt-20">
        <SectionTitle title={isTraining ? ["More training", "from Tripillar"] : ["More software", "from Tripillar"]} />
        <ul className={`mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:gap-4 ${others.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {others.map((item, i) => (
            <Reveal as="li" key={item.href} i={i} className={others.length === 3 && i === 2 ? "sm:max-lg:col-span-2" : ""}>
              <ServiceCard service={item} banner={others.length === 3 && i === 2} />
            </Reveal>
          ))}
        </ul>
      </section>
      <Cta title={service.cta} text="Tell us what you are looking for and we will get back to you with the next step." />
    </Page>
  );
}
