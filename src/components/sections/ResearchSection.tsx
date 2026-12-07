"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { researchEntries, formatResearchDate } from "@/data/research";
import { Chip } from "@/components/ui/Chip";
import { Pending } from "@/components/ui/Pending";
import { CoverImage } from "@/components/ui/CoverImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EASE, fadeIn, lineReveal } from "@/lib/motion";

/** Two-digit day index for editorial list rows. */
function dayIndex(entry: { date: string | null }): string {
  if (!entry.date) return "—";
  const d = new Date(entry.date);
  return Number.isNaN(d.getTime()) ? "—" : String(d.getDate()).padStart(2, "0");
}

/** Metadata children stagger slightly behind the cover's curtain reveal. */
const metaStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const soft: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/**
 * SECTION 04 — RESEARCH & EXPERIMENTS.
 * Featured entries get the full choreography (curtain cover + staggered
 * metadata + masked title); index rows slide in from the left with a
 * measured stagger. All sample entries carry a visible PLACEHOLDER badge
 * — no fake research.
 */
export function ResearchSection() {
  const reduce = useReducedMotion();
  const featured = researchEntries.slice(0, 3);
  const rest = researchEntries.slice(3);

  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Research & Experiments"
          title="Technical ideas, explored and documented."
          link={{ label: "All Research", href: "/research" }}
        />

        {/* Featured entries */}
        <div className="flex flex-col gap-16">
          {featured.map((entry) => {
            const metaParent = reduce
              ? { initial: false as const }
              : {
                  variants: metaStagger,
                  initial: "hidden" as const,
                  whileInView: "show" as const,
                  viewport: { once: true, margin: "-80px" },
                };

            return (
              <article key={entry.slug} className="group">
                <Link href={`/research/${entry.slug}`} className="block">
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                      <CoverImage
                        src={entry.cover}
                        alt={`${entry.title} — cover art`}
                        className="aspect-[16/9]"
                        sizes="(min-width: 1024px) 780px, 100vw"
                        animated
                      />
                    </div>
                    <motion.div className="lg:col-span-5" {...metaParent}>
                      <motion.div
                        variants={fadeIn}
                        className="flex flex-wrap items-center gap-x-5 gap-y-3"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                          {entry.category}
                        </span>
                        <span className="mono-label">
                          {formatResearchDate(entry.date)}
                        </span>
                        {entry.placeholder ? <Pending label="Entry" /> : null}
                      </motion.div>
                      <h3 className="mt-4 overflow-hidden font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                        <motion.span variants={lineReveal} className="block pb-1">
                          {entry.title}
                        </motion.span>
                      </h3>
                      <motion.p
                        variants={soft}
                        className="mt-4 max-w-md text-base leading-relaxed text-muted"
                      >
                        {entry.summary}
                      </motion.p>
                      <motion.p
                        variants={soft}
                        className="mt-4 border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-muted"
                      >
                        {entry.objective}
                      </motion.p>
                      <motion.div variants={soft} className="mt-5 flex flex-wrap gap-2">
                        <Chip>{entry.status}</Chip>
                      </motion.div>
                      <motion.span
                        variants={fadeIn}
                        className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-200 group-hover:text-accent"
                      >
                        Read Entry
                        <ArrowUpRight
                          size={13}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </motion.span>
                    </motion.div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {/* Rest of the index — rows slide in from the left */}
        {rest.length > 0 ? (
          <div className="mt-16 flex flex-col">
            {rest.map((entry, i) => (
              <Reveal key={entry.slug} x={-28} y={0} delay={i * 0.07}>
                <article className="hairline group pt-6">
                  <Link href={`/research/${entry.slug}`} className="grid grid-cols-[2.5rem_1fr] gap-x-5">
                    <span className="mono-label pt-1">{dayIndex(entry)}</span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                          {entry.category}
                        </span>
                        <span className="font-mono text-[11px] tracking-wide text-muted">
                          {formatResearchDate(entry.date)}
                        </span>
                        {entry.placeholder ? <Pending label="Entry" /> : null}
                      </div>
                      <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                        {entry.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                        {entry.summary}
                      </p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        ) : null}

        <Reveal y={12}>
          <p className="mono-label mt-10">
            Sample entries — replace with real research via src/data/research.ts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
