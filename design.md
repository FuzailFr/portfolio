# DESIGN.md — Sistem Desain & Spesifikasi UI Portfolio (`fuzaildev.web.id`)

> **Aesthetic:** *Technical Archival / Slate-Charcoal (Dark) & Soft Mist Slate (Light)*  
> **Stack:** Next.js 16 (App Router) + Tailwind CSS v4 + CSS Custom Properties (`app/globals.css`)  
> **Status:** Single Source of Truth (SSOT) untuk revisi dan modifikasi antarmuka web ini.

---

## 0. Filosofi & Prinsip Desain

1. **Function Over Fluff:** Setiap elemen harus membawa informasi atau fungsi interaksi. Tidak ada dekorasi mengambang (*blobs/orbs*) tanpa tujuan.
2. **Dense but Calm:** Informasi teknis disajikan padat dan terstruktur tanpa kontras ekstrem yang melelahkan mata (tidak menggunakan `#000000` atau `#ffffff` murni sebagai kanvas utama).
3. **One Accent Rule:** Satu warna aksen utama (biru teknikal `--accent`), digunakan ≤ 5% area layar untuk aksi primer, tautan penting, dan indikator fokus. Warna semantik lain (`--tone-emerald`, `--tone-indigo`, `--tone-amber`) hanya untuk pembeda kategori/status.
4. **Dual-Role Typography:** `Bricolage Grotesque` (`--font-sans`) untuk judul & narasi; `Space Mono` (`--font-mono`) untuk metrik, metadata, badge teknis, dan label kategori.
5. **Dual-Theme First-Class (Zero-FOUC):** Mode Gelap (`[data-theme="dark"]`, default) dan Mode Terang (`[data-theme="light"]`) diinisialisasi via inline script di `<head>` (`app/layout.tsx`) dan ditransisikan dengan `document.startViewTransition` (`Navbar.tsx`).

---

## 1. Daftar Terlarang (*Anti-AI-Slop Rules*)

Dilarang menerapkan elemen berikut saat merevisi atau menambah komponen:
- **Visual:** Gradien pelangi/ungu-oranye acak, *glassmorphism* berlebihan, *hard black shadows*, neon glow tebal, emoji sebagai ikon UI (wajib `lucide-react` atau `react-icons/si`), dan teks bergradien.
- **Layout:** Hero generik dengan semua elemen rata tengah, padding seragam tanpa ritme, atau badge dekoratif tanpa fungsi.
- **Tipografi:** Angka proporsional pada metrik/statistik (wajib `font-mono` / `tabular-nums`).
- **Copywriting:** Istilah klise (*"Elevate / Unlock / Seamless / Revolutionize / Cutting-edge"*), angka palsu yang dibulatkan, atau *Lorem Ipsum*.
- **Gerakan:** Hover liar (`hover:scale-105 -translate-y-2` berlebihan) atau mengabaikan `prefers-reduced-motion: reduce`.
- **Kode:** Hardcoded warna hex/Tailwind palette (`bg-zinc-*`, `text-gray-*`, `text-[#123456]`) di komponen. Wajib gunakan token semantik `bg-(--surface)`, `text-(--text-primary)`, dll.

---

## 2. Token Warna & Tema (`app/globals.css`)

Seluruh warna dikelola di `app/globals.css` dan dipanggil di Tailwind CSS v4 menggunakan sintaks `property-(--token)`.

### 2.1 Mode Gelap — *Slate-Charcoal Technical Archival* (Default)
| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--bg` | `#0f1115` | Kanvas utama halaman |
| `--bg-secondary` | `#16191f` | Latar seksi selang-seling (Hero, Experience) |
| `--surface` | `#1a1e26` | Permukaan kartu, panel, tombol sekunder, Command Palette |
| `--border` | `#262b35` | Border kartu, input, dan tombol |
| `--border-subtle` | `#1c212a` | Garis pemisah antar-seksi & footer |
| `--text-primary` | `#f1f3f5` | Judul (H1–H3), teks prioritas tinggi |
| `--text-secondary` | `#8b949e` | Paragraf, deskripsi proyek |
| `--text-muted` | `#626c79` | Metadata teknis, timestamp, copyright |
| `--accent` | `#60a5fa` | Aksen biru teknikal, tautan aktif, `:focus-visible` |
| `--accent-muted` | `rgba(96, 165, 250, 0.12)` | Latar radial halus Hero, highlight badge |
| `--tone-emerald` | `#34d399` | Indikator status/kategori |
| `--tone-indigo` | `#818cf8` | Indikator kategori |
| `--tone-amber` | `#fbbf24` | Indikator kategori |

### 2.2 Mode Terang — *Soft Mist Slate*
| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--bg` | `#f2f4f7` | Kanvas utama (teduh tanpa silau putih murni) |
| `--bg-secondary` | `#e7ebf0` | Latar seksi selang-seling |
| `--surface` | `#f9fafb` | Permukaan kartu & panel |
| `--border` | `#d5dce4` | Border kartu & kontrol |
| `--border-subtle` | `#e3e8ee` | Garis pemisah antar-seksi |
| `--text-primary` | `#141b24` | Judul & teks utama |
| `--text-secondary` | `#475569` | Paragraf & deskripsi |
| `--text-muted` | `#64748b` | Metadata & label sekunder |
| `--accent` | `#2563eb` | Aksen biru royal |
| `--accent-muted` | `rgba(37, 99, 235, 0.10)` | Latar highlight aksen |
| `--tone-emerald` | `#059669` | Indikator status/kategori |
| `--tone-indigo` | `#4f46e5` | Indikator kategori |
| `--tone-amber` | `#d97706` | Indikator kategori |

### 2.3 Contoh Penggunaan di JSX (Tailwind v4)
```tsx
// Kanvas & Kartu
className="bg-(--bg) text-(--text-primary)"
className="rounded-2xl border border-(--border) bg-(--surface)"
className="border-b border-(--border-subtle) bg-(--bg-secondary)/60"

// Tipografi
className="text-(--text-primary)"
className="text-(--text-secondary)"
className="font-mono text-(--text-muted)"
className="text-(--accent)"
```

---

## 3. Tipografi & Skala

Font dimuat via `next/font/google` di `app/layout.tsx` dengan `display: "swap"`:
- **Sans (`--font-sans`):** `Bricolage_Grotesque` — `letter-spacing: -0.01em` pada `body`, `tracking-tight` pada heading.
- **Mono (`--font-mono`):** `Space_Mono` (weight `400`, `700`) — label seksi (`text-xs font-mono uppercase tracking-wider text-(--accent)`), chip teknologi, angka statistik, shortcut `Ctrl+K`.

| Elemen | Kelas Standar |
| :--- | :--- |
| **Hero H1** | `text-[2rem] leading-[1.12] font-extrabold tracking-tight sm:text-6xl` |
| **Page H1** | `text-3xl font-extrabold tracking-tight sm:text-5xl` |
| **Section H2** | `text-2xl sm:text-3xl font-extrabold tracking-tight` |
| **Eyebrow Label** | `text-xs font-mono uppercase tracking-wider text-(--accent)` |
| **Body / Summary** | `text-sm sm:text-base leading-relaxed text-(--text-secondary)` |
| **Metadata / Chip** | `text-xs font-mono text-(--text-muted)` |

---

## 4. Layout, Grid & Ritme Spasi

- **Container Utama:** `mx-auto max-w-7xl px-4 sm:px-8` (konsisten di `Navbar`, semua seksi halaman, dan `Footer`).
- **Hero Grid:** Asimetris 2 kolom `grid gap-8 sm:gap-10 md:grid-cols-[1.5fr_1fr] md:items-center`.
- **Featured Projects Grid:** 2 kolom responsif `grid gap-5 sm:gap-6 md:grid-cols-2`.
- **About & Experience Grid:**
  - Biografi: `md:grid-cols-[1fr_1.8fr] md:gap-16`
  - Timeline Pengalaman & Pendidikan: `md:grid-cols-2`
- **Footer Padding Mobile:** `pt-7 pb-20 md:py-8` (memberi ruang aman di bawah pada layar kecil).
- **Target Sentuh Mobile:** Tombol/tautan aksi utama menggunakan `min-h-[44px]`.

---

## 5. Komponen & Pola Interaksi

### 5.1 Navigasi & Command Palette
- `Navbar.tsx`: Sticky header dengan tautan `/`, `/projects`, `/about`, `/contact`, tombol `CommandPalette` (`Ctrl+K` / `Cmd+K`), dan toggle tema.
- `CommandPalette.tsx`: Modal pencarian keyboard-first dengan pengelompokan `Navigasi`, `Proyek Unggulan`, dan `Aksi Cepat`, mendukung `ArrowUp`, `ArrowDown`, `Enter`, `Escape`.

### 5.2 Kartu Proyek & Filter
- `FeaturedProjectCard.tsx`: Menampilkan judul, role, ringkasan, daftar highlights, tag teknologi (`TechIcon.tsx`), jumlah star, dan tautan `Live Demo` / `Source`.
- `ProjectsFilter.tsx`: Popover filter bahasa/stack dengan indikator jumlah proyek, menutup otomatis saat klik di luar atau `Escape`.

### 5.3 Visualisasi Data GitHub
- `StatsStrip.tsx`: Metrik ringkas berbasis data GitHub nyata (`publicRepos`, `followers`, `totalLanguages`, `lastActiveFormatted`).
- `LanguageDistribution.tsx`: Bar distribusi bahasa proporsional dengan persentase `font-mono`.
- `RecentActivity.tsx`: Daftar pembaruan repositori terbaru.

---

## 6. Gerakan, Transisi & Aksesibilitas

1. **Theme Transition (`app/globals.css` & `Navbar.tsx`):**
   - Kurva `--ease-smooth: cubic-bezier(0.22, 1, 0.36, 1)`.
   - Browser mendukung View Transitions: `html.theme-vt::view-transition-new(root)` animasi `themeFadeIn 340ms`.
   - Browser tanpa View Transitions: `html.theme-fallback` pada kontainer utama saja (bukan selector `*`).
2. **Scroll & Stagger:**
   - `ScrollReveal.tsx` untuk kemunculan seksi secara halus.
   - `.animate-stagger-item` dengan `--stagger-index` pada grid kartu proyek.
3. **Aksesibilitas Wajib:**
   - `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`
   - `@media (prefers-reduced-motion: reduce)` menonaktifkan animasi/transisi berlebih.
   - Semua ikon dekoratif menggunakan `aria-hidden="true"`; tautan ikon saja wajib memiliki `aria-label`.

---

## 7. Checklist Verifikasi Sebelum Merge/Deploy

- [ ] Seluruh warna menggunakan CSS custom properties `(--*)` dari `app/globals.css` (nol hardcoded hex di komponen).
- [ ] Diuji di Mode Gelap (`[data-theme="dark"]`) dan Mode Terang (`[data-theme="light"]`).
- [ ] Container menggunakan `mx-auto max-w-7xl px-4 sm:px-8`.
- [ ] Angka statistik dan label teknis menggunakan `font-mono`.
- [ ] `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lulus tanpa error.
