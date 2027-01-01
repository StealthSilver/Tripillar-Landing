import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { CollegeList } from "@/components/Partners";
import { Sections } from "@/components/Sections";
import { partnerColors } from "@/lib/site";

const description = "Tripillar works with 20 colleges in 8 cities across 4 states, training students and running campus placement drives.";

export const metadata: Metadata = {
  title: "College partners",
  description,
  alternates: { canonical: "/partners/college" },
  openGraph: { title: "College partners", description, url: "/partners/college" },
};

export default function Page() {
  return (
    <main>
      <PageHero
        color={partnerColors.college}
        title="Colleges that put placement first"
        lead="We work with 20 colleges in 8 cities across 4 states, training their students and running campus placement drives."
        scene="college"
      >
        <Link href="/contact" className="btn btn-ink">
          Become a partner college
        </Link>
      </PageHero>
      <section className="wrap section-y pb-0!">
        <h2 className="heading-2 mb-12 max-w-[18ch] lg:mb-16">Some of the colleges we work with</h2>
        <CollegeList />
      </section>
      <Sections
        sections={[
          {
            title: "What partner colleges get",
            items: [
              { name: "Campus placement drives", text: "Exclusive drives that connect your students with companies that are hiring." },
              { name: "Student training", text: "Technical, aptitude and communication skills, with practical work in every session." },
              { name: "Faculty development", text: "Teaching methods and current technology for your educators." },
              { name: "A stronger placement record", text: "Students who are prepared for what recruiters test." },
            ],
          },
        ]}
      />
      <Cta />
    </main>
  );
}
