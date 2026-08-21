import {
    ArrowRight,
    Building2,
  } from "lucide-react";
  
  import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { Link } from "@/i18n/navigation";
  import { getLocalizedText } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Company } from "@/types/company";
  import type { Locale } from "@/types/common";
  
  interface RelatedCompaniesProps {
    locale: Locale;
    companies: readonly Company[];
    actionLabel: string;
  }
  
  export function RelatedCompanies({
    locale,
    companies,
    actionLabel,
  }: Readonly<RelatedCompaniesProps>) {
    if (companies.length === 0) {
      return null;
    }
  
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {companies.map((company) => (
          <Card
            key={company.id}
            variant="interactive"
            className="group flex h-full flex-col"
          >
            <CardHeader>
              <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                <Building2
                  aria-hidden="true"
                  focusable="false"
                  className="h-5 w-5"
                />
              </div>
  
              <Typography
                as="h3"
                variant="heading4"
                className="mt-5"
              >
                {getLocalizedText(
                  company.name,
                  locale
                )}
              </Typography>
            </CardHeader>
  
            <CardContent className="flex-1">
              <Typography tone="secondary">
                {getLocalizedText(
                  company.summary,
                  locale
                )}
              </Typography>
            </CardContent>
  
            <CardFooter>
              <Link
                href={`/companies/${company.slug}`}
                className={cn(
                  "group/action inline-flex min-h-10",
                  "items-center gap-2",
                  "rounded-[var(--radius-md)] px-3",
                  "text-sm font-semibold",
                  "text-[var(--color-primary)]",
                  "transition-colors duration-200",
                  "motion-reduce:transition-none",
                  "hover:bg-[var(--color-primary-light)]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[var(--color-primary)]",
                  "focus-visible:ring-offset-2"
                )}
              >
                <span>{actionLabel}</span>
  
                <ArrowRight
                  aria-hidden="true"
                  focusable="false"
                  className={cn(
                    "h-4 w-4",
                    "transition-transform duration-200",
                    "motion-reduce:transition-none",
                    "group-hover/action:translate-x-1",
                    "rtl:rotate-180",
                    "rtl:group-hover/action:-translate-x-1"
                  )}
                />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }
  