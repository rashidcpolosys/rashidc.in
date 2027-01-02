import type { Project } from "../types";
import { localProjects } from "./projects.local";

export function getProjects(): Project[] {
  return localProjects;
}