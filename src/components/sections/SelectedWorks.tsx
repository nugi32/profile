"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { Project } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Pending } from "@/components/ui/Pending";
import { CoverImage } from "@/components/ui/CoverImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EASE, fadeIn, lineReveal } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * SECTION 02 — SELECTED WORKS.
 * Large editorial showcases, asymmetric alternating composition —
 * deliberately not a grid of identical cards. Each showcase is a small
 * choreography: the cover reveals with a curtain wipe while the metadata
 * column staggers in (category → masked title → summary → chips).
 */

/** Slightly faster child cadence than the global stagger default. */
const metaStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const summaryVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const linkVariant: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

export function SelectedWorks({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const highlighted = projects.filter((project) => project.featured);
  const featured = (highlighted.length > 0 ? highlighted : projects).slice(0, 3);

  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Selected Works"
          title="Projects built in the lab."
          link={{ label: "View All Projects", href: "/work" }}
        />

        <div className="flex flex-col gap-20 md:gap-28">
          {featured.map((project, i) => {
            const flip = i % 2 === 1;
            const projectIndex = projects.indexOf(project);

            // Parent orchestrates children only when motion is welcome.
            const metaParent = reduce
              ? { initial: false as const }
              : {
                  variants: metaStagger,
                  initial: "hidden" as const,
                  whileInView: "show" as const,
                  viewport: { once: true, margin: "-80px" },
                };

            return (
              <article key={`${project.slug}-${projectIndex}`} className="group">
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Cover — cinematic curtain reveal + scroll parallax */}
                    <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
                      <CoverImage
                        src={project.cover}
                        alt={`${project.title} — cover art`}
                        className="aspect-[16/9]"
                        sizes="(min-width: 1024px) 780px, 100vw"
                        animated
                      />
                    </div>

                    {/* Meta column — staggered choreography */}
                    <motion.div
                      className={cn("lg:col-span-5", flip && "lg:order-1")}
                      {...metaParent}
                    >
                      <motion.div
                        variants={fadeIn}
                        className="flex flex-wrap items-center gap-x-5 gap-y-3"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                          {project.category}
                        </span>
                        <span className="mono-label">P·0{i + 1}</span>
                      </motion.div>

                      <h3 className="mt-4 overflow-hidden font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem]">
                        <motion.span
                          variants={lineReveal}
                          className="block pb-1"
                        >
                          {project.title}
                        </motion.span>
                      </h3>

                      <motion.p
                        variants={summaryVariant}
                        className="mt-4 max-w-md text-base leading-relaxed text-muted"
                      >
                        {project.summary}
                      </motion.p>

                      <motion.div
                        variants={summaryVariant}
                        className="mt-5 flex flex-wrap items-center gap-3"
                      >
                        <StatusBadge status={project.status} />
                        {project.placeholder ? <Pending label="Case Study" /> : null}
                      </motion.div>

                      <motion.div variants={summaryVariant} className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Chip key={tech}>{tech}</Chip>
                        ))}
                      </motion.div>

                      <motion.span
                        variants={linkVariant}
                        className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-200 group-hover:text-accent"
                      >
                        View Case Study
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

        <Reveal className="mt-16 md:hidden">
          <Link
            href="/work"
            className="mono-label inline-flex items-center gap-2 text-ink"
          >
            View All Projects
            <ArrowUpRight size={13} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
