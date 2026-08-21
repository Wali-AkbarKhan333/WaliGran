import type {
    Solution,
    SolutionCategory,
  } from "@/types/solution";
  
  export interface SolutionQuery {
    featuredOnly?: boolean;
    category?: SolutionCategory;
    careerPathId?: string;
    industryId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface SolutionRepository {
    getAll(
      query?: SolutionQuery
    ): Promise<readonly Solution[]>;
  
    getById(
      id: string
    ): Promise<Solution | null>;
  
    getBySlug(
      slug: string
    ): Promise<Solution | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly Solution[]>;
  
    getByCareerPath(
      careerPathId: string,
      limit?: number
    ): Promise<readonly Solution[]>;
  }