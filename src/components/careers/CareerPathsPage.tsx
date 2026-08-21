import {
    Compass,
    Search,
  } from "lucide-react";
  
  import { CareerPathListingCard } from "@/components/careers/CareerPathListingCard";
  import { Container } from "@/components/layout/Container";
  import { Badge } from "@/components/ui/Badge";
  import { Typography } from "@/components/ui/Typography";
  import { RevealOnScroll } from "@/components/common/RevealOnScroll";
  import type {
    CareerPathQuery,
  } from "@/data/repositories";
  import {
    careerPathRepository,
  } from "@/data/repositories";
  import {
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Locale } from "@/types/common";
  
  interface CareerPathsPageProps {
    locale: Locale;
    search?: string;
    family?: string;
    translations: {
      eyebrow: string;
      title: string;
      description: string;
      searchLabel: string;
      searchPlaceholder: string;
      familyLabel: string;
      allFamilies: string;
      submitLabel: string;
      resultsLabel: string;
      skillsLabel: string;
      viewLabel: string;
      emptyTitle: string;
      emptyDescription: string;
      clearFiltersLabel: string;
    };
  }
  
  export async function CareerPathsPage({
    locale,
    search,
    family,
    translations,
  }: Readonly<CareerPathsPageProps>) {
    const allCareerPaths =
      await careerPathRepository.getAll();
  
    const query: CareerPathQuery = {
      search,
      careerFamilyId:
        family && family !== "all"
          ? family
          : undefined,
    };
  
    const filteredCareerPaths =
      await careerPathRepository.getAll(query);
  
    const families = Array.from(
      new Map(
        allCareerPaths.map((careerPath) => [
          careerPath.careerFamily.id,
          careerPath.careerFamily,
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
          aria-labelledby="career-path-results-title"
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
                "lg:grid-cols-[1fr_280px_auto]",
                "lg:items-end"
              )}
            >
              <div>
                <label
                  htmlFor="career-search"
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
                    id="career-search"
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
                  htmlFor="career-family"
                  className="block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {translations.familyLabel}
                </label>
  
                <select
                  id="career-family"
                  name="family"
                  defaultValue={family ?? "all"}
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
                    {translations.allFamilies}
                  </option>
  
                  {families.map((careerFamily) => (
                    <option
                      key={careerFamily.id}
                      value={careerFamily.id}
                    >
                      {getLocalizedText(
                        careerFamily.name,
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
                id="career-path-results-title"
                as="h2"
                variant="heading3"
              >
                {translations.resultsLabel}
              </Typography>
  
              <Badge variant="outline">
                {filteredCareerPaths.length}
              </Badge>
            </div>
  
            {filteredCareerPaths.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredCareerPaths.map(
  (careerPath, index) => (
    <RevealOnScroll
      key={careerPath.id}
      delay={(index % 3) * 100}
      className="h-full"
    >
      <CareerPathListingCard
        careerPath={careerPath}
        locale={locale}
        skillsLabel={
          translations.skillsLabel
        }
        viewLabel={
          translations.viewLabel
        }
      />
    </RevealOnScroll>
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
                  <Compass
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
                  href={`/${locale}/career-paths`}
                  className={cn(
                    "mt-6 inline-flex min-h-11",
                    "items-center justify-center",
                    "rounded-[var(--radius-md)]",
                    "border border-[var(--color-primary)]",
                    "bg-[var(--color-primary)] px-5",
                    "font-semibold text-white",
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