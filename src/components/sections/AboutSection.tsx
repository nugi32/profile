"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { profile } from "@/data/profile";
import { WordsReveal } from "@/components/ui/WordsReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { EASE } from "@/lib/motion";

/**
 * SECTION 05 — ABOUT NUGI. Connects the NUGLAB brand with the individual
 * behind it — a concise editorial introduction, not a generic biography.
 * The brand tagline reveals word by word; supporting content follows with
 * a light stagger.
 */
export function AboutSection() {
  const reduce = useReducedMotion();

  const chips = reduce
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, ease: EASE, delay: 0.2 },
      };

  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="About Nugi"
          title="The engineer behind the lab."
          link={{ label: "Full Profile", href: "/about" }}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Statement — word-by-word masked reveal */}
          <div className="lg:col-span-5">
            <p className="font-display text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
              <WordsReveal stagger={0.045}>{site.tagline}</WordsReveal>
            </p>
            <Reveal delay={0.35} y={16}>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                {site.statement}
              </p>
              <p className="mono-label mt-6">{site.domain.replace("https://", "")}</p>
            </Reveal>
          </div>

          {/* Editorial paragraphs */}
          <Reveal className="lg:col-span-7" delay={0.15}>
            {profile.intro.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg [&:not(:first-child)]:mt-5">
                {paragraph}
              </p>
            ))}

            <motion.div {...chips} className="mt-7 flex flex-wrap gap-2">
              {profile.identities.map((identity) => (
                <Chip key={identity}>{identity}</Chip>
              ))}
            </motion.div>

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent"
            >
              More about Nugi
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
