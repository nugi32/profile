import Link from "next/link";
import type { ResearchEntry } from "@/data/types";
import { formatResearchDate } from "@/data/research";
import { CoverImage } from "@/components/ui/CoverImage";
import { Pending } from "@/components/ui/Pending";
import { cn } from "@/lib/cn";

type ResearchCardProps = {
  entry: ResearchEntry;
  /** "row" = list row, "grid" = card in a multi-column grid. */
  variant?: "row" | "grid";
  className?: string;
};

/** Two-digit day index for editorial list rows. */
function dayIndex(entry: ResearchEntry): string {
  if (!entry.date) return "—";
  const d = new Date(entry.date);
  return Number.isNaN(d.getTime()) ? "—" : String(d.getDate()).padStart(2, "0");
}

/**
 * Reusable research entry card.
 * `row`  — hairline-topped editorial row: day index, meta, title, summary.
 * `grid` — compact card with cover plate and mono metadata.
 */
export function ResearchCard({
  entry,
  variant = "row",
  className,
}: ResearchCardProps) {
  const href = `/research/${entry.slug}`;

  const meta = (
    <>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        {entry.category}
      </span>
      <span className="font-mono text-[11px] tracking-wide text-muted">
        {formatResearchDate(entry.date)}
      </span>
      {entry.status ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {entry.status}
        </span>
      ) : null}
      {entry.placeholder ? <Pending label="Entry" /> : null}
    </>
  );

  if (variant === "grid") {
    return (
      <article className={cn("group flex flex-col", className)}>
        <Link href={href} className="flex h-full flex-col">
          <CoverImage
            src={entry.cover}
            alt={`${entry.title} — cover art`}
            className="aspect-[16/10]"
            sizes="(min-width: 1440px) 420px, 50vw"
          />
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>
          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {entry.summary}
          </p>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("hairline group pt-6", className)}>
      <Link href={href} className="grid grid-cols-[2.5rem_1fr] gap-x-5">
        <span className="mono-label pt-1">{dayIndex(entry)}</span>
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>
          <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
            {entry.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {entry.summary}
          </p>
        </div>
      </Link>
    </article>
  );
}
