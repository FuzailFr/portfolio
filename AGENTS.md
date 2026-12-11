<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Panduan AI Coding Agent (`porto`)

> **Rujukan Wajib:** Baca [`prd.md`](./prd.md) untuk spesifikasi fitur/produk dan [`design.md`](./design.md) untuk token warna, tipografi, layout, dan aturan anti-AI-slop sebelum melakukan modifikasi.

---

## 1. Ringkasan Proyek & Stack

- **Nama:** Portfolio Web — Fuzail Fazle Rabbi (`https://fuzaildev.web.id`)
- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 (Strict)
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` + CSS custom properties di `app/globals.css`)
- **Analytics:** `@vercel/analytics/next`
- **Icons:** `lucide-react` dan `react-icons/si`

---

## 2. Struktur Direktori

- `app/` — Route App Router (`/`, `/projects`, `/about`, `/contact`), `layout.tsx` (font, metadata, JSON-LD, anti-FOUC theme script), `globals.css` (design tokens), `error.tsx`, `not-found.tsx`, `loading.tsx`, `template.tsx`, `robots.ts`, `sitemap.ts`.
- `components/` — Komponen UI modular (`Navbar`, `CommandPalette`, `Hero`, `TechMarquee`, `StatsStrip`, `LanguageDistribution`, `RecentActivity`, `FeaturedProjectCard`, `ProjectsFilter`, `About`, `Experience`, `Contact`, `Support`, `Footer`, `ScrollReveal`, `TechIcon`).
- `data/featured-projects.ts` — Daftar proyek unggulan terkurasi (`FEATURED_PROJECTS`).
- `lib/github.ts` — Client GitHub REST API (`FuzailFr`), ISR/cache helpers, fallback statis offline, dan sanitasi URL (`sanitizeGithubUrl`, `sanitizeWebUrl`).
- `types/github.ts` — Definisi tipe `GithubRepository`.
- `public/` — Aset statis (`cv.pdf`, `og-image.png`, `images/saweria-qr.png`).

---

## 3. Perintah Verifikasi Wajib

Jalankan setelah melakukan perubahan kode sebelum menyatakan tugas selesai:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Untuk pengembangan lokal:

```bash
npm run dev
```

---

## 4. Aturan Modifikasi & Guardrails

1. **Next.js 16 & Server/Client Boundary:**
   - Default komponen di `app/` dan `components/` adalah Server Component. Hanya tambahkan `"use client"` jika komponen memakai hooks, event listener browser, atau state interaktif (contoh: `Navbar.tsx`, `CommandPalette.tsx`, `ProjectsFilter.tsx`).
   - Pertahankan `export const revalidate = 900;` pada halaman yang mengambil data GitHub (`/`, `/projects`, `/about`).
2. **Styling & Design Tokens (`design.md`):**
   - Gunakan token CSS dari `app/globals.css` dengan sintaks Tailwind v4 (`bg-(--surface)`, `text-(--text-primary)`, `border-(--border)`).
   - **Dilarang** menuliskan warna hex hardcoded atau kelas warna bawaan Tailwind (`bg-zinc-*`, `text-gray-*`) pada komponen.
   - Uji perubahan di Mode Gelap (`[data-theme="dark"]`) dan Mode Terang (`[data-theme="light"]`).
   - Gunakan container `mx-auto max-w-7xl px-4 sm:px-8` agar lebar halaman konsisten.
3. **Data Proyek & Integrasi GitHub:**
   - Saat menambah atau mengubah proyek di `data/featured-projects.ts`, pastikan field `repoName` cocok (case-insensitive) dengan nama repo di GitHub agar deduplikasi di `app/projects/page.tsx` dan `enrichFeaturedProjects` di `lib/github.ts` bekerja akurat.
   - Setiap URL eksternal dari API wajib melewati `sanitizeWebUrl` / `sanitizeGithubUrl` sebelum dirender.
   - Jangan melempar uncaught error jika GitHub API rate-limited/timeout; pertahankan fallback `FALLBACK_PROFILE` dan `FALLBACK_REPOSITORIES`.
4. **Keamanan & CSP (`next.config.ts`):**
   - Jika menambah domain gambar, script, atau endpoint fetch eksternal baru, perbarui `ContentSecurityPolicy` dan `images.remotePatterns` di `next.config.ts`.
   - Jangan menyimpan rahasia atau `GITHUB_TOKEN` di variabel `NEXT_PUBLIC_*`.
5. **Bahasa & Copywriting:**
   - Gunakan Bahasa Indonesia yang natural dan ringkas untuk narasi UI, serta istilah teknis bahasa Inggris yang lazim bila perlu. Hindari buzzword AI generik.
