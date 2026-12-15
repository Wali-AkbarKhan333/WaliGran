import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type IndustryCategory =
    | "technology"
    | "energy"
    | "finance"
    | "healthcare"
    | "construction"
    | "government"
    | "telecommunications"
    | "education"
    | "tourism";
  
  export interface IndustryCareerArea {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface IndustryTrend {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface Industry extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    title: LocalizedText;
    shortTitle: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    category: IndustryCategory;
    categoryLabel: LocalizedText;
  
    careerAreas: readonly IndustryCareerArea[];
    trends: readonly IndustryTrend[];
  
    commonSkills: LocalizedStringList;
    workEnvironments: LocalizedStringList;
  
    careerPathIds: readonly string[];
    companyIds: readonly string[];
    universityIds: readonly string[];
    cityIds: readonly string[];
    solutionIds: readonly string[];
    resourceIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }