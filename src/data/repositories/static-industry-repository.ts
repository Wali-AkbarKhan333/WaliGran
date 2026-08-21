import { industries } from "@/content/industries/industries";
import type {
  IndustryQuery,
  IndustryRepository,
} from "@/data/repositories/industry-repository";
import type { Industry } from "@/types/industry";

class StaticIndustryRepository
  implements IndustryRepository
{
  async getAll(
    query: IndustryQuery = {}
  ): Promise<readonly Industry[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: Industry[] = industries.filter(
      (industry) =>
        industry.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (industry) => industry.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (industry) =>
          industry.category === query.category
      );
    }

    if (query.careerPathId) {
      const careerPathId = query.careerPathId;

      results = results.filter((industry) =>
        industry.careerPathIds.includes(
          careerPathId
        )
      );
    }

    if (query.companyId) {
      const companyId = query.companyId;

      results = results.filter((industry) =>
        industry.companyIds.includes(companyId)
      );
    }

    if (query.universityId) {
      const universityId = query.universityId;

      results = results.filter((industry) =>
        industry.universityIds.includes(
          universityId
        )
      );
    }

    if (query.cityId) {
      const cityId = query.cityId;

      results = results.filter((industry) =>
        industry.cityIds.includes(cityId)
      );
    }

    if (normalizedSearch) {
      results = results.filter((industry) => {
        const searchableValues = [
          industry.title.en,
          industry.title.ar,
          industry.shortTitle.en,
          industry.shortTitle.ar,
          industry.summary.en,
          industry.summary.ar,
          industry.description.en,
          industry.description.ar,
          industry.categoryLabel.en,
          industry.categoryLabel.ar,
          ...industry.commonSkills.en,
          ...industry.commonSkills.ar,
          ...industry.workEnvironments.en,
          ...industry.workEnvironments.ar,
          ...industry.careerAreas.flatMap(
            (area) => [
              area.title.en,
              area.title.ar,
              area.description.en,
              area.description.ar,
            ]
          ),
          ...industry.trends.flatMap(
            (trend) => [
              trend.title.en,
              trend.title.ar,
              trend.description.en,
              trend.description.ar,
            ]
          ),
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
  ): Promise<Industry | null> {
    return (
      industries.find(
        (industry) =>
          industry.id === id &&
          industry.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<Industry | null> {
    return (
      industries.find(
        (industry) =>
          industry.slug === slug &&
          industry.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly Industry[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getByCareerPath(
    careerPathId: string,
    limit?: number
  ): Promise<readonly Industry[]> {
    return this.getAll({
      careerPathId,
      limit,
    });
  }

  async getByCity(
    cityId: string,
    limit?: number
  ): Promise<readonly Industry[]> {
    return this.getAll({
      cityId,
      limit,
    });
  }
}

export const industryRepository =
  new StaticIndustryRepository();