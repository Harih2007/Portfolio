import Hero from "@/components/hero/Hero";
import Marquee from "@/components/global/Marquee";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Work from "@/components/sections/Work";
import Hackathons from "@/components/sections/Hackathons";
import Skills from "@/components/sections/Skills";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative z-[1]">
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Work />
      <Hackathons />
      <Skills />
      <Certifications />
      <Contact />
    </main>
  );
}
