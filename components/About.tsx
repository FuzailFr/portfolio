import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import AboutTechGroups, { type TechGroup } from "@/components/AboutTechGroups";
import { getGithubProfile } from "@/lib/github";

const TECH_GROUPS: TechGroup[] = [
  {
    label: "Frontend & Web Platform",
    description: "Membangun antarmuka modern yang cepat, ramah aksesibilitas, dan responsif.",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    label: "Backend & Systems Architecture",
    description: "Merancang API tangguh, skema database terstruktur, dan komunikasi data server.",
    items: ["Python", "Node.js", "PHP", "Go", "MySQL", "REST API"],
  },
  {
    label: "Artificial Intelligence & DevOps",
    description: "Menerapkan pipeline model machine learning dan lingkungan kontainerisasi terstandar.",
    items: ["AI / Machine Learning", "Git", "GitHub", "Linux", "Docker"],
  },
];

export default async function About() {
  const profile = await getGithubProfile();

  return (
    <section id="about" className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Seksi Profil */}
        <div className="border-b border-(--border-subtle) pb-6 sm:pb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-(--accent)">
            Biografi & Filosofi
          </span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-(--text-primary) sm:text-5xl">
            Tentang Saya
          </h1>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-8 sm:gap-12 md:grid-cols-[1fr_1.8fr] md:gap-16 items-start">
          {/* Sisi Kiri: Foto Profil GitHub / Lokal + Quick Cards */}
          <div className="flex flex-col gap-5 sm:gap-6 items-center md:items-start w-full">
            <div className="relative aspect-square w-full max-w-[200px] sm:max-w-[260px] md:max-w-[320px] overflow-hidden rounded-lg border border-(--border) bg-(--surface) shadow-lg">
              <Image
                src={profile.avatarUrl}
                alt="Foto profil Fuzail Fazle Rabbi"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 260px, 320px"
                priority
              />
            </div>

            {/* Kotak Ringkasan Singkat Mahasiswa */}
            <div className="w-full max-w-sm md:max-w-[320px] rounded-lg border border-(--border) bg-(--surface) p-4 sm:p-5 text-xs font-mono space-y-2.5 text-(--text-secondary)">
              <div className="flex justify-between gap-2">
                <span className="text-(--text-muted) shrink-0">Status:</span>
                <span className="font-semibold text-(--text-primary) text-right">Mahasiswa Aktif (Semester 7)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-(--text-muted) shrink-0">Kampus:</span>
                <span className="font-semibold text-(--text-primary) text-right">Universitas Esa Unggul</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-(--text-muted) shrink-0">Lokasi:</span>
                <span className="font-semibold text-(--text-primary) text-right">Bekasi, ID</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-(--text-muted) shrink-0">Magang:</span>
                <span className="font-semibold text-(--accent) text-right">VINIX7 (AI Division)</span>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Narasi Lengkap */}
          <div>
            <div className="space-y-4 text-base leading-relaxed text-(--text-secondary)">
              <p>
                Halo! Saya <strong>Fuzail Fazle Rabbi</strong>, seorang Software Engineer dan mahasiswa Teknik Informatika angkatan 2023 di Universitas Esa Unggul (Kampus Bekasi). Saat ini saya sedang menempuh semester 7 dan aktif menjalani program magang / studi independen di{" "}
                <a
                  href="https://vinix7.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-(--text-primary) underline underline-offset-4 hover:text-(--accent)"
                >
                  VINIX7
                </a>{" "}
                pada divisi <strong>Python Machine Learning &amp; AI Engineer</strong>.
              </p>
              <p>
                Perjalanan saya dalam rekayasa perangkat lunak berakar dari ketertarikan terhadap cara sistem bekerja di balik layar — mulai dari logika basis data, arsitektur backend yang tahan uji, hingga bagaimana model kecerdasan buatan dapat diterapkan untuk menyelesaikan persoalan nyata secara otomatis dan terukur.
              </p>
              <p>
                Saya memegang prinsip bahwa kode yang baik bukan hanya tentang bekerja saat ini, melainkan harus mudah dipelihara (<em>maintainable</em>), aman dari kerentanan umum, dan dibangun di atas fondasi kontrak tipe yang jelas.
              </p>
            </div>

            {/* Tech Stack Terkelompok dengan Ikon & Deskripsi */}
            <AboutTechGroups groups={TECH_GROUPS} />

            {/* Quick Action Button */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-4">
              <Link
                href="/contact"
                transitionTypes={["nav-forward"]}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--text-primary) bg-(--text-primary) px-5 py-2.5 text-sm font-medium text-(--bg) shadow-sm transition-[background-color,border-color,opacity,transform] duration-[180ms] ease-(--ease-smooth) hover:opacity-90 active:scale-[0.97]"
              >
                <span>Mulai Percakapan</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-[180ms] group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="/cv.pdf"
                download
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-(--border) bg-(--surface) px-5 py-2.5 text-sm font-medium text-(--text-primary) transition-[background-color,border-color,color,transform] duration-[180ms] ease-(--ease-smooth) hover:border-(--accent) hover:bg-(--bg-secondary) active:scale-[0.97]"
              >
                <Download
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
                <span>Unduh Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
