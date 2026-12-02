"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Check,
  CloudUpload,
  Database,
  KeyRound,
  MonitorSmartphone,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fullStackSection } from "@/config/portfolio";

const flowIcons: Record<string, LucideIcon> = {
  frontend: MonitorSmartphone,
  api: ServerCog,
  auth: KeyRound,
  db: Database,
  ai: BrainCircuit,
  deploy: CloudUpload,
};

export default function FullStackSection() {
  return (
    <section id="fullstack" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={fullStackSection.eyebrow}
          title={fullStackSection.title}
          description={fullStackSection.description}
        />

        {/* Architecture flow */}
        <motion.ol
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center"
          aria-label="Application architecture flow"
        >
          {fullStackSection.flow.map((step, i) => {
            const Icon = flowIcons[step.id] ?? ServerCog;
            return (
              <li key={step.id} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row">
                <div className="w-full rounded-3xl border border-slate-200/80 bg-white/70 px-5 py-5 text-center backdrop-blur transition hover:-translate-y-1 hover:border-sky-300 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/40 lg:min-h-[132px]">
                  <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/20">
                    <Icon size={20} />
                  </span>
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {step.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {step.detail}
                  </p>
                </div>
                {i < fullStackSection.flow.length - 1 && (
                  <>
                    <ArrowRight
                      size={20}
                      className="hidden shrink-0 text-sky-400 lg:block"
                      aria-hidden="true"
                    />
                    <ArrowDown
                      size={20}
                      className="shrink-0 text-sky-400 lg:hidden"
                      aria-hidden="true"
                    />
                  </>
                )}
              </li>
            );
          })}
        </motion.ol>

        {/* Capability checklist */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2">
          {fullStackSection.capabilities.map((item, i) => (
            <motion.p
              key={item}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-violet-500 text-white">
                <Check size={13} strokeWidth={3} />
              </span>
              {item}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
