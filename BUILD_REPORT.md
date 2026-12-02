# Portfolio — Build Report

**Site:** Personal portfolio for **Deepak B R** — AI Engineer | Full Stack Developer | Problem Solver
**Location:** `~/workspace/portfolio`
**Built:** 2026-11-01

## Stack

- **Next.js 15.5.28** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS 3.4** (class-based dark mode, dark theme is the default)
- **Framer Motion 12** (scroll-triggered animations, layout-animated filtering)
- **Lucide React** icons
- Fonts (Google Fonts): Space Grotesk (headings), Inter (body), JetBrains Mono (accents)

## Verification results (all passed ✅)

| Check | Result |
|---|---|
| `npm install` | 110 packages, no errors |
| `npm run build` | ✅ Compiled successfully, **zero TypeScript/build errors** |
| Homepage route `/` | Static prerender, 62.5 kB (165 kB first load JS) |
| `GET /` on prod server | HTTP 200, correct `<title>` |
| `GET /api/contact` | `{"ok":true,"service":"contact-api","status":"ready"}` |
| `POST /api/contact` (valid) | `{"ok":true}` — message appended to `data/messages.json` |
| `POST /api/contact` (invalid) | HTTP 400 — server-side validation rejects bad input |
| `GET /resume.pdf` | HTTP 200, 20,867 bytes (Deepak's real CV) |

Test message used during verification was removed afterwards, so the message store starts clean.

## Page sections (in order)

1. **Navbar** — animated entrance, scroll-aware glass bar, mobile menu, dark/light theme toggle, Resume button
2. **Hero** — canvas particle/node-network background, animated gradient orbs, grid backdrop, floating tech labels (Python, React, Java, AI/ML, Next.js, TypeScript), availability badge, CTAs (Explore Projects, Download Resume), GitHub/LinkedIn/Email icons, glass "developer.ts" code card
3. **About** — story + highlights + **animated stat counters** (10+ Projects, 15+ Technologies, 3 Hackathons)
4. **Skills** — 6 interactive category cards (Languages, AI & ML, Frontend, Backend, Databases, Tools) — only skills Deepak has actually demonstrated
5. **Featured Projects** — filterable (All / Full Stack / AI / IoT) with layout animations; each card has a custom gradient visual, problem statement, features, stack chips, GitHub button, and an expandable **Case Study**; the 4 real projects: FindIt, PitWatch, Hotel & Library Systems, FinTrack
6. **AI & ML** — "Exploring the Intelligence Behind Technology" + 6 capability cards + animated SVG pipeline (Sense → Understand → Decide → Act → Learn)
7. **Full Stack** — "From Frontend to Backend. From Idea to Deployment." + architecture flow (Frontend → Backend APIs → Authentication → Database → AI Integration → Deployment) + capability checklist
8. **Experience** — alternating vertical timeline (FinTrack, AWS Hackathon, iQOO Grand Finalist, Hacktivate)
9. **Education** — NMIT card with coursework chips
10. **Certifications** — config-driven; **currently hidden** because the config array is empty (add an entry in the config and it appears automatically)
11. **Contact** — "Have an Idea? Let's Build Something Intelligent." Info cards (email, phone, location, GitHub, LinkedIn) + validated form. Success is shown **only** after `/api/contact` validates server-side and successfully appends the message to `data/messages.json`
12. **Footer** + back-to-top button, smooth scrolling, SEO metadata (title/description/keywords/OpenGraph), semantic HTML, responsive mobile → desktop, `prefers-reduced-motion` respected

## ✏️ Editing content — one file

**Everything personal lives in `src/config/portfolio.ts`**: name, titles, headline, intro, email/phone/location, socials, SEO text, about paragraphs + stats, skill categories, projects (incl. filters, highlights, case studies), AI capabilities, full-stack flow, timeline, education, certifications, nav links. Edit that file and rebuild — no component changes needed.

To add a certification later, append to the `certifications` array in the config:
```ts
{ name: "…", issuer: "…", date: "…", url: "https://…" }
```

## Project structure

```
portfolio/
├── public/resume.pdf            ← Deepak's CV (Download Resume serves this)
├── data/                        ← contact messages land here (messages.json, auto-created)
├── src/
│   ├── config/portfolio.ts      ← ⭐ ALL content — edit this one file
│   ├── app/
│   │   ├── layout.tsx           ← fonts, SEO metadata, theme init
│   │   ├── page.tsx             ← section assembly
│   │   ├── globals.css
│   │   └── api/contact/route.ts← validated contact endpoint (GET status / POST store)
│   └── components/              ← Navbar, Hero, ParticleBackground, About, Skills,
│                                  Projects, AISection, FullStackSection, Experience,
│                                  Education, Certifications, Contact, Footer,
│                                  BackToTop, SectionHeading
```

## Run & deploy

```bash
cd ~/workspace/portfolio
npm install
npm run dev        # local dev at http://localhost:3000
npm run build      # production build
npm run start      # production server
```

**Deploy:** any Node host or Vercel (`vercel` in this folder). Note: the contact form stores messages in `data/messages.json` on the server filesystem — on serverless hosts with ephemeral storage (e.g. Vercel), swap the store in `src/app/api/contact/route.ts` for an email service or database later; the route is isolated so that's a one-file change.

**Honesty note:** No content was invented — projects, skills, stats, timeline and education are exactly Deepak's real record. Skills he hasn't demonstrated (Spring Boot, MongoDB, Deep Learning, etc.) were deliberately excluded, and the template's example projects (ScamShield, Smart Expense) were not used.
