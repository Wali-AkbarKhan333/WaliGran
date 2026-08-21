export type CoverLetterTone =
  | "professional"
  | "confident"
  | "concise"
  | "enthusiastic";

export type CoverLetterExperienceLevel =
  | "student"
  | "graduate"
  | "junior"
  | "mid-level"
  | "senior";

export interface CoverLetterAnswers {
  applicantName: string;
  targetRole: string;
  companyName: string;

  experienceLevel: CoverLetterExperienceLevel;
  tone: CoverLetterTone;

  professionalSummary: string;
  keySkills: string;
  achievements: string;
  motivation: string;
  jobDescription: string;
}

export interface CoverLetterResult {
  subject: string;
  greeting: string;
  openingParagraph: string;
  experienceParagraph: string;
  motivationParagraph: string;
  closingParagraph: string;
  signOff: string;

  completeLetter: string;

  matchedKeywords: string[];
  missingKeywords: string[];

  recommendations: string[];
  wordCount: number;
}