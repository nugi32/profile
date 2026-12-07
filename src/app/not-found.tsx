import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
};

/** Editorial 404. */
export default function NotFound() {
  return (
    <main className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="mono-label">404 — SIGNAL LOST</p>
      <h1 className="mt-6 font-display text-6xl font-bold tracking-tight sm:text-8xl">
        Nothing here<span className="text-accent">.</span>
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        The page you are looking for does not exist, moved, or never made it
        out of the lab.
      </p>
      <Link
        href="/"
        className="group mt-9 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent"
      >
        Return to base
        <ArrowUpRight
          size={13}
          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </main>
  );
}
