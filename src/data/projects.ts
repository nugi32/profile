import type { Project } from "./types";

/**
 * Project data.
 *
 * The three projects below are CANDIDATE projects assembled from available
 * information. Their case-study prose is a reasonable draft, but completion
 * status, repository URLs, demos, and results are NOT fabricated — they are
 * null / neutral placeholders pending confirmation.
 * See PLACEHOLDERS.md at the repository root.
 */
export const projects: Project[] = [
  {
    slug: "team-chain",
    title: "Team Chain",
    category: "Web3 / Blockchain",
    summary:
      "A decentralized micro-task collaboration platform exploring smart-contract-based task coordination, staking, and contribution reputation.",
    // TODO(confirm): set the real current status.
    status: "In Development",
    year: 2025,
    technologies: ["Solidity", "Smart Contracts", "Hardhat", "Web3"],
    cover: "/covers/team-chain.svg",
    featured: true,
    placeholder: true,

    overview: [
      "Team Chain is an exploration of how small teams can coordinate work on-chain without a central coordinator. Tasks are proposed, claimed, and verified through smart contracts, with staking used to signal commitment and a contribution reputation layer tracking how reliably participants follow through.",
      "The project treats the smart contract as the source of truth for the entire collaboration lifecycle — not as an add-on payment rail — so the interesting design questions live in the contract state machine itself.",
    ],
    problem: [
      "Informal micro-task collaboration breaks down when nobody holds the counterparty risk: contributors can walk away, requesters can dispute work, and reputation lives on platforms rather than between the people doing the work.",
      "The question behind the project: can task coordination, commitment, and trust be encoded directly in contracts in a way that stays simple enough for small teams to actually use?",
    ],
    objectives: [
      "Model a task lifecycle (propose → claim → submit → verify) as an explicit contract state machine.",
      "Use staking as a commitment mechanism with fair, well-defined settlement rules.",
      "Maintain an on-chain contribution reputation signal without introducing sybil-friendly gameable mechanics.",
      "Keep gas costs proportionate to the small transactions the platform targets.",
    ],
    architecture: [
      "The core is a set of Solidity contracts handling the task state machine, stake escrow, and reputation accounting. Local development and testing run on Hardhat with a full test suite around the state transitions and settlement edge cases.",
      "A web client reads chain state and submits transactions through standard Web3 tooling. The contract layer is designed so the client is replaceable — the coordination logic never depends on the interface.",
    ],
    contribution: [
      "Solo project: contract architecture, Solidity implementation, Hardhat test suites, and the exploratory web client.",
    ],
    decisions: [
      {
        title: "Explicit state machine over ad-hoc flags",
        detail:
          "Task transitions are modeled as a single enumerated state machine with guarded transitions, making invalid states unrepresentable and settlement paths auditable.",
      },
      {
        title: "Stakes as commitment, not punishment",
        detail:
          "Staking is designed around symmetric commitment between requester and contributor, avoiding designs where one party can weaponize the stake against the other.",
      },
      {
        title: "Reputation as accounting, not oracle",
        detail:
          "Contribution reputation is stored as simple on-chain accounting of completed and disputed work — deliberately not a token-weighted score, to keep the signal honest.",
      },
    ],
    challenges: [
      {
        title: "Dispute resolution without a central judge",
        detail:
          "Resolving disputed work without a trusted arbiter is the central open problem. Current iterations explore bounded, rule-based settlement rather than full arbitration.",
      },
      {
        title: "Gas cost vs. safety",
        detail:
          "Micro-tasks make gas overhead proportionally expensive; the contract design trades some on-chain bookkeeping for events and client-side reconstruction.",
      },
    ],
    results: [
      "The contract state machine and stake settlement rules are the most developed parts of the system; dispute handling remains the primary open design question.",
    ],
    links: [
      { label: "Repository", href: null },
      { label: "Documentation", href: null },
    ],
  },

  {
    slug: "market-dependency-analysis",
    title: "Market Dependency Analysis",
    category: "Quantitative Research",
    summary:
      "An experimental research project focused on identifying market price movement patterns and evaluating their consistency across historical datasets.",
    // TODO(confirm): set the real current status.
    status: "Ongoing Research",
    year: 2025,
    technologies: ["Python", "Market Data", "Statistical Analysis"],
    cover: "/covers/market-dependency-analysis.svg",
    placeholder: true,

    overview: [
      "Market Dependency Analysis is a research program, not a product: the goal is to find whether specific price-movement patterns carry information that survives out-of-sample testing, or whether they are artifacts of overfitting and selection bias.",
      "Each hypothesis is evaluated on historical datasets with explicit in-sample / out-of-sample splits, and results are recorded regardless of whether they confirm the hypothesis.",
    ],
    problem: [
      "Most pattern-based trading ideas are built on patterns noticed in hindsight. The burden of proof — that a pattern is consistent rather than coincidental — is rarely met with disciplined evaluation.",
      "This project exists to impose that discipline on my own ideas before any of them earn a place in a live system.",
    ],
    objectives: [
      "Build a reusable evaluation pipeline: data ingestion, feature definition, in-sample / out-of-sample splits, and uniform reporting.",
      "Test candidate price-movement patterns for consistency across multiple instruments and time periods.",
      "Quantify how much of any observed edge survives transaction costs and realistic execution assumptions.",
    ],
    architecture: [
      "The research stack is Python-based: market data ingestion and cleaning, feature engineering, statistical evaluation, and reporting notebooks. The evaluation pipeline is shared across hypotheses so results are comparable.",
    ],
    contribution: [
      "Solo project: hypothesis design, data pipeline, statistical evaluation, and written documentation of results — including negative results.",
    ],
    decisions: [
      {
        title: "Shared evaluation harness",
        detail:
          "Every hypothesis runs through the same evaluation code path, so differences in results reflect the hypothesis, not the plumbing.",
      },
      {
        title: "Out-of-sample first",
        detail:
          "Datasets are split before any pattern is examined, and holdout periods are untouched until an in-sample result is strong enough to justify the test.",
      },
      {
        title: "Cost-aware reporting",
        detail:
          "Results are always reported with and without transaction costs, because an edge that disappears under costs is not an edge.",
      },
    ],
    challenges: [
      {
        title: "Multiple testing bias",
        detail:
          "Testing many patterns guarantees some will look good by chance. The research records the full set of tests run, not only the survivors.",
      },
      {
        title: "Regime dependence",
        detail:
          "Patterns that hold in one market regime often fail in another. Consistency across regimes is treated as part of the definition of a real pattern.",
      },
    ],
    results: [
      "The evaluation pipeline and methodology are established. Pattern findings are deliberately not published as conclusions until they survive the full evaluation process.",
    ],
    links: [
      { label: "Repository", href: null },
      { label: "Research Notes", href: null },
    ],
  },

  {
    slug: "algorithmic-trading-systems",
    title: "Algorithmic Trading Systems",
    category: "Software Engineering / Quantitative Research",
    summary:
      "Development and testing of automated trading systems, technical strategies, and systematic evaluation workflows.",
    // TODO(confirm): set the real current status.
    status: "Active Development",
    year: 2025,
    technologies: ["MQL5", "Python", "Strategy Testing"],
    cover: "/covers/algorithmic-trading-systems.svg",
    placeholder: true,

    overview: [
      "A continuing engineering effort around automated trading systems: strategy implementation, backtesting infrastructure, and the tooling needed to evaluate a strategy systematically instead of anecdotally.",
      "The emphasis is on the workflow — parameter hygiene, out-of-sample validation, and reproducible test runs — rather than on any single strategy.",
    ],
    problem: [
      "Automated trading fails most often through process, not code: strategies validated casually, parameters tuned to history, and results that cannot be reproduced.",
      "The project's premise is that the evaluation workflow itself is the primary artifact, and strategies are simply what runs through it.",
    ],
    objectives: [
      "Implement technical strategies in MQL5 with clean separation between signal logic, risk handling, and execution.",
      "Run standardized strategy tests with fixed, documented configurations and report generation.",
      "Automate the loop from hypothesis → implementation → test → evaluation record.",
    ],
    architecture: [
      "Strategies are implemented in MQL5 for execution and testing on the MetaTrader platform, with Python used for data preparation and cross-checks of the test output. Each strategy ships with its test configuration and an evaluation record.",
    ],
    contribution: [
      "Solo project: strategy implementation, test harness configuration, evaluation records, and the surrounding automation.",
    ],
    decisions: [
      {
        title: "Signal / risk / execution separation",
        detail:
          "Strategy code is structured so the signal can be evaluated independently of position sizing and order handling, keeping each layer testable.",
      },
      {
        title: "Every run leaves a record",
        detail:
          "Test configurations and results are kept per strategy version, so any claimed result can be traced back to an exact reproducible run.",
      },
    ],
    challenges: [
      {
        title: "Backtest fidelity",
        detail:
          "Backtests are approximations of live behavior; spread, slippage, and execution assumptions dominate results and must be stated explicitly per test.",
      },
      {
        title: "Curve fitting discipline",
        detail:
          "Parameter optimization is easy to abuse. Optimized parameter sets are always validated on untouched data before being considered.",
      },
    ],
    results: [
      "The workflow and testing infrastructure are in active use as the development standard for strategies built in the lab. Performance figures are not published as claims.",
    ],
    links: [
      { label: "Repository", href: null },
      { label: "Documentation", href: null },
    ],
  },
];

/** Find a project by slug (undefined when missing). */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
