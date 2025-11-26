import React from 'react';

const experience = [
  {
    company: 'Capital One',
    role: 'Software Development Engineer',
    period: 'Aug 2023 – Present',
    location: 'Plano, TX · Hybrid',
    bullets: [
      'Designed and implemented Java 17 / Spring Boot microservices for credit authorization and fraud detection workflows.',
      'Built resilient, event-driven flows using AWS SQS/Kafka with idempotent processing and robust error handling.',
      'Improved service performance and reduced latencies by optimizing queries, caching, and concurrency patterns.',
      'Set up observability using Prometheus/Grafana and centralized logging to monitor production SLIs/SLOs.',
    ],
    tech: ['Java 17', 'Spring Boot', 'AWS', 'Kafka / SQS', 'PostgreSQL', 'Docker'],
  },
  {
    company: 'Amazon · Prime Video & MGM Studios',
    role: 'Java Developer',
    period: 'Sep 2022 – Aug 2023',
    location: 'Seattle, WA',
    bullets: [
      'Developed backend services to manage content metadata, playback rules, and user-tracking signals.',
      'Integrated with AWS DynamoDB, Lambda, S3, and internal tooling for large-scale data ingestion.',
      'Worked closely with product and ops to improve reliability of content delivery workflows.',
    ],
    tech: ['Java', 'AWS DynamoDB', 'Lambda', 'S3', 'CloudWatch', 'CI/CD'],
  },
  {
    company: 'Exert · India',
    role: 'Software Engineer',
    period: 'Jul 2019 – Dec 2020',
    location: 'Ahmedabad, India',
    bullets: [
      'Built and maintained full-stack web applications for clients in logistics and operations.',
      'Collaborated with small teams across requirements, development, deployment, and support.',
    ],
    tech: ['Java', 'Spring', 'MySQL', 'JavaScript'],
  },
];

const Experience = () => {
  return (
    <div className="section-container space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
          Experience
        </h2>
        <span className="text-[11px] text-slate-400">
          Backend &amp; Platform · Financial services · Streaming
        </span>
      </div>

      <div className="space-y-4">
        {experience.map((job) => (
          <div
            key={job.company + job.period}
            className="rounded-3xl border border-slate-800 bg-slate-950/80 px-4 py-4 sm:px-6 sm:py-5 shadow-soft-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-50">
                  {job.role}{' '}
                  <span className="text-slate-400">· {job.company}</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {job.location}
                </p>
              </div>
              <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-300">
                {job.period}
              </span>
            </div>

            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-300">
              {job.bullets.map((b, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 flex-none rounded-full bg-primary-500/80" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-300">
              {job.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
