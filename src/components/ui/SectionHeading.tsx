"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Mono section index, e.g. "02". */
  index?: string;
  /** Mono eyebrow label, e.g. "SELECTED WORKS". */
  eyebrow: string;
  /** Large display title. */
  title: string;
  /** Optional right-aligned link. */
  link?: { label: string; href: string };
  className?: string;
};

/**
 * Editorial section header with a choreographed entrance: the top rule
 * draws itself left to right, the eyebrow and link fade in, and the title
 * rises from behind a clipped line. All motion is skipped for reduced
 * motion visitors.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  link,
  className,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();

  const rule = reduce
    ? { initial: { scaleX: 1 } }
    : {
        initial: { scaleX: 0 },
        whileInView: { scaleX: 1 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.9, ease: EASE },
      };

  const meta = reduce
    ? { initial: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 8 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, ease: EASE, delay: 0.15 },
      };

  const line = reduce
    ? { initial: { y: "0%" } }
    : {
        initial: { y: "110%" },
        whileInView: { y: "0%" },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.8, ease: EASE, delay: 0.1 },
      };

  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <motion.div
        aria-hidden
        className="h-px w-full origin-left bg-line"
        {...rule}
      />
      <div className="flex items-baseline justify-between gap-6 pt-5">
        <motion.p className="mono-label" {...meta}>
          {index ? (
            <span className="text-accent">{index}&nbsp;—&nbsp;</span>
          ) : null}
          {eyebrow}
        </motion.p>
        {link ? (
          <motion.div {...meta}>
            <Link
              href={link.href}
              className="mono-label group hidden items-center gap-1.5 transition-colors hover:text-ink sm:inline-flex"
            >
              {link.label}
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        ) : null}
      </div>
      <div className="mt-6 overflow-hidden">
        <motion.h2
          className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
          {...line}
        >
          {title}
        </motion.h2>
      </div>
    </div>
  );
}
