import { careerPaths } from "@/content/career-paths/career-paths";
import type {
  CareerPathQuery,
  CareerPathRepository,
} from "@/data/repositories/career-path-repository";
import type { CareerPath } from "@/types/career-path";

class StaticCareerPathRepository
  implements CareerPathRepository
{
  async getAll(
    query: CareerPathQuery = {}
  ): Promise<readonly CareerPath[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results = careerPaths.filter(
      (careerPath) =>
        careerPath.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (careerPath) => careerPath.featured
      );
    }

    if (query.careerFamilyId) {
      results = results.filter(
        (careerPath) =>
          careerPath.careerFamily.id ===
          query.careerFamilyId
      );
    }

    if (query.occupationGroupId) {
      results = results.filter(
        (careerPath) =>
          careerPath.occupationGroup.id ===
          query.occupationGroupId
      );
    }

    if (normalizedSearch) {
      results = results.filter((careerPath) => {
        const searchableValues = [
          careerPath.title.en,
          careerPath.title.ar,
          careerPath.summary.en,
          careerPath.summary.ar,
          careerPath.careerFamily.name.en,
          careerPath.careerFamily.name.ar,
          careerPath.occupationGroup.name.en,
          careerPath.occupationGroup.name.ar,
        ];

        return searchableValues.some((value) =>
          value.toLowerCase().includes(normalizedSearch)
        );
      });
    }

    results = [...results].sort(
      (first, second) =>
        first.displayOrder - second.displayOrder
    );

    if (query.limit !== undefined) {
      return results.slice(0, query.limit);
    }

    return results;
  }

  async getById(
    id: string
  ): Promise<CareerPath | null> {
    return (
      careerPaths.find(
        (careerPath) =>
          careerPath.id === id &&
          careerPath.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<CareerPath | null> {
    return (
      careerPaths.find(
        (careerPath) =>
          careerPath.slug === slug &&
          careerPath.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly CareerPath[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getRelated(
    careerPathId: string,
    limit = 3
  ): Promise<readonly CareerPath[]> {
    const careerPath =
      await this.getById(careerPathId);

    if (!careerPath) {
      return [];
    }

    const related = careerPath.relatedCareerPathIds
      .map((relatedId) =>
        careerPaths.find(
          (item) =>
            item.id === relatedId &&
            item.status === "published"
        )
      )
      .filter(
        (
          item
        ): item is CareerPath => item !== undefined
      );

    return related.slice(0, limit);
  }
}

export const careerPathRepository =
  new StaticCareerPathRepository();