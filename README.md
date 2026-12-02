# Deepak B R — Portfolio

Personal portfolio website of **Deepak B R** — AI Engineer, Full Stack Developer, Problem Solver.

**Live demo:** https://deepak-br-portfolio.vercel.app

## About

A single-page portfolio built with Next.js, TypeScript and Tailwind CSS. It presents real
projects, hackathon experience and education — no template filler. All content is
centralised in `src/config/portfolio.ts`, so the whole site can be updated from one file.

## Features

- **Hero** — canvas particle-network background, animated headline, custom cursor glow
  with spark trail (desktop only; native text cursor still appears over text)
- **About** — story, highlights and animated stat counters
- **Skills** — skills dashboard with proficiency levels
- **AI & Full Stack sections** — what I build with AI services and full-stack tooling
- **Projects** — filterable project cards (All / Full Stack / AI / IoT), each with a
  problem statement, features, stack chips, GitHub link and an expandable case study:
  - **FindIt** — voice-guided object finder for blind and low-vision users
  - **PitWatch** — smart pothole mapping (ESP32 + accelerometer + live map)
  - **Hotel & Library Management Systems** — Flask + SQLite management apps
  - **FinTrack** — monthly expense tracker, split by category
- **Experience** — timeline: FinTrack → AWS Hackathon → iQOO Hackathon 2026 (Grand
  Finalist) → Hacktivate 2026. Each card has an **Add photos** option — uploaded
  photos are saved in that visitor's own browser (localStorage) and shown as a
  gallery with a click-to-enlarge viewer.
- **Education** — B.E. in Computer Science & Engineering, Nitte Meenakshi Institute
  of Technology, 2024–2028
- **Contact** — working contact form backed by a Next.js API route
  (`POST /api/contact`); messages are stored in `data/messages.json`
- **Dark / light themes**, formal typography (Source Serif 4 headings, Inter body),
  fully responsive

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animation | Framer Motion |
| Icons | Lucide React |
| Backend | Next.js API route (`src/app/api/contact`) — no separate server needed |
| Deployment | Vercel |

## Project Structure

```
├── public/
│   └── resume.pdf            # downloadable resume
├── screenshots/              # screenshots of the live site
├── src/
│   ├── app/
│   │   ├── api/contact/      # contact form API route (the "backend")
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/           # Hero, About, Skills, Projects, Experience, ...
│   └── config/
│       └── portfolio.ts      # all site content — edit here
├── package.json
└── README.md
```

## Installation & Running

### Prerequisites

- **Node.js 18 or newer** (developed with Node.js 24)
- npm (comes with Node.js)

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/deepak-b-r/deepak-br-portfolio.git
cd deepak-br-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open http://localhost:3000 in your browser. The page reloads automatically as you edit.

### Production build

```bash
npm run build   # creates an optimised production build
npm start       # serves the production build on http://localhost:3000
```

### Deploy

The site is deployed on Vercel — connect this repository in the
[Vercel dashboard](https://vercel.com/new) and every push to the main branch
deploys automatically. Or deploy from the CLI:

```bash
npx vercel --prod
```

## Screenshots

![Homepage hero](screenshots/hero.png)

![Projects](screenshots/projects.png)

![Experience timeline](screenshots/experience.png)

## Contact Form Note

On Vercel (serverless) the contact form's `data/messages.json` storage is
ephemeral — messages are accepted and stored while the deployment lives, but
they are not a permanent inbox. For a permanent inbox, point the form at an
email service or a database instead.

## Contact

- **Email:** brdeepak0126@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/deepak-br-991b81392
- **GitHub:** https://github.com/deepak-b-r
