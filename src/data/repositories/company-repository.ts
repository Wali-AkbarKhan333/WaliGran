import type {
    Company,
    CompanyCategory,
    CompanyOwnership,
  } from "@/types/company";
  
  export interface CompanyQuery {
    featuredOnly?: boolean;
    category?: CompanyCategory;
    ownership?: CompanyOwnership;
    industryId?: string;
    cityId?: string;
    universityId?: string;
    careerPathId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface CompanyRepository {
    getAll(
      query?: CompanyQuery
    ): Promise<readonly Company[]>;
  
    getById(
      id: string
    ): Promise<Company | null>;
  
    getBySlug(
      slug: string
    ): Promise<Company | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly Company[]>;
  
    getByIndustry(
      industryId: string,
      limit?: number
    ): Promise<readonly Company[]>;
  
    getByCity(
      cityId: string,
      limit?: number
    ): Promise<readonly Company[]>;
  
    getRelated(
      companyId: string,
      limit?: number
    ): Promise<readonly Company[]>;
  }