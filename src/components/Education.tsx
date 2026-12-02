"use client";

import { motion } from "framer-motion";
import { BookOpen, CalendarRange, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "@/config/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Education" title="Where I'm learning the craft." />

        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/70 p-8 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-sky-500/20 to-violet-500/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 sm:flex-row">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-violet-500 text-white shadow-xl shadow-sky-500/25">
              <GraduationCap size={30} />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {education.degree}
              </h3>
              <p className="mt-1 text-lg font-medium text-sky-600 dark:text-sky-300">
                {education.college}
              </p>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} /> {education.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarRange size={15} /> {education.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={15} /> {education.status}
                </span>
              </div>

              <p className="mt-6 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                Relevant Coursework
              </p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Relevant coursework">
                {education.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
