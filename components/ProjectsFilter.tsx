"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { SlidersHorizontal, Check, X, ChevronDown } from "lucide-react";
import FeaturedProjectCard from "@/components/FeaturedProjectCard";
import TechIcon from "@/components/TechIcon";
import type { FeaturedProject } from "@/data/featured-projects";
import type { GithubRepository } from "@/types/github";

interface ProjectsFilterProps {
  featuredProjects: FeaturedProject[];
  otherRepos: GithubRepository[];
}

interface StackOption {
  name: string;
  count: number;
}

function formatUpdatedAt(dateString: string): string {
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
  });
}

export default function ProjectsFilter({
  featuredProjects,
  otherRepos,
}: ProjectsFilterProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("ALL");
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Tutup popover saat klik di luar atau menekan Escape
  useEffect(() => {
    if (!popoverOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopoverOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [popoverOpen]);

  // Kumpulkan semua bahasa/stack unik beserta jumlah proyeknya
  const stackOptions = useMemo<StackOption[]>(() => {
    const counts = new Map<string, { label: string; count: number }>();

    const addStack = (rawName: string) => {
      const key = rawName.trim().toLowerCase();
      if (!key) return;
      const existing = counts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(key, { label: rawName.trim(), count: 1 });
      }
    };

    featuredProjects.forEach((p) => {
      const seen = new Set<string>();
      p.tech.forEach((t) => {
        const key = t.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          addStack(t);
        }
      });
    });

    otherRepos.forEach((r) => {
      const seen = new Set<string>();
      if (r.language) {
        seen.add(r.language.toLowerCase());
        addStack(r.language);
      }
      r.topics.forEach((tp) => {
        const key = tp.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          addStack(tp);
        }
      });
    });

    return Array.from(counts.values())
      .map(({ label, count }) => ({ name: label, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [featuredProjects, otherRepos]);

  // 3 stack terpopuler untuk quick filter di layar lebar
  const quickStacks = useMemo(() => stackOptions.slice(0, 3), [stackOptions]);

  // Filter featured projects
  const filteredFeatured = useMemo(() => {
    if (selectedLanguage === "ALL") return featuredProjects;
    return featuredProjects.filter((p) =>
      p.tech.some((t) => t.toLowerCase() === selectedLanguage.toLowerCase())
    );
  }, [featuredProjects, selectedLanguage]);

  // Filter other repos
  const filteredOthers = useMemo(() => {
    if (selectedLanguage === "ALL") return otherRepos;
    return otherRepos.filter(
      (r) =>
        r.language?.toLowerCase() === selectedLanguage.toLowerCase() ||
        r.topics.some((tp) => tp.toLowerCase() === selectedLanguage.toLowerCase())
    );
  }, [otherRepos, selectedLanguage]);

  const totalMatches = filteredFeatured.length + filteredOthers.length;

  return (
    <div>
      {/* Filter Bar dengan Popover Ringkas & Quick Chips */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-(--border-subtle) pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedLanguage("ALL");
              setPopoverOpen(false);
            }}
            aria-pressed={selectedLanguage === "ALL"}
            className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors active:scale-[0.98] ${
              selectedLanguage === "ALL"
                ? "border-(--text-primary) bg-(--text-primary) text-(--bg) font-semibold"
                : "border-(--border) bg-(--surface) text-(--text-secondary) hover:text-(--text-primary)"
            }`}
          >
            Semua ({featuredProjects.length + otherRepos.length})
          </button>

          {/* Quick Stack Pills di Desktop */}
          {quickStacks.map((stack) => {
            const isSelected = selectedLanguage.toLowerCase() === stack.name.toLowerCase();
            return (
              <button
                key={stack.name}
                type="button"
                onClick={() => setSelectedLanguage(isSelected ? "ALL" : stack.name)}
                aria-pressed={isSelected}
                className={`hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors active:scale-[0.98] ${
                  isSelected
                    ? "border-(--accent) bg-(--accent)/15 text-(--text-primary) font-semibold"
                    : "border-(--border) bg-(--surface) text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <TechIcon name={stack.name} size={13} showLabel={false} />
                <span>{stack.name}</span>
              </button>
            );
          })}

          {/* Popover Trigger untuk Semua Stack */}
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setPopoverOpen((prev) => !prev)}
              aria-expanded={popoverOpen}
              aria-haspopup="dialog"
              aria-controls="stack-filter-popover"
              className={`inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors active:scale-[0.98] ${
                selectedLanguage !== "ALL" || popoverOpen
                  ? "border-(--accent) bg-(--accent)/10 text-(--text-primary)"
                  : "border-(--border) bg-(--surface) text-(--text-secondary) hover:text-(--text-primary)"
              }`}
            >
              <SlidersHorizontal size={13} className="text-(--accent)" aria-hidden="true" />
              <span>
                {selectedLanguage === "ALL" ? "Filter Stack" : `Stack: ${selectedLanguage}`}
              </span>
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={`transition-transform duration-200 ${popoverOpen ? "rotate-180" : ""}`}
              />
            </button>

            {popoverOpen && (
              <div
                id="stack-filter-popover"
                role="dialog"
                aria-label="Pilih filter teknologi"
                className="animate-popover absolute left-0 top-full mt-2 z-40 w-[min(90vw,340px)] rounded-lg border border-(--border) bg-(--surface) p-3 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-(--border-subtle) pb-2 mb-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-(--text-muted)">
                    Pilih Teknologi ({stackOptions.length})
                  </span>
                  {selectedLanguage !== "ALL" && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLanguage("ALL");
                        setPopoverOpen(false);
                      }}
                      className="text-[11px] font-mono text-(--accent) hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-60 overflow-y-auto pr-0.5">
                  {stackOptions.map((stack) => {
                    const isSelected =
                      selectedLanguage.toLowerCase() === stack.name.toLowerCase();
                    return (
                      <button
                        key={stack.name}
                        type="button"
                        onClick={() => {
                          setSelectedLanguage(isSelected ? "ALL" : stack.name);
                          setPopoverOpen(false);
                        }}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-mono transition-colors ${
                          isSelected
                            ? "border-(--accent) bg-(--accent)/15 text-(--text-primary) font-semibold"
                            : "border-(--border) bg-(--bg) text-(--text-secondary) hover:border-(--text-secondary) hover:text-(--text-primary)"
                        }`}
                      >
                        <TechIcon name={stack.name} size={13} showLabel={false} />
                        <span>{stack.name}</span>
                        <span className="text-[10px] text-(--text-muted)">
                          ({stack.count})
                        </span>
                        {isSelected && (
                          <Check size={12} className="text-(--accent)" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Tombol Reset Cepat saat filter aktif */}
          {selectedLanguage !== "ALL" && (
            <button
              type="button"
              onClick={() => setSelectedLanguage("ALL")}
              aria-label={`Hapus filter ${selectedLanguage}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-(--border) bg-(--bg) px-2.5 py-1.5 text-xs font-mono text-(--text-muted) hover:text-(--text-primary) hover:border-(--text-secondary) transition-colors"
            >
              <X size={13} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Reset</span>
            </button>
          )}
        </div>

        <span className="text-xs font-mono text-(--text-muted) tabular-nums">
          Menampilkan <span className="text-(--text-primary) font-semibold">{totalMatches}</span> hasil
        </span>
      </div>

      <div key={selectedLanguage} className="animate-filter-in">
      {/* Proyek Unggulan */}
      {filteredFeatured.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-(--text-primary)">
              Proyek Unggulan ({filteredFeatured.length})
            </h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {filteredFeatured.map((project, idx) => (
              <div
                key={`${selectedLanguage}-${project.slug}`}
                style={{ "--stagger-index": idx } as React.CSSProperties}
                className="animate-stagger-item w-full min-w-0"
              >
                <FeaturedProjectCard project={project} priority={idx < 2} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daftar Eksplorasi Lainnya dari GitHub API */}
      {filteredOthers.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold tracking-tight text-(--text-primary)">
            Eksplorasi Repositori GitHub ({filteredOthers.length})
          </h2>
          <p className="mt-1 text-sm text-(--text-secondary)">
            Repositori publik, eksperimen kode, dan modul pendukung.
          </p>

          <div className="mt-6 divide-y divide-(--border-subtle) border-y border-(--border-subtle)">
            {filteredOthers.map((repo, idx) => (
              <div
                key={`${selectedLanguage}-${repo.id}`}
                style={{ "--stagger-index": idx } as React.CSSProperties}
                className="animate-stagger-item group flex flex-col justify-between gap-4 py-5 px-3 -mx-3 rounded-lg transition-colors duration-[180ms] hover:bg-(--surface)/70 sm:flex-row sm:items-baseline"
              >
                <div className="min-w-0 flex-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-(--text-primary) transition-colors group-hover:text-(--accent) hover:underline"
                    >
                      {repo.name}
                    </a>
                    {repo.language && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedLanguage((prev) =>
                            prev.toLowerCase() === repo.language?.toLowerCase()
                              ? "ALL"
                              : repo.language!
                          )
                        }
                        title={`Filter berdasarkan ${repo.language}`}
                        className="group/icon rounded border border-(--border) bg-(--surface) px-2 py-0.5 text-xs font-mono text-(--text-muted) transition-colors hover:border-(--accent) hover:text-(--text-primary)"
                      >
                        <TechIcon name={repo.language} size={13} />
                      </button>
                    )}
                  </div>

                  {repo.description && (
                    <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                      {repo.description}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-(--text-muted)">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          setSelectedLanguage((prev) =>
                            prev.toLowerCase() === topic.toLowerCase() ? "ALL" : topic
                          )
                        }
                        className="transition-colors hover:text-(--accent)"
                      >
                        #{topic}
                      </button>
                    ))}
                    <span>Diperbarui {formatUpdatedAt(repo.updated_at)}</span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-4">
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-(--accent) hover:underline"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-(--text-secondary) hover:text-(--text-primary) underline underline-offset-4"
                  >
                    Buka Repositori
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Jika tidak ada hasil filter */}
      {filteredFeatured.length === 0 && filteredOthers.length === 0 && (
        <div className="mt-16 rounded-lg border border-dashed border-(--border) p-12 text-center text-sm text-(--text-muted)">
          Tidak ada proyek yang cocok dengan filter stack ini.
        </div>
      )}
      </div>
    </div>
  );
}
