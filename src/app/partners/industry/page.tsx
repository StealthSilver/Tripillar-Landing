import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { Sections } from "@/components/Sections";
import { partnerColors } from "@/lib/site";

const description = "Partner with Tripillar to hire trained students from our partner colleges, offer internships and train your own team.";

export const metadata: Metadata = {
  title: "Industry partners",
  description,
  alternates: { canonical: "/partners/industry" },
  openGraph: { title: "Industry partners", description, url: "/partners/industry" },
};

export default function Page() {
  return (
    <main>
      <PageHero
        color={partnerColors.industry}
        title="Hire people who are trained for the job"
        lead="Meet trained students from our 20 partner colleges through campus placement drives."
        scene="factory"
      >
        <Link href="/contact" className="btn btn-ink">
          Become an industry partner
        </Link>
      </PageHero>
      <Sections
        sections={[
          {
            title: "Ways to work with us",
            intro: "Start with one, and add others when they are useful.",
            items: [
              { name: "Hire on campus", text: "Join a placement drive at one of our partner colleges." },
              { name: "Offer internships", text: "Give students practical experience and see how they work." },
              { name: "Shape the training", text: "Tell us which skills you hire for, so courses can follow the market." },
              { name: "Train your own team", text: "Corporate programs for professionals at every level." },
            ],
          },
        ]}
      />
      <Cta
        title="Tell us who you want to hire"
        text="Share the roles you are filling and when. We will tell you which campuses and programs fit."
      />
    </main>
  );
}
