import type { ResearchEntry } from "./types";

/**
 * Research & experiments index.
 *
 * IMPORTANT: no fake research is published on this site. The three entries
 * below are clearly marked `placeholder: true` — sample entries that
 * demonstrate the article format and metadata model. Each one renders a
 * visible "PLACEHOLDER ENTRY" badge and should be replaced with real
 * research once it is documented.
 * See PLACEHOLDERS.md at the repository root.
 */
export const researchEntries: ResearchEntry[] = [
  {
    slug: "format-reference-entry",
    title: "How This Lab Publishes Research — Format Reference",
    category: "Software Architecture",
    date: "2025-11-01",
    status: "Draft",
    summary:
      "A sample entry that demonstrates the research article format: metadata, objective, structured content blocks, code, and references. Replace with real documented experiments.",
    objective:
      "Define the documentation standard NUGLAB research entries follow, so every published experiment is reproducible, honest about its limits, and readable as engineering notes rather than marketing.",
    cover: "/covers/research-format.svg",
    featured: true,
    placeholder: true,
    blocks: [
      {
        type: "note",
        text: "This entry is placeholder content demonstrating the article layout. It carries a visible PLACEHOLDER badge and should be replaced with real research documentation.",
      },
      { type: "h2", text: "Why a fixed format" },
      {
        type: "p",
        text: "An experiment that cannot be reconstructed later was never really finished. Every research entry on NUGLAB therefore follows the same structure: a clear objective, the method, the observed results, and an explicit statement of what the result does and does not prove.",
      },
      { type: "h2", text: "Entry anatomy" },
      {
        type: "list",
        items: [
          "Objective — one paragraph: what question the experiment answers.",
          "Method — the setup, data, and parameters, stated precisely enough to reproduce.",
          "Observations — what actually happened, including negative results.",
          "Limits — what this result does not establish.",
        ],
      },
      { type: "h2", text: "Example content block: code" },
      {
        type: "p",
        text: "Code blocks are first-class content. The example below shows the rendering style used for snippets inside articles:",
      },
      {
        type: "code",
        lang: "python",
        code: "# Reproducibility rule: every metric is computed from a named,\n# versioned dataset — never from ad-hoc state.\ndef evaluate(dataset_id: str, split: str) -> dict:\n    data = load_dataset(dataset_id, split=split)\n    signals = compute_signals(data)\n    return summarize(signals, costs=REALISTIC_COSTS)",
      },
      { type: "h2", text: "Example content block: note" },
      {
        type: "note",
        text: "Notes render like this — used for caveats, side observations, and things the reader should not miss.",
      },
      {
        type: "p",
        text: "Subsequent entries will follow this structure. The format is expected to evolve slightly as real experiments accumulate, but the standard stays: reproducible, cost-aware, and honest about negative results.",
      },
    ],
    references: [
      "PLACEHOLDER — replace with actual references when real entries are published.",
    ],
  },
  {
    slug: "market-behavior-sample",
    title: "Market Behavior Research — Sample Entry",
    category: "Market Behavior Research",
    date: "2025-11-10",
    status: "Draft",
    summary:
      "Placeholder entry for the Market Behavior Research category, showing how quantitative findings and their evaluation caveats will be presented.",
    objective:
      "Placeholder for a market-behavior experiment: test a specific price-movement hypothesis across historical datasets and report consistency, not anecdotes.",
    cover: "/covers/research-wave.svg",
    placeholder: true,
    blocks: [
      {
        type: "note",
        text: "Placeholder content. No real market-behavior conclusions are published in this entry.",
      },
      { type: "h2", text: "Planned structure of a market experiment" },
      {
        type: "p",
        text: "Real entries in this category will document: the hypothesis as stated before testing, the datasets and split boundaries, the evaluation harness configuration, the results with and without transaction costs, and the regimes where the hypothesis held or failed.",
      },
      {
        type: "list",
        items: [
          "Hypothesis recorded before examination of holdout data.",
          "In-sample / out-of-sample boundaries fixed in advance.",
          "All tested variants reported — not only survivors.",
          "Consistency judged across instruments and regimes.",
        ],
      },
    ],
    references: [
      "PLACEHOLDER — replace with actual references when real entries are published.",
    ],
  },
  {
    slug: "blockchain-experiment-sample",
    title: "Blockchain Experiments — Sample Entry",
    category: "Blockchain Experiments",
    date: "2025-11-15",
    status: "Draft",
    summary:
      "Placeholder entry for the Blockchain Experiments category, showing how on-chain experiments and contract findings will be documented.",
    objective:
      "Placeholder for an on-chain experiment: document a specific contract-level question, its test setup on a local chain, and the measured outcome.",
    cover: "/covers/research-lattice.svg",
    placeholder: true,
    blocks: [
      {
        type: "note",
        text: "Placeholder content. No real on-chain measurements are published in this entry.",
      },
      { type: "h2", text: "Planned structure of an on-chain experiment" },
      {
        type: "p",
        text: "Real entries in this category will document contract experiments end to end: the question, the contract surface under test, the Hardhat test configuration, and the measured costs or behaviors — with the test code itself included.",
      },
      {
        type: "code",
        lang: "solidity",
        code: "// Example rendering style for contract snippets.\n// Real entries embed the actual code under test.\nfunction settle(bytes32 taskId) external {\n    Task storage task = tasks[taskId];\n    require(task.state == State.Submitted, \"not submitted\");\n    // ...\n}",
      },
    ],
    references: [
      "PLACEHOLDER — replace with actual references when real entries are published.",
    ],
  },
];

/** Find a research entry by slug (undefined when missing). */
export function getResearchEntry(slug: string): ResearchEntry | undefined {
  return researchEntries.find((r) => r.slug === slug);
}

/** Human-readable date rendering; returns "Unpublished" when date is null. */
export function formatResearchDate(date: string | null): string {
  if (!date) return "Unpublished";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "Unpublished";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}
