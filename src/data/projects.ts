import { getCmsProjects } from "@/lib/cms";
import type { Project } from "./types";

/** Project content is managed in the CMS `projects` collection. */
export async function getProjects(): Promise<Project[]> {
  return getCmsProjects();
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}
