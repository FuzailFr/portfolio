"use client";

import { useEffect, useRef, useState } from "react";
import {
  Github,
  Instagram,
  Linkedin,
  ArrowUpRight,
  MapPin,
  Clock,
  ShieldCheck,
  Server,
  BrainCircuit,
  LayoutTemplate,
  Copy,
  Check,
} from "lucide-react";
import { SiThreads } from "react-icons/si";
import TechIcon from "@/components/TechIcon";

const LINKEDIN_URL = "https://www.linkedin.com/in/fuzail-fazle-rabbi-b73608429";
const GITHUB_URL = "https://github.com/FuzailFr";
const INSTAGRAM_URL = "https://www.instagram.com/fuzailfr/";
const THREADS_URL = "https://www.threads.net/@fuzailfr";

const SOCIAL_CARDS = [
  {
    label: "LinkedIn",
    handle: "Fuzail Fazle Rabbi",
    href: LINKEDIN_URL,
    icon: Linkedin,
    badge: "Prioritas Karir",
    description:
      "Saluran utama untuk peluang kerja purna waktu, program magang industri, dan kolaborasi rekayasa perangkat lunak secara profesional.",
    actionText: "Kirim Pesan LinkedIn",
  },
  {
    label: "Instagram",
    handle: "@fuzailfr",
    href: INSTAGRAM_URL,
    icon: Instagram,
    badge: "Direct Message",
    description:
      "Terhubung untuk komunikasi langsung yang lebih personal, diskusi ringan, serta obrolan cepat seputar proyek teknologi.",
    actionText: "Kirim DM Instagram",
  },
  {
    label: "Threads",
    handle: "@fuzailfr",
    href: THREADS_URL,
    icon: SiThreads,
    badge: "Diskusi & Opini",
    description:
      "Ruang berbagi pemikiran teknologi, insight implementasi AI modern, dan catatan singkat seputar software engineering.",
    actionText: "Terhubung di Threads",
  },
  {
    label: "GitHub",
    handle: "FuzailFr",
    href: GITHUB_URL,
    icon: Github,
    badge: "Kode & Proyek",
    description:
      "Eksplorasi kode sumber terbuka, review pull request, serta diskusi teknis langsung melalui issue repositori publik.",
    actionText: "Buka Profil GitHub",
  },
];

const COLLABORATION_TOPICS = [
  {
    title: "Backend & API Systems",
    icon: Server,
    description:
      "Perancangan REST API terstruktur, skema basis data relasional (MySQL), dan layanan server yang mudah dipelihara.",
    tags: ["TypeScript", "Node.js", "Go", "Python"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    description:
      "Pembuatan pipeline Python ML, integrasi model kecerdasan buatan ke aplikasi fungsional, dan optimasi alur agent AI.",
    tags: ["Python", "ML Pipeline", "AI Integration"],
  },
  {
    title: "Modern Web Platform",
    icon: LayoutTemplate,
    description:
      "Pengembangan antarmuka web responsif, aksesibel, ringan, dan teroptimasi SEO teknis dengan arsitektur Next.js.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
];

export default function Contact() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLabel(null);
      }, 1800);
    } catch {
      // Clipboard API tidak tersedia
    }
  };

  const cardRafRef = useRef<number>(0);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (cardRafRef.current) window.cancelAnimationFrame(cardRafRef.current);
    cardRafRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  };

  return (
    <section id="contact" className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Kontak + Status Ketersediaan */}
        <div className="border-b border-(--border-subtle) pb-6 sm:pb-8">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1 text-[11px] sm:text-xs font-mono text-(--text-secondary)">
            <span className="h-2 w-2 shrink-0 rounded-full bg-(--tone-emerald) animate-pulse" />
            <span className="truncate">Tersedia untuk Magang, Full-Time &amp; Kolaborasi</span>
          </div>

          <h1 className="mt-3.5 sm:mt-4 text-3xl font-extrabold tracking-tight text-(--text-primary) sm:text-5xl">
            Hubungi Saya
          </h1>
          <p className="mt-2.5 sm:mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-(--text-secondary)">
            Terbuka untuk diskusi proyek rekayasa perangkat lunak, peluang karir Software Engineering, maupun eksplorasi implementasi Machine Learning &amp; AI.
          </p>

          {/* Metadata Komunikasi Praktis */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-mono text-(--text-muted)">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-(--accent) shrink-0" aria-hidden="true" />
              Bekasi, Indonesia (WIB · UTC+7)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-(--accent) shrink-0" aria-hidden="true" />
              Estimasi respons &lt; 24 jam via DM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-(--accent) shrink-0" aria-hidden="true" />
              Saluran terverifikasi langsung (anti-spam)
            </span>
          </div>
        </div>

        {/* Grid 2 Kolom Seimbang (2x2) untuk 4 Kartu Resmi */}
        <div className="mt-7 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
          {SOCIAL_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isCopied = copiedLabel === card.label;
            return (
              <div
                key={card.label}
                onMouseMove={handleCardMouseMove}
                style={{ "--stagger-index": idx } as React.CSSProperties}
                className="animate-stagger-item group relative flex flex-col justify-between overflow-hidden rounded-lg border border-(--border) bg-(--surface) p-4 sm:p-7 transition-[border-color,box-shadow] duration-[180ms] ease-(--ease-smooth) hover:border-(--accent)/80 hover:shadow-lg"
              >
                <div
                  aria-hidden="true"
                  className="card-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100"
                />
                <div className="relative z-10">
                  {/* Baris Atas Kartu: Ikon, Nama, dan Badge Kategori */}
                  <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-md border border-(--border) bg-(--bg) text-(--text-primary) transition-colors duration-[180ms] group-hover:border-(--accent)/50 group-hover:text-(--accent) shadow-sm">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base sm:text-lg font-bold tracking-tight text-(--text-primary) transition-colors group-hover:text-(--accent) truncate">
                          <a
                            href={card.href}
                            target="_blank"
                            rel={card.href === GITHUB_URL ? "noopener noreferrer me" : "noopener noreferrer"}
                            className="after:absolute after:inset-0 focus:outline-none"
                          >
                            {card.label}
                          </a>
                        </h2>
                        <span className="block text-xs font-mono text-(--text-muted) truncate">
                          {card.handle}
                        </span>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-(--border) bg-(--bg) px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-mono text-(--text-secondary)">
                      {card.badge}
                    </span>
                  </div>

                  {/* Deskripsi Kartu */}
                  <p className="mt-3.5 sm:mt-5 text-xs sm:text-sm leading-relaxed text-(--text-secondary)">
                    {card.description}
                  </p>
                </div>

                {/* Footer Kartu: CTA Interaktif + Tombol Salin Tautan */}
                <div className="relative z-10 mt-5 sm:mt-7 flex items-center justify-between gap-3 border-t border-(--border-subtle) pt-3.5 sm:pt-4 text-xs font-medium text-(--accent)">
                  <span className="inline-flex items-center gap-1.5 transition-colors group-hover:underline">
                    <span>{card.actionText}</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopy(card.label, card.href)}
                    aria-label={`Salin tautan ${card.label}`}
                    className={`relative z-10 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-mono transition-colors active:scale-[0.97] ${
                      isCopied
                        ? "border-(--tone-emerald) bg-(--bg) text-(--tone-emerald)"
                        : "border-(--border) bg-(--bg) text-(--text-muted) hover:border-(--accent) hover:text-(--text-primary)"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notifikasi singkat saat tautan disalin */}
        <div role="status" aria-live="polite" className="mt-4 min-h-5 text-xs font-mono text-(--tone-emerald)">
          {copiedLabel ? `Tautan ${copiedLabel} berhasil disalin ke clipboard.` : ""}
        </div>

        {/* Lingkup Diskusi & Kolaborasi */}
        <div className="mt-10 sm:mt-16 border-t border-(--border-subtle) pt-8 sm:pt-12">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-(--accent)">
                Topik &amp; Kontribusi
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-(--text-primary)">
                Lingkup Kolaborasi Teknis
              </h2>
            </div>
            <p className="text-xs font-mono text-(--text-muted)">
              Sertakan ringkasan konteks atau tautan repo saat menghubungi.
            </p>
          </div>

          <div className="mt-5 sm:mt-6 grid gap-4 sm:gap-5 md:grid-cols-3">
            {COLLABORATION_TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              const isSelected = selectedTopic === topic.title;
              const isTemplateCopied = copiedLabel === `Konteks ${topic.title}`;
              const templateText = `Halo Fuzail, saya tertarik berdiskusi mengenai ${topic.title} (${topic.tags.join(", ")}).`;

              return (
                <div
                  key={topic.title}
                  onMouseMove={handleCardMouseMove}
                  style={{ "--stagger-index": idx } as React.CSSProperties}
                  className={`animate-stagger-item group relative flex flex-col justify-between overflow-hidden rounded-lg border bg-(--surface) p-4 sm:p-6 transition-[border-color,box-shadow] duration-[180ms] ease-(--ease-smooth) ${
                    isSelected
                      ? "border-(--accent) shadow-md"
                      : "border-(--border) hover:border-(--accent)/70"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="card-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border bg-(--bg) transition-colors ${
                        isSelected
                          ? "border-(--accent)/60 text-(--accent)"
                          : "border-(--border) text-(--accent) group-hover:border-(--accent)/50"
                      }`}>
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedTopic((prev) =>
                            prev === topic.title ? null : topic.title
                          )
                        }
                        aria-pressed={isSelected}
                        className={`rounded-md border px-2 py-1 text-[10px] font-mono transition-colors ${
                          isSelected
                            ? "border-(--accent) bg-(--accent-muted) text-(--text-primary)"
                            : "border-(--border) bg-(--bg) text-(--text-muted) hover:border-(--accent)/60 hover:text-(--text-primary)"
                        }`}
                      >
                        {isSelected ? "Dipilih" : "Pilih Topik"}
                      </button>
                    </div>
                    <h3 className="mt-3.5 sm:mt-4 text-sm sm:text-base font-bold text-(--text-primary)">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-(--text-secondary)">
                      {topic.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-4 sm:mt-5 border-t border-(--border-subtle) pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {topic.tags.map((tag) => (
                        <span
                          key={tag}
                          className="group/icon rounded border border-(--border) bg-(--bg) px-2 py-0.5 text-[11px] font-mono text-(--text-muted) transition-colors duration-200 hover:border-(--accent) hover:bg-(--accent-muted) hover:text-(--text-primary)"
                        >
                          <TechIcon name={tag} size={12} />
                        </span>
                      ))}
                    </div>

                    {isSelected && (
                      <div className="animate-filter-in mt-3 flex items-center justify-between gap-2 rounded-lg border border-(--border) bg-(--bg) px-2.5 py-2 text-[11px] font-mono text-(--text-secondary)">
                        <span className="truncate">Template pesan siap disalin</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(`Konteks ${topic.title}`, templateText)
                          }
                          className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-0.5 transition-colors ${
                            isTemplateCopied
                              ? "border-(--tone-emerald) text-(--tone-emerald)"
                              : "border-(--border) text-(--accent) hover:border-(--accent)"
                          }`}
                        >
                          {isTemplateCopied ? (
                            <>
                              <Check size={11} aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} aria-hidden="true" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
