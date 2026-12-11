# PRD.md — Product Requirements Document

> **Proyek:** Portfolio Web — Fuzail Fazle Rabbi (`fuzaildev.web.id`)  
> **Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Vercel Analytics  
> **Status:** Living Document (Baseline untuk revisi & modifikasi)

---

## 1. Ringkasan Produk & Tujuan

Website ini adalah portofolio profesional dan etalase teknis milik **Fuzail Fazle Rabbi** (`FuzailFr`), seorang Software Engineer & mahasiswa S1 Teknik Informatika (Universitas Esa Unggul — Kampus Bekasi) dengan fokus pada **Backend Systems** dan **Artificial Intelligence**.

### Tujuan Utama
1. **Bukti Kompetensi Teknis Secara Nyata:** Menampilkan proyek unggulan terkurasi sekaligus data repositori GitHub secara dinamis (bukan angka atau statistik palsu).
2. **Konversi Peluang Karir:** Memudahkan rekruter, hiring manager, dan kolaborator meninjau profil, mengunduh CV (`/cv.pdf`), dan menghubungi pemilik melalui saluran prioritas (LinkedIn, GitHub, Instagram, Threads).
3. **Kualitas Produksi:** Cepat dimuat (ISR 900 detik + fallback offline), aman (CSP, HSTS, sanitasi URL), aksesibel (WCAG AA+, `prefers-reduced-motion`), dan zero-FOUC pada tema gelap/terang.

---

## 2. Target Pengguna

| Segmen | Kebutuhan Utama | Jalur Utama di Web |
| :--- | :--- | :--- |
| **Rekruter / HR / Tech Lead** | Ringkasan profil, keahlian, pengalaman kerja/magang, proyek nyata, dan CV PDF. | `/` (Hero, Stats, Featured Projects) → `/about` → Download `/cv.pdf` → `/contact` |
| **Sesama Developer / Kolaborator** | Kode sumber, arsitektur proyek, distribusi bahasa, dan aktivitas repo terbaru. | `/` (Language Distribution, Recent Activity) → `/projects` (Filter stack) → GitHub |
| **Pengguna Cepat / Power User** | Navigasi instan dan aksi cepat tanpa banyak klik. | `Ctrl+K` / `Cmd+K` (`CommandPalette`) |

---

## 3. Arsitektur Halaman & Fitur

### 3.1 Navigasi Global & Shell
- **Navbar (`components/Navbar.tsx`):**
  - Rute utama: Home (`/`), Projects (`/projects`), About (`/about`), Contact (`/contact`).
  - Toggle tema Gelap/Terang menggunakan `View Transitions API` (dengan fallback ringan & reset `prefers-reduced-motion`), tersimpan di `localStorage("theme")` dan diinisialisasi di `<head>` (`app/layout.tsx`) untuk mencegah FOUC.
  - Tombol pemicu & shortcut global `Ctrl+K` / `Cmd+K` untuk membuka `CommandPalette`.
  - Auto-scroll ke atas saat berpindah rute (kecuali terdapat hash anchor).
- **Command Palette (`components/CommandPalette.tsx`):**
  - Pencarian real-time untuk Navigasi halaman, Proyek Unggulan (`FEATURED_PROJECTS`), dan Aksi Cepat (toggle tema, salin URL, unduh CV, tautan GitHub/LinkedIn).
  - Navigasi keyboard penuh (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`) serta body scroll lock saat terbuka.
- **Footer (`components/Footer.tsx`):**
  - Hak cipta dinamis (`© {CURRENT_YEAR} Fuzail Fazle Rabbi`) dan tautan eksternal (`GitHub` dengan `rel="noopener noreferrer me"`, `LinkedIn`, `Instagram`, `Threads`).
- **System Boundaries:**
  - `app/loading.tsx`, `app/error.tsx`, `app/not-found.tsx`, `app/template.tsx`, `app/robots.ts`, `app/sitemap.ts`.

### 3.2 Halaman Beranda (`/`, `app/page.tsx`)
Menggunakan ISR (`revalidate = 900`, setiap 15 menit) dengan `Promise.all([getGithubProfile(), getGithubRepositories()])`:
1. **Hero (`components/Hero.tsx`):**
   - Layout 2-kolom asimetris (`1.5fr 1fr`), badge status ketersediaan (`Tersedia untuk magang & posisi Software Engineer`), lokasi (`Bekasi, Indonesia`), afiliasi aktif (`VINIX7 AI Engineer Intern`), avatar GitHub, serta CTA `Lihat Proyek`, `Download CV` (`/cv.pdf`), dan GitHub.
2. **Tech Marquee (`components/TechMarquee.tsx`):**
   - Pita berjalan (*marquee*) daftar teknologi utama dengan ikon dari `components/TechIcon.tsx`.
3. **Stats Strip (`components/StatsStrip.tsx`):**
   - Ringkasan metrik nyata dari GitHub (`publicRepos`, `followers`, jumlah bahasa terdeteksi, waktu aktivitas terakhir via `formatRelativeTime`).
4. **Language Distribution (`components/LanguageDistribution.tsx`):**
   - Visual bar proporsional & persentase bahasa pemrograman dari repositori GitHub (`computeLanguageStats`).
5. **Recent Activity (`components/RecentActivity.tsx`):**
   - Daftar pembaruan repositori terbaru dari GitHub.
6. **Proyek Pilihan (`components/FeaturedProjectCard.tsx`):**
   - Grid 2 kolom yang menampilkan `FEATURED_PROJECTS` (`data/featured-projects.ts`) yang telah diperkaya (`enrichFeaturedProjects`) dengan jumlah star & timestamp terbaru dari GitHub API.
7. **CTA Kolaborasi & Karir:**
   - Banner ajakan diskusi/rekrutmen di bagian bawah beranda menuju `/contact`.

### 3.3 Halaman Proyek (`/projects`, `app/projects/page.tsx`)
- Menampilkan ringkasan metrik total proyek dan bahasa dominan.
- **Deduplikasi:** Memisahkan `FEATURED_PROJECTS` dari daftar repositori GitHub lainnya (`otherRepos`) berdasarkan `repoName.toLowerCase()` agar tidak duplikat.
- **Filter Interaktif (`components/ProjectsFilter.tsx`):**
  - Popover filter berdasarkan bahasa/tech stack dengan hitungan jumlah proyek per stack, mendukung klik di luar & tombol `Escape`.

### 3.4 Halaman Tentang & Pengalaman (`/about`, `app/about/page.tsx`)
- **Biografi & Tech Stack (`components/About.tsx`):**
  - Foto profil GitHub, ringkasan status mahasiswa aktif (Semester 7), narasi biografi, serta pengelompokan keahlian: *Frontend & Web Platform*, *Backend & Systems Architecture*, dan *Artificial Intelligence & DevOps*.
- **Pengalaman & Pendidikan (`components/Experience.tsx`):**
  - Timeline 2 kolom: Pengalaman Kerja/Magang (`VINIX7` Machine Learning & AI Engineer Intern, Freelance/Independent Developer) dan Pendidikan (`Universitas Esa Unggul — Kampus Bekasi`, S1 Teknik Informatika).

### 3.5 Halaman Kontak & Dukungan (`/contact`, `app/contact/page.tsx`)
- **Saluran Kontak (`components/Contact.tsx`):**
  - Kartu saluran komunikasi terprioritas: LinkedIn (Prioritas Karir), Instagram (Direct Message), Threads (Diskusi & Opini), GitHub (Kode & Proyek), serta ringkasan area fokus & lokasi.
- **Dukungan Pengembang (`components/Support.tsx`):**
  - Apresiasi open-source opsional melalui Saweria lengkap dengan tautan eksternal dan gambar QR (`/images/saweria-qr.png`).

---

## 4. Arsitektur Data & Integrasi

### 4.1 Sumber Data
1. **GitHub REST API (`lib/github.ts`):**
   - Mengambil profil user (`FuzailFr`) dan daftar repositori publik (maksimal `MAX_PROJECTS = 12`, timeout `FETCH_TIMEOUT_MS = 6000` ms).
   - Mendukung token opsional `GITHUB_TOKEN` di environment server untuk menaikkan rate limit (60 → 5.000 req/jam).
   - **Resilience / Fallback:** Jika GitHub API gagal/timeout/rate-limited, otomatis memakai `FALLBACK_PROFILE` dan `FALLBACK_REPOSITORIES`.
   - **Sanitasi:** `sanitizeGithubUrl` dan `sanitizeWebUrl` memastikan hanya skema `https:` / `http:` yang valid yang dirender ke DOM.
2. **Data Kurasi Lokal (`data/featured-projects.ts`):**
   - Menyimpan daftar `FEATURED_PROJECTS` (`antigravity-essentials`, `Rouve-Co.`, `ZailTrack`, `Smart-Waste-Management`) beserta `role`, `summary`, `highlights`, `tech`, `demoUrl`, dan `sourceUrl`.

### 4.2 Environment Variables
Lihat `.env.example` / `README.md`:
- `NEXT_PUBLIC_SITE_URL` (default fallback: `https://fuzaildev.web.id`)
- `GITHUB_TOKEN` (opsional, server-only)

---

## 5. Persyaratan Non-Fungsional

1. **Keamanan (`next.config.ts`):**
   - Header HTTP ketat: `Content-Security-Policy` (CSP), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security` (HSTS preload), `X-DNS-Prefetch-Control: on`.
   - `poweredByHeader: false`.
2. **Performa & SEO (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`):**
   - Font self-hosted via `next/font/google` (`Bricolage_Grotesque`, `Space_Mono`) dengan `display: "swap"`.
   - Format gambar modern `image/avif` & `image/webp`.
   - Metadata OpenGraph (`1200x630` `/og-image.png`), Twitter Card, Canonical URL, dan Schema.org `Person` JSON-LD.
   - ISR `revalidate = 900` pada halaman dinamis.
3. **Aksesibilitas:**
   - Indikator `:focus-visible` kontras tinggi (`2px solid var(--accent)`).
   - Kepatuhan penuh terhadap `prefers-reduced-motion: reduce`.
   - Target sentuh minimal `44px` pada tombol CTA utama di mobile.

---

## 6. Ruang Lingkup Revisi & Modifikasi

Bagian ini menjadi acuan saat melakukan iterasi pada website:
- **Penambahan/Pembaruan Proyek:** Edit `data/featured-projects.ts` dan pastikan `repoName` sesuai dengan nama repositori GitHub agar deduplikasi & enrichment berjalan otomatis.
- **Pembaruan Profil/Pengalaman:** Edit `components/Hero.tsx`, `components/About.tsx`, `components/Experience.tsx`, `components/Contact.tsx`, dan `PERSON_JSON_LD` di `app/layout.tsx`.
- **Modifikasi Tampilan:** Wajib mengacu pada `design.md` (token CSS di `app/globals.css`, anti-AI-slop rules, dual-theme parity).
- **Integrasi Baru (mis. Blog, Case Study MDX, Form Kontak Server Action, atau CMS):** Pastikan CSP di `next.config.ts`, `sitemap.ts`, dan `AGENTS.md` ikut diperbarui.
