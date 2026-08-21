import { universities } from "@/content/universities/universities";
import type {
  UniversityQuery,
  UniversityRepository,
} from "@/data/repositories/university-repository";
import type { University } from "@/types/university";

class StaticUniversityRepository
  implements UniversityRepository
{
  async getAll(
    query: UniversityQuery = {}
  ): Promise<readonly University[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: University[] =
      universities.filter(
        (university) =>
          university.status === "published"
      );

    if (query.featuredOnly) {
      results = results.filter(
        (university) => university.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (university) =>
          university.category === query.category
      );
    }

    if (query.ownership) {
      results = results.filter(
        (university) =>
          university.ownership === query.ownership
      );
    }

    if (query.cityId) {
      const cityId = query.cityId;

      results = results.filter(
        (university) =>
          university.cityId === cityId ||
          university.cityIds.includes(cityId)
      );
    }

    if (query.industryId) {
      const industryId = query.industryId;

      results = results.filter((university) =>
        university.industryIds.includes(
          industryId
        )
      );
    }

    if (query.companyId) {
      const companyId = query.companyId;

      results = results.filter((university) =>
        university.companyIds.includes(
          companyId
        )
      );
    }

    if (query.careerPathId) {
      const careerPathId = query.careerPathId;

      results = results.filter((university) =>
        university.careerPathIds.includes(
          careerPathId
        )
      );
    }

    if (normalizedSearch) {
      results = results.filter(
        (university) => {
          const searchableValues = [
            university.name.en,
            university.name.ar,
            university.shortName.en,
            university.shortName.ar,
            university.summary.en,
            university.summary.ar,
            university.description.en,
            university.description.ar,
            university.categoryLabel.en,
            university.categoryLabel.ar,
            university.ownershipLabel.en,
            university.ownershipLabel.ar,

            ...university.developedSkills.en,
            ...university.developedSkills.ar,

            ...university.graduateOpportunities.en,
            ...university.graduateOpportunities.ar,

            ...university.studentEnvironments.en,
            ...university.studentEnvironments.ar,

            ...university.programAreas.flatMap(
              (area) => [
                area.title.en,
                area.title.ar,
                area.description.en,
                area.description.ar,
              ]
            ),

            ...university.careerConsiderations.flatMap(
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
        }
      );
    }

    results = [...results].sort(
      (first, second) =>
        first.displayOrder -
        second.displayOrder
    );

    if (query.limit !== undefined) {
      return results.slice(0, query.limit);
    }

    return results;
  }

  async getById(
    id: string
  ): Promise<University | null> {
    return (
      universities.find(
        (university) =>
          university.id === id &&
          university.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<University | null> {
    return (
      universities.find(
        (university) =>
          university.slug === slug &&
          university.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly University[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getByCity(
    cityId: string,
    limit?: number
  ): Promise<readonly University[]> {
    return this.getAll({
      cityId,
      limit,
    });
  }

  async getByIndustry(
    industryId: string,
    limit?: number
  ): Promise<readonly University[]> {
    return this.getAll({
      industryId,
      limit,
    });
  }

  async getRelated(
    universityId: string,
    limit = 3
  ): Promise<readonly University[]> {
    const university =
      await this.getById(universityId);

    if (!university) {
      return [];
    }

    const relatedUniversities =
      university.relatedUniversityIds
        .map((relatedId) =>
          universities.find(
            (item) =>
              item.id === relatedId &&
              item.status === "published"
          )
        )
        .filter(
          (
            item
          ): item is University =>
            item !== undefined
        );

    return relatedUniversities.slice(
      0,
      limit
    );
  }
}

export const universityRepository =
  new StaticUniversityRepository();