import { atsScanner } from "@/content/tools/ats-scanner";
import { careerAdvisor } from "@/content/tools/career-advisor";
import { careerMatch } from "@/content/tools/career-match";
import { coverLetter } from "@/content/tools/cover-letter";
import { cvAnalyzer } from "@/content/tools/cv-analyzer";
import { interviewCoach } from "@/content/tools/interview-coach";
import { skillsGap } from "@/content/tools/skills-gap";
import type { CareerTool } from "@/types/career-tool";

export const careerTools: readonly CareerTool[] = [
  careerAdvisor,
  careerMatch,
  cvAnalyzer,
  atsScanner,
  coverLetter,
  interviewCoach,
  skillsGap,
];
