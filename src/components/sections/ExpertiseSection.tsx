"use client";

import Link from "next/link";
import { expertiseAreas } from "@/data/expertise";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlyphDraw } from "@/components/ui/GlyphDraw";

/**
 * SECTION 03 — AREAS OF EXPLORATION.
 * Editorial list rows (index / title / description / glyph). Rows enter
 * with a light stagger; each glyph draws its strokes in like an
 * engineering sketch. Hover states accent the row. No fake skill
 * percentages — what is built and explored.
 */
export function ExpertiseSection() {
  return (
    <section className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Areas of Exploration"
          title="What NUGLAB works on."
        />

        <div className="flex flex-col">
          {expertiseAreas.map((area, i) => (
            <Reveal key={area.id} delay={i * 0.08} y={32}>
              <Link
                href={area.href}
                className="group hairline grid grid-cols-[2.5rem_1fr_3rem] items-start gap-x-5 gap-y-4 py-8 transition-colors duration-300 hover:bg-elevated/40 sm:grid-cols-[3.5rem_1fr_auto_3rem] sm:items-center sm:py-9"
              >
                <span className="mono-label pt-1 transition-colors duration-300 group-hover:text-accent sm:pt-0">
                  {area.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {area.description}
                  </p>
                </div>
                <span className="hidden text-muted transition-colors duration-300 group-hover:text-accent sm:block">
                  <GlyphDraw kind={area.glyph} delay={0.25 + i * 0.08} />
                </span>
                <span
                  className="mt-1 font-display text-2xl text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:mt-0 sm:text-3xl"
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
