import Hero from "@/component/Hero";
import Skills from "@/component/Skills";
import Projects from "@/component/Projects";
import Contact from "@/component/Contact";
import About from "@/component/About";
import { ActivitySummary } from "@/component/Practice";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <ActivitySummary />
      <Contact />
    </>
  );
}
