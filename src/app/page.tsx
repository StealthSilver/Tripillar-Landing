import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Partners } from "@/components/Partners";
import { Programs } from "@/components/Programs";
import { Software } from "@/components/Software";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <a href="#main" className="btn btn-ink fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Journey />
        <Programs />
        <Partners />
        <Software />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
