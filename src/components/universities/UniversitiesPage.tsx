import {
    GraduationCap,
    Search,
  } from "lucide-react";
  
  import { UniversityListingCard } from "@/components/universities/UniversityListingCard";
  import { Container } from "@/components/layout/Container";
  import { Badge } from "@/components/ui/Badge";
  import { Typography } from "@/components/ui/Typography";
  import {
    type UniversityQuery,
    universityRepository,
  } from "@/data/repositories";
  import {
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Locale } from "@/types/common";
  import type {
    UniversityCategory,
    UniversityOwnership,
  } from "@/types/university";
  
  interface UniversitiesPageTranslations {
    eyebrow: string;
    title: string;
    description: string;
  
    searchLabel: string;
    searchPlaceholder: string;
  
    categoryLabel: string;
    allCategories: string;
  
    ownershipLabel: string;
    allOwnershipTypes: string;
  
    submitLabel: string;
    resultsLabel: string;
  
    programAreasLabel: string;
    skillsLabel: string;
    viewLabel: string;
  
    emptyTitle: string;
    emptyDescription: string;
    clearFiltersLabel: string;
  }
  
  interface UniversitiesPageProps {
    locale: Locale;
    search?: string;
    category?: string;
    ownership?: string;
    translations: UniversitiesPageTranslations;
  }
  
  const validCategories:
    readonly UniversityCategory[] = [
      "comprehensive",
      "science-and-engineering",
      "technology-focused",
      "business-focused",
      "health-focused",
    ];
  
  const validOwnershipTypes:
    readonly UniversityOwnership[] = [
      "public",
      "private",
    ];
  
  function isUniversityCategory(
    value: string | undefined
  ): value is UniversityCategory {
    return validCategories.includes(
      value as UniversityCategory
    );
  }
  
  function isUniversityOwnership(
    value: string | undefined
  ): value is UniversityOwnership {
    return validOwnershipTypes.includes(
      value as UniversityOwnership
    );
  }
  
  export async function UniversitiesPage({
    locale,
    search,
    category,
    ownership,
    translations,
  }: Readonly<UniversitiesPageProps>) {
    const allUniversities =
      await universityRepository.getAll();
  
    const selectedCategory =
      isUniversityCategory(category)
        ? category
        : undefined;
  
    const selectedOwnership =
      isUniversityOwnership(ownership)
        ? ownership
        : undefined;
  
    const query: UniversityQuery = {
      search,
      category: selectedCategory,
      ownership: selectedOwnership,
    };
  
    const filteredUniversities =
      await universityRepository.getAll(query);
  
    const categories = Array.from(
      new Map(
        allUniversities.map((university) => [
          university.category,
          {
            value: university.category,
            label: university.categoryLabel,
          },
        ])
      ).values()
    );
  
    const ownershipTypes = Array.from(
      new Map(
        allUniversities.map((university) => [
          university.ownership,
          {
            value: university.ownership,
            label: university.ownershipLabel,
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
          aria-labelledby="university-results-title"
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
                "xl:grid-cols-[minmax(0,1fr)_250px_220px_auto]",
                "xl:items-end"
              )}
            >
              <div>
                <label
                  htmlFor="university-search"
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
                    id="university-search"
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
                  htmlFor="university-category"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.categoryLabel}
                </label>
  
                <select
                  id="university-category"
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
                  htmlFor="university-ownership"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.ownershipLabel}
                </label>
  
                <select
                  id="university-ownership"
                  name="ownership"
                  defaultValue={
                    selectedOwnership ?? "all"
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
                    {
                      translations.allOwnershipTypes
                    }
                  </option>
  
                  {ownershipTypes.map((item) => (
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
                id="university-results-title"
                as="h2"
                variant="heading3"
              >
                {translations.resultsLabel}
              </Typography>
  
              <Badge variant="outline">
                {filteredUniversities.length}
              </Badge>
            </div>
  
            {filteredUniversities.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredUniversities.map(
                  (university) => (
                    <UniversityListingCard
                      key={university.id}
                      university={university}
                      locale={locale}
                      programAreasLabel={
                        translations.programAreasLabel
                      }
                      skillsLabel={
                        translations.skillsLabel
                      }
                      viewLabel={
                        translations.viewLabel
                      }
                    />
                  )
                )}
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
                  <GraduationCap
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
                  href={`/${locale}/universities`}
                  className={cn(
                    "mt-6 inline-flex min-h-11",
                    "items-center justify-center",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--color-primary)]",
                    "bg-[var(--color-primary)] px-5",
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
                  {translations.clearFiltersLabel}
                </a>
              </div>
            )}
          </Container>
        </section>
      </main>
    );
  }