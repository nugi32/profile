import type { Metadata } from "next";
import Link from "next/link";
import { researchEntries, formatResearchDate } from "@/data/research";
import { CoverImage } from "@/components/ui/CoverImage";
import { Chip } from "@/components/ui/Chip";
import { Pending } from "@/components/ui/Pending";

/** Two-digit day index for editorial list rows. */
function dayIndex(date: string | null): string {
  if (!date) return "—";
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? "—" : String(d.getDate()).padStart(2, "0");
}

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research and experiments from NUGLAB — blockchain experiments, market behavior research, algorithmic systems, and software architecture notes.",
  alternates: { canonical: "/research" },
};

/**
 * /research — independent technical publication index:
 * featured entry on top, then the chronological entry list.
 */
export default function ResearchPage() {
  const [featured, ...rest] = researchEntries;

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      <header className="mb-14">
        <p className="mono-label">INDEX — RESEARCH & EXPERIMENTS</p>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Research<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Technical ideas explored and documented — objectives, methods,
          observations, and limits, published like lab notes rather than
          marketing.
        </p>
        <p className="mono-label mt-6">
          Sample entries — real research replaces them via src/data/research.ts
        </p>
      </header>

      {/* Featured entry */}
      <article className="group">
        <Link href={`/research/${featured.slug}`} className="block">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <CoverImage
                src={featured.cover}
                alt={`${featured.title} — cover art`}
                className="aspect-[16/9]"
                sizes="(min-width: 1024px) 780px, 100vw"
                priority
              />
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {featured.category}
                </span>
                <span className="mono-label">{formatResearchDate(featured.date)}</span>
                {featured.placeholder ? <Pending label="Entry" /> : null}
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {featured.summary}
              </p>
              <p className="mt-4 border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-muted">
                {featured.objective}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Chip>{featured.status}</Chip>
              </div>
            </div>
          </div>
        </Link>
      </article>

      {/* Entry list */}
      <div className="mt-16 flex flex-col">
        {rest.map((entry) => (
          <article key={entry.slug} className="hairline group pt-6">
            <Link href={`/research/${entry.slug}`} className="grid grid-cols-[2.5rem_1fr] gap-x-5">
              <span className="mono-label pt-1">{dayIndex(entry.date)}</span>
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {entry.category}
                  </span>
                  <span className="font-mono text-[11px] tracking-wide text-muted">
                    {formatResearchDate(entry.date)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {entry.status}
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
        ))}
      </div>
    </main>
  );
}
