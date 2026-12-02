import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, portfolio } from "@/config/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200/70 py-12 dark:border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-display text-xl font-semibold text-slate-900 dark:text-white"
        >
          <span className="text-sky-500">&lt;</span>
          {portfolio.name.replace(/\s/g, "")}
          <span className="text-violet-500"> /&gt;</span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-500 transition hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {[
            { href: portfolio.socials.github, label: "GitHub", Icon: Github },
            { href: portfolio.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: portfolio.socials.email, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-400 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        <div className="space-y-1">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {year} {portfolio.name} · {portfolio.location}
          </p>
          <p className="font-sans text-xs text-slate-400 dark:text-slate-500">
            Designed & built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
