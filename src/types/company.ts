import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type CompanyCategory =
    | "energy"
    | "technology"
    | "telecommunications"
    | "industrial"
    | "financial-services"
    | "consulting"
    | "healthcare"
    | "government-related";
  
  export type CompanyOwnership =
    | "public"
    | "private"
    | "government"
    | "government-related";
  
  export interface CompanyCareerArea {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface CompanyHiringConsideration {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface Company extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    name: LocalizedText;
    shortName: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    category: CompanyCategory;
    categoryLabel: LocalizedText;
  
    ownership: CompanyOwnership;
    ownershipLabel: LocalizedText;
  
    headquartersCityId: string;
    foundedYear?: number;
    website?: string;
  
    careerAreas: readonly CompanyCareerArea[];
    hiringConsiderations: readonly CompanyHiringConsideration[];
  
    commonSkills: LocalizedStringList;
    workEnvironments: LocalizedStringList;
    candidateProfiles: LocalizedStringList;
  
    industryIds: readonly string[];
    cityIds: readonly string[];
    universityIds: readonly string[];
    careerPathIds: readonly string[];
    solutionIds: readonly string[];
    resourceIds: readonly string[];
    relatedCompanyIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }