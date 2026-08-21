import { solutions } from "@/content/solutions/solutions";
import type {
  SolutionQuery,
  SolutionRepository,
} from "@/data/repositories/solution-repository";
import type { Solution } from "@/types/solution";

class StaticSolutionRepository
  implements SolutionRepository
{
  async getAll(
    query: SolutionQuery = {}
  ): Promise<readonly Solution[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: Solution[] = solutions.filter(
      (solution) =>
        solution.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (solution) => solution.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (solution) =>
          solution.category === query.category
      );
    }

    if (query.careerPathId) {
      results = results.filter((solution) =>
        solution.careerPathIds.includes(
          query.careerPathId as string
        )
      );
    }

    if (query.industryId) {
      results = results.filter((solution) =>
        solution.industryIds.includes(
          query.industryId as string
        )
      );
    }

    if (normalizedSearch) {
      results = results.filter((solution) => {
        const searchableValues = [
          solution.title.en,
          solution.title.ar,
          solution.shortTitle.en,
          solution.shortTitle.ar,
          solution.summary.en,
          solution.summary.ar,
          solution.description.en,
          solution.description.ar,
          solution.categoryLabel.en,
          solution.categoryLabel.ar,
          ...solution.audience.en,
          ...solution.audience.ar,
          ...solution.outcomes.en,
          ...solution.outcomes.ar,
        ];

        return searchableValues.some((value) =>
          value
            .toLowerCase()
            .includes(normalizedSearch)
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
  ): Promise<Solution | null> {
    return (
      solutions.find(
        (solution) =>
          solution.id === id &&
          solution.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<Solution | null> {
    return (
      solutions.find(
        (solution) =>
          solution.slug === slug &&
          solution.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly Solution[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getByCareerPath(
    careerPathId: string,
    limit?: number
  ): Promise<readonly Solution[]> {
    return this.getAll({
      careerPathId,
      limit,
    });
  }
}

export const solutionRepository =
  new StaticSolutionRepository();