import type { LocalizedText } from "@/types/common";

export type CareerAdvisorDirection =
  | "software-development"
  | "data-analytics"
  | "cybersecurity"
  | "business-management"
  | "project-management"
  | "marketing-communication";

export type CareerAdvisorEducationLevel =
  | "secondary"
  | "diploma"
  | "bachelor"
  | "master"
  | "doctorate"
  | "other";

export type CareerAdvisorExperienceLevel =
  | "none"
  | "less-than-one"
  | "one-to-three"
  | "three-to-five"
  | "more-than-five";

export type CareerAdvisorPriority =
  | "growth"
  | "income"
  | "stability"
  | "flexibility"
  | "leadership"
  | "specialization";

export type CareerAdvisorWorkPreference =
  | "technical-problems"
  | "data-and-research"
  | "security-and-risk"
  | "people-and-leadership"
  | "planning-and-coordination"
  | "communication-and-creativity";

export interface CareerAdvisorAnswers {
  educationLevel: CareerAdvisorEducationLevel;
  fieldOfStudy: string;
  experienceLevel: CareerAdvisorExperienceLevel;

  interests: CareerAdvisorWorkPreference[];
  strengths: CareerAdvisorWorkPreference[];

  priorities: CareerAdvisorPriority[];
  preferredEnvironment: string;

  currentSkills: string;
  careerGoal: string;
}

export interface CareerAdvisorDirectionDefinition {
  id: CareerAdvisorDirection;
  title: LocalizedText;
  description: LocalizedText;
  relatedPathSlug?: string;
}

export interface CareerAdvisorDirectionResult {
  id: CareerAdvisorDirection;
  score: number;
  percentage: number;
  title: string;
  description: string;
  relatedPathSlug?: string;
}

export interface CareerAdvisorResult {
  directions: CareerAdvisorDirectionResult[];
  strengths: string[];
  developmentPriorities: string[];
  nextSteps: string[];
  summary: string;
}