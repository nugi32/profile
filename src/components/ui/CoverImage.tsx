"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type CoverImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** Enable the subtle hover zoom (used inside interactive cards). */
  zoom?: boolean;
  sizes?: string;
  priority?: boolean;
  /**
   * Cinematic entrance: curtain clip reveal plus a gentle scroll-linked
   * parallax of the artwork inside the frame. Disabled for reduced motion.
   */
  animated?: boolean;
};

/**
 * Framed editorial cover: dark plate, hairline border, corner tick marks.
 * Hover zoom is subtle (1.03) and disabled for reduced-motion users via
 * the motion-safe variant. When `animated`, the frame reveals with a
 * top-down curtain wipe while the artwork settles from a slight zoom, and
 * then drifts slowly against the scroll (Layer 01 ambient motion).
 */
export function CoverImage({
  src,
  alt,
  className,
  zoom = true,
  sizes = "(min-width: 1440px) 800px, 100vw",
  priority = false,
  animated = false,
}: CoverImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked parallax: artwork drifts ±5% between viewport edges.
  // Hooks are called unconditionally; transforms collapse to zero when
  // animation is disabled.
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], animated && !reduce ? ["-5%", "5%"] : ["0%", "0%"]);

  const curtain = animated && !reduce;

  return (
    <motion.div
      ref={frameRef}
      className={cn(
        "group/frame relative overflow-hidden rounded-[4px] border border-line bg-plate",
        className,
      )}
      initial={curtain ? { clipPath: "inset(0 0 100% 0)" } : undefined}
      whileInView={curtain ? { clipPath: "inset(0 0 0% 0)" } : undefined}
      viewport={curtain ? { once: true, margin: "-60px" } : undefined}
      transition={curtain ? { duration: 0.9, ease: EASE } : undefined}
    >
      <motion.div
        style={{ y: curtain ? y : 0 }}
        className="absolute inset-0"
        initial={curtain ? { scale: 1.18 } : undefined}
        whileInView={curtain ? { scale: 1.1 } : undefined}
        viewport={curtain ? { once: true, margin: "-60px" } : undefined}
        transition={curtain ? { duration: 1.2, ease: EASE } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={/^https?:\/\//i.test(src)}
          className={cn(
            "object-cover",
            zoom && !animated && "transition-transform duration-700 motion-safe:group-hover/frame:scale-[1.03]",
          )}
        />
      </motion.div>
      {/* Corner tick marks */}
      <span
        className="absolute left-0 top-0 h-3 w-3 border-l border-t border-muted/50"
        aria-hidden
      />
      <span
        className="absolute right-0 top-0 h-3 w-3 border-r border-t border-muted/50"
        aria-hidden
      />
      <span
        className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-muted/50"
        aria-hidden
      />
      <span
        className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-muted/50"
        aria-hidden
      />
    </motion.div>
  );
}
