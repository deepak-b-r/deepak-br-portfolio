"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  XCircle,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/config/portfolio";

type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  "w-full rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none backdrop-blur transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:placeholder:text-slate-500";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const set = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof typeof form, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) next.subject = "Please enter a subject.";
    if (form.message.trim().length < 10)
      next.message = "Tell me a little more (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data: unknown = await res.json().catch(() => null);
      const ok =
        res.ok &&
        data !== null &&
        typeof data === "object" &&
        (data as { ok?: unknown }).ok === true;
      if (ok) {
        // Success is shown ONLY because the server confirmed the save.
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        const message =
          data !== null &&
          typeof data === "object" &&
          typeof (data as { error?: unknown }).error === "string"
            ? ((data as { error: string }).error as string)
            : "Something went wrong. Please email me directly.";
        setServerMessage(message);
        setStatus("error");
      }
    } catch {
      setServerMessage("Network error. Please email me directly.");
      setStatus("error");
    }
  };

  const infoCards = [
    {
      Icon: Mail,
      label: "Email",
      value: portfolio.email,
      href: portfolio.socials.email,
    },
    {
      Icon: Phone,
      label: "Phone",
      value: portfolio.phone,
      href: `tel:${portfolio.phone.replace(/\s/g, "")}`,
    },
    {
      Icon: MapPin,
      label: "Location",
      value: portfolio.location,
      href: undefined,
    },
    {
      Icon: Github,
      label: "GitHub",
      value: "github.com/deepak-b-r",
      href: portfolio.socials.github,
    },
    {
      Icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/deepak-br-991b81392",
      href: portfolio.socials.linkedin,
    },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-72 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/[0.07]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have an Idea? Let's Build Something Intelligent."
          description="Internships, freelance projects, collaborations — or just a good conversation about AI and building software. My inbox is open."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="space-y-3"
          >
            {infoCards.map(({ Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 text-sky-500 dark:text-sky-400">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      {label}
                    </span>
                    <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                      {value}
                    </span>
                  </span>
                </>
              );
              const classes =
                "flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur transition dark:border-white/10 dark:bg-white/[0.04]";
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className={`${classes} hover:-translate-y-0.5 hover:border-sky-300 dark:hover:border-sky-400/40`}
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className={classes}>
                  {inner}
                </div>
              );
            })}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[2rem] border border-slate-200/80 bg-white/70 p-6 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Sharma"
                  value={form.name}
                  onChange={set("name")}
                  className={inputClasses}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={set("email")}
                  className={inputClasses}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Internship opportunity / project idea…"
                value={form.subject}
                onChange={set("subject")}
                className={inputClasses}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
              )}
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell me about your idea, role, or project…"
                value={form.message}
                onChange={set("message")}
                className={`${inputClasses} resize-none`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sky-500/25 transition hover:shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>

            {status === "success" && (
              <p
                role="status"
                className="mt-4 flex items-start gap-2 rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-300"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                Message received — thank you! I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300"
              >
                <XCircle size={18} className="mt-0.5 shrink-0" />
                {serverMessage}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
