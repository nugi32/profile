import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CoverImage } from "@/components/ui/CoverImage";
import { Pending } from "@/components/ui/Pending";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  /** "large" = flagship layout, "row" = editorial list row. */
  variant?: "large" | "row";
  className?: string;
};

/**
 * Reusable project card.
 * `large` — full-width cover + generous meta block beneath.
 * `row`   — hairline-topped editorial row: year index, text block, cover.
 */
export function ProjectCard({
  project,
  variant = "row",
  className,
}: ProjectCardProps) {
  const href = `/work/${project.slug}`;
  const isLarge = variant === "large";

  const meta = (
    <>
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        {project.category}
      </span>
      {project.year !== null ? (
        <span className="font-mono text-[11px] tracking-wide text-muted">
          {project.year}
        </span>
      ) : null}
      {project.placeholder ? <Pending label="Details" /> : null}
    </>
  );

  if (isLarge) {
    return (
      <article className={cn("group", className)}>
        <Link href={href} className="block">
          <CoverImage
            src={project.cover}
            alt={`${project.title} — cover art`}
            className="aspect-[16/8]"
            sizes="(min-width: 1440px) 1300px, 100vw"
          />
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>
          <div className="mt-3 flex items-start justify-between gap-6">
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.title}
            </h3>
            <ArrowUpRight
              size={22}
              className="mt-2 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
              aria-hidden
            />
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("hairline group pt-6", className)}>
      <Link
        href={href}
        className="grid grid-cols-[2.5rem_1fr] gap-x-5 gap-y-5 sm:grid-cols-[2.5rem_1fr_220px] sm:items-center"
      >
        <span className="mono-label pt-1">
          {project.year !== null ? String(project.year).slice(2) : "—"}
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">{meta}</div>
          <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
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
        </div>

        <div className="relative hidden h-[140px] sm:block">
          <CoverImage
            src={project.cover}
            alt={`${project.title} — cover art`}
            className="h-full w-full"
            sizes="220px"
          />
        </div>
      </Link>
    </article>
  );
}
