import { About } from "@/components/About";
import { Cta } from "@/components/Cta";
import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import { Software } from "@/components/Software";
import { Testimonials } from "@/components/Testimonials";
import { Training } from "@/components/Training";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Partners />
      <Training />
      <Software />
      <Testimonials />
      <Cta />
    </main>
  );
}
