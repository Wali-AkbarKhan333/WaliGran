import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type CareerToolCategory =
    | "career-discovery"
    | "application-support"
    | "cv-support"
    | "interview-support"
    | "skills-development";
  
  export type CareerToolInteraction =
    | "questionnaire"
    | "document-analysis"
    | "guided-generator"
    | "assessment"
    | "interactive-coaching";
  
  export type CareerToolAvailability =
    | "available"
    | "coming-soon"
    | "maintenance";
  
  export interface CareerToolInput {
    id: string;
    label: LocalizedText;
    description: LocalizedText;
    required: boolean;
  }
  
  export interface CareerToolOutput {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface CareerToolStep {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface CareerTool extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    name: LocalizedText;
    shortName: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    category: CareerToolCategory;
    categoryLabel: LocalizedText;
  
    interaction: CareerToolInteraction;
    interactionLabel: LocalizedText;
  
    availability: CareerToolAvailability;
    availabilityLabel: LocalizedText;
  
    inputs: readonly CareerToolInput[];
    outputs: readonly CareerToolOutput[];
    steps: readonly CareerToolStep[];
  
    benefits: LocalizedStringList;
    suitableFor: LocalizedStringList;
    privacyNotes: LocalizedStringList;
    limitations: LocalizedStringList;
  
    estimatedMinutes: number;
    requiresAccount: boolean;
    acceptsFileUpload: boolean;
  
    careerPathIds: readonly string[];
    industryIds: readonly string[];
    solutionIds: readonly string[];
    resourceIds: readonly string[];
    relatedToolIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }