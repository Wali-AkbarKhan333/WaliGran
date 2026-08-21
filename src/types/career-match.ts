import type { LocalizedText } from "@/types/common";

export type CareerMatchDirection =
  | "software-engineering"
  | "data-analytics"
  | "cybersecurity"
  | "project-management"
  | "business-analysis"
  | "digital-marketing";

export type CareerMatchPreference =
  | "build-technology"
  | "analyze-information"
  | "protect-systems"
  | "organize-delivery"
  | "improve-business"
  | "communicate-creatively";

export type CareerMatchSkill =
  | "programming"
  | "data-analysis"
  | "security-awareness"
  | "planning"
  | "business-thinking"
  | "communication";

export type CareerMatchEnvironment =
  | "independent-focus"
  | "team-collaboration"
  | "structured-process"
  | "fast-changing"
  | "client-facing"
  | "research-oriented";

export interface CareerMatchAnswers {
  interests: CareerMatchPreference[];
  skills: CareerMatchSkill[];
  environments: CareerMatchEnvironment[];

  strongestAchievement: string;
  preferredTasks: string;
  careerConcern: string;
}

export interface CareerMatchDirectionDefinition {
  id: CareerMatchDirection;
  title: LocalizedText;
  description: LocalizedText;
  relatedPathSlug?: string;
}

export interface CareerMatchDirectionResult {
  id: CareerMatchDirection;
  score: number;
  percentage: number;

  title: string;
  description: string;
  explanation: string;

  relatedPathSlug?: string;
}

export interface CareerMatchResult {
  matches: CareerMatchDirectionResult[];
  profileSummary: string;
  commonStrengths: string[];
  explorationRecommendations: string[];
  cautions: string[];
}