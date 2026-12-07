"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import type { Project } from "@/data/types";
import { CoverImage } from "@/components/ui/CoverImage";
import { Chip } from "@/components/ui/Chip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Pending } from "@/components/ui/Pending";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type WorkIndexProps = {
  projects: Project[];
};

type FilterButtonProps = {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function FilterButton({ active, onClick, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200",
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-line text-muted hover:border-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

/**
 * /work index: featured project on top, then an editorial grid with
 * category filtering, status filtering, and text search — all client-side.
 */
export function WorkIndex({ projects }: WorkIndexProps) {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.status)))],
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchStatus = status === "All" || p.status === status;
      const haystack = `${p.title} ${p.summary} ${p.technologies.join(" ")}`.toLowerCase();
      const matchQuery = q === "" || haystack.includes(q);
      return matchCat && matchStatus && matchQuery;
    });
  }, [projects, category, status, query]);

  // The unfiltered view leads with a large featured project.
  const showFeatured =
    filtered.length > 0 && category === "All" && status === "All" && query === "";
  const featured = showFeatured
    ? filtered.find((project) => project.featured) ?? filtered[0]
    : null;
  const rest = showFeatured
    ? filtered.filter((project) => project.slug !== featured?.slug)
    : filtered;

  return (
    <div>
      {/* Filter bar */}
      <div className="hairline flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map((c) => (
            <FilterButton key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </FilterButton>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {statuses.map((s) => (
            <FilterButton key={s} active={status === s} onClick={() => setStatus(s)}>
              {s}
            </FilterButton>
          ))}
        </div>
        <label className="relative lg:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH PROJECTS…"
            aria-label="Search projects"
            className="h-9 w-full rounded-[3px] border border-line bg-surface/60 pl-9 pr-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <p className="mono-label mt-6">
        {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {/* Featured project (only in the unfiltered view) */}
      {featured ? (
        <motion.article
          layout={reduce ? undefined : "layout"}
          className="group mt-10"
        >
          <Link href={`/work/${featured.slug}`} className="block">
            <CoverImage
              src={featured.cover}
              alt={`${featured.title} — cover art`}
              className="aspect-[16/8]"
              sizes="(min-width: 1440px) 1300px, 100vw"
              priority
            />
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {featured.category}
              </span>
              {featured.year !== null ? (
                <span className="mono-label">{featured.year}</span>
              ) : null}
              {featured.placeholder ? <Pending label="Case Study" /> : null}
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {featured.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={featured.status} />
              <div className="flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </Link>
        </motion.article>
      ) : null}

      {/* Grid */}
      {rest.length > 0 ? (
        <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {rest.map((project, i) => (
              <motion.article
                layout={reduce ? undefined : "layout"}
                key={project.slug}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE, delay: i * 0.04 }}
                className={cn(i % 2 === 1 && "md:mt-14")}
              >
                <Link href={`/work/${project.slug}`} className="group block">
                  <CoverImage
                    src={project.cover}
                    alt={`${project.title} — cover art`}
                    className="aspect-[16/10]"
                    sizes="(min-width: 1440px) 620px, 50vw"
                  />
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                      {project.category}
                    </span>
                    {project.year !== null ? (
                      <span className="mono-label">{project.year}</span>
                    ) : null}
                    {project.placeholder ? <Pending label="Case Study" /> : null}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-3">
                    <StatusBadge status={project.status} />
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Chip key={tech}>{tech}</Chip>
                      ))}
                    </div>
                  </div>
                  <p className="mono-label mt-5 transition-colors duration-200 group-hover:text-accent">
                    View Case Study →
                  </p>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      ) : null}

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="hairline mt-12 py-16 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight">
            No projects match these filters.
          </p>
          <p className="mt-3 text-sm text-muted">
            Adjust the filters or clear the search to see the full index.
          </p>
        </div>
      ) : null}
    </div>
  );
}
