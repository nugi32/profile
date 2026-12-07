import type { Metadata } from "next";
import { getProjects } from "@/data/projects";
import { WorkIndex } from "@/components/sections/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Project index — Web3 and blockchain engineering, quantitative research, and software systems built at NUGLAB.",
  alternates: { canonical: "/work" },
};

/** /work — complete project portfolio with filters. */
export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <main className="container-x pb-28 pt-32 md:pt-40">
      <header className="mb-14">
        <p className="mono-label">INDEX — PROJECTS</p>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Work<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Engineering projects from the lab — decentralized systems, market
          research tooling, and the infrastructure that holds them together.
        </p>
      </header>

      <WorkIndex projects={projects} />
    </main>
  );
}
