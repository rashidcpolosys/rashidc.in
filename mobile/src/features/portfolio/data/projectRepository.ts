import type { Project } from "../types";
import { localProjects } from "./projects.local";

export function getProjects(): Project[] {
  return localProjects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return localProjects.find((project) => project.slug === slug);
}