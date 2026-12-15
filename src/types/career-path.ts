import type {
    GuideContent,
    EntityReference,
    LocalizedStringList,
    LocalizedText,
    PublicationStatus,
    SeoFields,
  } from "@/types/common";
  
  export interface CareerProgressionStep {
    id: string;
    title: LocalizedText;
    description?: LocalizedText;
  }
  
  export interface CareerSkill {
    id: string;
    name: LocalizedText;
    type: "technical" | "professional";
  }
  
  export interface CareerQualification {
    id: string;
    name: LocalizedText;
    description?: LocalizedText;
    required: boolean;
  }
  
  export interface CareerCertification {
    id: string;
    name: LocalizedText;
    provider?: LocalizedText;
    description?: LocalizedText;
  }
  
  export interface CareerPath extends GuideContent {
    id: string;
    slug: string;
    status: PublicationStatus;
  
    title: LocalizedText;
    summary: LocalizedText;
    description: LocalizedText;
  
    careerFamily: EntityReference;
    occupationGroup: EntityReference;
  
    responsibilities: LocalizedStringList;
    workEnvironments: LocalizedStringList;
  
    skills: readonly CareerSkill[];
    qualifications: readonly CareerQualification[];
    certifications: readonly CareerCertification[];
    progression: readonly CareerProgressionStep[];
  
    industryIds: readonly string[];
    companyIds: readonly string[];
    universityIds: readonly string[];
    cityIds: readonly string[];
    resourceIds: readonly string[];
    solutionIds: readonly string[];
    relatedCareerPathIds: readonly string[];
  
    featured: boolean;
    displayOrder: number;
  
    seo: SeoFields;
  
    publishedAt: string;
    updatedAt: string;
    reviewedAt: string;
  }