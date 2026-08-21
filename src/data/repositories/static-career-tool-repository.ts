import { careerTools } from "@/content/tools/career-tools";
import type {
  CareerToolQuery,
  CareerToolRepository,
} from "@/data/repositories/career-tool-repository";
import type {
  CareerTool,
  CareerToolCategory,
} from "@/types/career-tool";

class StaticCareerToolRepository
  implements CareerToolRepository
{
  async getAll(
    query: CareerToolQuery = {}
  ): Promise<readonly CareerTool[]> {
    const normalizedSearch =
      query.search?.trim().toLowerCase();

    let results: CareerTool[] =
      careerTools.filter(
        (tool) => tool.status === "published"
      );

    if (query.featuredOnly) {
      results = results.filter(
        (tool) => tool.featured
      );
    }

    if (query.category) {
      results = results.filter(
        (tool) =>
          tool.category === query.category
      );
    }

    if (query.interaction) {
      results = results.filter(
        (tool) =>
          tool.interaction === query.interaction
      );
    }

    if (query.availability) {
      results = results.filter(
        (tool) =>
          tool.availability ===
          query.availability
      );
    }

    if (
      query.acceptsFileUpload !== undefined
    ) {
      results = results.filter(
        (tool) =>
          tool.acceptsFileUpload ===
          query.acceptsFileUpload
      );
    }

    if (query.careerPathId) {
      const careerPathId =
        query.careerPathId;

      results = results.filter((tool) =>
        tool.careerPathIds.includes(
          careerPathId
        )
      );
    }

    if (query.industryId) {
      const industryId = query.industryId;

      results = results.filter((tool) =>
        tool.industryIds.includes(
          industryId
        )
      );
    }

    if (query.solutionId) {
      const solutionId = query.solutionId;

      results = results.filter((tool) =>
        tool.solutionIds.includes(
          solutionId
        )
      );
    }

    if (normalizedSearch) {
      results = results.filter((tool) => {
        const searchableValues = [
          tool.name.en,
          tool.name.ar,
          tool.shortName.en,
          tool.shortName.ar,
          tool.summary.en,
          tool.summary.ar,
          tool.description.en,
          tool.description.ar,
          tool.categoryLabel.en,
          tool.categoryLabel.ar,
          tool.interactionLabel.en,
          tool.interactionLabel.ar,
          tool.availabilityLabel.en,
          tool.availabilityLabel.ar,

          ...tool.benefits.en,
          ...tool.benefits.ar,

          ...tool.suitableFor.en,
          ...tool.suitableFor.ar,

          ...tool.inputs.flatMap(
            (input) => [
              input.label.en,
              input.label.ar,
              input.description.en,
              input.description.ar,
            ]
          ),

          ...tool.outputs.flatMap(
            (output) => [
              output.title.en,
              output.title.ar,
              output.description.en,
              output.description.ar,
            ]
          ),

          ...tool.steps.flatMap(
            (step) => [
              step.title.en,
              step.title.ar,
              step.description.en,
              step.description.ar,
            ]
          ),
        ];

        return searchableValues.some(
          (value) =>
            value
              .toLowerCase()
              .includes(normalizedSearch)
        );
      });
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
  ): Promise<CareerTool | null> {
    return (
      careerTools.find(
        (tool) =>
          tool.id === id &&
          tool.status === "published"
      ) ?? null
    );
  }

  async getBySlug(
    slug: string
  ): Promise<CareerTool | null> {
    return (
      careerTools.find(
        (tool) =>
          tool.slug === slug &&
          tool.status === "published"
      ) ?? null
    );
  }

  async getFeatured(
    limit = 4
  ): Promise<readonly CareerTool[]> {
    return this.getAll({
      featuredOnly: true,
      limit,
    });
  }

  async getRelated(
    toolId: string,
    limit = 3
  ): Promise<readonly CareerTool[]> {
    const tool = await this.getById(toolId);

    if (!tool) {
      return [];
    }

    const relatedTools =
      tool.relatedToolIds
        .map((relatedId) =>
          careerTools.find(
            (item) =>
              item.id === relatedId &&
              item.status === "published"
          )
        )
        .filter(
          (
            item
          ): item is CareerTool =>
            item !== undefined
        );

    return relatedTools.slice(0, limit);
  }

  async getByCategory(
    category: CareerToolCategory,
    limit?: number
  ): Promise<readonly CareerTool[]> {
    return this.getAll({
      category,
      limit,
    });
  }
}

export const careerToolRepository =
  new StaticCareerToolRepository();