import Header from "./components/layout/Header";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import ParticleBackground from "./components/Hero/ParticleBackground";

export default function App() {
  return (
    <>
      {/* Фиксированный фон с частицами на весь экран */}
      <div className="fixed inset-0 z-0 bg-[#0f0f14]">
        <ParticleBackground />
      </div>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
