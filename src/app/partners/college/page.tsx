import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Cta } from "@/components/Cta";
import { Page as PageShell } from "@/components/Page";
import { PageHero } from "@/components/PageHero";
import { Sections } from "@/components/Sections";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/pages";
import { partnerColors } from "@/lib/site";

const description = "Tripillar works with 20 colleges in 8 cities across 4 states, training students and running campus placement drives.";

export const metadata = pageMetadata({ title: "College partners", description, path: "/partners/college" });

export default function Page() {
  return (
    <PageShell>
      <PageHero
        label="College partners"
        color={partnerColors.college}
        title={["Colleges that", "put placement first"]}
        lead="We work with 20 colleges in 8 cities across 4 states, training their students and running campus placement drives."
        scene="college"
      >
        <ButtonLink href="/contact">Become a partner college</ButtonLink>
        <Link href="/training/colleges" className="btn btn-outline">
          See the training
        </Link>
      </PageHero>
      <Sections sections={pages["/partners/college"]} color={partnerColors.college} scene="college" />
      <div className="h-16 lg:h-20" />
      <Cta />
    </PageShell>
  );
}
