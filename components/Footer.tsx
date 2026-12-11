import { Github, Instagram, Linkedin } from "lucide-react";
import { SiThreads } from "react-icons/si";

const GITHUB_URL = "https://github.com/FuzailFr";
const LINKEDIN_URL = "https://www.linkedin.com/in/fuzail-fazle-rabbi-b73608429";
const INSTAGRAM_URL = "https://www.instagram.com/fuzailfr/";
const THREADS_URL = "https://www.threads.net/@fuzailfr";

const FOOTER_LINKS = [
  { label: "GitHub", href: GITHUB_URL, icon: Github },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: Linkedin },
  { label: "Instagram", href: INSTAGRAM_URL, icon: Instagram },
  { label: "Threads", href: THREADS_URL, icon: SiThreads },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-(--border-subtle) mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-8 pt-7 pb-20 md:py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-(--text-muted)">
          © {CURRENT_YEAR} Fuzail Fazle Rabbi
        </p>

        <div className="flex items-center gap-5">
          {FOOTER_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel={href === GITHUB_URL ? "noopener noreferrer me" : "noopener noreferrer"}
              aria-label={label}
              className="text-(--text-muted) transition-colors hover:text-(--text-primary) p-2 -m-2 inline-flex items-center justify-center rounded-lg active:scale-95"
            >
              <Icon size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
