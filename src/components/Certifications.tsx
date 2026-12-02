"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/config/portfolio";

/**
 * Config-driven: renders nothing while `certifications` in
 * src/config/portfolio.ts is empty. Add an entry there and this
 * section appears automatically.
 */
export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & certifications."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.article
              key={`${cert.name}-${cert.issuer}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-sky-300 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/40"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/15 to-rose-500/15 text-amber-500">
                <Award size={21} />
              </span>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {cert.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {cert.issuer} · {cert.date}
              </p>
              {cert.url ? (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-300"
                >
                  View credential <ExternalLink size={14} />
                </a>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
