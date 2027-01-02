import { getProjects } from "../data/projectRepository";

export function useProjects() {
  return { projects: getProjects() };
}