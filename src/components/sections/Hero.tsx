"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { EASE, lineReveal, stagger } from "@/lib/motion";
import { CTAButton } from "@/components/ui/CTAButton";
import { SpatialFallback } from "@/components/three/SpatialFallback";
import { profile } from "@/data/profile";
import type { SpatialCanvasProps } from "@/components/three/SpatialCanvasProps";

/**
 * Homepage hero. Split composition: editorial type block on the left,
 * the NUGLAB Spatial Object on the right. Headline reveals with staggered
 * masked lines. The hero is readable before the 3D scene finishes
 * lazy-loading — the static SVG fallback renders first, so there is no
 * intro gate and no layout shift.
 */

const fade: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const headlineLines = ["Engineering ideas", "into reality."];

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked exit: as the visitor scrolls away, the type block fades
  // and lifts slightly while the spatial object drifts more slowly, adding
  // depth without hijacking the scroll. Collapsed entirely for reduced
  // motion (all transforms resolve to zero).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], reduce ? [1, 1] : [1, 0]);
  const objectY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 96]);

  // Client-side lazy load of the 3D scene (avoids SSR of the canvas).
  const [CanvasComponent, setCanvasComponent] = useState<ComponentType<SpatialCanvasProps> | null>(null);
  const [quality, setQuality] = useState<"high" | "low">("high");

  useEffect(() => {
    setQuality(window.matchMedia("(max-width: 768px)").matches ? "low" : "high");
    let alive = true;
    import("@/components/three/SpatialCanvas").then((mod) => {
      if (alive) setCanvasComponent(() => mod.SpatialCanvas);
    });
    return () => {
      alive = false;
    };
  }, []);

  // When reduced motion is preferred, elements render in their final state.
  const container = reduce ? { initial: false as const } : { variants: stagger, initial: "hidden" as const, animate: "show" as const };
  const line = reduce ? { initial: false as const } : { variants: lineReveal };
  const soft = reduce ? { initial: false as const } : { variants: fade };

  return (
    <section id="top" ref={sectionRef} className="relative overflow-hidden pt-28 md:pt-36">
      <div className="container-x grid items-center gap-12 pb-20 md:pb-28 lg:grid-cols-12 lg:gap-6">
        {/* Left — type block */}
        <motion.div {...container} style={{ y: contentY, opacity: contentOpacity }} className="lg:col-span-7">
          <motion.p {...soft} className="mono-label">
            INDEPENDENT TECHNOLOGY PRACTICE / 001
          </motion.p>

          <h1 className="mt-6 font-display text-[13vw] font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.6rem]">
            {headlineLines.map((text, i) => (
              <span key={text} className="block overflow-hidden pb-1">
                <motion.span
                  {...line}
                  className={i === 1 ? "block text-outline" : "block"}
                >
                  {text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...soft}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            I&apos;m {profile.name} — {profile.heroIntro}.
          </motion.p>

          <motion.div {...soft} className="mt-9 flex flex-wrap gap-3">
            <CTAButton href="/work">Explore My Work</CTAButton>
            <CTAButton href="/about" variant="outline" arrow={false}>
              About Nugi
            </CTAButton>
          </motion.div>

          <motion.ul
            {...soft}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3"
            aria-label="Core areas"
          >
            {["Software Engineering", "Web3 & Blockchain", "Quantitative Research"].map(
              (area) => (
                <li key={area} className="flex items-center gap-3">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {area}
                  </span>
                </li>
              ),
            )}
          </motion.ul>
        </motion.div>

        {/* Right — NUGLAB Spatial Object (frameless: blends with the page) */}
        <motion.div style={{ y: objectY }} className="relative lg:col-span-5">
          {/* Substantial, borderless composition. The canvas is transparent
              and its content is centered, so nudging the box toward the
              gap lets the sculpture breathe into the negative space between
              the columns without ever covering the headline or CTAs. */}
          <div className="relative mx-auto aspect-[1/1] w-full max-w-[600px] lg:-ml-10 xl:-ml-16">
            {/* Soft atmospheric glow behind the object */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl"
            />
            {CanvasComponent ? (
              <CanvasComponent quality={quality} />
            ) : (
              <SpatialFallback />
            )}
          </div>
          <p className="mono-label mt-4 text-center lg:text-right">
            N-01 / SPATIAL OBJECT
          </p>
        </motion.div>
      </div>
    </section>
  );
}
