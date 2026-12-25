"use client";

import { useRef, useState, ViewTransition } from "react";
import Image from "next/image";
import { ExternalLink, Terminal, Github, Sparkles, Activity, Layers, Trash2, Star, ChevronDown, Camera } from "lucide-react";
import TechIcon from "@/components/TechIcon";
import type { FeaturedProject } from "@/data/featured-projects";

interface FeaturedProjectCardProps {
  project: FeaturedProject;
  priority?: boolean;
}

export default function FeaturedProjectCard({
  project,
  priority = false,
}: FeaturedProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const [imageError, setImageError] = useState(false);
  const [highlightsExpanded, setHighlightsExpanded] = useState(false);
  const showImage = Boolean(project.screenshot) && !imageError;
  const hasLiveDemo = Boolean(project.demoUrl && project.demoUrl.trim() !== "");

  const highlights = project.highlights ?? [];
  const isLongHighlights =
    highlights.length > 2 || highlights.join("").length > 110;
  const visibleHighlights =
    isLongHighlights && !highlightsExpanded ? highlights.slice(0, 1) : highlights;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  };

  // Render preview mockup antarmuka yang representatif, bersih, dan tanpa data palsu
  const renderThemedMockup = () => {
    switch (project.slug) {
      case "photobox-online":
        return (
          <div className="flex h-full w-full flex-col justify-between p-3.5 sm:p-5 bg-(--bg-secondary)/80 font-mono text-xs select-none overflow-hidden min-w-0">
            {/* Top Bar: URL + Badge */}
            <div className="flex items-center justify-between gap-2 border-b border-(--border-subtle) pb-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[10px] sm:text-[11px] text-(--text-muted) truncate">
                  photobox-online.pages.dev
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-(--tone-emerald) border border-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                LIVE APP
              </span>
            </div>

            {/* 4-Cut Photobox Studio Mockup */}
            <div className="py-2 flex flex-col justify-center min-w-0">
              <div className="rounded-md border border-(--border) bg-(--surface) p-2.5 sm:p-3 shadow-inner min-w-0">
                <div className="flex items-center justify-between min-w-0 gap-2">
                  <span className="font-sans font-bold text-xs sm:text-sm text-(--text-primary) truncate">
                    4-Cut AR Studio
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-(--accent) bg-(--accent-muted) px-1.5 sm:px-2 py-0.5 rounded font-mono shrink-0">
                    PWA Ready
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5 text-[9px] sm:text-[10px] text-(--text-secondary)">
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 text-center truncate">
                    Cut 1
                  </div>
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 text-center truncate">
                    Cut 2
                  </div>
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 text-center truncate">
                    Cut 3
                  </div>
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 text-center truncate">
                    Cut 4
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-(--border-subtle) pt-2 text-[10px] sm:text-[11px] text-(--text-muted) min-w-0">
              <span className="flex items-center gap-1 text-(--text-secondary) truncate min-w-0">
                <Camera size={11} className="text-(--accent) shrink-0" />
                <span className="truncate">AR Face Filters &amp; Frames</span>
              </span>
              <span className="text-(--accent) flex items-center gap-1 shrink-0 ml-2">
                Live App <ExternalLink size={10} />
              </span>
            </div>
          </div>
        );

      case "antigravity-essentials":
        return (
          <div className="flex h-full w-full flex-col justify-between p-3.5 sm:p-5 bg-(--bg-secondary)/90 font-mono text-xs select-none overflow-hidden min-w-0">
            {/* Top Bar: URL + Badge */}
            <div className="flex items-center justify-between gap-2 border-b border-(--border-subtle) pb-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[10px] sm:text-[11px] text-(--text-muted) truncate flex items-center gap-1 min-w-0">
                  <Terminal size={11} className="text-(--accent) shrink-0" />
                  <span className="truncate">antigravity-essentials</span>
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded bg-(--accent-muted) px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-(--tone-indigo) border border-(--border)">
                CLI &amp; RULES
              </span>
            </div>

            {/* Terminal Output */}
            <div className="py-2 space-y-1 text-[10px] sm:text-xs leading-relaxed overflow-hidden min-w-0">
              <div className="text-(--accent) flex items-center gap-1.5 truncate">
                <span className="font-bold shrink-0">$</span>
                <span className="text-(--text-primary) truncate">git clone FuzailFr/antigravity-essentials</span>
              </div>
              <div className="text-(--tone-emerald) truncate">
                ✔ Loaded: [jagoan, antislop, humanizer-id]
              </div>
              <div className="text-(--text-secondary) truncate">
                ⚙ Target: Cursor, Claude Code, Antigravity &amp; ChatGPT
              </div>
              <div className="text-(--text-muted) flex items-center gap-1 min-w-0 overflow-hidden">
                <span className="truncate">&gt; Token Optimization &amp; Code Hygiene Rules</span>
                <span className="inline-block w-1.5 sm:w-2 h-3 sm:h-3.5 bg-(--accent) animate-pulse shrink-0" />
              </div>
            </div>

            {/* Terminal Status Footer */}
            <div className="flex items-center justify-between border-t border-(--border-subtle) pt-2 text-[10px] sm:text-[11px] text-(--text-muted) min-w-0">
              <span className="flex items-center gap-1 text-(--text-secondary) truncate min-w-0">
                <Sparkles size={11} className="text-(--accent) shrink-0" />
                <span className="truncate">Prompt Engineering</span>
              </span>
              <span className="text-(--tone-emerald) font-semibold shrink-0 ml-2">Open Source</span>
            </div>
          </div>
        );

      case "rouve-co":
        return (
          <div className="flex h-full w-full flex-col justify-between p-3.5 sm:p-5 bg-(--bg-secondary)/80 font-mono text-xs select-none overflow-hidden min-w-0">
            {/* Top Bar: URL + Badge */}
            <div className="flex items-center justify-between gap-2 border-b border-(--border-subtle) pb-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[10px] sm:text-[11px] text-(--text-muted) truncate">
                  rouve-co.vercel.app
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-(--tone-emerald) border border-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                LIVE DEMO
              </span>
            </div>

            {/* Catalog UI Mockup */}
            <div className="py-2 flex flex-col justify-center min-w-0">
              <div className="rounded-md border border-(--border) bg-(--surface) p-2.5 sm:p-3 shadow-inner min-w-0">
                <div className="flex items-center justify-between min-w-0 gap-2">
                  <span className="font-sans font-bold text-xs sm:text-sm text-(--text-primary) truncate">
                    Rouve Co. Apparel
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-(--accent) bg-(--accent-muted) px-1.5 sm:px-2 py-0.5 rounded font-mono shrink-0">
                    Katalog UI
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] text-(--text-secondary)">
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 sm:p-1.5 text-center truncate">
                    T-Shirt
                  </div>
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 sm:p-1.5 text-center truncate">
                    Trousers
                  </div>
                  <div className="rounded bg-(--bg) border border-(--border-subtle) p-1 sm:p-1.5 text-center truncate">
                    Outerwear
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-(--border-subtle) pt-2 text-[10px] sm:text-[11px] text-(--text-muted) min-w-0">
              <span className="flex items-center gap-1 text-(--text-secondary) truncate min-w-0">
                <Layers size={11} className="text-(--accent) shrink-0" />
                <span className="truncate">Responsive Interface</span>
              </span>
              <span className="text-(--accent) flex items-center gap-1 shrink-0 ml-2">
                Live App <ExternalLink size={10} />
              </span>
            </div>
          </div>
        );

      case "zailtrack":
        return (
          <div className="flex h-full w-full flex-col justify-between p-3.5 sm:p-5 bg-(--bg-secondary)/80 font-mono text-xs select-none overflow-hidden min-w-0">
            {/* Top Bar: URL + Badge */}
            <div className="flex items-center justify-between gap-2 border-b border-(--border-subtle) pb-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[10px] sm:text-[11px] text-(--text-muted) truncate">
                  zail-track.vercel.app
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-(--tone-emerald) border border-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                LIVE APP
              </span>
            </div>

            {/* Dashboard Analytics Mockup */}
            <div className="py-2 flex flex-col justify-center min-w-0">
              <div className="rounded-md border border-(--border) bg-(--surface) p-2.5 sm:p-3 shadow-inner min-w-0">
                <div className="flex items-center justify-between text-xs min-w-0 gap-2">
                  <span className="font-sans font-bold text-xs sm:text-sm text-(--text-primary) truncate">
                    Activity &amp; Task Logging
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-(--tone-emerald) font-mono shrink-0 ml-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Active
                  </span>
                </div>
                {/* Visual indicator bar */}
                <div className="mt-2 flex items-end gap-1.5 sm:gap-2 h-7 sm:h-8 px-1">
                  <div className="w-1/6 bg-(--accent)/40 rounded-t h-3 sm:h-3.5" />
                  <div className="w-1/6 bg-(--accent)/60 rounded-t h-5 sm:h-6" />
                  <div className="w-1/6 bg-(--accent) rounded-t h-7 sm:h-8" />
                  <div className="w-1/6 bg-(--accent)/80 rounded-t h-4.5 sm:h-5.5" />
                  <div className="w-1/6 bg-(--accent)/50 rounded-t h-3.5 sm:h-4.5" />
                  <div className="w-1/6 bg-(--accent)/70 rounded-t h-6 sm:h-7" />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-(--border-subtle) pt-2 text-[10px] sm:text-[11px] text-(--text-muted) min-w-0">
              <span className="flex items-center gap-1 text-(--text-secondary) truncate min-w-0">
                <Activity size={11} className="text-(--accent) shrink-0" />
                <span className="truncate">Activity Stream</span>
              </span>
              <span className="text-(--accent) flex items-center gap-1 shrink-0 ml-2">
                Live App <ExternalLink size={10} />
              </span>
            </div>
          </div>
        );

      case "smart-waste-management":
        return (
          <div className="flex h-full w-full flex-col justify-between p-3.5 sm:p-5 bg-(--bg-secondary)/80 font-mono text-xs select-none overflow-hidden min-w-0">
            {/* Top Bar: URL + Badge */}
            <div className="flex items-center justify-between gap-2 border-b border-(--border-subtle) pb-2">
              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[10px] sm:text-[11px] text-(--text-muted) truncate">
                  smart-waste-system
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-(--tone-emerald) border border-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                DEMO WEB
              </span>
            </div>

            {/* Sensory Scanner Display */}
            <div className="py-2 flex flex-col justify-center min-w-0">
              <div className="rounded-md border border-(--border) bg-(--surface) p-2.5 sm:p-3 shadow-inner min-w-0">
                <div className="flex items-center justify-between min-w-0 gap-2">
                  <span className="font-sans font-bold text-xs sm:text-sm text-(--text-primary) truncate">
                    Waste Material Classifier
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-(--tone-emerald) font-mono shrink-0 ml-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Model Ready
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between rounded bg-(--bg) px-2 sm:px-2.5 py-1 sm:py-1.5 border border-(--border-subtle) text-[10px] sm:text-[11px] min-w-0">
                  <span className="text-(--text-secondary) shrink-0">Kategori Limbah:</span>
                  <span className="font-bold text-(--tone-emerald) truncate ml-1">Organik / Anorganik</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-(--border-subtle) pt-2 text-[10px] sm:text-[11px] text-(--text-muted) min-w-0">
              <span className="flex items-center gap-1 text-(--text-secondary) truncate min-w-0">
                <Trash2 size={11} className="text-(--accent) shrink-0" />
                <span className="truncate">Sanitation IoT Concept</span>
              </span>
              <span className="text-(--accent) flex items-center gap-1 shrink-0 ml-2">
                Demo Online <ExternalLink size={10} />
              </span>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5 bg-(--bg-secondary)/60 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-(--border-subtle) pb-2.5 text-(--text-muted)">
              <div className="flex items-center gap-2 truncate">
                <span className="h-2 w-2 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                <span className="ml-1 text-[11px] truncate">{project.slug}</span>
              </div>
              <span className="text-[10px] uppercase text-(--accent) shrink-0 whitespace-nowrap">
                {hasLiveDemo ? "Live App" : "Repository"}
              </span>
            </div>
            <div className="py-3 text-center font-semibold text-(--text-primary)">
              {project.title}
            </div>
            <div className="flex justify-between border-t border-(--border-subtle) pt-2 text-[11px] text-(--text-muted)">
              <span>branch: main</span>
              <span className="text-(--accent)">ready</span>
            </div>
          </div>
        );
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col w-full min-w-0 max-w-full overflow-hidden rounded-lg border border-(--border) bg-(--surface) transition-[border-color,box-shadow] duration-[180ms] ease-(--ease-smooth) hover:shadow-lg hover:border-(--accent)/80"
    >
      <div
        aria-hidden="true"
        className="card-spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Screenshot / Media Frame */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-(--border-subtle) bg-(--bg-secondary)">
        <div className="h-full w-full">
          {showImage && project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={`Screenshot tampilan antarmuka ${project.title}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading={priority ? undefined : "lazy"}
              priority={priority}
              onError={() => setImageError(true)}
              className="object-cover"
            />
          ) : (
            renderThemedMockup()
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-6 min-w-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0">
            {project.role && (
              <span className="block text-[11px] font-mono uppercase tracking-wider text-(--accent) mb-1 truncate">
                {project.role}
              </span>
            )}
            <ViewTransition
              name={`project-title-${project.slug}`}
              share="project-title"
              default="none"
            >
              <h3 className="text-xl font-bold tracking-tight text-(--text-primary) transition-colors duration-[180ms] group-hover:text-(--accent)">
                {project.title}
              </h3>
            </ViewTransition>
          </div>
          {typeof project.stars === "number" && project.stars > 0 && (
            <span
              aria-label={`${project.stars} bintang di GitHub`}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-(--border) bg-(--bg) px-2 py-0.5 text-[11px] font-mono text-(--text-secondary)"
            >
              <Star size={11} className="text-(--tone-amber)" aria-hidden="true" />
              {project.stars}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
          {project.summary}
        </p>

        {highlights.length > 0 && (
          <div className="mt-3 flex-1">
            <ul className="space-y-1.5 text-xs text-(--text-muted)">
              {visibleHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-(--accent)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {isLongHighlights && (
              <button
                type="button"
                onClick={() => setHighlightsExpanded((prev) => !prev)}
                aria-expanded={highlightsExpanded}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-mono text-(--accent) hover:underline focus-visible:outline-2 focus-visible:outline-(--accent)"
              >
                <span>
                  {highlightsExpanded
                    ? "Tutup detail"
                    : `Lihat ${highlights.length - 1} poin lainnya`}
                </span>
                <ChevronDown
                  size={12}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    highlightsExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>
        )}

        {/* Tech Badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-(--border) bg-(--bg) px-2 py-0.5 text-xs font-mono text-(--text-muted) transition-colors hover:border-(--accent) hover:text-(--text-primary)"
            >
              <TechIcon name={t} size={13} />
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 sm:mt-6 flex items-center gap-2.5 sm:gap-3 pt-4 border-t border-(--border-subtle)">
          {hasLiveDemo ? (
            <>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn flex-1 sm:flex-initial justify-center min-h-[40px] sm:min-h-[38px] rounded-lg border border-(--text-primary) bg-(--text-primary) px-3.5 sm:px-4 py-2 text-xs font-medium text-(--bg) transition-[background-color,border-color,opacity,transform] duration-[180ms] hover:opacity-90 active:scale-[0.97] inline-flex items-center gap-1.5 shadow-sm"
              >
                <span>Live Demo</span>
                <ExternalLink
                  size={12}
                  aria-hidden="true"
                  className="transition-transform duration-[180ms] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </a>
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial justify-center min-h-[40px] sm:min-h-[38px] rounded-lg border border-(--border) px-3.5 sm:px-4 py-2 text-xs font-medium text-(--text-primary) transition-[background-color,border-color,color,transform] duration-[180ms] hover:border-(--accent) hover:bg-(--bg-secondary) bg-(--bg) active:scale-[0.97] inline-flex items-center gap-1.5"
                >
                  Source Code
                </a>
              )}
            </>
          ) : (
            <>
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn w-full sm:w-auto justify-center min-h-[40px] sm:min-h-[38px] rounded-lg border border-(--text-primary) bg-(--text-primary) px-4 py-2 text-xs font-medium text-(--bg) transition-[background-color,border-color,opacity,transform] duration-[180ms] hover:opacity-90 active:scale-[0.97] inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Github size={13} aria-hidden="true" />
                  <span>Lihat di GitHub</span>
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
