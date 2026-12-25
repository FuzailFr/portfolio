import TechIcon from "@/components/TechIcon";

export const MARQUEE_TECH = [
  "TypeScript",
  "Python",
  "Go",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PHP",
  "MySQL",
  "Git",
  "Linux",
  "Docker",
  "AI / Machine Learning",
  "REST API",
];

export default function TechMarquee() {
  return (
    <div
      aria-label="Keahlian dan teknologi utama"
      className="relative border-y border-(--border-subtle) bg-(--bg-secondary)/40 py-4 overflow-hidden select-none"
    >
      {/* Edge gradient masks untuk visual fade halus di tepi layar */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-(--bg) to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-(--bg) to-transparent z-10" />

      <div className="marquee-group flex w-max items-center">
        {/* Track 1: Konten utama */}
        <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
          {MARQUEE_TECH.map((item) => (
            <div
              key={item}
              tabIndex={0}
              className="flex items-center gap-2 rounded px-1.5 py-0.5 text-xs font-mono text-(--text-muted) transition-colors hover:text-(--text-primary) focus-visible:text-(--text-primary) focus-visible:outline-2 focus-visible:outline-(--accent)"
            >
              <TechIcon name={item} size={15} />
              <span className="text-(--border)" aria-hidden="true">•</span>
            </div>
          ))}
        </div>

        {/* Track 2: Duplikasi visual untuk continuous loop (aria-hidden mencegah duplikasi pembaca layar) */}
        <div
          aria-hidden="true"
          className="flex shrink-0 animate-marquee items-center gap-8 pr-8"
        >
          {MARQUEE_TECH.map((item, idx) => (
            <div
              key={`loop-${item}-${idx}`}
              className="flex items-center gap-2 rounded px-1.5 py-0.5 text-xs font-mono text-(--text-muted) transition-colors hover:text-(--text-primary)"
            >
              <TechIcon name={item} size={15} />
              <span className="text-(--border)">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
