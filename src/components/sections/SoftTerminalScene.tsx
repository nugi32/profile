
"use client";

import { motion, useReducedMotion } from "framer-motion";

const terminals = [
  {
    id: "git",
    label: "git / status",
    number: "02",
    className:
      "absolute right-[-1%] top-[13%] w-[43%] z-20",
    rotate: 3,
    duration: 8,
    content: (
      <div className="space-y-1">
        <p className="text-muted">branch: main</p>
        <p className="text-emerald-500">✓ working tree clean</p>
        <p className="text-muted">2 files committed</p>
      </div>
    ),
  },
  {
    id: "quant",
    label: "research / output",
    number: "03",
    className:
      "absolute bottom-[13%] right-[-2%] w-[46%] z-30",
    rotate: -2,
    duration: 10,
    content: (
      <div className="space-y-1">
        <p className="text-muted">XAUUSD · M1</p>
        <p>ATR <span className="text-accent">0.82</span></p>
        <p>Regime <span className="text-accent">NORMAL</span></p>
        <p className="text-muted">analysis complete</p>
      </div>
    ),
  },
  {
    id: "system",
    label: "system / monitor",
    number: "04",
    className:
      "absolute bottom-[5%] left-[1%] w-[39%] z-10",
    rotate: 2,
    duration: 9,
    content: (
      <div className="space-y-1">
        <p>CPU <span className="text-accent">24%</span></p>
        <p>RAM <span className="text-accent">42%</span></p>
        <p className="text-muted">system operational</p>
      </div>
    ),
  },
];

function TerminalBar({
  title,
  number,
}: {
  title: string;
  number: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-line/70 px-3 py-2">
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
        </div>
        <span className="font-mono text-[9px] text-muted">
          {title}
        </span>
      </div>
      <span className="font-mono text-[9px] text-muted/60">
        {number}
      </span>
    </div>
  );
}

export default function SoftTerminalScene() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[600px]"
      role="img"
      aria-label="Floating terminal windows showing software engineering, Git, quantitative research and system monitoring"
    >
      {/* Ambient background */}
      <div className="absolute inset-[12%] rounded-full bg-accent/10 blur-[80px] dark:bg-accent/15" />

      <div className="absolute left-[20%] top-[20%] h-[55%] w-[55%] rounded-full bg-sky-300/10 blur-[70px]" />

      {/* Main terminal */}
      <motion.div
        className="absolute left-[5%] top-[19%] z-20 w-[77%]"
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -8, 0], rotate: [-1, 0, -1] }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="overflow-hidden rounded-xl border border-line/80 bg-surface/90 shadow-2xl shadow-black/10 backdrop-blur-xl dark:bg-surface/80 dark:shadow-black/30">
          <TerminalBar title="nuglab — zsh" number="01" />

          <div className="space-y-3 p-4 font-mono text-[10px] leading-relaxed sm:p-5 sm:text-xs">
            <div>
              <p className="text-muted">
                <span className="text-accent">$</span> whoami
              </p>
              <p className="pl-3 text-ink">
                nugi / independent engineer
              </p>
            </div>

            <div>
              <p className="text-muted">
                <span className="text-accent">$</span> ls ~/experiments
              </p>
              <div className="flex flex-wrap gap-x-4 pl-3 text-ink">
                <span>web3/</span>
                <span>quant/</span>
                <span>systems/</span>
              </div>
            </div>

            <div>
              <p className="text-muted">
                <span className="text-accent">$</span> git status
              </p>
              <p className="pl-3 text-emerald-600 dark:text-emerald-400">
                ✓ working tree clean
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1 text-muted">
              <span className="text-accent">❯</span>
              <motion.span
                className="inline-block h-3 w-1.5 bg-accent"
                animate={
                  reducedMotion
                    ? undefined
                    : { opacity: [1, 0, 1] }
                }
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating terminals */}
      {terminals.map((terminal) => (
        <motion.div
          key={terminal.id}
          className={terminal.className}
          style={{ rotate: terminal.rotate }}
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -10, 0], rotate: [terminal.rotate, terminal.rotate + 1, terminal.rotate] }
          }
          transition={{
            duration: terminal.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="overflow-hidden rounded-lg border border-line/80 bg-surface/85 shadow-xl shadow-black/5 backdrop-blur-xl dark:bg-surface/75 dark:shadow-black/20">
            <TerminalBar
              title={terminal.label}
              number={terminal.number}
            />
            <div className="p-3 font-mono text-[8px] leading-relaxed sm:text-[10px]">
              {terminal.content}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Ambient connection points */}
      <div className="absolute left-[83%] top-[48%] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />

      <div className="absolute left-[17%] top-[78%] h-1 w-1 rounded-full bg-accent/60" />

      <div className="absolute left-[72%] top-[85%] h-1.5 w-1.5 rounded-full bg-accent/50 shadow-[0_0_10px_var(--accent)]" />
    </div>
  );
}
