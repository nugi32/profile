/**
 * Shared content types for the NUGLAB structured data layer.
 *
 * Content fields that are not yet known are typed as `string | null` so the
 * UI can hide them or render a clearly identifiable placeholder instead of
 * fabricating information.
 */

export type LinkSlot = {
  /** Display label, e.g. "Repository" or "Live Demo". */
  label: string;
  /** Absolute URL, or null while the real link is pending. */
  href: string | null;
};

export type SocialLink = {
  label: string;
  href: string | null;
  /** Lucide icon name rendered by the consumer. */
  icon: "mail" | "github" | "linkedin" | "instagram";
};

export interface Project {
  slug: string;
  title: string;
  /** Primary category, e.g. "Web3 / Blockchain". */
  category: string;
  summary: string;
  /** Configurable status metadata. Never inferred — set it explicitly. */
  status: string;
  /** Year (or start year). Null when unknown — hidden in the UI. */
  year: number | null;
  technologies: string[];
  /** Local path or absolute URL for the cover image. */
  cover: string;
  /** True for the flagship project shown larger on index pages. */
  featured?: boolean;
  /** Marks candidate/sample projects whose details still need confirmation. */
  placeholder?: boolean;

  // Case study content
  overview: string[];
  problem: string[];
  objectives: string[];
  architecture: string[];
  contribution: string[];
  decisions: { title: string; detail: string }[];
  challenges: { title: string; detail: string }[];
  /** Honest current-state notes. Do not fabricate results or metrics. */
  results: string[];
  /** Repository / demo / documentation slots. */
  links: LinkSlot[];
}

export type ResearchBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang?: string; code: string }
  | { type: "note"; text: string };

export interface ResearchEntry {
  slug: string;
  title: string;
  category: string;
  /** ISO date string, or null while unpublished. */
  date: string | null;
  status: string;
  summary: string;
  /** One-paragraph statement of what the research tries to find out. */
  objective: string;
  cover: string;
  featured?: boolean;
  /** Marks sample entries that demonstrate the format, not real research. */
  placeholder?: boolean;
  blocks: ResearchBlock[];
  references: string[];
}

export interface ExpertiseArea {
  id: string;
  index: string;
  title: string;
  description: string;
  /** Key selecting an abstract glyph drawn inline. */
  glyph: "code" | "chain" | "wave" | "flask";
  href: string;
}

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export type EducationItem = {
  program: string;
  institution: string;
  period: string;
  note?: string;
};
