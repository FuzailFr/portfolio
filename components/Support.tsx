"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, HeartHandshake, Copy, Check } from "lucide-react";

const SAWERIA_PROFILE_URL = "https://saweria.co/Grav3exx";

export default function Support() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopySaweria = async () => {
    try {
      await navigator.clipboard.writeText(SAWERIA_PROFILE_URL);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API tidak tersedia
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="support" className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div
          onMouseMove={handleMouseMove}
          className="group relative overflow-hidden rounded-lg border border-(--border) bg-(--surface) p-5 sm:p-10 shadow-sm transition-[border-color] duration-[180ms] hover:border-(--accent)/60"
        >
          <div
            aria-hidden="true"
            className="card-spotlight pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="relative z-10 grid gap-6 sm:gap-8 md:grid-cols-[1.5fr_auto] md:items-center">
            {/* Sisi Kiri: Narasi & CTA */}
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--bg) px-3 py-1 text-[11px] sm:text-xs font-mono text-(--accent)">
                <HeartHandshake size={13} aria-hidden="true" />
                <span>Open Source Appreciation</span>
              </div>

              <h2 className="mt-3.5 sm:mt-4 text-xl sm:text-2xl font-bold tracking-tight text-(--text-primary)">
                Dukungan Pengembang
              </h2>

              <p className="mt-2.5 sm:mt-3 max-w-xl text-xs sm:text-base leading-relaxed text-(--text-secondary)">
                Seluruh repositori publik dan kumpulan skill open-source di GitHub tetap tersedia gratis untuk dipelajari maupun digunakan kembali. Jika karya saya terasa bermanfaat, Anda dapat memberikan dukungan pengembangan melalui Saweria.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-4">
                <a
                  href={SAWERIA_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--text-primary) bg-(--text-primary) px-5 py-2.5 text-sm font-medium text-(--bg) shadow-sm transition-[background-color,border-color,opacity,transform] duration-[180ms] hover:opacity-90 active:scale-[0.97]"
                >
                  <span>Dukung via Saweria</span>
                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </a>
                <button
                  type="button"
                  onClick={handleCopySaweria}
                  className={`inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-mono transition-colors active:scale-[0.97] ${
                    copied
                      ? "border-(--tone-emerald) bg-(--bg) text-(--tone-emerald)"
                      : "border-(--border) bg-(--bg) text-(--text-secondary) hover:border-(--accent) hover:text-(--text-primary)"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Link Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Salin Link</span>
                    </>
                  )}
                </button>
                <span className="text-center sm:text-left text-[11px] sm:text-xs font-mono text-(--text-muted)">
                  Opsional · Terima kasih atas apresiasinya
                </span>
              </div>
            </div>

            {/* Sisi Kanan: Bingkai QR Terpusat & Rapi */}
            <div className="flex flex-col items-center md:items-end border-t border-(--border-subtle) pt-6 md:border-t-0 md:pt-0">
              <div className="w-40 sm:w-44 md:w-48 overflow-hidden rounded-lg border border-(--border) bg-(--bg) p-3 sm:p-3.5 shadow-sm transition-colors duration-[180ms] group-hover:border-(--accent)/50">
                <div className="overflow-hidden rounded-lg bg-white p-1.5">
                  <Image
                    src="/images/saweria-qr.png"
                    alt="Kode QR Saweria untuk mendukung Fuzail Fazle Rabbi"
                    width={370}
                    height={370}
                    className="h-auto w-full rounded"
                  />
                </div>
                <p className="mt-2.5 text-center text-[11px] font-mono text-(--text-muted)">
                  Scan QR · Saweria
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
