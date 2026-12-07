import type { ExpertiseArea } from "./types";

/**
 * Areas of exploration. Descriptions describe what is built and explored —
 * no fabricated proficiency levels or fake skill percentages.
 */
export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "software-engineering",
    index: "01",
    title: "Software Engineering",
    description:
      "Designing and building software systems with an emphasis on clarity, reliable architecture, and maintainability — from developer tooling and automation to complete applications.",
    glyph: "code",
    href: "/work",
  },
  {
    id: "web3-blockchain",
    index: "02",
    title: "Web3 & Blockchain",
    description:
      "Developing smart contracts and decentralized applications, and studying how on-chain systems behave under real constraints — coordination, incentives, and trust.",
    glyph: "chain",
    href: "/work",
  },
  {
    id: "quantitative-research",
    index: "03",
    title: "Quantitative Research",
    description:
      "Exploring market behavior through data: hypothesis-driven experiments, statistical evaluation across historical datasets, and systematic backtesting workflows.",
    glyph: "wave",
    href: "/research",
  },
  {
    id: "experimental-development",
    index: "04",
    title: "Experimental Development",
    description:
      "Prototypes, benchmarks, and unconventional ideas — small systems built to learn something specific, documented whether they succeed or fail.",
    glyph: "flask",
    href: "/research",
  },
];
