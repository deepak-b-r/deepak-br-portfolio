"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}
    >
      <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-sky-500 dark:text-sky-400">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-[2rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>
      ) : null}
      <div
        className={`mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 ${
          centered ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
