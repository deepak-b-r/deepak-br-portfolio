"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Check,
  ChevronDown,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  portfolio,
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "@/config/portfolio";

const categoryVisuals: Record<
  ProjectCategory,
  { Icon: LucideIcon; gradient: string }
> = {
  "Full Stack": { Icon: Layers, gradient: "from-sky-500 via-blue-600 to-indigo-600" },
  AI: { Icon: BrainCircuit, gradient: "from-violet-500 via-purple-600 to-fuchsia-600" },
  IoT: { Icon: Cpu, gradient: "from-emerald-500 via-teal-600 to-cyan-600" },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const { Icon, gradient } = categoryVisuals[project.category];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:border-sky-300 hover:shadow-2xl hover:shadow-sky-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/40"
    >
      {/* Custom visual preview */}
      <div
        className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${gradient}`}
        aria-hidden="true"
      >
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-xl" />
        <div className="absolute -bottom-10 -left-6 h-32 w-32 rounded-full bg-black/10 blur-xl" />
        <Icon
          size={74}
          strokeWidth={1.1}
          className="relative text-white/90 drop-shadow-lg transition duration-500 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
          {project.category}
        </span>
        {project.highlight ? (
          <span className="absolute bottom-4 left-4 right-4 truncate rounded-full bg-black/25 px-3 py-1 text-center font-sans text-[11px] text-white backdrop-blur">
            {project.highlight}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-rose-500 dark:text-rose-400">
          The Problem
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.problem}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-slate-900/5 px-2.5 py-1 font-sans text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="mt-5 rounded-2xl bg-sky-500/[0.07] p-4 text-sm leading-relaxed text-slate-600 dark:bg-sky-400/[0.06] dark:text-slate-300">
                {project.caseStudy}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center gap-3 pt-1">
          <a
            href={project.githubUrl ?? portfolio.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={16} />
            GitHub
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
            >
              Case Study
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Work I'm proud to show."
          description="Real projects, built for real problems — an AI accessibility app, an IoT safety system and complete full-stack products."
        />

        {/* Filter bar */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                filter === f
                  ? "bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/25"
                  : "border border-slate-300/80 text-slate-600 hover:border-sky-400 hover:text-sky-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
