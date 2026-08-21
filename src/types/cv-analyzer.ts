export type CvAnalyzerExperienceLevel =
  | "student"
  | "graduate"
  | "junior"
  | "mid-level"
  | "senior";

export interface CvAnalyzerAnswers {
  cvText: string;
  targetRole: string;
  jobDescription: string;
  experienceLevel: CvAnalyzerExperienceLevel;
}

export type CvAnalyzerSeverity =
  | "good"
  | "warning"
  | "critical";

export interface CvAnalyzerFinding {
  id: string;
  title: string;
  description: string;
  severity: CvAnalyzerSeverity;
}

export interface CvAnalyzerSectionResult {
  id: string;
  title: string;
  score: number;
  findings: CvAnalyzerFinding[];
}

export interface CvAnalyzerResult {
  overallScore: number;
  wordCount: number;

  detectedSections: string[];
  missingSections: string[];

  sectionResults: CvAnalyzerSectionResult[];

  strengths: string[];
  improvements: string[];
  recommendedActions: string[];

  matchedKeywords: string[];
  missingKeywords: string[];

  summary: string;
}