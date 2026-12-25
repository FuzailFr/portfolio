import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import StatsStrip from "@/components/StatsStrip";
import LanguageDistribution from "@/components/LanguageDistribution";
import RecentActivity from "@/components/RecentActivity";
import FeaturedProjectCard from "@/components/FeaturedProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";
import { FEATURED_PROJECTS } from "@/data/featured-projects";
import {
  getGithubProfile,
  getGithubRepositories,
  computeLanguageStats,
  formatRelativeTime,
  enrichFeaturedProjects,
} from "@/lib/github";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://fuzaildev.web.id/",
  },
};

export const revalidate = 900;

export default async function Home() {
  const [profile, repos] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
  ]);

  const languageStats = computeLanguageStats(repos);
  const featuredProjects = enrichFeaturedProjects(FEATURED_PROJECTS, repos);
  const lastActiveFormatted = formatRelativeTime(profile.updatedAt);

  return (
    <PageTransition>
      <div>
      {/* 1. Hero dengan Avatar GitHub 2-Kolom Asimetris */}
      <Hero profile={profile} />

      {/* 2. Marquee Halus Tech Stack */}
      <TechMarquee />

      {/* 3. Strip Statistik dari Data Nyata GitHub */}
      <ScrollReveal>
        <StatsStrip
          profile={profile}
          totalLanguages={languageStats.length}
          lastActiveFormatted={lastActiveFormatted}
        />
      </ScrollReveal>

      {/* 4. Distribusi Bahasa Visual Bar & Persentase */}
      <ScrollReveal delayMs={40}>
        <LanguageDistribution stats={languageStats} />
      </ScrollReveal>

      {/* 5. Aktivitas Komit / Repo Terbaru */}
      <ScrollReveal delayMs={60}>
        <RecentActivity repos={repos} />
      </ScrollReveal>

      {/* 6. Proyek Pilihan dengan Layout Bervariasi */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-(--text-primary)">
                  Proyek Pilihan
                </h2>
                <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-(--text-secondary)">
                  Karya pilihan yang dirancang dengan arsitektur tangguh dan integrasi penuh.
                </p>
              </div>
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-(--accent) hover:underline sm:mt-0"
              >
                <span>Jelajahi semua proyek</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </ScrollReveal>

          {/* Grid Proyek Pilihan (2 Kolom Lebar, Proporsional, & Terbaca Jelas) */}
          <div className="mt-7 sm:mt-10 grid gap-5 sm:gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.slug}
                style={{ "--stagger-index": idx } as React.CSSProperties}
                className="animate-stagger-item w-full min-w-0"
              >
                <FeaturedProjectCard project={project} priority={idx < 2} />
              </div>
            ))}
          </div>

          {/* Section Ajakan Diskusi / Hubungi dengan skala visual kontras */}
          <ScrollReveal>
            <div className="mt-10 sm:mt-16 rounded-lg border border-(--border) bg-(--surface) p-5 sm:p-8 md:p-12 shadow-sm">
              <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <span className="text-xs font-mono uppercase tracking-wider text-(--accent)">
                    01 // Kolaborasi &amp; Karir
                  </span>
                  <h3 className="mt-1.5 sm:mt-2 text-xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
                    Siap membangun sistem terukur bersama?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                    Saya terbuka untuk peluang magang, posisi Software Engineering purna waktu, maupun eksplorasi proyek Machine Learning baru.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  <Link
                    href="/about"
                    transitionTypes={["nav-forward"]}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-(--border) bg-(--bg) px-5 py-2.5 text-sm font-medium text-(--text-primary) transition-[background-color,border-color,color,transform] duration-[180ms] hover:border-(--accent) hover:bg-(--surface) active:scale-[0.97]"
                  >
                    Lihat Profil Lengkap
                  </Link>
                  <Link
                    href="/contact"
                    transitionTypes={["nav-forward"]}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--text-primary) bg-(--text-primary) px-5 py-2.5 text-sm font-medium text-(--bg) shadow-sm transition-[background-color,border-color,opacity,transform] duration-[180ms] hover:opacity-90 active:scale-[0.97]"
                  >
                    <span>Kirim Pesan</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-[180ms] group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
      </div>
    </PageTransition>
  );
}
