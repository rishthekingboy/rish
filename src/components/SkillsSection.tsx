"use client";

import { useState } from "react";
import { Cloud, Cpu, Database, GitBranch, Layout, Server } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICONS: Record<string, typeof Layout> = {
  Frontend: Layout,
  Backend: Server,
  "Cloud & Serverless": Cloud,
  Databases: Database,
  "AI & LLM Tools": Cpu,
  "DevOps & Practices": GitBranch,
};

export function SkillsSection() {
  const [selected, setSelected] = useState("All");
  const categories = ["All", ...SKILL_GROUPS.map((g) => g.category)];
  const visible =
    selected === "All" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.category === selected);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Tech Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Technical Skills
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                selected === cat
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((group) => {
          const Icon = ICONS[group.category] ?? Layout;
          return (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <Icon className="h-4 w-4" />
                </span>
                {group.category}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
