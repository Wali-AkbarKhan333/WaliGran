import { companies } from "@/content/companies/companies";
import type {
  CompanyQuery,
  CompanyRepository,
} from "@/data/repositories/company-repository";
import type { Company } from "@/types/company";

class StaticCompanyRepository
  implements CompanyRepository
{
  async getAll(
    query: CompanyQuery = {}
  ): Promise<readonly Company[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: Company[] = companies.filter(
      (company) =>
        company.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (company) => company.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (company) =>
          company.category === query.category
      );
    }

    if (query.ownership) {
      results = results.filter(
        (company) =>
          company.ownership === query.ownership
      );
    }

    if (query.industryId) {
      const industryId = query.industryId;

      results = results.filter((company) =>
        company.industryIds.includes(industryId)
      );
    }

    if (query.cityId) {
      const cityId = query.cityId;

      results = results.filter((company) =>
        company.cityIds.includes(cityId)
      );
    }

    if (query.universityId) {
      const universityId = query.universityId;

      results = results.filter((company) =>
        company.universityIds.includes(
          universityId
        )
      );
    }

    if (query.careerPathId) {
      const careerPathId = query.careerPathId;

      results = results.filter((company) =>
        company.careerPathIds.includes(
          careerPathId
        )
      );
    }

    if (normalizedSearch) {
      results = results.filter((company) => {
        const searchableValues = [
          company.name.en,
          company.name.ar,
          company.shortName.en,
          company.shortName.ar,
          company.summary.en,
          company.summary.ar,
          company.description.en,
          company.description.ar,
          company.categoryLabel.en,
          company.categoryLabel.ar,
          company.ownershipLabel.en,
          company.ownershipLabel.ar,
          ...company.commonSkills.en,
          ...company.commonSkills.ar,
          ...company.workEnvironments.en,
          ...company.workEnvironments.ar,
          ...company.candidateProfiles.en,
          ...company.candidateProfiles.ar,
          ...company.careerAreas.flatMap(
            (area) => [
              area.title.en,
              area.title.ar,
              area.description.en,
              area.description.ar,
            ]
          ),
          ...company.hiringConsiderations.flatMap(
            (item) => [
              item.title.en,
              item.title.ar,
              item.description.en,
              item.description.ar,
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
  ): Promise<Company | null> {
    return (
      companies.find(
        (company) =>
          company.id === id &&
          company.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<Company | null> {
    return (
      companies.find(
        (company) =>
          company.slug === slug &&
          company.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly Company[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getByIndustry(
    industryId: string,
    limit?: number
  ): Promise<readonly Company[]> {
    return this.getAll({
      industryId,
      limit,
    });
  }

  async getByCity(
    cityId: string,
    limit?: number
  ): Promise<readonly Company[]> {
    return this.getAll({
      cityId,
      limit,
    });
  }

  async getRelated(
    companyId: string,
    limit = 3
  ): Promise<readonly Company[]> {
    const company = await this.getById(companyId);

    if (!company) {
      return [];
    }

    const relatedCompanies =
      company.relatedCompanyIds
        .map((relatedId) =>
          companies.find(
            (item) =>
              item.id === relatedId &&
              item.status === "published"
          )
        )
        .filter(
          (
            item
          ): item is Company =>
            item !== undefined
        );

    return relatedCompanies.slice(0, limit);
  }
}

export const companyRepository =
  new StaticCompanyRepository();