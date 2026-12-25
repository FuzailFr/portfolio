"use client";

import { useEffect, useState } from "react";
import TechIcon from "@/components/TechIcon";

export interface TechGroup {
  label: string;
  description: string;
  items: string[];
}

const RELATED_SKILLS: Record<string, string[]> = {
  TypeScript: ["JavaScript", "React", "Next.js", "Node.js", "REST API"],
  JavaScript: ["TypeScript", "React", "Next.js", "Node.js", "HTML", "CSS"],
  React: ["Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML"],
  "Next.js": ["React", "TypeScript", "Tailwind CSS", "Node.js", "REST API"],
  HTML: ["CSS", "JavaScript", "Tailwind CSS", "React"],
  CSS: ["HTML", "Tailwind CSS", "JavaScript", "React"],
  "Tailwind CSS": ["CSS", "HTML", "React", "Next.js"],
  Python: ["AI / Machine Learning", "REST API", "MySQL", "Docker", "Linux"],
  "Node.js": ["TypeScript", "JavaScript", "Next.js", "REST API", "MySQL", "Docker"],
  PHP: ["MySQL", "HTML", "CSS", "REST API"],
  Go: ["REST API", "MySQL", "Docker", "Linux"],
  MySQL: ["PHP", "Node.js", "Python", "Go", "REST API"],
  "REST API": ["TypeScript", "Node.js", "Python", "Go", "PHP", "MySQL", "Next.js"],
  "AI / Machine Learning": ["Python", "Docker", "Linux", "REST API"],
  Git: ["GitHub", "Linux", "Docker"],
  GitHub: ["Git", "Docker"],
  Linux: ["Docker", "Git", "Python", "Go", "Node.js"],
  Docker: ["Linux", "Git", "Node.js", "Python", "Go", "AI / Machine Learning"],
};

interface AboutTechGroupsProps {
  groups: TechGroup[];
}

export default function AboutTechGroups({ groups }: AboutTechGroupsProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedSkill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedSkill(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSkill]);

  const relatedSet = selectedSkill
    ? new Set(RELATED_SKILLS[selectedSkill] ?? [])
    : null;

  return (
    <div className="mt-10 sm:mt-12 space-y-5 sm:space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold tracking-tight text-(--text-primary)">
          Keahlian &amp; Ekosistem Teknologi
        </h2>
        {selectedSkill && (
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            className="text-xs font-mono text-(--accent) hover:underline"
          >
            Sorot: {selectedSkill} · Reset
          </button>
        )}
      </div>

      {groups.map((group) => {
        const hasMatch =
          selectedSkill !== null &&
          group.items.some(
            (tech) => tech === selectedSkill || (relatedSet?.has(tech) ?? false)
          );
        return (
        <div
          key={group.label}
          className={`rounded-lg border bg-(--surface) p-4 sm:p-6 transition-colors duration-[180ms] ${
            hasMatch ? "border-(--accent)/60" : "border-(--border)"
          }`}
        >
          <h3 className="text-sm font-bold uppercase tracking-wider text-(--text-primary)">
            {group.label}
          </h3>
          <p className="mt-1 text-xs text-(--text-muted)">
            {group.description}
          </p>
          <ul className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
            {group.items.map((tech) => {
              const isSelected = selectedSkill === tech;
              const isRelated = relatedSet?.has(tech) ?? false;
              const isDimmed = selectedSkill !== null && !isSelected && !isRelated;

              return (
                <li key={tech}>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSkill((prev) => (prev === tech ? null : tech))
                    }
                    aria-pressed={isSelected}
                    className={`rounded-md border px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-mono transition-[background-color,border-color,color,opacity] duration-[180ms] ${
                      isSelected
                        ? "border-(--accent) bg-(--accent-muted) text-(--text-primary)"
                        : isRelated
                          ? "border-(--accent)/60 bg-(--accent-muted)/60 text-(--text-primary)"
                          : isDimmed
                            ? "border-(--border) bg-(--bg) text-(--text-secondary) opacity-45"
                            : "border-(--border) bg-(--bg) text-(--text-secondary) hover:border-(--accent)/70 hover:text-(--text-primary)"
                    }`}
                  >
                    <TechIcon name={tech} size={15} />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        );
      })}
    </div>
  );
}
