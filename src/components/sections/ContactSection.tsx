"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SocialLink } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { Pending } from "@/components/ui/Pending";
import { EASE } from "@/lib/motion";

/**
 * SECTION 06 — CONTACT / FINAL STATEMENT. Strong closing composition with
 * contact slots. The headline rises line by line from clipped masks; the
 * ambient glow behind it breathes slowly (dark theme). Real values render
 * as links; missing values render as clearly identifiable pending
 * placeholders.
 */
export function ContactSection({ socialLinks }: { socialLinks: SocialLink[] }) {
  const reduce = useReducedMotion();
  const email = socialLinks.find((social) => social.icon === "mail")?.href;

  // Masked line reveal for each headline segment. `delay` sequences the
  // segments after one another.
  const line = (delay = 0) =>
    reduce
      ? { initial: { y: "0%" } }
      : {
          initial: { y: "110%" },
          whileInView: { y: "0%" },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.75, ease: EASE, delay },
        };

  const items = reduce
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "-60px" },
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
        },
      };

  const item = reduce
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
        },
      };

  return (
    <section className="relative overflow-hidden border-t border-line py-28 md:py-40">
      {/* Atmospheric accent, dark theme only — slow breathing glow */}
      <div
        className="pointer-events-none absolute inset-0 dark:opacity-100"
        aria-hidden
      >
        <div className="glow-breathe dark:block hidden absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="container-x relative">
        <Reveal y={12}>
          <p className="mono-label text-center">06 — CONTACT</p>
        </Reveal>

        <h2 className="mx-auto mt-6 max-w-4xl text-center font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {/* Each segment rises from its own clipped mask, in sequence. */}
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span {...line(0)} className="inline-block">
              Have an interesting idea?
            </motion.span>
          </span>{" "}
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span {...line(0.12)} className="text-outline inline-block">
              Let&apos;s engineer something
            </motion.span>
          </span>{" "}
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span {...line(0.25)} className="text-accent inline-block">
              meaningful.
            </motion.span>
          </span>
        </h2>

        <motion.div
          {...items}
          className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          {email ? (
            <motion.a
              href={email.startsWith("mailto:") ? email : `mailto:${email}`}
              {...item}
              className="font-mono text-sm tracking-wide text-muted transition-colors hover:text-accent"
            >
              {email.replace(/^mailto:/, "")}
            </motion.a>
          ) : (
            <motion.span {...item}>
              <Pending label="Email" />
            </motion.span>
          )}
          {socialLinks
            .filter((s) => s.icon !== "mail")
            .map((social) =>
              social.href ? (
                <motion.a
                  key={social.label}
                  href={social.href}
                  {...item}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm tracking-wide text-muted transition-colors hover:text-accent"
                >
                  {social.label}
                </motion.a>
              ) : (
                <motion.span key={social.label} {...item}>
                  <Pending label={social.label} />
                </motion.span>
              ),
            )}
        </motion.div>

        <Reveal delay={0.3} y={16} className="mt-10 text-center">
          <CTAButton href="/contact" arrow={false}>
            Start a Conversation
          </CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
