import { About } from "@/components/About";
import { Cta } from "@/components/Cta";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { Partners } from "@/components/Partners";
import { Software } from "@/components/Software";
import { Testimonials } from "@/components/Testimonials";
import { Training } from "@/components/Training";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tripillar | Technical training and campus placement",
  description:
    "Tripillar works with colleges to give students technical training, internships and placement drives. 20 partner colleges, and placements in 57 companies.",
  path: "/",
});

export default function Home() {
  return (
    <Page>
      <Hero />
      <About />
      <Partners />
      <Training />
      <Software />
      <Testimonials />
      <Cta />
    </Page>
  );
}
