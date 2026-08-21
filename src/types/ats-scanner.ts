export type AtsScannerExperienceLevel =
  | "student"
  | "graduate"
  | "junior"
  | "mid-level"
  | "senior";

export interface AtsScannerAnswers {
  cvText: string;
  jobDescription: string;
  targetRole: string;
  experienceLevel: AtsScannerExperienceLevel;
}

export type AtsFindingSeverity =
  | "good"
  | "warning"
  | "critical";

export interface AtsScannerFinding {
  id: string;
  title: string;
  description: string;
  severity: AtsFindingSeverity;
}

export interface AtsScannerCategory {
  id: string;
  title: string;
  score: number;
  findings: AtsScannerFinding[];
}

export interface AtsKeywordResult {
  keyword: string;
  importance: number;
  cvCount: number;
  jobCount: number;
  matched: boolean;
}

export interface AtsScannerResult {
  overallScore: number;
  keywordMatchScore: number;
  formattingScore: number;
  evidenceScore: number;
  readabilityScore: number;

  cvWordCount: number;
  jobWordCount: number;

  matchedKeywords: AtsKeywordResult[];
  missingKeywords: AtsKeywordResult[];

  categories: AtsScannerCategory[];

  strengths: string[];
  improvements: string[];
  recommendations: string[];

  summary: string;
}