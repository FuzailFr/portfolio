import Link from "next/link";
import { GitCommit, ArrowRight, ArrowUpRight } from "lucide-react";
import TechIcon from "@/components/TechIcon";
import { formatRelativeTime } from "@/lib/github";
import type { GithubRepository } from "@/types/github";

interface RecentActivityProps {
  repos: GithubRepository[];
}

export default function RecentActivity({ repos }: RecentActivityProps) {
  const recentRepos = repos.slice(0, 4);

  if (recentRepos.length === 0) return null;

  return (
    <section className="border-b border-(--border-subtle) py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-(--text-primary)">
              Aktivitas Kode Terbaru
            </h2>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Repositori yang paling baru mendapatkan pembaruan dan komit kode.
            </p>
          </div>
          <Link
            href="/projects"
            transitionTypes={["nav-forward"]}
            className="group mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-(--accent) hover:underline sm:mt-0"
          >
            <span>Lihat semua</span>
            <ArrowRight
              size={13}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {recentRepos.map((repo, idx) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--stagger-index": idx } as React.CSSProperties}
              className="animate-stagger-item group flex min-w-0 flex-col justify-between rounded-lg border border-(--border) bg-(--surface) p-5 transition-[border-color,background-color] duration-[180ms] ease-(--ease-smooth) hover:border-(--accent) hover:bg-(--bg-secondary)/80 focus-visible:border-(--accent) active:scale-[0.99]"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <GitCommit size={15} className="text-(--accent) shrink-0" aria-hidden="true" />
                    <h3 className="font-semibold text-sm text-(--text-primary) group-hover:text-(--accent) transition-colors truncate">
                      {repo.name}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-(--text-muted) shrink-0">
                    {formatRelativeTime(repo.updated_at)}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-(--text-secondary) line-clamp-2">
                  {repo.description || "Repositori pengembangan dan eksplorasi kode sumber publik."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-(--border-subtle) text-xs font-mono text-(--text-muted)">
                {repo.language ? (
                  <TechIcon name={repo.language} size={13} />
                ) : (
                  <span>Plain Code</span>
                )}
                <span className="inline-flex items-center gap-1 text-xs group-hover:text-(--accent) transition-colors">
                  <span>Buka Repo</span>
                  <ArrowUpRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
