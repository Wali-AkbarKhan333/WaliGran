import type {
    Industry,
    IndustryCategory,
  } from "@/types/industry";
  
  export interface IndustryQuery {
    featuredOnly?: boolean;
    category?: IndustryCategory;
    careerPathId?: string;
    companyId?: string;
    universityId?: string;
    cityId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface IndustryRepository {
    getAll(
      query?: IndustryQuery
    ): Promise<readonly Industry[]>;
  
    getById(
      id: string
    ): Promise<Industry | null>;
  
    getBySlug(
      slug: string
    ): Promise<Industry | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly Industry[]>;
  
    getByCareerPath(
      careerPathId: string,
      limit?: number
    ): Promise<readonly Industry[]>;
  
    getByCity(
      cityId: string,
      limit?: number
    ): Promise<readonly Industry[]>;
  }