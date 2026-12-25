"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getDirectionTransitionTypes } from "@/lib/navigation";
import {
  Search,
  Home,
  FolderKanban,
  User,
  Send,
  SunMoon,
  Download,
  Github,
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  CornerDownLeft,
  X,
} from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/featured-projects";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

interface CommandItem {
  id: string;
  group: "Navigasi" | "Proyek Unggulan" | "Aksi Cepat";
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  badge?: string;
  perform: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onToggleTheme,
}: CommandPaletteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Sinkronkan animasi buka-tutup Command Palette
  useEffect(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      const frame = window.requestAnimationFrame(() => {
        setRendered(true);
        setClosing(false);
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (rendered) {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const frame = window.requestAnimationFrame(() => setClosing(true));
      closeTimerRef.current = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, prefersReduced ? 0 : 150);
      return () => {
        window.cancelAnimationFrame(frame);
        if (closeTimerRef.current) {
          window.clearTimeout(closeTimerRef.current);
        }
      };
    }
  }, [open, rendered]);

  // Tutup saat klik Escape & kunci scroll body saat modal terbuka
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const commands = useMemo<CommandItem[]>(() => {
    const navigateTo = (href: string) => {
      const transitionTypes = getDirectionTransitionTypes(pathname, href);
      onClose();
      router.push(href, transitionTypes ? { transitionTypes } : undefined);
    };

    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const navCommands: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigasi",
        label: "Beranda (Home)",
        subtitle: "Ringkasan profil, statistik GitHub & proyek pilihan",
        keywords: "home beranda utama hero stats",
        icon: Home,
        badge: "/",
        perform: () => navigateTo("/"),
      },
      {
        id: "nav-projects",
        group: "Navigasi",
        label: "Proyek & Implementasi",
        subtitle: "Proyek unggulan, filter teknologi & repositori GitHub",
        keywords: "projects portfolio proyek repo github",
        icon: FolderKanban,
        badge: "/projects",
        perform: () => navigateTo("/projects"),
      },
      {
        id: "nav-about",
        group: "Navigasi",
        label: "Tentang & Pengalaman",
        subtitle: "Biografi, tech stack, VINIX7 & Universitas Esa Unggul",
        keywords: "about tentang pengalaman education kuliah vinix7",
        icon: User,
        badge: "/about",
        perform: () => navigateTo("/about"),
      },
      {
        id: "nav-contact",
        group: "Navigasi",
        label: "Kontak & Dukungan",
        subtitle: "LinkedIn, Instagram, Threads, GitHub & Saweria",
        keywords: "contact hubungi dm linkedin instagram saweria",
        icon: Send,
        badge: "/contact",
        perform: () => navigateTo("/contact"),
      },
    ];

    const projectCommands: CommandItem[] = FEATURED_PROJECTS.map((proj) => {
      const targetUrl =
        proj.demoUrl && proj.demoUrl.trim() !== "" ? proj.demoUrl : proj.sourceUrl;
      const isLive = Boolean(proj.demoUrl && proj.demoUrl.trim() !== "");
      return {
        id: `proj-${proj.slug}`,
        group: "Proyek Unggulan",
        label: proj.title,
        subtitle: `${proj.role ?? "Project"} · ${proj.tech.slice(0, 3).join(", ")}`,
        keywords: `${proj.title} ${proj.repoName} ${proj.tech.join(" ")} ${proj.summary}`,
        icon: ExternalLink,
        badge: isLive ? "Live Demo" : "GitHub",
        perform: () => openExternal(targetUrl),
      };
    });

    const actionCommands: CommandItem[] = [
      {
        id: "action-theme",
        group: "Aksi Cepat",
        label: "Ganti Palet Tema Warna",
        subtitle: "Matte Carbon, Nordic Slate, Warm Concrete & Sage Paper",
        keywords: "theme dark light mode gelap terang tema palette warna",
        icon: SunMoon,
        perform: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "action-cv",
        group: "Aksi Cepat",
        label: "Unduh CV (PDF)",
        subtitle: "Download resume terbaru Fuzail Fazle Rabbi",
        keywords: "cv resume download pdf unduh",
        icon: Download,
        perform: () => {
          const link = document.createElement("a");
          link.href = "/cv.pdf";
          link.download = "";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: "action-copy",
        group: "Aksi Cepat",
        label: copiedUrl ? "Tautan Tersalin!" : "Salin Tautan Portofolio",
        subtitle: "https://fuzaildev.web.id",
        keywords: "copy link url share salin",
        icon: copiedUrl ? Check : Copy,
        perform: async () => {
          try {
            await navigator.clipboard.writeText("https://fuzaildev.web.id/");
            setCopiedUrl(true);
            window.setTimeout(() => {
              setCopiedUrl(false);
              onClose();
            }, 600);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "action-github",
        group: "Aksi Cepat",
        label: "Buka Profil GitHub",
        subtitle: "github.com/FuzailFr",
        keywords: "github profile repo source code",
        icon: Github,
        badge: "@FuzailFr",
        perform: () => openExternal("https://github.com/FuzailFr"),
      },
      {
        id: "action-linkedin",
        group: "Aksi Cepat",
        label: "Buka Profil LinkedIn",
        subtitle: "Fuzail Fazle Rabbi",
        keywords: "linkedin career karir hire",
        icon: Linkedin,
        perform: () =>
          openExternal("https://www.linkedin.com/in/fuzail-fazle-rabbi-b73608429"),
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [copiedUrl, onClose, onToggleTheme, pathname, router]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        (cmd.subtitle?.toLowerCase().includes(q) ?? false) ||
        cmd.keywords.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Pastikan activeIndex selalu dalam rentang valid
  const safeActiveIndex =
    filteredCommands.length === 0
      ? -1
      : Math.min(activeIndex, filteredCommands.length - 1);

  // Scroll item aktif ke tampilan saat navigasi keyboard
  useEffect(() => {
    if (!open || safeActiveIndex < 0) return;
    const container = listRef.current;
    const activeEl = container?.querySelector<HTMLElement>(
      `[data-cmd-index="${safeActiveIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
      );
    } else if (e.key === "Enter" && safeActiveIndex >= 0) {
      e.preventDefault();
      filteredCommands[safeActiveIndex]?.perform();
    }
  };

  // Kelompokkan hasil sesuai urutan grup untuk tampilan terstruktur
  const groupedCommands = useMemo(() => {
    const groups: { name: CommandItem["group"]; items: { item: CommandItem; flatIndex: number }[] }[] = [];
    const groupMap = new Map<CommandItem["group"], { item: CommandItem; flatIndex: number }[]>();

    filteredCommands.forEach((item, flatIndex) => {
      const existing = groupMap.get(item.group);
      if (existing) {
        existing.push({ item, flatIndex });
      } else {
        const arr = [{ item, flatIndex }];
        groupMap.set(item.group, arr);
        groups.push({ name: item.group, items: arr });
      }
    });

    return groups;
  }, [filteredCommands]);

  if (!rendered) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-(--bg)/70 backdrop-blur-xs ${
          closing ? "animate-backdrop-out" : "animate-backdrop-in"
        }`}
      />

      {/* Modal Container */}
      <div
        className={`relative z-10 w-full max-w-xl overflow-hidden rounded-lg border border-(--border) bg-(--surface) shadow-2xl ${
          closing ? "animate-command-out" : "animate-command-in"
        }`}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-(--border-subtle) px-4 py-3.5">
          <Search size={17} className="shrink-0 text-(--accent)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Cari halaman, proyek, atau aksi cepat..."
            aria-label="Ketik perintah atau pencarian"
            className="w-full bg-transparent text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Command Palette"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-(--border) bg-(--bg) text-(--text-muted) hover:text-(--text-primary) transition-colors"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Result List */}
        <div ref={listRef} className="max-h-[55vh] overflow-y-auto p-2">
          {groupedCommands.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono text-(--text-muted)">
              Tidak ada hasil untuk &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-3">
              {groupedCommands.map((group) => (
                <div key={group.name}>
                  <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-(--text-muted)">
                    {group.name}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map(({ item, flatIndex }) => {
                      const Icon = item.icon;
                      const isActive = flatIndex === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-cmd-index={flatIndex}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.perform}
                          className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors duration-[180ms] ${
                            isActive
                              ? "bg-(--accent-muted) text-(--text-primary)"
                              : "text-(--text-secondary) hover:bg-(--bg-secondary)/60"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                isActive
                                  ? "border-(--accent)/40 bg-(--bg) text-(--accent)"
                                  : "border-(--border) bg-(--bg) text-(--text-muted)"
                              }`}
                            >
                              <Icon size={15} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-(--text-primary) truncate">
                                {item.label}
                              </div>
                              {item.subtitle && (
                                <div className="text-xs text-(--text-muted) truncate">
                                  {item.subtitle}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {item.badge && (
                              <span className="rounded border border-(--border) bg-(--bg) px-1.5 py-0.5 text-[10px] font-mono text-(--text-muted)">
                                {item.badge}
                              </span>
                            )}
                            {isActive && (
                              <CornerDownLeft
                                size={13}
                                className="text-(--accent)"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Shortcut Hints */}
        <div className="hidden sm:flex items-center justify-between border-t border-(--border-subtle) bg-(--bg-secondary)/50 px-4 py-2 text-[11px] font-mono text-(--text-muted)">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigasi</span>
            <span>↵ Buka</span>
            <span>Esc Tutup</span>
          </div>
          <span>fuzail.dev</span>
        </div>
      </div>
    </div>
  );
}
