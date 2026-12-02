"use client";

import { motion } from "framer-motion";
import {
  Bot,
  BrainCircuit,
  Eye,
  Mic,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { aiSection } from "@/config/portfolio";

const capabilityIcons: Record<string, LucideIcon> = {
  "ai-apps": Bot,
  llm: Sparkles,
  voice: Mic,
  vision: Eye,
  automation: BrainCircuit,
  data: TrendingUp,
};

function PipelineVisual() {
  const steps = aiSection.pipeline;
  const cx = (i: number) => 70 + i * 165;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <p className="relative mb-6 text-center font-sans text-xs uppercase tracking-[0.25em] text-slate-400">
        How my AI systems think
      </p>
      <svg
        viewBox="0 0 800 120"
        className="relative mx-auto w-full max-w-3xl"
        role="img"
        aria-label={`AI pipeline: ${steps.join(", ")}`}
      >
        <defs>
          <linearGradient id="pipeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        {steps.slice(0, -1).map((_, i) => (
          <line
            key={`link-${steps[i]}`}
            x1={cx(i) + 34}
            y1={60}
            x2={cx(i + 1) - 34}
            y2={60}
            stroke="url(#pipeGrad)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="animate-dash"
          />
        ))}
        {steps.map((step, i) => (
          <g key={step}>
            <motion.circle
              cx={cx(i)}
              cy={60}
              r={30}
              fill="rgba(56,189,248,0.10)"
              stroke="url(#pipeGrad)"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              style={{ transformOrigin: `${cx(i)}px 60px` }}
            />
            <text
              x={cx(i)}
              y={65}
              textAnchor="middle"
              className="fill-slate-700 font-sans text-[13px] font-semibold dark:fill-slate-100"
            >
              {step}
            </text>
          </g>
        ))}
      </svg>
      <p className="relative mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        Every intelligent feature I build follows the same loop — sense the world,
        understand what it means, decide what to do, act on it, and get better.
      </p>
    </div>
  );
}

export default function AISection() {
  return (
    <section id="ai" className="relative scroll-mt-24 overflow-hidden py-24">
      <div
        aria-hidden="true"
        className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/[0.08]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={aiSection.eyebrow}
          title={aiSection.title}
          description={aiSection.description}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiSection.capabilities.map((cap, i) => {
            const Icon = capabilityIcons[cap.id] ?? BrainCircuit;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-violet-400/40"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/15 to-sky-500/15 text-violet-500 transition group-hover:from-violet-500 group-hover:to-sky-500 group-hover:text-white dark:text-violet-300">
                  <Icon size={21} />
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {cap.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-8"
        >
          <PipelineVisual />
        </motion.div>
      </div>
    </section>
  );
}
