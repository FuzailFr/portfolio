"use client";

import { useEffect, useRef, useState } from "react";
import { FolderGit2, Code2, Users, CalendarCheck } from "lucide-react";
import type { GithubProfile } from "@/lib/github";

interface StatsStripProps {
  profile: GithubProfile;
  totalLanguages: number;
  lastActiveFormatted: string;
}

function CountUpNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current || target <= 0) return;

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 650;
        const start = performance.now();

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(target * eased));
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(target);
          }
        };

        setDisplay(0);
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export default function StatsStrip({
  profile,
  totalLanguages,
  lastActiveFormatted,
}: StatsStripProps) {
  return (
    <section className="border-b border-(--border-subtle) bg-(--surface)/30 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4 md:gap-8">
          {/* Stat 1: Repositori Publik */}
          <div className="flex flex-col border-l-2 border-(--accent) pl-3 sm:pl-4 min-w-0">
            <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-(--text-muted)">
              <FolderGit2 size={13} aria-hidden="true" className="shrink-0" />
              <span className="truncate">Public Repos</span>
            </span>
            <span className="mt-1 text-xl font-bold tracking-tight text-(--text-primary) sm:text-3xl font-mono">
              <CountUpNumber target={profile.publicRepos} />
            </span>
            <span className="text-[11px] sm:text-xs text-(--text-secondary)">Repositori aktif</span>
          </div>

          {/* Stat 2: Total Bahasa yang Digunakan */}
          <div className="flex flex-col border-l-2 border-(--border) pl-3 sm:pl-4 min-w-0">
            <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-(--text-muted)">
              <Code2 size={13} aria-hidden="true" className="shrink-0" />
              <span className="truncate">Ecosystem</span>
            </span>
            <span className="mt-1 text-xl font-bold tracking-tight text-(--text-primary) sm:text-3xl font-mono">
              <CountUpNumber target={totalLanguages} />
            </span>
            <span className="text-[11px] sm:text-xs text-(--text-secondary)">Bahasa &amp; stack</span>
          </div>

          {/* Stat 3: Followers */}
          <div className="flex flex-col border-l-2 border-(--border) pl-3 sm:pl-4 min-w-0">
            <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-(--text-muted)">
              <Users size={13} aria-hidden="true" className="shrink-0" />
              <span className="truncate">Followers</span>
            </span>
            <span className="mt-1 text-xl font-bold tracking-tight text-(--text-primary) sm:text-3xl font-mono">
              <CountUpNumber target={profile.followers} />
            </span>
            <span className="text-[11px] sm:text-xs text-(--text-secondary)">Komunitas GitHub</span>
          </div>

          {/* Stat 4: Aktivitas Terakhir */}
          <div className="flex flex-col border-l-2 border-(--border) pl-3 sm:pl-4 min-w-0">
            <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-(--text-muted)">
              <CalendarCheck size={13} aria-hidden="true" className="shrink-0" />
              <span className="truncate">Last Push</span>
            </span>
            <span className="mt-1 text-base leading-[1.75rem] font-bold tracking-tight text-(--text-primary) sm:text-xl sm:leading-9 font-mono truncate">
              {lastActiveFormatted}
            </span>
            <span className="text-[11px] sm:text-xs text-(--text-secondary)">Aktivitas sinkron</span>
          </div>
        </div>
      </div>
    </section>
  );
}
