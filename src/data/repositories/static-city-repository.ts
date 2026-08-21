import { cities } from "@/content/cities/cities";
import type {
  CityQuery,
  CityRepository,
} from "@/data/repositories/city-repository";
import type { City } from "@/types/city";

class StaticCityRepository
  implements CityRepository
{
  async getAll(
    query: CityQuery = {}
  ): Promise<readonly City[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: City[] = cities.filter(
      (city) => city.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (city) => city.featured
      );
    }

    if (query.region) {
      results = results.filter(
        (city) => city.region === query.region
      );
    }

    if (query.industryId) {
      const industryId = query.industryId;

      results = results.filter((city) =>
        city.industryIds.includes(industryId)
      );
    }

    if (query.careerPathId) {
      const careerPathId = query.careerPathId;

      results = results.filter((city) =>
        city.careerPathIds.includes(careerPathId)
      );
    }

    if (query.companyId) {
      const companyId = query.companyId;

      results = results.filter((city) =>
        city.companyIds.includes(companyId)
      );
    }

    if (query.universityId) {
      const universityId = query.universityId;

      results = results.filter((city) =>
        city.universityIds.includes(universityId)
      );
    }

    if (normalizedSearch) {
      results = results.filter((city) => {
        const searchableValues = [
          city.title.en,
          city.title.ar,
          city.shortTitle.en,
          city.shortTitle.ar,
          city.summary.en,
          city.summary.ar,
          city.description.en,
          city.description.ar,
          city.regionLabel.en,
          city.regionLabel.ar,
          ...city.commonSkills.en,
          ...city.commonSkills.ar,
          ...city.workEnvironments.en,
          ...city.workEnvironments.ar,
          ...city.careerAreas.flatMap((area) => [
            area.title.en,
            area.title.ar,
            area.description.en,
            area.description.ar,
          ]),
          ...city.considerations.flatMap(
            (consideration) => [
              consideration.title.en,
              consideration.title.ar,
              consideration.description.en,
              consideration.description.ar,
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
  ): Promise<City | null> {
    return (
      cities.find(
        (city) =>
          city.id === id &&
          city.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<City | null> {
    return (
      cities.find(
        (city) =>
          city.slug === slug &&
          city.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly City[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getByIndustry(
    industryId: string,
    limit?: number
  ): Promise<readonly City[]> {
    return this.getAll({
      industryId,
      limit,
    });
  }

  async getByCareerPath(
    careerPathId: string,
    limit?: number
  ): Promise<readonly City[]> {
    return this.getAll({
      careerPathId,
      limit,
    });
  }
}

export const cityRepository =
  new StaticCityRepository();