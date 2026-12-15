import type {
    GuideContent,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export type CityRegion =
    | "riyadh-region"
    | "makkah-region"
    | "eastern-province"
    | "madinah-region"
    | "asir-region"
    | "tabuk-region";
  
  export interface CityCareerArea {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface CityConsideration {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  
  export interface City extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    title: LocalizedText;
    shortTitle: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    region: CityRegion;
    regionLabel: LocalizedText;
  
    careerAreas: readonly CityCareerArea[];
    considerations: readonly CityConsideration[];
  
    commonSkills: LocalizedStringList;
    workEnvironments: LocalizedStringList;
  
    industryIds: readonly string[];
    careerPathIds: readonly string[];
    companyIds: readonly string[];
    universityIds: readonly string[];
    solutionIds: readonly string[];
    resourceIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }