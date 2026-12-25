export type ThemeId = "carbon" | "slate" | "concrete" | "sage";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  mode: "Soft Dark" | "Soft Light";
  colorScheme: "dark" | "light";
}

export const THEMES: ThemeOption[] = [
  {
    id: "carbon",
    label: "Matte Carbon",
    mode: "Soft Dark",
    colorScheme: "dark",
  },
  {
    id: "slate",
    label: "Nordic Slate",
    mode: "Soft Dark",
    colorScheme: "dark",
  },
  {
    id: "concrete",
    label: "Warm Concrete",
    mode: "Soft Light",
    colorScheme: "light",
  },
  {
    id: "sage",
    label: "Sage Paper",
    mode: "Soft Light",
    colorScheme: "light",
  },
];

export const DEFAULT_THEME: ThemeId = "carbon";

export function normalizeTheme(value: string | null | undefined): ThemeId {
  if (value === "carbon" || value === "slate" || value === "concrete" || value === "sage") {
    return value;
  }
  if (value === "light") return "concrete";
  return DEFAULT_THEME;
}
