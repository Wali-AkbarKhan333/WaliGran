import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type SolutionCategory =
    | "career-strategy"
    | "professional-branding"
    | "job-search"
    | "interview-preparation"
    | "academic-support";
  
  export interface SolutionFeature {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface SolutionProcessStep {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface SolutionDeliverable {
    id: string;
    title: LocalizedText;
    description?: LocalizedText;
  }
  
  export interface Solution extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    title: LocalizedText;
    shortTitle: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    category: SolutionCategory;
    categoryLabel: LocalizedText;
  
    audience: LocalizedStringList;
    outcomes: LocalizedStringList;
  
    features: readonly SolutionFeature[];
    process: readonly SolutionProcessStep[];
    deliverables: readonly SolutionDeliverable[];
  
    careerPathIds: readonly string[];
    industryIds: readonly string[];
    resourceIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }