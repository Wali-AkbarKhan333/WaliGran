import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type UniversityCategory =
  | "comprehensive"
  | "science-and-engineering"
  | "technology-focused"
  | "business-focused"
  | "health-focused"
  | "digital-learning";
  
  export type UniversityOwnership =
    | "public"
    | "private";
  
  export interface UniversityProgramArea {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface UniversityCareerConsideration {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface University extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    name: LocalizedText;
    shortName: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    category: UniversityCategory;
    categoryLabel: LocalizedText;
  
    ownership: UniversityOwnership;
    ownershipLabel: LocalizedText;
  
    cityId: string;
    foundedYear?: number;
    website?: string;
  
    programAreas: readonly UniversityProgramArea[];
  
    careerConsiderations:
      readonly UniversityCareerConsideration[];
  
    developedSkills: LocalizedStringList;
    graduateOpportunities: LocalizedStringList;
    studentEnvironments: LocalizedStringList;
  
    industryIds: readonly string[];
    companyIds: readonly string[];
    cityIds: readonly string[];
    careerPathIds: readonly string[];
    solutionIds: readonly string[];
    resourceIds: readonly string[];
    relatedUniversityIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }