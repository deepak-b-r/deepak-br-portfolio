"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import ParticleBackground from "./ParticleBackground";
import { portfolio } from "@/config/portfolio";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pt-36">
      {/* Backdrop: grid + animated gradient orbs + particle network */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-10 h-96 w-96 animate-drift rounded-full bg-sky-500/20 blur-3xl dark:bg-sky-500/15"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-40 h-96 w-96 animate-drift rounded-full bg-violet-500/20 blur-3xl [animation-delay:-6s] dark:bg-violet-500/15"
      />
      <ParticleBackground />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              <Sparkles size={14} />
              {portfolio.badge}
            </span>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-7 font-sans text-sm font-semibold uppercase tracking-[0.25em] text-sky-500 dark:text-sky-400"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-2 font-display text-4xl font-bold leading-[1.1] text-slate-900 dark:text-white sm:text-5xl xl:text-6xl"
          >
            {portfolio.name}
          </motion.h1>

          <motion.h2
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-4 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 bg-clip-text font-display text-2xl font-bold leading-snug text-transparent sm:text-3xl"
          >
            {portfolio.headline}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-3 font-display text-base font-medium text-slate-700 dark:text-slate-200 sm:text-lg"
          >
            {portfolio.subHeadline}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {portfolio.intro}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.46 }}
            className="mt-4 font-sans text-sm text-slate-500 dark:text-slate-400"
          >
            {portfolio.title}
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.54 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/25 transition hover:shadow-sky-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Explore My Projects
              <ArrowDown size={16} />
            </a>
            <a
              href={portfolio.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-7 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-sky-400 hover:text-sky-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.62 }}
            className="mt-9 flex items-center gap-3"
          >
            {[
              { href: portfolio.socials.github, label: "GitHub profile", Icon: Github },
              { href: portfolio.socials.linkedin, label: "LinkedIn profile", Icon: Linkedin },
              { href: portfolio.socials.email, label: "Send an email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/70 text-slate-600 transition hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                <Icon size={19} />
              </a>
            ))}
            <span className="ml-2 hidden font-sans text-xs text-slate-400 sm:block">
              {portfolio.location}
            </span>
          </motion.div>
        </div>

        {/* Abstract developer visual — glass code card */}
        <motion.div
          initial={{ opacity: 0, y: 32, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          aria-hidden="true"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sky-500/20 via-transparent to-violet-500/20 blur-2xl" />
          <div className="relative animate-float-slow rounded-3xl border border-slate-200/80 bg-white/80 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/40">
            <div className="flex items-center gap-2 border-b border-slate-200/70 px-5 py-3.5 dark:border-white/5">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-xs text-slate-400">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-slate-700 dark:text-slate-300">
              <code>
                <span className="text-violet-500 dark:text-violet-300">const</span>{" "}
                <span className="text-sky-600 dark:text-sky-300">developer</span> = {"{"}
                {"\n"}  name: <span className="text-emerald-600 dark:text-emerald-300">&quot;Deepak B R&quot;</span>,
                {"\n"}  role: <span className="text-emerald-600 dark:text-emerald-300">&quot;AI Engineer&quot;</span>,
                {"\n"}  stack: [
                <span className="text-emerald-600 dark:text-emerald-300">&quot;Next.js&quot;</span>,{" "}
                <span className="text-emerald-600 dark:text-emerald-300">&quot;Python&quot;</span>,{" "}
                <span className="text-emerald-600 dark:text-emerald-300">&quot;Java&quot;</span>],
                {"\n"}  focus: <span className="text-emerald-600 dark:text-emerald-300">&quot;Intelligent Systems&quot;</span>,
                {"\n"}  buildsFor: <span className="text-emerald-600 dark:text-emerald-300">&quot;Real-World Problems&quot;</span>,
                {"\n"}  available: <span className="text-amber-500">true</span>,
                {"\n"}{"}"};
              </code>
            </pre>
            <div className="flex items-center justify-between border-t border-slate-200/70 px-5 py-3.5 font-mono text-xs text-slate-400 dark:border-white/5">
              <span>AI · Full Stack · IoT</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                open to work
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="relative z-10 mx-auto mt-16 flex w-fit flex-col items-center gap-1 text-slate-400 transition hover:text-sky-500 dark:hover:text-sky-300"
      >
        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.25em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
