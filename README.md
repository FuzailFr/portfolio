# Portfolio — Fuzail Fazle Rabbi

Personal portfolio and technical showcase of **Fuzail Fazle Rabbi** ([fuzaildev.web.id](https://fuzaildev.web.id)). Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

---

## Features

- **App Router Architecture:** Modular routing (`/`, `/projects`, `/about`, `/contact`) with custom loading, error, and 404 boundaries, plus `robots.ts` and `sitemap.ts`.
- **Server-Side GitHub Integration:** Dynamic repository data, language distribution, and recent activity fetched server-side with Incremental Static Regeneration (15-minute `revalidate = 900`) and static offline fallbacks.
- **Interactive UI:** Keyboard-first Command Palette (`Ctrl+K` / `Cmd+K`), scroll progress indicator, animated GitHub stats counter, interactive language distribution bar, project stack filter, skill relation highlighting, and quick copy-to-clipboard actions.
- **Design & Accessibility:** Dual-theme Dark (*Slate-Charcoal*) & Light (*Soft Mist Slate*) with zero-FOUC initialization, View Transitions API support, WCAG AA+ contrast, and `prefers-reduced-motion` compliance.
- **Production Hardening:** Strict HTTP security headers (`Content-Security-Policy`, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and URL sanitization (`sanitizeWebUrl` / `sanitizeGithubUrl`).

---

## Documentation

- [`prd.md`](./prd.md) — Product Requirements Document
- [`design.md`](./design.md) — Design System, CSS Tokens & Anti-AI-Slop Specification
- [`AGENTS.md`](./AGENTS.md) — AI Coding Agent Guidelines & Verification Rules

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **UI Library** | React 19 |
| **Language** | TypeScript 5 (Strict Mode) |
| **Styling** | Tailwind CSS v4 & PostCSS |
| **Icons** | Lucide React & Simple Icons (`react-icons/si`) |
| **Analytics** | Vercel Analytics |

---

## Getting Started

### Prerequisites
Node.js 18.18+ or later.

### Installation

```bash
# 1. Clone repository
git clone https://github.com/FuzailFr/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Environment Variables

Create a `.env.local` file in the root directory if needed (never commit `.env*` files):

```env
# Canonical site URL for metadata
NEXT_PUBLIC_SITE_URL=https://fuzaildev.web.id

# Optional: GitHub token to increase API rate limit (60 -> 5,000 req/hr, server-side only)
GITHUB_TOKEN=
```

---

## Deployment

Deployed on [Vercel](https://vercel.com):

1. Import the repository in the Vercel Dashboard or deploy via Vercel CLI (`vercel --prod`).
2. (Optional) Set `NEXT_PUBLIC_SITE_URL` and `GITHUB_TOKEN` under **Environment Variables**.
3. Automatic builds and SSL certificates are provisioned on every push to `main`.
