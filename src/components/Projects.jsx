import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    name: 'RecessTime · Pickleball Club Platform',
    tag: 'Full-Stack · In progress',
    description:
      'A Spring Boot + React app to manage pickleball clubs, court bookings, and match scheduling, deployed on AWS.',
    bullets: [
      'Designed REST APIs for players, clubs, bookings, and events.',
      'Implemented authentication, role-based access, and analytics for usage.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'AWS'],
    links: [],
  },
  {
    name: 'Agent GitHub Contributions',
    tag: 'AI Agent · Automation',
    description:
      'A daily LeetCode agent that picks problems, generates solutions, and commits them to GitHub automatically.',
    bullets: [
      'Uses Python scripts and GitHub Actions to automate problem solving and commits.',
      'Experimented with LLM-powered solution generation and error recovery.',
    ],
    tech: ['Python', 'GitHub Actions', 'LeetCode', 'LLMs'],
    links: [],
  },
  {
    name: 'JDG Studios · Echoes of Light',
    tag: 'Unity Game · 2.5D',
    description:
      'A 2.5D forest-themed exploration game built in Unity, focused on atmosphere, storytelling, and smooth character control.',
    bullets: [
      'Implemented player movement, camera follow, interactions, and basic puzzle systems.',
      'Experimented with level design, lighting, and performance optimization.',
    ],
    tech: ['Unity', 'C#', '2.5D', 'GDD'],
    links: [],
  },
  {
    name: 'Netflix-Style Streaming App',
    tag: 'Full-Stack',
    description:
      'A Netflix-inspired streaming front-end backed by a Node/Express video streaming API.',
    bullets: [
      'Implemented secure video streaming with range requests and custom player.',
      'Built a responsive UI with React and Tailwind, supporting multiple categories and watchlists.',
    ],
    tech: ['React', 'Node.js', 'Express', 'Tailwind', 'Video streaming'],
    links: [],
  },
];

const Projects = () => {
  return (
    <div className="section-container space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
          Projects
        </h2>
        <span className="text-[11px] text-slate-400">
          A selection of work, side projects, and experiments
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <Tilt
            key={project.name}
            tiltMaxAngleX={18}
            tiltMaxAngleY={18}
            glareEnable={true}
            glareMaxOpacity={0.35}
            glareColor="#00ffcc"
            glarePosition="all"
            scale={1.1}
            transitionSpeed={1200}
            trackOnWindow={false}
            className="card-float"
          >
            <motion.div
              className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-soft-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Neon Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary-500/20 via-emerald-400/10 to-fuchsia-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Shine Sweep */}
              <div className="absolute -inset-20 -skew-x-12 bg-white/10 opacity-0 group-hover:opacity-20 group-hover:translate-x-40 transition-all duration-700 pointer-events-none" />

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-50">
                      {project.name}
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-300/90">
                      {project.tag}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {project.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-fuchsia-400/90" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-300">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </div>
  );
};

export default Projects;
