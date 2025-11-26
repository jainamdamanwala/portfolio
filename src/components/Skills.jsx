import React from 'react';

const skillGroups = [
  {
    title: 'Backend & APIs',
    items: [
      'Java 8 / 11 / 17',
      'Spring Boot · Spring Cloud',
      'RESTful API design',
      'Microservices architecture',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      'AWS (EC2, S3, Lambda, DynamoDB, SQS)',
      'Docker · CI/CD (GitHub Actions, Jenkins)',
      'Terraform / IaC (experience)',
      'Monitoring & logging',
    ],
  },
  {
    title: 'Databases & Data',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Data modeling & migrations'],
  },
  {
    title: 'Frontend & UX',
    items: ['React', 'TypeScript (experience)', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    title: 'AI & Agents',
    items: [
      'MS in AI (coursework in GANs, NMT, NLP)',
      'Agentic AI experiments (GitHub LeetCode agent, LinkedIn posting agent)',
    ],
  },
  {
    title: 'Game Dev',
    items: [
      'Unity (2.5D / 3D)',
      'C# scripting',
      'Mobile games (Flutter, basic)',
      'GDD & level design',
    ],
  },
];

const Skills = () => {
  return (
    <div className="section-container space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
          Skills
        </h2>
        <span className="text-[11px] text-slate-400">
          Tech stack I&apos;ve been working with recently
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-4 shadow-soft-lg"
          >
            <p className="text-xs font-semibold text-slate-100">
              {group.title}
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-emerald-400/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
