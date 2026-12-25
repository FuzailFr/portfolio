export interface FeaturedProject {
  slug: string;
  repoName: string; // nama repo di GitHub untuk matching dan deduplikasi
  title: string;
  role?: string;
  summary: string;
  highlights?: string[];
  tech: string[];
  demoUrl?: string;
  sourceUrl: string;
  screenshot?: string;
  stars?: number;
  updatedAt?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "photobox-online",
    repoName: "photobox-online",
    title: "Photobox Online",
    role: "Creator & Frontend Developer",
    summary:
      "Studio photobox 4-cut online dengan filter wajah AR, preset TikTok/iPhone, frame kustom, dan dukungan PWA.",
    highlights: [
      "Filter wajah AR real-time dengan preset tampilan bergaya TikTok dan iPhone",
      "Kustomisasi frame 4-cut serta dukungan Progressive Web App (PWA) langsung di browser",
    ],
    tech: ["JavaScript", "HTML", "CSS", "Responsive UI"],
    demoUrl: "https://photobox-online.pages.dev/",
    sourceUrl: "https://github.com/FuzailFr/photobox-online",
    screenshot: undefined,
  },
  {
    slug: "antigravity-essentials",
    repoName: "antigravity-essentials",
    title: "Antigravity Essentials",
    role: "Creator & Maintainer",
    summary:
      "Kumpulan rules dan skill optimasi token AI untuk Antigravity, Cursor, Claude Code, dan ChatGPT dengan fokus pada efisiensi token, prinsip YAGNI, dan code hygiene.",
    highlights: [
      "Optimasi konteks & efisiensi token prompt untuk berbagai agent coding AI",
      "Koleksi skill spesialis: Jagoan (engineering), Anti-Slop (kebersihan kode), dan Humanizer-ID",
    ],
    tech: ["JavaScript", "AI", "Markdown", "Prompt Engineering"],
    demoUrl: "",
    sourceUrl: "https://github.com/FuzailFr/antigravity-essentials",
    screenshot: undefined,
  },
  {
    slug: "rouve-co",
    repoName: "Rouve-Co.",
    title: "Rouve-Co.",
    role: "Frontend Developer",
    summary:
      "Website etalase dan katalog produk busana modern dengan tata letak responsif, performa ringan, dan antarmuka minimalis.",
    highlights: [
      "Komponen katalog produk responsif dengan tata letak adaptif mobile-first",
      "Optimasi antarmuka statis untuk rendering cepat tanpa bloat",
    ],
    tech: ["CSS", "JavaScript", "HTML", "Responsive UI"],
    demoUrl: "https://rouve-co.vercel.app/",
    sourceUrl: "https://github.com/FuzailFr/Rouve-Co.",
    screenshot: undefined,
  },
  {
    slug: "zailtrack",
    repoName: "ZailTrack",
    title: "ZailTrack",
    role: "Full-Stack Developer",
    summary:
      "Aplikasi pelacakan aktivitas dan manajemen tugas harian berbasis web dengan arsitektur komponen React/Next.js.",
    highlights: [
      "Dashboard pelacakan aktivitas dengan pengelolaan state terstruktur",
      "Antarmuka cepat dengan fokus pada kenyamanan input dan keterbacaan data",
    ],
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    demoUrl: "https://zail-track.vercel.app",
    sourceUrl: "https://github.com/FuzailFr/ZailTrack",
    screenshot: undefined,
  },
  {
    slug: "smart-waste-management",
    repoName: "Smart-Waste-Management",
    title: "Smart Waste Management",
    role: "AI & IoT Developer",
    summary:
      "Purwarupa sistem pemilahan sampah cerdas yang menggabungkan antarmuka interaktif dengan konsep klasifikasi limbah dan sensor kapasitas.",
    highlights: [
      "Antarmuka monitoring status pemilahan limbah secara interaktif di browser",
      "Konseptualisasi alur deteksi kategori sampah otomatis untuk smart sanitation",
    ],
    tech: ["HTML", "JavaScript", "Python", "IoT Concept"],
    demoUrl: "https://fuzailfr.github.io/Smart-Waste-Management/",
    sourceUrl: "https://github.com/FuzailFr/Smart-Waste-Management",
    screenshot: undefined,
  },
];
