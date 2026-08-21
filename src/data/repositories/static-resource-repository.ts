import { resources } from "@/content/resources/resources";
import type {
  ResourceQuery,
  ResourceRepository,
} from "@/data/repositories/resource-repository";
import type { Resource } from "@/types/resource";

class StaticResourceRepository
  implements ResourceRepository
{
  async getAll(
    query: ResourceQuery = {}
  ): Promise<readonly Resource[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: Resource[] = resources.filter(
      (resource) =>
        resource.status === "published"
    );

    if (query.featuredOnly) {
      results = results.filter(
        (resource) => resource.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (resource) =>
          resource.category === query.category
      );
    }

    if (query.format) {
      results = results.filter(
        (resource) =>
          resource.format === query.format
      );
    }

    if (query.careerPathId) {
      const careerPathId = query.careerPathId;

      results = results.filter((resource) =>
        resource.careerPathIds.includes(
          careerPathId
        )
      );
    }

    if (query.solutionId) {
      const solutionId = query.solutionId;

      results = results.filter((resource) =>
        resource.solutionIds.includes(
          solutionId
        )
      );
    }

    if (query.industryId) {
      const industryId = query.industryId;

      results = results.filter((resource) =>
        resource.industryIds.includes(
          industryId
        )
      );
    }

    if (normalizedSearch) {
      results = results.filter((resource) => {
        const searchableValues = [
          resource.title.en,
          resource.title.ar,
          resource.summary.en,
          resource.summary.ar,
          resource.introduction.en,
          resource.introduction.ar,
          resource.categoryLabel.en,
          resource.categoryLabel.ar,
          resource.formatLabel.en,
          resource.formatLabel.ar,
          ...resource.tags.en,
          ...resource.tags.ar,
          ...resource.keyTakeaways.en,
          ...resource.keyTakeaways.ar,
          ...resource.sections.flatMap(
            (section) => [
              section.heading.en,
              section.heading.ar,
              section.content.en,
              section.content.ar,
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
  ): Promise<Resource | null> {
    return (
      resources.find(
        (resource) =>
          resource.id === id &&
          resource.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<Resource | null> {
    return (
      resources.find(
        (resource) =>
          resource.slug === slug &&
          resource.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 3
  ): Promise<readonly Resource[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getRelated(
    resourceId: string,
    limit = 3
  ): Promise<readonly Resource[]> {
    const resource =
      await this.getById(resourceId);

    if (!resource) {
      return [];
    }

    const relatedResources =
      resource.relatedResourceIds
        .map((relatedId) =>
          resources.find(
            (item) =>
              item.id === relatedId &&
              item.status === "published"
          )
        )
        .filter(
          (
            item
          ): item is Resource =>
            item !== undefined
        );

    return relatedResources.slice(0, limit);
  }

  async getByCareerPath(
    careerPathId: string,
    limit?: number
  ): Promise<readonly Resource[]> {
    return this.getAll({
      careerPathId,
      limit,
    });
  }

  async getBySolution(
    solutionId: string,
    limit?: number
  ): Promise<readonly Resource[]> {
    return this.getAll({
      solutionId,
      limit,
    });
  }
}

export const resourceRepository =
  new StaticResourceRepository();