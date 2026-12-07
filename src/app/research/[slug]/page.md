import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { researchEntries, getResearchEntry, formatResearchDate } from "@/data/research";
import type { ResearchBlock, ResearchEntry } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { Pending } from "@/components/ui/Pending";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return researchEntries.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getResearchEntry(slug);
  if (!entry) return { title: "Research Entry Not Found" };
  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical: `/research/${entry.slug}` },
    openGraph: { title: entry.title, description: entry.summary },
  };
}

/**
 * Article block renderer — long-form reading comfort: comfortable measure,
 * generous leading, numbered h2s, styled code and note blocks.
 */
function BlockRenderer({ blocks }: { blocks: ResearchBlock[] }) {
  let h2Index = 0;

  return (
    <div className="space-y-7">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2": {
            h2Index += 1;
            return (
              <h2
                key={i}
                className="mt-14! flex items-baseline gap-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                <span className="mono-label shrink-0 text-accent">
                  {String(h2Index).padStart(2, "0")}
                </span>
                {block.text}
              </h2>
            );
          }
          case "p":
            return (
              <p key={i} className="text-base leading-[1.85] text-muted sm:text-[1.05rem]">
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3.5">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="shrink-0 pt-[0.55em] text-accent" aria-hidden>
                      —
                    </span>
                    <span className="text-base leading-[1.8] text-muted sm:text-[1.05rem]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <div key={i} className="overflow-hidden rounded-[4px] border border-line">
                <div className="flex items-center justify-between border-b border-line bg-elevated px-4 py-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {block.lang ?? "code"}
                  </span>
                  <span className="font-mono text-[10px] tracking-wide text-muted/60">
                    FIG · CODE
                  </span>
                </div>
                <pre className="overflow-x-auto bg-[#0f1115] p-5 font-mono text-[13px] leading-relaxed text-[#d6e2ff]">
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          case "note":
            return (
              <aside
                key={i}
                className="rounded-[4px] border border-accent/30 bg-accent-soft px-5 py-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {block.text}
                </p>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

/** Related research (up to two others). */
function RelatedResearch({ current }: { current: ResearchEntry }) {
  const related = researchEntries.filter((r) => r.slug !== current.slug).slice(0, 2);
  return (
    <section className="mt-20">
      <div className="hairline pt-5">
        <p className="mono-label">Related Research</p>
      </div>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        {related.map((entry) => (
          <article key={entry.slug} className="group">
            <Link href={`/research/${entry.slug}`} className="block">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {entry.category}
              </span>
              <h4 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                {entry.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/** /research/[slug] — editorial reading experience. */
export default async function ResearchArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getResearchEntry(slug);
  if (!entry) notFound();

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      <article className="mx-auto max-w-2xl lg:max-w-3xl">
        {/* Article header */}
        <header>
          <Link
            href="/research"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
            All Research
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {entry.category}
            </span>
            <span className="font-mono text-[11px] tracking-wide text-muted">
              {formatResearchDate(entry.date)}
            </span>
            <Chip>{entry.status}</Chip>
            {entry.placeholder ? <Pending label="Sample Entry" /> : null}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            {entry.title}
          </h1>

          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            {entry.summary}
          </p>

          <div className="mt-8 rounded-[4px] border-l-2 border-accent bg-elevated/50 px-5 py-4">
            <p className="mono-label">Objective</p>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {entry.objective}
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="mt-12">
          <BlockRenderer blocks={entry.blocks} />
        </div>

        {/* References */}
        {entry.references.length > 0 ? (
          <section className="mt-16">
            <div className="hairline pt-5">
              <p className="mono-label">References</p>
            </div>
            <ol className="mt-5 space-y-2.5">
              {entry.references.map((ref, i) => (
                <li key={ref} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mono-label shrink-0">[{i + 1}]</span>
                  <span>{ref}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <RelatedResearch current={entry} />
      </article>
    </main>
  );
}
