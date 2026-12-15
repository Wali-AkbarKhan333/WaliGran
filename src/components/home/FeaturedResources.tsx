import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CheckSquare,
  FileText,
  LayoutTemplate,
} from "lucide-react";

import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ResourceCard } from "@/components/home/ResourceCard";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import type { ResourceFormat } from "@/types/resource";

export interface FeaturedResourceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  format: ResourceFormat;
  readTime: string;
}

interface FeaturedResourcesProps {
  title: string;
  description: string;
  action: string;
  viewAll: string;
  resources: readonly FeaturedResourceItem[];
  exploreLabel: string;
  exploreLinks: ReadonlyArray<{ href: string; label: string }>;
}

const formatIcons: Record<ResourceFormat, LucideIcon> = {
  article: FileText,
  guide: BookOpen,
  checklist: CheckSquare,
  template: LayoutTemplate,
};

export function FeaturedResources({
  title,
  description,
  action,
  viewAll,
  resources,
  exploreLabel,
  exploreLinks,
}: Readonly<FeaturedResourcesProps>) {
  return (
    <Section
      aria-labelledby="featured-resources-title"
      background="muted"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <HomeSectionHeader
          id="featured-resources-title"
          title={title}
          description={description}
        />

        <ButtonLink
          href="/resources"
          variant="outline"
          className="w-full justify-center sm:w-auto"
        >
          {viewAll}
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-3">
        {resources.map((resource) => {
          const Icon =
            formatIcons[resource.format] ?? BookOpen;

          return (
            <ResourceCard
              key={resource.id}
              icon={Icon}
              title={resource.title}
              description={resource.description}
              category={resource.category}
              readTime={resource.readTime}
              action={action}
              href={`/resources/${resource.slug}`}
            />
          );
        })}
      </div>

      <nav
        aria-label={exploreLabel}
        className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-1"
      >
        <span className="font-bold text-[var(--text-primary)]">
          {exploreLabel}
        </span>

        {exploreLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </Section>
  );
}