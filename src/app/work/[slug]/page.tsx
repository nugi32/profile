import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjects } from "@/data/projects";
import type { Project } from "@/data/types";
import { CoverImage } from "@/components/ui/CoverImage";
import { Chip } from "@/components/ui/Chip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Pending } from "@/components/ui/Pending";
import { ArrowLink } from "@/components/ui/ArrowLink";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary },
  };
}

/** Numbered editorial section header inside the case study. */
function CaseSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16 md:mt-20">
      <div className="hairline pt-5">
        <p className="mono-label">
          <span className="text-accent">{index}&nbsp;—&nbsp;</span>
          {title}
        </p>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="max-w-2xl space-y-5">
      {items.map((text) => (
        <p key={text} className="text-base leading-relaxed text-muted">
          {text}
        </p>
      ))}
    </div>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-2xl space-y-4">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4">
          <span className="mono-label shrink-0 pt-1 text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-base leading-relaxed text-muted">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailRows({
  items,
}: {
  items: { title: string; detail: string }[];
}) {
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.title} className="grid gap-3 py-6 md:grid-cols-[260px_1fr] md:gap-8">
          <h4 className="font-display text-lg font-semibold tracking-tight">
            {item.title}
          </h4>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Related projects block (up to two others). */
function RelatedProjects({
  current,
  projects,
}: {
  current: Project;
  projects: Project[];
}) {
  const related = projects.filter((p) => p.slug !== current.slug).slice(0, 2);
  return (
    <section className="mt-20 md:mt-24">
      <div className="hairline pt-5">
        <p className="mono-label">Related Projects</p>
      </div>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        {related.map((project) => (
          <article key={project.slug} className="group">
            <Link href={`/work/${project.slug}`} className="block">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {project.category}
                </span>
                <StatusBadge status={project.status} />
              </div>
              <h4 className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent">
                {project.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
              <ArrowLink href={`/work/${project.slug}`} className="mt-4">
                View Case Study
              </ArrowLink>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/** /work/[slug] — professional engineering case study in editorial form. */
export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      {/* Header */}
      <header>
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={13} className="transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
          All Work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {project.category}
          </span>
          {project.year !== null ? <span className="mono-label">{project.year}</span> : null}
          {project.placeholder ? <Pending label="Candidate Project" /> : null}
        </div>

        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {project.title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          {project.technologies.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>
      </header>

      {/* Main visual */}
      <div className="mt-12">
        <CoverImage
          src={project.cover}
          alt={`${project.title} — cover art`}
          className="aspect-[16/8]"
          sizes="(min-width: 1440px) 1300px, 100vw"
          priority
        />
        <p className="mono-label mt-3 text-right">
          FIG. P·0{projects.indexOf(project) + 1} — {project.title.toUpperCase()}
        </p>
      </div>

      {/* Case study body */}
      <CaseSection index="01" title="Overview">
        <Paragraphs items={project.overview} />
      </CaseSection>

      <CaseSection index="02" title="Problem Statement">
        <Paragraphs items={project.problem} />
      </CaseSection>

      <CaseSection index="03" title="Objectives">
        <NumberedList items={project.objectives} />
      </CaseSection>

      <CaseSection index="04" title="Architecture & Approach">
        <Paragraphs items={project.architecture} />
      </CaseSection>

      <CaseSection index="05" title="Personal Contribution">
        <NumberedList items={project.contribution} />
      </CaseSection>

      <CaseSection index="06" title="Engineering Decisions">
        <DetailRows items={project.decisions} />
      </CaseSection>

      <CaseSection index="07" title="Challenges">
        <DetailRows items={project.challenges} />
      </CaseSection>

      <CaseSection index="08" title="Results & Current Status">
        <Paragraphs items={project.results} />
      </CaseSection>

      <CaseSection index="09" title="Links & Resources">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {project.links.map((link) =>
            link.href ? (
              <ArrowLink key={link.label} href={link.href}>
                {link.label}
              </ArrowLink>
            ) : (
              <Pending key={link.label} label={link.label} />
            ),
          )}
        </div>
      </CaseSection>

      <RelatedProjects current={project} projects={projects} />
    </main>
  );
}
