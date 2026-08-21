import type { LocalizedText } from "@/types/common";

export type SkillsGapTargetRole =
  | "software-engineer"
  | "data-analyst"
  | "cybersecurity-specialist"
  | "project-coordinator"
  | "business-analyst"
  | "digital-marketing-specialist";

export type SkillsGapSkill =
  | "programming"
  | "web-development"
  | "databases"
  | "data-analysis"
  | "statistics"
  | "data-visualization"
  | "networking"
  | "cybersecurity"
  | "risk-management"
  | "project-planning"
  | "requirements-analysis"
  | "business-processes"
  | "digital-marketing"
  | "content-creation"
  | "communication"
  | "english"
  | "teamwork"
  | "problem-solving";

export type SkillsGapEvidenceLevel =
  | "none"
  | "basic"
  | "academic"
  | "project"
  | "professional";

export type SkillsGapTimeline =
  | "four-weeks"
  | "eight-weeks"
  | "twelve-weeks"
  | "six-months";

export interface SkillsGapSkillRating {
  skill: SkillsGapSkill;
  level: SkillsGapEvidenceLevel;
}

export interface SkillsGapAnswers {
  targetRole: SkillsGapTargetRole;
  currentSkills: SkillsGapSkillRating[];

  additionalSkills: string;
  strongestProject: string;
  currentExperience: string;

  weeklyHours: number;
  timeline: SkillsGapTimeline;
  developmentGoal: string;
}

export interface SkillsGapRoleDefinition {
  id: SkillsGapTargetRole;
  title: LocalizedText;
  description: LocalizedText;

  requiredSkills: readonly {
    skill: SkillsGapSkill;
    weight: number;
  }[];

  relatedPathSlug?: string;
}

export interface SkillsGapSkillResult {
  skill: SkillsGapSkill;
  title: string;

  requiredWeight: number;
  currentScore: number;
  gapScore: number;

  status:
    | "strength"
    | "developing"
    | "priority-gap";
}

export interface SkillsGapPlanItem {
  weekRange: string;
  title: string;
  activities: string[];
  outcome: string;
}

export interface SkillsGapResult {
  targetRoleTitle: string;
  targetRoleDescription: string;
  relatedPathSlug?: string;

  readinessPercentage: number;

  strengths: SkillsGapSkillResult[];
  developingSkills: SkillsGapSkillResult[];
  priorityGaps: SkillsGapSkillResult[];

  recommendations: string[];
  developmentPlan: SkillsGapPlanItem[];
  cautions: string[];

  summary: string;
}