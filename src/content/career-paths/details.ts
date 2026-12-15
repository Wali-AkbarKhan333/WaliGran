import type { CareerPathDetails } from "@/content/career-paths/career-path-details";
import { cybersecuritySpecialistDetails } from "@/content/career-paths/cybersecurity-specialist";
import { dataAnalystDetails } from "@/content/career-paths/data-analyst";
import { softwareEngineerDetails } from "@/content/career-paths/software-engineer";

/** Page content for each career path, by slug. */
export const careerPathDetails: Readonly<Record<string, CareerPathDetails>> = {
  "software-engineer": softwareEngineerDetails,
  "data-analyst": dataAnalystDetails,
  "cybersecurity-specialist": cybersecuritySpecialistDetails,
};
