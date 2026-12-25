import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github, MapPin, Sparkles } from "lucide-react";
import type { GithubProfile } from "@/lib/github";

interface HeroProps {
  profile: GithubProfile;
}

const AVAILABILITY_STATUS = "Tersedia untuk magang & posisi Software Engineer";

export default function Hero({ profile }: HeroProps) {
  return (
    <section
      id="top"
      className="relative border-b border-(--border-subtle) bg-(--bg-secondary)/60 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hardware-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent-muted),transparent_68%)] opacity-85"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 py-10 sm:py-20 md:pt-32 md:pb-24">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[1.5fr_1fr] md:items-center">
          {/* Kolom Kiri: Teks & Aksi */}
          <div className="flex flex-col justify-center">
            {/* Status Badge */}
            <div
              style={{ "--stagger-index": 0 } as React.CSSProperties}
              className="animate-stagger-item inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1 text-[11px] sm:text-xs text-(--text-muted) w-fit max-w-full"
            >
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-(--tone-emerald) animate-pulse" />
              <span className="truncate">{AVAILABILITY_STATUS}</span>
            </div>

            <h1
              style={{ "--stagger-index": 1 } as React.CSSProperties}
              className="animate-stagger-item mt-5 sm:mt-6 text-[2rem] leading-[1.12] font-extrabold tracking-tight text-(--text-primary) sm:text-6xl"
            >
              Fuzail Fazle Rabbi
            </h1>

            <p
              style={{ "--stagger-index": 2 } as React.CSSProperties}
              className="animate-stagger-item mt-2.5 sm:mt-3 text-base font-medium text-(--accent) sm:text-xl"
            >
              Software Engineer — Backend Systems &amp; AI Integration
            </p>

            <p
              style={{ "--stagger-index": 3 } as React.CSSProperties}
              className="animate-stagger-item mt-3.5 sm:mt-5 max-w-2xl text-sm sm:text-lg leading-relaxed text-(--text-secondary)"
            >
              Membangun aplikasi terdistribusi yang terukur, mengintegrasikan model AI ke dalam alur kerja produksi, dan merancang arsitektur web modern yang tangguh.
            </p>

            <div
              style={{ "--stagger-index": 4 } as React.CSSProperties}
              className="animate-stagger-item mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-(--text-muted)"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} aria-hidden="true" />
                Bekasi, Indonesia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} aria-hidden="true" />
                VINIX7 AI Engineer Intern
              </span>
            </div>

            <div
              style={{ "--stagger-index": 5 } as React.CSSProperties}
              className="animate-stagger-item mt-7 sm:mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="col-span-2 sm:col-span-1 group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--text-primary) bg-(--text-primary) px-5 py-2.5 text-sm font-medium text-(--bg) shadow-sm transition-[background-color,border-color,opacity,transform] duration-[180ms] ease-(--ease-smooth) hover:opacity-90 active:scale-[0.97] active:opacity-85"
              >
                <span>Lihat Proyek</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-[180ms] ease-(--ease-smooth) group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="/cv.pdf"
                download
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--border) bg-(--surface) px-4 py-2.5 text-sm font-medium text-(--text-primary) transition-[background-color,border-color,color,transform] duration-[180ms] ease-(--ease-smooth) hover:border-(--accent) hover:bg-(--bg-secondary) active:scale-[0.97] active:bg-(--accent-muted)"
              >
                <Download
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-[180ms] ease-(--ease-smooth) group-hover:translate-y-0.5"
                />
                <span>Download CV</span>
              </a>
              <a
                href="https://github.com/FuzailFr"
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-(--border) sm:border-transparent bg-(--surface)/50 sm:bg-transparent px-3.5 py-2.5 text-sm font-medium text-(--text-secondary) transition-[background-color,border-color,color,transform] duration-[180ms] ease-(--ease-smooth) hover:bg-(--surface) hover:text-(--text-primary) active:scale-[0.97]"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Foto Profil GitHub Avatar (Asimetris Desktop) */}
          <div
            style={{ "--stagger-index": 2 } as React.CSSProperties}
            className="animate-stagger-item flex justify-center md:justify-end"
          >
            <div className="relative group">
              {/* Bingkai luar beraksen presisi */}
              <div className="relative h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72 overflow-hidden rounded-lg border border-(--border) bg-(--surface) shadow-xl transition-colors duration-[180ms] group-hover:border-(--accent)/70">
                <Image
                  src={profile.avatarUrl}
                  alt="Foto profil GitHub Fuzail Fazle Rabbi"
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  priority
                  className="object-cover"
                />
              </div>

              {/* Taglet metadata di sudut bawah avatar */}
              <div className="absolute -bottom-3 left-3 sm:-left-3 flex items-center gap-1.5 rounded-md border border-(--border) bg-(--bg) px-3 py-1.5 text-xs font-mono text-(--text-primary) shadow-md">
                <Github size={13} className="text-(--accent) shrink-0" aria-hidden="true" />
                <span>{profile.username}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
