"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import TechIcon from "@/components/TechIcon";

interface TimelineItem {
  period: string;
  role: string;
  institution: string;
  institutionUrl?: string;
  description: string;
  highlights?: string[];
}

const EXPERIENCES: TimelineItem[] = [
  {
    period: "2026 — Sekarang",
    role: "Machine Learning & AI Engineer Intern",
    institution: "VINIX7",
    institutionUrl: "https://vinix7.id/",
    description:
      "Menjalankan program magang / studi independen pada divisi Python Machine Learning & AI Engineer, berfokus pada pengembangan model cerdas, pemrosesan data, dan integrasi pipeline AI ke dalam sistem fungsional.",
    highlights: ["Python", "Machine Learning", "AI", "Data Pipeline", "Model Integration"],
  },
  {
    period: "2025 — Sekarang",
    role: "Software Engineer / Independent Developer",
    institution: "Freelance / Proyek Mandiri",
    description:
      "Merancang dan membangun solusi web modern, integrasi API, dan arsitektur backend untuk kebutuhan klien serta eksplorasi teknologi terdistribusi.",
    highlights: ["TypeScript", "Next.js", "Backend Systems", "REST API"],
  },
];

const EDUCATION: TimelineItem[] = [
  {
    period: "2023 — Sekarang",
    role: "S1 Teknik Informatika (Semester 7)",
    institution: "Universitas Esa Unggul — Kampus Bekasi",
    description:
      "Mahasiswa aktif angkatan 2023 dengan fokus studi mendalam pada Rekayasa Perangkat Lunak, Sistem Basis Data Terdistribusi, Pemrograman Berorientasi Objek, dan Komputasi Cerdas.",
    highlights: ["Algoritma", "Basis Data", "Rekayasa Web", "AI"],
  },
];

export default function Experience() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  return (
    <section id="experience" className="border-t border-(--border-subtle) py-10 sm:py-20 bg-(--bg-secondary)/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-(--accent)">
              Jejak Langkah Profesional
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-(--text-primary) sm:text-3xl">
              Pengalaman Kerja & Pendidikan
            </h2>
            <p className="mt-2 text-sm text-(--text-secondary)">
              Ringkasan peran profesional, magang industri, dan fondasi akademis yang saya tempuh.
            </p>
          </div>
          {selectedTag && (
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="w-fit text-xs font-mono text-(--accent) hover:underline"
            >
              Sorot: {selectedTag} · Reset
            </button>
          )}
        </div>

        <div className="mt-8 sm:mt-12 grid gap-10 sm:gap-16 md:grid-cols-2">
          {/* Kolom Pengalaman */}
          <div>
            <div className="flex items-center gap-2 border-b border-(--border-subtle) pb-3">
              <span className="h-2 w-2 rounded-full bg-(--accent)" />
              <h3 className="text-base font-bold tracking-tight text-(--text-primary)">
                Pengalaman Industri & Proyek
              </h3>
            </div>

            <div className="relative mt-6 sm:mt-8 border-l-2 border-(--border) pl-5 sm:pl-6 space-y-8 sm:space-y-10">
              <span
                aria-hidden="true"
                className="timeline-progress-line pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] bg-(--accent)"
              />
              {EXPERIENCES.map((exp, index) => (
                <ScrollReveal key={exp.role} delayMs={Math.min(index, 5) * 50}>
                  <div className="relative group">
                    {/* Bullet Node */}
                    <span className="absolute -left-[27px] sm:-left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-(--border) bg-(--bg) transition-colors group-hover:border-(--accent)" />

                    <span className="rounded bg-(--surface) px-2 py-0.5 text-xs font-mono text-(--accent) border border-(--border)">
                      {exp.period}
                    </span>

                    <h4 className="mt-2 text-lg font-bold text-(--text-primary)">
                      {exp.role}
                    </h4>

                    <p className="mt-0.5 text-sm text-(--text-secondary)">
                      {exp.institutionUrl ? (
                        <a
                          href={exp.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-(--text-primary) underline underline-offset-4 hover:text-(--accent) transition-colors"
                        >
                          {exp.institution} ↗
                        </a>
                      ) : (
                        <span className="font-semibold text-(--text-primary)">
                          {exp.institution}
                        </span>
                      )}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
                      {exp.description}
                    </p>

                    {exp.highlights && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.highlights.map((tag) => {
                          const isSelected = selectedTag === tag;
                          const isDimmed = selectedTag !== null && !isSelected;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                setSelectedTag((prev) => (prev === tag ? null : tag))
                              }
                              aria-pressed={isSelected}
                              className={`group/icon rounded border px-2 py-0.5 text-xs font-mono transition-[background-color,border-color,color,opacity] duration-[180ms] ${
                                isSelected
                                  ? "border-(--accent) bg-(--accent-muted) text-(--text-primary)"
                                  : isDimmed
                                    ? "border-(--border) bg-(--surface) text-(--text-muted) opacity-50"
                                    : "border-(--border) bg-(--surface) text-(--text-muted) hover:border-(--accent) hover:bg-(--accent-muted) hover:text-(--text-primary)"
                              }`}
                            >
                              <TechIcon name={tag} size={12} />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Kolom Pendidikan */}
          <div>
            <div className="flex items-center gap-2 border-b border-(--border-subtle) pb-3">
              <span className="h-2 w-2 rounded-full bg-(--tone-emerald)" />
              <h3 className="text-base font-bold tracking-tight text-(--text-primary)">
                Pendidikan Akademis
              </h3>
            </div>

            <div className="relative mt-6 sm:mt-8 border-l-2 border-(--border) pl-5 sm:pl-6 space-y-8 sm:space-y-10">
              <span
                aria-hidden="true"
                className="timeline-progress-line pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] bg-(--tone-emerald)"
              />
              {EDUCATION.map((edu, index) => (
                <ScrollReveal key={edu.role} delayMs={Math.min(index, 5) * 50}>
                  <div className="relative group">
                    <span className="absolute -left-[27px] sm:-left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-(--border) bg-(--bg) transition-colors group-hover:border-(--tone-emerald)" />

                    <span className="rounded bg-(--surface) px-2 py-0.5 text-xs font-mono text-(--tone-emerald) border border-(--border)">
                      {edu.period}
                    </span>

                    <h4 className="mt-2 text-lg font-bold text-(--text-primary)">
                      {edu.role}
                    </h4>

                    <p className="mt-0.5 text-sm font-semibold text-(--text-primary)">
                      {edu.institution}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
                      {edu.description}
                    </p>

                    {edu.highlights && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {edu.highlights.map((tag) => {
                          const isSelected = selectedTag === tag;
                          const isDimmed = selectedTag !== null && !isSelected;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                setSelectedTag((prev) => (prev === tag ? null : tag))
                              }
                              aria-pressed={isSelected}
                              className={`group/icon rounded border px-2 py-0.5 text-xs font-mono transition-[background-color,border-color,color,opacity] duration-[180ms] ${
                                isSelected
                                  ? "border-(--tone-emerald) bg-(--surface) text-(--text-primary)"
                                  : isDimmed
                                    ? "border-(--border) bg-(--surface) text-(--text-muted) opacity-50"
                                    : "border-(--border) bg-(--surface) text-(--text-muted) hover:border-(--tone-emerald) hover:bg-(--surface) hover:text-(--text-primary)"
                              }`}
                            >
                              <TechIcon name={tag} size={12} />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
