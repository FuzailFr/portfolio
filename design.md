# DESIGN.md — Sistem Desain & Spesifikasi UI Portfolio (`fuzaildev.web.id`)

> **Aesthetic:** *Industrial / Hardware Lab (Matte Carbon & Anodized Concrete + Signal Orange)*  
> **Stack:** Next.js 16 (App Router) + Tailwind CSS v4 + CSS Custom Properties (`app/globals.css`)  
> **Status:** Single Source of Truth (SSOT) untuk revisi dan modifikasi antarmuka web ini.

---

## 0. Filosofi & Prinsip Desain

1. **Function Over Fluff:** Setiap elemen membawa informasi atau fungsi interaksi. Tidak ada dekorasi mengambang (*blobs/orbs*) tanpa tujuan.
2. **Instrument Precision:** Permukaan terstruktur dengan garis *hairline* `1px`, sudut tegas (`rounded-lg` / `rounded-md` untuk modul dan kontrol), dan label telemetri `font-mono`.
3. **One Accent Rule:** Satu warna aksen utama (**Signal Orange** `--accent`), digunakan ≤ 5% area layar untuk aksi primer, status aktif, tautan penting, dan indikator fokus. Warna semantik lain (`--tone-emerald`, `--tone-indigo`, `--tone-amber`) hanya untuk pembeda status/kategori.
4. **Dual-Role Typography:** `Bricolage Grotesque` (`--font-sans`) untuk judul & narasi; `Space Mono` (`--font-mono`) untuk metrik, metadata, badge teknis, dan label kategori.
5. **Dual-Theme First-Class (Zero-FOUC):** Mode Gelap (`[data-theme="dark"]`, default) dan Mode Terang (`[data-theme="light"]`) diinisialisasi via inline script di `<head>` (`app/layout.tsx`) dan ditransisikan dengan `document.startViewTransition` (`Navbar.tsx`).
6. **Fluid & Tactile Motion:** Semua perpindahan halaman (`<ViewTransition>`), hover (`180ms var(--ease-smooth)`), sorot kursor (`requestAnimationFrame`), dan efek sentuh (`active:scale-[0.98]`) mengalir halus tanpa lonjakan atau pergeseran layout.

---

## 1. Daftar Terlarang (*Anti-AI-Slop Rules*)

Dilarang menerapkan elemen berikut saat merevisi atau menambah komponen:
- **Visual:** Gradien pelangi/ungu-oranye acak, *glassmorphism* berlebihan, *hard black shadows*, neon glow tebal, emoji sebagai ikon UI (wajib `lucide-react` atau `react-icons/si`), dan teks bergradien.
- **Layout:** Hero generik dengan semua elemen rata tengah, padding seragam tanpa ritme, atau badge dekoratif tanpa fungsi.
- **Tipografi:** Angka proporsional pada metrik/statistik (wajib `font-mono` / `tabular-nums`).
- **Copywriting:** Istilah klise (*"Elevate / Unlock / Seamless / Revolutionize / Cutting-edge"*), angka palsu yang dibulatkan, atau *Lorem Ipsum*.
- **Gerakan:** Hover liar (`hover:scale-105 -translate-y-2`), `transition-all`, atau mengabaikan `prefers-reduced-motion: reduce`.
- **Kode:** Hardcoded warna hex/Tailwind palette (`bg-zinc-*`, `text-gray-*`, `text-[#123456]`) di komponen. Wajib gunakan token semantik `bg-(--surface)`, `text-(--text-primary)`, dll.

---

## 2. Token Warna & Tema (`app/globals.css`)

Seluruh warna dikelola di `app/globals.css` dan dipanggil di Tailwind CSS v4 menggunakan sintaks `property-(--token)`.

### 2.1 Mode Gelap — *Matte Carbon Lab* (Default)
| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--bg` | `#111112` | Kanvas utama halaman |
| `--bg-secondary` | `#18181a` | Latar seksi selang-seling (Hero, Experience) |
| `--surface` | `#1e1e21` | Permukaan modul/kartu, panel, tombol sekunder, Command Palette |
| `--border` | `#2e2e33` | Border kartu, input, dan tombol |
| `--border-subtle` | `#232327` | Garis pemisah antar-seksi & footer |
| `--text-primary` | `#f4f4f2` | Judul (H1–H3), teks prioritas tinggi |
| `--text-secondary` | `#a1a1a8` | Paragraf, deskripsi proyek |
| `--text-muted` | `#71717a` | Metadata teknis, timestamp, copyright |
| `--accent` | `#f97316` | Signal Orange — aksen primer, tautan aktif, `:focus-visible` |
| `--accent-muted` | `rgba(249, 115, 22, 0.12)` | Sorot kursor spotlight, highlight badge |
| `--tone-emerald` | `#22c55e` | Indikator LED status live/sukses |
| `--tone-indigo` | `#a78bfa` | Indikator kategori |
| `--tone-amber` | `#eab308` | Indikator bintang/perhatian |

### 2.2 Mode Terang — *Matte Concrete / Anodized Aluminum*
| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| `--bg` | `#efefec` | Kanvas utama hangat & matte (tanpa silau putih murni) |
| `--bg-secondary` | `#e4e4e0` | Latar seksi selang-seling |
| `--surface` | `#f7f7f5` | Permukaan modul/kartu & panel |
| `--border` | `#d0d0ca` | Border kartu & kontrol |
| `--border-subtle` | `#dfdfd9` | Garis pemisah antar-seksi |
| `--text-primary` | `#161618` | Judul & teks utama |
| `--text-secondary` | `#52525b` | Paragraf & deskripsi |
| `--text-muted` | `#71717a` | Metadata & label sekunder |
| `--accent` | `#ea580c` | Deep Signal Orange (kontras WCAG AA+ di latar terang) |
| `--accent-muted` | `rgba(234, 88, 12, 0.10)` | Latar highlight aksen |
| `--tone-emerald` | `#15803d` | Indikator LED status live/sukses |
| `--tone-indigo` | `#6d28d9` | Indikator kategori |
| `--tone-amber` | `#b45309` | Indikator bintang/perhatian |

---

## 3. Tipografi & Skala

Font dimuat via `next/font/google` di `app/layout.tsx` dengan `display: "swap"`:
- **Sans (`--font-sans`):** `Bricolage_Grotesque` — `letter-spacing: -0.01em` pada `body`, `tracking-tight` pada heading.
- **Mono (`--font-mono`):** `Space_Mono` (weight `400`, `700`) — label seksi (`text-xs font-mono uppercase tracking-wider text-(--accent)`), chip teknologi, angka statistik (`tabular-nums`), shortcut `Ctrl+K`.

---

## 4. Layout, Grid & Ritme Spasi

- **Container Utama:** `mx-auto max-w-7xl px-4 sm:px-8` (konsisten di `Navbar`, semua seksi halaman, dan `Footer`).
- **Sudut Modul:** `rounded-lg` untuk kartu/panel/modal utama dan `rounded-md` untuk tombol/chip/badge agar berkarakter presisi ala perangkat keras (*hardware lab*).
- **Target Sentuh Mobile:** Tombol/tautan aksi utama menggunakan `min-h-[44px]`.

---

## 5. Gerakan, Transisi & Aksesibilitas

1. **Kurva & Durasi:** `--ease-smooth: cubic-bezier(0.22, 1, 0.36, 1)`, transisi hover/taktil `180ms` hanya pada `transform`, `opacity`, dan properti warna (tanpa `transition-all`).
2. **Page Transitions:** `<ViewTransition>` + `transitionTypes` berarah (`nav-forward` / `nav-back`, jarak `24px`, `350ms`) pada setiap `page.tsx`, `Navbar`, `CommandPalette`, dan CTA.
3. **Scroll & Cursor:** `ScrollReveal` (`600ms`, `12px`), bar bahasa `scaleX`, garis timeline `animation-timeline: view()`, dan sorot kursor `.card-spotlight` via `requestAnimationFrame`.
4. **Aksesibilitas Wajib:** `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }` dan `@media (prefers-reduced-motion: reduce)`.
