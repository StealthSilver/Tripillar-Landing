import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Cta } from "@/components/Cta";
import { Page as PageShell } from "@/components/Page";
import { PageHero } from "@/components/PageHero";
import { Sections } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { partnerColors } from "@/lib/site";

const description = "Partner with Tripillar to hire trained students from our partner colleges, offer internships and train your own team.";

export const metadata = pageMetadata({ title: "Industry partners", description, path: "/partners/industry" });

export default function Page() {
  return (
    <PageShell>
      <PageHero
        label="Industry partners"
        color={partnerColors.industry}
        title={["Hire people who are", "trained for the job"]}
        lead="Meet trained students from our 20 partner colleges through campus placement drives."
        scene="factory"
      >
        <ButtonLink href="/contact">Become an industry partner</ButtonLink>
        <Link href="/training/companies" className="btn btn-outline">
          Train your own team
        </Link>
      </PageHero>
      <Sections sections={pages["/partners/industry"]} color={partnerColors.industry} scene="factory" />
      <div className="h-16 lg:h-20" />
      <Cta
        title={["Tell us who", "you want to hire"]}
        text="Share the roles you are filling and when. We will tell you which campuses and programs fit."
      />
    </PageShell>
  );
}
