"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

export type GlyphKind = "code" | "chain" | "wave" | "flask";

type GlyphDrawProps = {
  kind: GlyphKind;
  /** Extra delay so the drawing can follow the row's entrance. */
  delay?: number;
};

/** Shared SVG attributes: minimal geometric marks, no generic icons. */
const common = {
  width: 44,
  height: 44,
  viewBox: "0 0 44 44",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  "aria-hidden": true as const,
};

/**
 * Expertise glyphs whose strokes draw themselves in (pathLength 0 → 1)
 * when they enter the viewport — a quiet nod to engineering drawings.
 * Strokes render fully drawn for reduced-motion visitors.
 */
export function GlyphDraw({ kind, delay = 0.2 }: GlyphDrawProps) {
  const reduce = useReducedMotion();

  const stroke = reduce
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 1.1, ease: EASE, delay },
      };

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.8, ease: EASE, delay: delay + 0.5 },
      };

  switch (kind) {
    case "code":
      return (
        <motion.svg {...common} {...fade}>
          <motion.path d="M14 14 L6 22 L14 30" {...stroke} />
          <motion.path d="M30 14 L38 22 L30 30" {...stroke} />
          <motion.path d="M25 10 L19 34" {...stroke} />
        </motion.svg>
      );
    case "chain":
      return (
        <motion.svg {...common} {...fade}>
          <motion.rect x="4" y="16" width="14" height="12" rx="2" {...stroke} />
          <motion.rect x="26" y="16" width="14" height="12" rx="2" {...stroke} />
          <motion.path d="M18 22 h8" {...stroke} />
          <motion.circle cx="22" cy="8" r="2.5" {...stroke} />
          <motion.path d="M22 10.5 V16" {...stroke} />
        </motion.svg>
      );
    case "wave":
      return (
        <motion.svg {...common} {...fade}>
          <motion.path
            d="M4 22 C8 12, 12 12, 16 22 S 24 32, 28 22 S 36 12, 40 22"
            {...stroke}
          />
          <motion.line
            x1="4" y1="34" x2="40" y2="34"
            strokeDasharray="2 4"
            opacity={0.5}
            {...fade}
          />
          <motion.circle cx="22" cy="22" r="2" fill="currentColor" stroke="none" {...fade} />
        </motion.svg>
      );
    case "flask":
      return (
        <motion.svg {...common} {...fade}>
          <motion.path
            d="M18 6 h8 M20 6 v10 L10 32 a4 4 0 0 0 3.6 6 h16.8 a4 4 0 0 0 3.6-6 L24 16 V6"
            {...stroke}
          />
          <motion.line x1="14" y1="28" x2="30" y2="28" opacity={0.6} {...fade} />
          <motion.circle cx="20" cy="33" r="1.4" fill="currentColor" stroke="none" {...fade} />
        </motion.svg>
      );
  }
}
