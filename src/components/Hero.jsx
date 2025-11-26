import React from 'react';
import { motion } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import TechMarquee from './TechMarquee';

const Hero = () => {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <motion.div
      className="relative section-container pt-10 z-[50]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >

      {/* ✅ PARTICLES BACKGROUND */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        className="absolute inset-0 -z-50 pointer-events-none"
        options={{
          background: {
            color: "transparent",
          },
          fullScreen: false,
          particles: {
            number: {
              value: 40,
              density: {
                enable: true,
                area: 800,
              },
            },
            color: { value: ["#22c55e", "#6366f1", "#14b8a6"] },
            opacity: {
              value: 0.4,
            },
            size: {
              value: { min: 1, max: 3 },
            },
            move: {
              enable: true,
              speed: 0.6,
              direction: "none",
              outModes: "bounce",
              parallax: {
                enable: true,
                force: 40,
                smooth: 15,
              },
            },
            links: {
              enable: true,
              distance: 120,
              color: "#22c55e",
              opacity: 0.25,
              width: 1,
            },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
            },
            modes: {
              repulse: {
                distance: 110,
                duration: 0.4,
              },
            },
          },
        }}
      />

      {/* ✅ BACKLIGHT GLOW */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-primary-500/30 blur-[120px] -z-40 pointer-events-none"></div>

      {/* ✅ HERO CONTENT ALWAYS ON TOP */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-center relative z-[999]">

        {/* Text Left */}
        <div className="space-y-6 relative z-[999]">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-slate-900/70 px-3 py-1 text-xs text-emerald-300/90 shadow-soft-lg">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Software Engineer · Backend / Full-Stack roles
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-50 relative z-[999]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-primary-400 via-emerald-300 to-sky-400 bg-clip-text text-transparent">
              Jainam Damanwala
            </span>
            .
          </h1>

          <p className="max-w-xl text-sm sm:text-base text-slate-300 relative z-[999]">
            Software Engineer based in Richardson, TX, with hands-on experience
            at Capital One and Amazon Prime Video. I build scalable backend
            microservices, cloud-native systems on AWS, and occasionally ship
            full-stack apps and indie games under JDG Studios.
          </p>

          <div className="flex flex-wrap items-center gap-3 relative z-[999]">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-emerald-500 px-5 py-2.5 text-sm font-medium text-white shadow-soft-lg hover:shadow-[0_18px_60px_rgba(34,197,94,0.35)] transition-transform hover:-translate-y-0.5"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-primary-500/70 hover:text-primary-100 transition"
            >
              Let&apos;s connect
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
