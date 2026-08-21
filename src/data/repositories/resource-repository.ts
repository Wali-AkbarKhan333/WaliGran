import type {
    Resource,
    ResourceCategory,
    ResourceFormat,
  } from "@/types/resource";
  
  export interface ResourceQuery {
    featuredOnly?: boolean;
    category?: ResourceCategory;
    format?: ResourceFormat;
    careerPathId?: string;
    solutionId?: string;
    industryId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface ResourceRepository {
    getAll(
      query?: ResourceQuery
    ): Promise<readonly Resource[]>;
  
    getById(
      id: string
    ): Promise<Resource | null>;
  
    getBySlug(
      slug: string
    ): Promise<Resource | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly Resource[]>;
  
    getRelated(
      resourceId: string,
      limit?: number
    ): Promise<readonly Resource[]>;
  
    getByCareerPath(
      careerPathId: string,
      limit?: number
    ): Promise<readonly Resource[]>;
  
    getBySolution(
      solutionId: string,
      limit?: number
    ): Promise<readonly Resource[]>;
  }