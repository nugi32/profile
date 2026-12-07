"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "./ThemeToggle";

/** NUGLAB wordmark — accent-colored final dot. */
function Wordmark() {
  return (
    <Link
      href="/"
      className="font-display text-lg font-bold tracking-[0.08em] text-ink transition-colors hover:text-accent"
      aria-label="NUGLAB — home"
    >
      NUGLAB<span className="text-accent">.</span>
    </Link>
  );
}

/**
 * Sticky navigation. Transparent over the hero, then gains a blurred
 * surface background after scrolling. Active route indicator in accent.
 */
export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Close the mobile menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-x flex h-16 items-center justify-between"
      >
        <Wordmark />

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "link-underline font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200",
                isActive(item.href) ? "text-accent" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-line text-ink"
          >
            {menuOpen ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <motion.div
        id="mobile-menu"
        initial={false}
        animate={
          menuOpen
            ? { opacity: 1, y: 0, height: "auto", pointerEvents: "auto" }
            : { opacity: 0, y: -8, height: 0, pointerEvents: "none" }
        }
        transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
        className="overflow-hidden md:hidden"
      >
        <div className="container-x flex flex-col gap-1 border-t border-line pb-6 pt-3">
          {site.nav.map((item, i) => (
            <motion.div
              key={item.href}
              initial={false}
              animate={menuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
              transition={
                reduce ? { duration: 0 } : { duration: 0.25, delay: 0.04 * i }
              }
            >
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-line/60 py-3.5 font-display text-2xl font-semibold tracking-tight",
                  isActive(item.href) ? "text-accent" : "text-ink",
                )}
              >
                {item.label}
                <span className="mono-label">
                  0{i + 1}
                </span>
              </Link>
            </motion.div>
          ))}
          <p className="mono-label mt-4">{site.tagline}</p>
        </div>
      </motion.div>
    </header>
  );
}
