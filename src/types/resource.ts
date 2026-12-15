import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type ResourceCategory =
    | "career-planning"
    | "cv-and-applications"
    | "interviews"
    | "professional-branding"
    | "skills-development"
    | "job-search";
  
  export type ResourceFormat =
    | "article"
    | "guide"
    | "checklist"
    | "template";
  
  export interface ResourceSection {
    id: string;
    heading: LocalizedText;
    content: LocalizedText;
  }
  
  export interface ResourceAuthor {
    id: string;
    name: LocalizedText;
    role: LocalizedText;
  }
  
  export interface Resource extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    title: LocalizedText;
    summary: LocalizedText;
    introduction: LocalizedText;
  
    category: ResourceCategory;
    categoryLabel: LocalizedText;
    format: ResourceFormat;
    formatLabel: LocalizedText;
  
    sections: readonly ResourceSection[];
  
    keyTakeaways: LocalizedStringList;
    tags: LocalizedStringList;
  
    author: ResourceAuthor;
  
    readingTimeMinutes: number;
  
    careerPathIds: readonly string[];
    solutionIds: readonly string[];
    industryIds: readonly string[];
    relatedResourceIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }