import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import StackSection from "@/components/StackSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <SelectedWork />
      <CaseStudies />
      <StackSection />
      <Education />
      <Services />
      <Faq />
      <Contact />
    </>
  );
}
