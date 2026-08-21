import type {
    CareerTool,
    CareerToolAvailability,
    CareerToolCategory,
    CareerToolInteraction,
  } from "@/types/career-tool";
  
  export interface CareerToolQuery {
    featuredOnly?: boolean;
    category?: CareerToolCategory;
    interaction?: CareerToolInteraction;
    availability?: CareerToolAvailability;
    acceptsFileUpload?: boolean;
    careerPathId?: string;
    industryId?: string;
    solutionId?: string;
    search?: string;
    limit?: number;
  }
  
  export interface CareerToolRepository {
    getAll(
      query?: CareerToolQuery
    ): Promise<readonly CareerTool[]>;
  
    getById(
      id: string
    ): Promise<CareerTool | null>;
  
    getBySlug(
      slug: string
    ): Promise<CareerTool | null>;
  
    getFeatured(
      limit?: number
    ): Promise<readonly CareerTool[]>;
  
    getRelated(
      toolId: string,
      limit?: number
    ): Promise<readonly CareerTool[]>;
  
    getByCategory(
      category: CareerToolCategory,
      limit?: number
    ): Promise<readonly CareerTool[]>;
  }