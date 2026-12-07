import type { EducationItem, ExperienceItem } from "./types";

/**
 * Personal profile for Nugi, the engineer behind NUGLAB.
 * Only fields with real information are populated. Experience / education /
 * achievements are intentionally empty arrays — the UI hides those sections
 * until real data is provided. Do not invent credentials.
 */
export const profile = {
  name: "Nugi",
  role: "Founder & Engineer, NUGLAB",

  /** One-line descriptor used in the hero introduction (v2.0 copy). */
  heroIntro: "a developer exploring software systems, blockchain technology, and quantitative research",

  /** One-line descriptor used on the About page header. */
  headlineDescriptor: "Web3 Developer & Blockchain Engineer",

  /** Professional identity areas (from the actual current practice). */
  identities: [
    "Web3 Developer",
    "Blockchain Engineer",
    "Software Engineering",
    "Quantitative Research",
    "Experimental Technology",
  ],

  /** Homepage / About intro copy. */
  intro: [
    "I'm Nugi — the engineer behind NUGLAB, an independent technology lab. I build software systems, work across Web3 and blockchain engineering, and run quantitative experiments to understand how markets and algorithmic systems behave.",
    "NUGLAB is where that work lives: a single place for projects, experiments, and technical notes — treated less like a portfolio and more like a working lab notebook.",
  ],

  philosophy: [
    "Build small, measure honestly, and iterate deliberately. I prefer to reduce a problem to its smallest testable form, instrument it, and let the results decide the next step — rather than committing to assumptions that were never tested.",
    "Engineering is a craft of constraints. Understanding the problem correctly matters more than the elegance of the first solution, and systems earn trust through behavior over time, not through promises.",
  ],

  /** Technical fields of active interest. */
  interests: [
    "Smart contract architecture & on-chain coordination",
    "Market microstructure & price behavior",
    "Algorithmic trading system design",
    "Statistical evaluation & backtesting methodology",
    "Systems architecture & developer tooling",
    "Emerging technology prototyping",
  ],

  /** Grouped technical stack — honest scope, no proficiency claims. */
  skills: [
    {
      group: "Engineering",
      items: ["TypeScript", "JavaScript", "Python", "Next.js", "Node.js"],
    },
    {
      group: "Web3",
      items: ["Solidity", "Smart Contracts", "Hardhat", "Web3 Tooling"],
    },
    {
      group: "Quantitative",
      items: ["Market Data", "Statistical Analysis", "MQL5", "Strategy Testing"],
    },
  ],

  /** Configurable career sections — hidden while empty. */
  experience: [] as ExperienceItem[],
  education: [] as EducationItem[],
  achievements: [] as string[],

  /** Optional portrait. Null = the UI shows a clearly marked optional slot. */
  portrait: "/profile.avif" as string | null,
} as const;
