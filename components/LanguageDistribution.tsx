"use client";

import { useEffect, useRef, useState } from "react";
import TechIcon from "@/components/TechIcon";
import type { LanguageStat } from "@/lib/github";

interface LanguageDistributionProps {
  stats: LanguageStat[];
}

const SEGMENT_OPACITIES = [
  "opacity-100",
  "opacity-80",
  "opacity-60",
  "opacity-45",
  "opacity-30",
];

export default function LanguageDistribution({ stats }: LanguageDistributionProps) {
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null);
  const [barVisible, setBarVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = window.requestAnimationFrame(() => setBarVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (stats.length === 0) return null;

  const summaryLabel = stats
    .map((s) => `${s.language} ${s.percentage}%`)
    .join(", ");

  const activeStat = activeLanguage
    ? stats.find((s) => s.language === activeLanguage) ?? null
    : null;

  return (
    <section className="border-b border-(--border-subtle) py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-(--text-muted)">
            Distribusi Bahasa Repositori Publik
          </h2>
          <span className="text-xs font-mono text-(--text-muted) tabular-nums">
            {activeStat ? (
              <span className="text-(--accent)">
                {activeStat.language}: {activeStat.percentage}% ({activeStat.count} repo)
              </span>
            ) : (
              "Dihitung dari repositori asli (non-fork)"
            )}
          </span>
        </div>

        {/* Visual Progress Bar Komposisi */}
        <div
          ref={barRef}
          role="img"
          aria-label={`Distribusi bahasa pemrograman: ${summaryLabel}`}
          className={`lang-bar-fill mt-4 flex h-3 w-full overflow-hidden rounded-full bg-(--border-subtle) ${
            barVisible ? "is-visible" : ""
          }`}
        >
          {stats.map((stat, idx) => {
            const isHighlighted = activeLanguage === stat.language;
            const isDimmed = activeLanguage !== null && !isHighlighted;
            return (
              <div
                key={stat.language}
                tabIndex={0}
                role="button"
                aria-label={`${stat.language}: ${stat.percentage}% (${stat.count} repositori)`}
                aria-pressed={isHighlighted}
                style={{ width: `${stat.percentage}%` }}
                title={`${stat.language}: ${stat.percentage}%`}
                onMouseEnter={() => setActiveLanguage(stat.language)}
                onMouseLeave={() => setActiveLanguage(null)}
                onFocus={() => setActiveLanguage(stat.language)}
                onBlur={() => setActiveLanguage(null)}
                className={`h-full border-r border-(--bg) last:border-none cursor-pointer transition-opacity duration-200 bg-(--accent) focus:outline-none ${
                  isHighlighted
                    ? "opacity-100"
                    : isDimmed
                      ? "opacity-20"
                      : SEGMENT_OPACITIES[idx % SEGMENT_OPACITIES.length]
                }`}
              />
            );
          })}
        </div>

        {/* Legend / Daftar Bahasa dengan Ikon & Persentase */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {stats.map((stat) => {
            const isHighlighted = activeLanguage === stat.language;
            const isDimmed = activeLanguage !== null && !isHighlighted;
            return (
              <button
                key={stat.language}
                type="button"
                onMouseEnter={() => setActiveLanguage(stat.language)}
                onMouseLeave={() => setActiveLanguage(null)}
                onFocus={() => setActiveLanguage(stat.language)}
                onBlur={() => setActiveLanguage(null)}
                aria-pressed={isHighlighted}
                className={`flex items-center gap-2 rounded border px-3 py-1.5 text-xs font-mono transition-[background-color,border-color,color,opacity] duration-[180ms] ${
                  isHighlighted
                    ? "border-(--accent) bg-(--accent-muted) text-(--text-primary)"
                    : isDimmed
                      ? "border-(--border) bg-(--surface) text-(--text-secondary) opacity-55"
                      : "border-(--border) bg-(--surface) text-(--text-secondary) hover:border-(--accent)/60"
                }`}
              >
                <TechIcon name={stat.language} size={15} />
                <span className="font-semibold tabular-nums text-(--text-primary)">
                  {stat.percentage}%
                </span>
                <span className="text-(--text-muted)">({stat.count} repo)</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
