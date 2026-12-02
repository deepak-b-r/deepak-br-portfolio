"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  LayoutDashboard,
  ServerCog,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/config/portfolio";

const categoryIcons: Record<string, LucideIcon> = {
  languages: Code2,
  ai: BrainCircuit,
  frontend: LayoutDashboard,
  backend: ServerCog,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/[0.07]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="The tools I build with."
          description="A practical stack, learned by shipping real projects — every item here is something I have actually used in working software."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
                className="group rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/40 dark:hover:shadow-sky-500/5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 text-sky-500 transition group-hover:from-sky-500 group-hover:to-violet-500 group-hover:text-white dark:text-sky-400">
                    <Icon size={21} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {category.blurb}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
