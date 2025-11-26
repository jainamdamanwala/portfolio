import React from 'react';

const About = () => {
  return (
    <div className="section-container">
      <div className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-6 sm:px-8 sm:py-8 shadow-soft-lg">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
            About
          </h2>
          <span className="text-[11px] rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-slate-400">
            Software Engineer · Builder · Gamer
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-3 text-sm leading-relaxed text-slate-300">
            <p>
              I&apos;m a Software Engineer with a strong backend and cloud
              background, currently based in Richardson, TX. I thrive in
              environments where I can own systems end-to-end, from API design
              and data modeling to deployment and observability.
            </p>
            <p>
              My recent work at Capital One and Amazon Prime Video has been
              focused on Java/Spring Boot microservices, event-driven
              architectures, and AWS infrastructure. Outside of work, I&apos;m
              pursuing an MS in Artificial Intelligence and building indie games
              and tools under <span className="font-medium">JDG Studios</span>.
            </p>
            <p>
              I care about clean architecture, reliable systems, and crafting
              experiences that feel polished—whether it&apos;s a backend
              service, an internal tool, or a game level.
            </p>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Snapshot
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="font-semibold text-slate-100">
                    Location:
                  </span>{' '}
                  Richardson, TX
                </li>
                <li>
                  <span className="font-semibold text-slate-100">
                    Current:
                  </span>{' '}
                  Software Development Engineer · Capital One
                </li>
                <li>
                  <span className="font-semibold text-slate-100">
                    Education:
                  </span>{' '}
                  MS in AI (in progress) · MS in CS · BE in CS
                </li>
                <li>
                  <span className="font-semibold text-slate-100">
                    Interests:
                  </span>{' '}
                  Gaming, board games, indie game dev, building agents, outdoor
                  sports, Gujarati food experiments.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
