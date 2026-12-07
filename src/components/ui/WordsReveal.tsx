"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type WordsRevealProps = {
  children: string;
  className?: string;
  /** Stagger between words in seconds. */
  stagger?: number;
};

/**
 * Word-by-word masked reveal for display type: each word rises from behind
 * its own clipped line, creating an editorial cascade. Word separators are
 * plain text nodes outside the clipped boxes so natural spacing survives.
 * Renders the plain string for reduced-motion visitors.
 */
export function WordsReveal({
  children,
  className,
  stagger = 0.05,
}: WordsRevealProps) {
  const reduce = useReducedMotion();
  const words = children.split(" ");

  if (reduce) {
    return <span className={cn(className)}>{children}</span>;
  }

  return (
    <motion.span
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: stagger }}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "110%" },
                show: { y: "0%", transition: { duration: 0.65, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
