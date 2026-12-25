"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FolderKanban, User, Send, Palette, Check, Search } from "lucide-react";
import CommandPalette from "@/components/CommandPalette";
import { getDirectionTransitionTypes } from "@/lib/navigation";
import { THEMES, DEFAULT_THEME, normalizeTheme, type ThemeId } from "@/lib/themes";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Send },
];

export default function Navbar() {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState<"desktop" | "mobile" | null>(null);
  const [activeTheme, setActiveTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const fallbackTimerRef = useRef<number | null>(null);
  const navListRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const desktopPaletteRef = useRef<HTMLDivElement>(null);
  const mobilePaletteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const current = normalizeTheme(document.documentElement.getAttribute("data-theme"));
      setActiveTheme(current);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  // Tutup menu palet saat klik di luar atau tekan Escape
  useEffect(() => {
    if (!paletteOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      const container =
        paletteOpen === "desktop" ? desktopPaletteRef.current : mobilePaletteRef.current;
      if (container && !container.contains(e.target as Node)) {
        setPaletteOpen(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPaletteOpen(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [paletteOpen]);

  // Garis progres scroll tipis di bagian paling atas viewport
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setScrollProgress(ratio);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  // Penanda halaman aktif yang bergeser halus pada desktop pill nav
  useEffect(() => {
    const updateIndicator = () => {
      const container = navListRef.current;
      const activeHref = NAV_LINKS.find((link) =>
        link.href === "/"
          ? pathname === "/"
          : pathname === link.href || pathname.startsWith(`${link.href}/`)
      )?.href;

      const activeEl = activeHref ? linkRefs.current[activeHref] : null;
      if (!container || !activeEl) {
        setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
        return;
      }

      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    };

    const raf = window.requestAnimationFrame(updateIndicator);
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [pathname]);

  // Pastikan setiap perpindahan rute selalu kembali ke posisi paling atas (kecuali ada hash anchor)
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  // Global keyboard shortcut: Ctrl+K atau Cmd+K untuk membuka Command Palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const selectTheme = useCallback((next: ThemeId) => {
    const root = document.documentElement;
    const current = normalizeTheme(root.getAttribute("data-theme"));
    setPaletteOpen(null);
    if (current === next) return;

    const applyTheme = () => {
      root.setAttribute("data-theme", next);
      setActiveTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // localStorage fallback
      }
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof document.startViewTransition === "function" && !prefersReducedMotion) {
      root.classList.add("theme-vt");
      const transition = document.startViewTransition(() => {
        applyTheme();
      });
      transition.finished.finally(() => {
        root.classList.remove("theme-vt");
      });
      return;
    }

    root.classList.add("theme-fallback");
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    applyTheme();
    fallbackTimerRef.current = window.setTimeout(() => {
      root.classList.remove("theme-fallback");
    }, 320);
  }, []);

  const cycleTheme = useCallback(() => {
    const current = normalizeTheme(document.documentElement.getAttribute("data-theme"));
    const idx = THEMES.findIndex((t) => t.id === current);
    const next = THEMES[(idx + 1) % THEMES.length].id;
    selectTheme(next);
  }, [selectTheme]);

  const renderPaletteMenu = () => (
    <div
      role="menu"
      aria-label="Pilih palet tema warna"
      className="animate-popover absolute right-0 top-full mt-2.5 z-[70] w-60 rounded-lg border border-(--border) bg-(--surface) p-1.5 shadow-2xl origin-top-right"
    >
      <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-(--text-muted) border-b border-(--border-subtle) mb-1">
        Color Palette
      </div>
      <div className="space-y-0.5">
        {THEMES.map((theme) => {
          const isSelected = activeTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => selectTheme(theme.id)}
              className={`flex w-full items-center justify-between gap-2.5 rounded-md px-2.5 py-2 text-left transition-colors duration-[180ms] ${
                isSelected
                  ? "bg-(--accent-muted) text-(--text-primary)"
                  : "text-(--text-secondary) hover:bg-(--bg-secondary) hover:text-(--text-primary)"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  data-theme={theme.id}
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-(--border) bg-(--bg) shadow-xs"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-(--accent)" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-(--text-primary) truncate">
                    {theme.label}
                  </span>
                  <span className="block text-[10px] font-mono text-(--text-muted)">
                    {theme.mode}
                  </span>
                </span>
              </span>
              {isSelected && (
                <Check size={13} className="shrink-0 text-(--accent)" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const isRouteActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Garis progres scroll tipis di tepi atas layar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-(--accent) transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Desktop: Floating Pill Navbar Terpusat */}
      <div
        style={{ viewTransitionName: "site-header" }}
        className="fixed top-4 inset-x-0 z-50 hidden md:flex justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Navigasi Utama"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-(--border) bg-(--bg)/85 backdrop-blur-xl px-2.5 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        >
          <Link
            href="/"
            transitionTypes={getDirectionTransitionTypes(pathname, "/")}
            className="rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-(--text-primary) transition-opacity hover:opacity-80 active:scale-[0.98]"
          >
            fuzail.dev
          </Link>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-(--border)" />

          <div ref={navListRef} className="relative flex items-center gap-0.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-(--accent-muted) transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
            {NAV_LINKS.map((link) => {
              const isActive = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  ref={(el) => {
                    linkRefs.current[link.href] = el;
                  }}
                  href={link.href}
                  transitionTypes={getDirectionTransitionTypes(pathname, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 active:scale-[0.97] ${
                    isActive
                      ? "font-medium text-(--text-primary)"
                      : "text-(--text-secondary) hover:bg-(--surface)/80 hover:text-(--text-primary)"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-(--border)" />

          {/* Trigger Command Palette (Ctrl + K) */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Buka Command Palette (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface)/80 px-2.5 py-1 text-xs text-(--text-muted) transition-[border-color,color,transform] duration-[180ms] hover:border-(--text-muted) hover:text-(--text-primary) active:scale-95"
          >
            <Search size={13} aria-hidden="true" />
            <kbd className="font-mono text-[10px] tracking-tight text-(--text-secondary)">
              Ctrl K
            </kbd>
          </button>

          {/* Color Palette Menu */}
          <div ref={desktopPaletteRef} className="relative ml-0.5">
            <button
              type="button"
              onClick={() =>
                setPaletteOpen((prev) => (prev === "desktop" ? null : "desktop"))
              }
              aria-expanded={paletteOpen === "desktop"}
              aria-haspopup="menu"
              aria-label="Pilih palet tema warna"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-[180ms] active:scale-95 ${
                paletteOpen === "desktop"
                  ? "border-(--accent) bg-(--accent-muted) text-(--accent)"
                  : "border-(--border) text-(--text-secondary) hover:bg-(--surface) hover:text-(--text-primary) hover:border-(--text-muted)"
              }`}
            >
              <Palette size={14} aria-hidden="true" />
            </button>
            {paletteOpen === "desktop" && renderPaletteMenu()}
          </div>
        </nav>
      </div>

      {/* Mobile: Top Bar Ringkas (Brand + Quick Search + Theme Toggle) */}
      <header
        style={{ viewTransitionName: "site-mobile-header" }}
        className="sticky top-0 z-50 border-b bg-(--bg)/95 backdrop-blur-md border-(--border-subtle) md:hidden"
      >
        <nav
          aria-label="Header Mobile"
          className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4"
        >
          <Link
            href="/"
            transitionTypes={getDirectionTransitionTypes(pathname, "/")}
            className="text-sm font-semibold tracking-tight text-(--text-primary) transition-opacity hover:opacity-80 active:scale-[0.98]"
          >
            fuzail.dev
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Cari halaman atau proyek"
              className="flex h-9 w-9 items-center justify-center rounded-lg border text-(--text-secondary) border-(--border) bg-(--surface)/80 active:scale-95 transition-[color,background-color,transform] duration-[180ms] hover:text-(--text-primary)"
            >
              <Search size={15} aria-hidden="true" />
            </button>
            <div ref={mobilePaletteRef} className="relative">
              <button
                type="button"
                onClick={() =>
                  setPaletteOpen((prev) => (prev === "mobile" ? null : "mobile"))
                }
                aria-expanded={paletteOpen === "mobile"}
                aria-haspopup="menu"
                aria-label="Pilih palet tema warna"
                className={`flex h-9 w-9 items-center justify-center rounded-lg border active:scale-95 transition-[color,background-color,border-color,transform] duration-[180ms] ${
                  paletteOpen === "mobile"
                    ? "border-(--accent) bg-(--accent-muted) text-(--accent)"
                    : "border-(--border) bg-(--surface)/80 text-(--text-secondary) hover:text-(--text-primary)"
                }`}
              >
                <Palette size={15} aria-hidden="true" />
              </button>
              {paletteOpen === "mobile" && renderPaletteMenu()}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile: Bottom Tab Bar */}
      <nav
        aria-label="Navigasi Mobile"
        style={{ viewTransitionName: "site-mobile-nav" }}
        className="fixed bottom-0 inset-x-0 z-50 border-t border-(--border) bg-(--bg)/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,23,42,0.06)] md:hidden pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-14 max-w-md mx-auto px-2">
          {NAV_LINKS.map((link) => {
            const isActive = isRouteActive(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                transitionTypes={getDirectionTransitionTypes(pathname, link.href)}
                aria-current={isActive ? "page" : undefined}
                className={`group flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-[color,transform] duration-[180ms] active:scale-95 ${
                  isActive
                    ? "text-(--accent) font-semibold"
                    : "text-(--text-muted) hover:text-(--text-primary)"
                }`}
              >
                <span
                  className={`flex items-center justify-center rounded-full px-3.5 py-0.5 transition-colors duration-[180ms] ${
                    isActive
                      ? "bg-(--accent-muted) text-(--accent)"
                      : "group-hover:bg-(--surface)/70"
                  }`}
                >
                  <Icon size={16} strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Global Command Palette (Ctrl+K / Tap Search) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={cycleTheme}
      />
    </>
  );
}
