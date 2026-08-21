export type InterviewCoachExperienceLevel =
  | "student"
  | "graduate"
  | "junior"
  | "mid-level"
  | "senior";

export type InterviewCoachQuestionType =
  | "behavioral"
  | "technical"
  | "situational"
  | "motivation";

export interface InterviewCoachSetupAnswers {
  targetRole: string;
  industry: string;
  experienceLevel: InterviewCoachExperienceLevel;

  focusAreas: InterviewCoachQuestionType[];

  jobDescription: string;
  backgroundSummary: string;

  questionCount: number;
}

export interface InterviewCoachQuestion {
  id: string;
  type: InterviewCoachQuestionType;
  question: string;
  purpose: string;
  guidance: string[];
}

export interface InterviewCoachEvaluation {
  overallScore: number;

  relevanceScore: number;
  structureScore: number;
  evidenceScore: number;
  clarityScore: number;
  lengthScore: number;

  strengths: string[];
  improvements: string[];
  recommendedStructure: string[];
  improvedAnswerGuidance: string;

  wordCount: number;
  summary: string;
}

export interface InterviewCoachAnswerRecord {
  question: InterviewCoachQuestion;
  answer: string;
  evaluation: InterviewCoachEvaluation;
}

export interface InterviewCoachSessionResult {
  averageScore: number;
  strongestArea: string;
  developmentPriority: string;

  completedAnswers: InterviewCoachAnswerRecord[];

  strengths: string[];
  improvements: string[];
  nextSteps: string[];
}