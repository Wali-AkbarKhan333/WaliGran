import type { CareerPath } from "@/types/career-path";

export interface CareerPathQuery {
  featuredOnly?: boolean;
  careerFamilyId?: string;
  occupationGroupId?: string;
  search?: string;
  limit?: number;
}

export interface CareerPathRepository {
  getAll(
    query?: CareerPathQuery
  ): Promise<readonly CareerPath[]>;

  getById(
    id: string
  ): Promise<CareerPath | null>;

  getBySlug(
    slug: string
  ): Promise<CareerPath | null>;

  getFeatured(
    limit?: number
  ): Promise<readonly CareerPath[]>;

  getRelated(
    careerPathId: string,
    limit?: number
  ): Promise<readonly CareerPath[]>;
}