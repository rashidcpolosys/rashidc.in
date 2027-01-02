import { getProjectBySlug, getProjects } from "../data/projectRepository";

export function useProjects() {
  return { projects: getProjects() };
}

export function useProject(slug: string) {
  return { project: getProjectBySlug(slug) };
}