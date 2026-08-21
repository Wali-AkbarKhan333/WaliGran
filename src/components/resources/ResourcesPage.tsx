import {
    BookOpen,
    Search,
  } from "lucide-react";
  
  import { ResourceListingCard } from "@/components/resources/ResourceListingCard";
  import { Container } from "@/components/layout/Container";
  import { Badge } from "@/components/ui/Badge";
  import { Typography } from "@/components/ui/Typography";
  import {
    resourceRepository,
    type ResourceQuery,
  } from "@/data/repositories";
  import {
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Locale } from "@/types/common";
  import type {
    ResourceCategory,
    ResourceFormat,
  } from "@/types/resource";
  
  interface ResourcesPageTranslations {
    eyebrow: string;
    title: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    formatLabel: string;
    allFormats: string;
    submitLabel: string;
    resultsLabel: string;
    readingTimeLabel: string;
    viewLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    clearFiltersLabel: string;
  }
  
  interface ResourcesPageProps {
    locale: Locale;
    search?: string;
    category?: string;
    format?: string;
    translations: ResourcesPageTranslations;
  }
  
  const validCategories: readonly ResourceCategory[] = [
    "career-planning",
    "cv-and-applications",
    "interviews",
    "professional-branding",
    "skills-development",
    "job-search",
  ];
  
  const validFormats: readonly ResourceFormat[] = [
    "article",
    "guide",
    "checklist",
    "template",
  ];
  
  function isResourceCategory(
    value: string | undefined
  ): value is ResourceCategory {
    return validCategories.includes(
      value as ResourceCategory
    );
  }
  
  function isResourceFormat(
    value: string | undefined
  ): value is ResourceFormat {
    return validFormats.includes(
      value as ResourceFormat
    );
  }
  
  export async function ResourcesPage({
    locale,
    search,
    category,
    format,
    translations,
  }: Readonly<ResourcesPageProps>) {
    const allResources =
      await resourceRepository.getAll();
  
    const selectedCategory =
      isResourceCategory(category)
        ? category
        : undefined;
  
    const selectedFormat =
      isResourceFormat(format)
        ? format
        : undefined;
  
    const query: ResourceQuery = {
      search,
      category: selectedCategory,
      format: selectedFormat,
    };
  
    const filteredResources =
      await resourceRepository.getAll(query);
  
    const categories = Array.from(
      new Map(
        allResources.map((resource) => [
          resource.category,
          {
            value: resource.category,
            label: resource.categoryLabel,
          },
        ])
      ).values()
    );
  
    const formats = Array.from(
      new Map(
        allResources.map((resource) => [
          resource.format,
          {
            value: resource.format,
            label: resource.formatLabel,
          },
        ])
      ).values()
    );
  
    return (
      <main>
        <section
          className={cn(
            "border-b border-[var(--border-color)]",
            "bg-[var(--background-section)]",
            "py-16 sm:py-20 lg:py-24"
          )}
        >
          <Container size="wide">
            <div className="max-w-3xl">
              <Badge variant="primary">
                {translations.eyebrow}
              </Badge>
  
              <Typography
                as="h1"
                variant="heading1"
                className="mt-5 text-balance"
              >
                {translations.title}
              </Typography>
  
              <Typography
                variant="bodyLarge"
                tone="secondary"
                className="mt-5 text-pretty"
              >
                {translations.description}
              </Typography>
            </div>
          </Container>
        </section>
  
        <section
          aria-labelledby="resource-results-title"
          className="py-14 sm:py-16 lg:py-20"
        >
          <Container size="wide">
            <form
              method="get"
              className={cn(
                "grid gap-4",
                "rounded-[var(--radius-xl)]",
                "border border-[var(--border-color)]",
                "bg-[var(--background-card)]",
                "p-5 shadow-[var(--shadow-sm)]",
                "sm:p-6",
                "xl:grid-cols-[minmax(0,1fr)_240px_220px_auto]",
                "xl:items-end"
              )}
            >
              <div>
                <label
                  htmlFor="resource-search"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.searchLabel}
                </label>
  
                <div className="relative mt-2">
                  <Search
                    aria-hidden="true"
                    focusable="false"
                    className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
                  />
  
                  <input
                    id="resource-search"
                    name="search"
                    type="search"
                    defaultValue={search}
                    placeholder={
                      translations.searchPlaceholder
                    }
                    className={cn(
                      "min-h-11 w-full",
                      "rounded-[var(--radius-md)]",
                      "border border-[var(--border-color)]",
                      "bg-white py-2 ps-10 pe-3",
                      "text-[var(--text-primary)]",
                      "placeholder:text-[var(--text-muted)]",
                      "focus:border-[var(--color-primary)]",
                      "focus:outline-none",
                      "focus:ring-2",
                      "focus:ring-[var(--color-primary-light)]"
                    )}
                  />
                </div>
              </div>
  
              <div>
                <label
                  htmlFor="resource-category"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.categoryLabel}
                </label>
  
                <select
                  id="resource-category"
                  name="category"
                  defaultValue={
                    selectedCategory ?? "all"
                  }
                  className={cn(
                    "mt-2 min-h-11 w-full",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--border-color)]",
                    "bg-white px-3 py-2",
                    "text-[var(--text-primary)]",
                    "focus:border-[var(--color-primary)]",
                    "focus:outline-none",
                    "focus:ring-2",
                    "focus:ring-[var(--color-primary-light)]"
                  )}
                >
                  <option value="all">
                    {translations.allCategories}
                  </option>
  
                  {categories.map((item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {getLocalizedText(
                        item.label,
                        locale
                      )}
                    </option>
                  ))}
                </select>
              </div>
  
              <div>
                <label
                  htmlFor="resource-format"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.formatLabel}
                </label>
  
                <select
                  id="resource-format"
                  name="format"
                  defaultValue={
                    selectedFormat ?? "all"
                  }
                  className={cn(
                    "mt-2 min-h-11 w-full",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--border-color)]",
                    "bg-white px-3 py-2",
                    "text-[var(--text-primary)]",
                    "focus:border-[var(--color-primary)]",
                    "focus:outline-none",
                    "focus:ring-2",
                    "focus:ring-[var(--color-primary-light)]"
                  )}
                >
                  <option value="all">
                    {translations.allFormats}
                  </option>
  
                  {formats.map((item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {getLocalizedText(
                        item.label,
                        locale
                      )}
                    </option>
                  ))}
                </select>
              </div>
  
              <button
                type="submit"
                className={cn(
                  "inline-flex min-h-11 items-center justify-center",
                  "rounded-[var(--radius-md)]",
                  "border border-[var(--color-primary)]",
                  "bg-[var(--color-primary)] px-6",
                  "font-semibold text-white",
                  "transition-colors duration-200",
                  "motion-reduce:transition-none",
                  "hover:bg-[var(--color-primary-dark)]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[var(--color-primary)]",
                  "focus-visible:ring-offset-2"
                )}
              >
                {translations.submitLabel}
              </button>
            </form>
  
            <div className="mt-10 flex items-center justify-between gap-4">
              <Typography
                id="resource-results-title"
                as="h2"
                variant="heading3"
              >
                {translations.resultsLabel}
              </Typography>
  
              <Badge variant="outline">
                {filteredResources.length}
              </Badge>
            </div>
  
            {filteredResources.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredResources.map((resource) => (
                  <ResourceListingCard
                    key={resource.id}
                    resource={resource}
                    locale={locale}
                    readingTimeLabel={
                      translations.readingTimeLabel
                    }
                    viewLabel={
                      translations.viewLabel
                    }
                  />
                ))}
              </div>
            ) : (
              <div
                className={cn(
                  "mt-8 rounded-[var(--radius-xl)]",
                  "border border-dashed border-[var(--border-color)]",
                  "bg-[var(--background-section)]",
                  "px-6 py-16 text-center"
                )}
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <BookOpen
                    aria-hidden="true"
                    focusable="false"
                    className="h-7 w-7"
                  />
                </div>
  
                <Typography
                  as="h3"
                  variant="heading4"
                  className="mt-5"
                >
                  {translations.emptyTitle}
                </Typography>
  
                <Typography
                  tone="secondary"
                  className="mx-auto mt-3 max-w-xl"
                >
                  {translations.emptyDescription}
                </Typography>
  
                <a
                  href={`/${locale}/resources`}
                  className={cn(
                    "mt-6 inline-flex min-h-11",
                    "items-center justify-center",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--color-primary)]",
                    "bg-[var(--color-primary)] px-5",
                    "font-semibold text-white",
                    "transition-colors duration-200",
                    "hover:bg-[var(--color-primary-dark)]",
                    "focus-visible:outline-none",
                    "focus-visible:ring-2",
                    "focus-visible:ring-[var(--color-primary)]",
                    "focus-visible:ring-offset-2"
                  )}
                >
                  {translations.clearFiltersLabel}
                </a>
              </div>
            )}
          </Container>
        </section>
      </main>
    );
  }