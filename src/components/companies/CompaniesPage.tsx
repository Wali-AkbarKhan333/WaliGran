import {
    Building2,
    Search,
  } from "lucide-react";
  
  import { CompanyListingCard } from "@/components/companies/CompanyListingCard";
  import { Container } from "@/components/layout/Container";
  import { Badge } from "@/components/ui/Badge";
  import { Typography } from "@/components/ui/Typography";
  import {
    companyRepository,
    type CompanyQuery,
  } from "@/data/repositories";
  import {
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type {
    CompanyCategory,
    CompanyOwnership,
  } from "@/types/company";
  import type { Locale } from "@/types/common";
  
  interface CompaniesPageTranslations {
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
  
    careerAreasLabel: string;
    skillsLabel: string;
    viewLabel: string;
  
    emptyTitle: string;
    emptyDescription: string;
    clearFiltersLabel: string;
  }
  
  interface CompaniesPageProps {
    locale: Locale;
    search?: string;
    category?: string;
    ownership?: string;
    translations: CompaniesPageTranslations;
  }
  
  const validCategories: readonly CompanyCategory[] = [
    "energy",
    "technology",
    "telecommunications",
    "industrial",
    "financial-services",
    "consulting",
    "healthcare",
    "government-related",
  ];
  
  const validOwnershipTypes: readonly CompanyOwnership[] = [
    "public",
    "private",
    "government",
    "government-related",
  ];
  
  function isCompanyCategory(
    value: string | undefined
  ): value is CompanyCategory {
    return validCategories.includes(
      value as CompanyCategory
    );
  }
  
  function isCompanyOwnership(
    value: string | undefined
  ): value is CompanyOwnership {
    return validOwnershipTypes.includes(
      value as CompanyOwnership
    );
  }
  
  export async function CompaniesPage({
    locale,
    search,
    category,
    ownership,
    translations,
  }: Readonly<CompaniesPageProps>) {
    const allCompanies =
      await companyRepository.getAll();
  
    const selectedCategory =
      isCompanyCategory(category)
        ? category
        : undefined;
  
    const selectedOwnership =
      isCompanyOwnership(ownership)
        ? ownership
        : undefined;
  
    const query: CompanyQuery = {
      search,
      category: selectedCategory,
      ownership: selectedOwnership,
    };
  
    const filteredCompanies =
      await companyRepository.getAll(query);
  
    const categories = Array.from(
      new Map(
        allCompanies.map((company) => [
          company.category,
          {
            value: company.category,
            label: company.categoryLabel,
          },
        ])
      ).values()
    );
  
    const ownershipTypes = Array.from(
      new Map(
        allCompanies.map((company) => [
          company.ownership,
          {
            value: company.ownership,
            label: company.ownershipLabel,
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
          aria-labelledby="company-results-title"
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
                "xl:grid-cols-[minmax(0,1fr)_240px_240px_auto]",
                "xl:items-end"
              )}
            >
              <div>
                <label
                  htmlFor="company-search"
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
                    id="company-search"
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
                  htmlFor="company-category"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.categoryLabel}
                </label>
  
                <select
                  id="company-category"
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
                  htmlFor="company-ownership"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.ownershipLabel}
                </label>
  
                <select
                  id="company-ownership"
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
                    {translations.allOwnershipTypes}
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
                id="company-results-title"
                as="h2"
                variant="heading3"
              >
                {translations.resultsLabel}
              </Typography>
  
              <Badge variant="outline">
                {filteredCompanies.length}
              </Badge>
            </div>
  
            {filteredCompanies.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredCompanies.map((company) => (
                  <CompanyListingCard
                    key={company.id}
                    company={company}
                    locale={locale}
                    careerAreasLabel={
                      translations.careerAreasLabel
                    }
                    skillsLabel={
                      translations.skillsLabel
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
                  <Building2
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
                  href={`/${locale}/companies`}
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