"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, ImagePlus, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { timeline } from "@/config/portfolio";

function loadStoredPhotos(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((p) => typeof p === "string") : [];
  } catch {
    return [];
  }
}

function downscale(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 1280;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unavailable"));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image"));
    };
    img.src = url;
  });
}

function ExperiencePhotos({ storageKey }: { storageKey: string }) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPhotos(loadStoredPhotos(storageKey));
    setLoaded(true);
  }, [storageKey]);

  const persist = (next: string[]) => {
    setPhotos(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setNote("");
    } catch {
      setNote("Browser storage is full — new photos show for this visit only.");
    }
  };

  const onFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const added: string[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) continue;
      try {
        added.push(await downscale(file));
      } catch {
        // skip unreadable file
      }
    }
    if (added.length > 0) persist([...photos, ...added]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const remove = (index: number) => {
    persist(photos.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-4">
      {loaded && photos.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((src, i) => (
            <div key={`${i}-${src.slice(0, 24)}`} className="group relative">
              <button
                type="button"
                onClick={() => setViewing(src)}
                className="block h-full w-full cursor-pointer overflow-hidden rounded-xl"
                aria-label={`View photo ${i + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Experience photo ${i + 1}`}
                  className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </button>
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-3 inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-sky-400 hover:text-sky-600 dark:border-white/20 dark:text-slate-300 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
      >
        <ImagePlus size={14} />
        Add photos
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => onFiles(e.target.files)}
      />
      {note && <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">{note}</p>}

      {viewing && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setViewing(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={viewing}
            alt="Experience photo enlarged"
            className="max-h-[88vh] max-w-full rounded-2xl object-contain"
          />
          <button
            type="button"
            onClick={() => setViewing(null)}
            aria-label="Close photo viewer"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="The journey so far."
          description="Projects and hackathons — every step taught me something a classroom couldn't."
        />

        <div className="relative">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-sky-400 via-violet-400 to-transparent sm:left-1/2"
          />
          <div className="space-y-10">
            {timeline.map((item, i) => {
              const leftSide = i % 2 === 0;
              return (
                <motion.div
                  key={`${item.title}-${item.org}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex gap-6 pl-14 sm:w-1/2 sm:pl-0 ${
                    leftSide
                      ? "sm:pr-14 sm:text-right"
                      : "sm:ml-auto sm:pl-14"
                  }`}
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 flex h-10 w-10 items-center justify-center rounded-full border border-sky-300 bg-white text-sky-500 shadow-lg shadow-sky-500/10 dark:border-sky-400/30 dark:bg-panel dark:text-sky-300 ${
                      leftSide
                        ? "left-0 sm:-right-5 sm:left-auto"
                        : "left-0 sm:-left-5"
                    }`}
                  >
                    <Briefcase size={16} />
                  </span>

                  <article className="w-full rounded-3xl border border-slate-200/80 bg-white/70 p-6 text-left backdrop-blur transition hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-sky-400/40">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        leftSide ? "sm:justify-end" : ""
                      }`}
                    >
                      <span className="rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-3 py-1 font-sans text-[11px] font-semibold text-white">
                        {item.period}
                      </span>
                      <span className="rounded-full border border-slate-300/70 px-3 py-1 font-sans text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-sky-600 dark:text-sky-300">
                      {item.org}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                    <ExperiencePhotos storageKey={`exp-photos:${item.title}`} />
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
