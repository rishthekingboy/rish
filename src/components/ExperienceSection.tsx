import { GraduationCap, Sparkles } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Career Track
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Experience &amp; Education
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          4+ Years at {EXPERIENCE.company}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {EXPERIENCE.currentRole}
              </h3>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {EXPERIENCE.company}
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              {EXPERIENCE.currentPeriod}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-800/60">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Promoted from {EXPERIENCE.previousRole}
            </span>
            <span className="text-slate-500 dark:text-slate-400">{EXPERIENCE.previousPeriod}</span>
          </div>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {EXPERIENCE.bullets.map((b) => (
              <li key={b.lead} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>
                  <strong className="text-slate-900 dark:text-white">{b.lead}</strong> {b.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              Education
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {EDUCATION.institution}
            </p>
            <p className="mt-2 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {EDUCATION.period}
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-100">
              <Sparkles className="h-4 w-4" />
              Core Engineering Focus
            </div>
            <p className="text-sm leading-relaxed text-blue-50">
              End-to-end ownership: high-performance Next.js &amp; React architectures, resilient Node.js microservices, Azure serverless cost efficiency, and practical AI/LLM integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
