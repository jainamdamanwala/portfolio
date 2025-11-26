import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CursorHalo from './components/CursorHalo';
import SectionDivider from './components/SectionDivider';

function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50">
      {/* Background gradient blobs */}
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-primary-700 opacity-30 blur-3xl" />
        <div className="absolute top-64 -right-24 h-80 w-80 rounded-full bg-emerald-500 opacity-20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-fuchsia-500 opacity-10 blur-3xl" />
      </div>

      {/* Cursor halo */}
      <CursorHalo />

      {/* Navbar */}
      <Navbar />

      <main className="pt-24 pb-16 space-y-24">
        <section id="home">
          <Hero />
        </section>

        <SectionDivider label="About" />
        <section id="about">
          <About />
        </section>

        <SectionDivider label="Experience" />
        <section id="experience">
          <Experience />
        </section>

        <SectionDivider label="Skills" />
        <section id="skills">
          <Skills />
        </section>

        <SectionDivider label="Projects" />
        <section id="projects">
          <Projects />
        </section>

        <SectionDivider label="Contact" />
        <section id="contact">
          <Contact />
        </section>
      </main>

      <footer className="border-t border-slate-800/80">
        <div className="section-container py-4 text-xs text-slate-400 flex items-center justify-between gap-4 flex-wrap">
          <span>© {new Date().getFullYear()} Jainam Damanwala</span>
          <span className="opacity-80">
            Built with React · Vite · Tailwind
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
