import type {
    University,
    UniversityCategory,
    UniversityOwnership,
  } from "@/types/university";
  
  export interface UniversityQuery {
    featuredOnly?: boolean;
    category?: UniversityCategory;
    ownership?: UniversityOwnership;
    cityId?: string;
    industryId?: string;
    companyId?: string;
    careerPathId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface UniversityRepository {
    getAll(
      query?: UniversityQuery
    ): Promise<readonly University[]>;
  
    getById(
      id: string
    ): Promise<University | null>;
  
    getBySlug(
      slug: string
    ): Promise<University | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly University[]>;
  
    getByCity(
      cityId: string,
      limit?: number
    ): Promise<readonly University[]>;
  
    getByIndustry(
      industryId: string,
      limit?: number
    ): Promise<readonly University[]>;
  
    getRelated(
      universityId: string,
      limit?: number
    ): Promise<readonly University[]>;
  }