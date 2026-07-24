import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";
import { sections } from "@/lib/data";

const byId = Object.fromEntries(sections.map((s) => [s.id, s]));

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />

        <Section {...byId.experience}>
          <Experience />
        </Section>

        <Section {...byId.education}>
          <Education />
        </Section>

        <Section {...byId.projects}>
          <Projects />
        </Section>

        <Section {...byId.connect}>
          <Connect />
        </Section>
      </main>
      <Footer />
    </>
  );
}
