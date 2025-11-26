import React from 'react';

const Contact = () => {
  return (
    <div className="section-container">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-6 sm:px-7 sm:py-7 shadow-soft-lg">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
            Contact
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Whether it&apos;s a backend-heavy role, a full-stack project, or a
            collaboration around AI agents or game dev—I&apos;d be happy to
            chat.
          </p>

          <div className="mt-5 space-y-3 text-sm text-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-slate-400 text-xs uppercase tracking-[0.18em]">
                Email
              </span>
              <a
                href="mailto:jainamdamanwala85@gmail.com"
                className="text-emerald-300 hover:text-emerald-200 text-xs sm:text-sm underline-offset-4 hover:underline"
              >
                jainamdamanwala85@gmail.com
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-slate-400 text-xs uppercase tracking-[0.18em]">
                LinkedIn
              </span>
              <a
                href="https://www.linkedin.com/in/jainam-damanwala-61189b299"
                target="_blank"
                rel="noreferrer"
                className="text-primary-300 hover:text-primary-200 text-xs sm:text-sm underline-offset-4 hover:underline"
              >
                linkedin.com/in/jainam-damanwala-61189b299
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-slate-400 text-xs uppercase tracking-[0.18em]">
                GitHub
              </span>
              <a
                href="https://github.com/jainamdamanwala"
                target="_blank"
                rel="noreferrer"
                className="text-primary-300 hover:text-primary-200 text-xs sm:text-sm underline-offset-4 hover:underline"
              >
                github.com/jainamdamanwala
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-6 sm:px-7 sm:py-7 shadow-soft-lg">
          <p className="text-xs font-semibold text-slate-100 uppercase tracking-[0.18em]">
            Quick Note
          </p>
          <p className="mt-3 text-xs sm:text-sm text-slate-300">
            I&apos;m particularly interested in roles where I can:
          </p>
          <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-300">
            <li className="flex gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-emerald-400/90" />
              <span>
                Own backend or platform services end-to-end in a modern
                microservices environment.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-emerald-400/90" />
              <span>
                Work with Java/Spring Boot, AWS, and event-driven architectures.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-emerald-400/90" />
              <span>
                Combine traditional backend engineering with AI/agentic
                workflows or internal tools.
              </span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-slate-400">
            If that sounds like your team, feel free to reach out. I&apos;m also
            open to discussing side projects, game collaborations, or startup
            ideas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
