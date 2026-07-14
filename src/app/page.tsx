import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Architecture from "@/components/Architecture";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Principles from "@/components/Principles";
import WhyZilo from "@/components/WhyZilo";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-charcoal-950">
      <Navbar />
      <Hero />
      <Architecture />
      <TechStack />
      <Experience />
      <Projects />
      <Principles />
      <WhyZilo />
      <Contact />
    </main>
  );
}
