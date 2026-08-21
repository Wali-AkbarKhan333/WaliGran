import type {
    City,
    CityRegion,
  } from "@/types/city";
  
  export interface CityQuery {
    featuredOnly?: boolean;
    region?: CityRegion;
    industryId?: string;
    careerPathId?: string;
    companyId?: string;
    universityId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface CityRepository {
    getAll(
      query?: CityQuery
    ): Promise<readonly City[]>;
  
    getById(
      id: string
    ): Promise<City | null>;
  
    getBySlug(
      slug: string
    ): Promise<City | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly City[]>;
  
    getByIndustry(
      industryId: string,
      limit?: number
    ): Promise<readonly City[]>;
  
    getByCareerPath(
      careerPathId: string,
      limit?: number
    ): Promise<readonly City[]>;
  }