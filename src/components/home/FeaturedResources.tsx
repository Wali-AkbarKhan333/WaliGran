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
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  viewAll: string;
  resources: readonly FeaturedResourceItem[];
}

const formatIcons: Record<ResourceFormat, LucideIcon> = {
  article: FileText,
  guide: BookOpen,
  checklist: CheckSquare,
  template: LayoutTemplate,
};

export function FeaturedResources({
  eyebrow,
  title,
  description,
  action,
  viewAll,
  resources,
}: Readonly<FeaturedResourcesProps>) {
  return (
    <Section
      aria-labelledby="featured-resources-title"
      background="muted"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <HomeSectionHeader
          id="featured-resources-title"
          eyebrow={eyebrow}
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
    </Section>
  );
}