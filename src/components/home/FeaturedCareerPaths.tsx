import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Code2,
  ShieldCheck,
} from "lucide-react";

import { CareerPathCard } from "@/components/home/CareerPathCard";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export interface FeaturedCareerPathItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  demand: string;
  skills: readonly string[];
}

interface FeaturedCareerPathsProps {
  eyebrow: string;
  title: string;
  description: string;
  demandLabel: string;
  skillsLabel: string;
  actionLabel: string;
  allPathsAction: string;
  items: readonly FeaturedCareerPathItem[];
}

const careerPathIcons: Record<string, LucideIcon> = {
  "software-engineer": Code2,
  "data-analyst": BarChart3,
  "cybersecurity-specialist": ShieldCheck,
};

export function FeaturedCareerPaths({
  eyebrow,
  title,
  description,
  demandLabel,
  skillsLabel,
  actionLabel,
  allPathsAction,
  items,
}: Readonly<FeaturedCareerPathsProps>) {
  return (
    <Section
      aria-labelledby="featured-career-paths-title"
      background="default"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <HomeSectionHeader
          id="featured-career-paths-title"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <ButtonLink
          href="/career-paths"
          variant="outline"
          className="w-full justify-center sm:w-auto"
        >
          {allPathsAction}
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-4 sm:gap-6 lg:grid-cols-3">
        {items.map((item) => {
          const Icon =
            careerPathIcons[item.slug] ?? Code2;

          return (
            <CareerPathCard
              key={item.id}
              icon={Icon}
              title={item.title}
              description={item.description}
              category={item.category}
              demandLabel={demandLabel}
              demandValue={item.demand}
              skillsLabel={skillsLabel}
              skills={item.skills}
              actionLabel={actionLabel}
              href={`/career-paths/${item.slug}`}
            />
          );
        })}
      </div>
    </Section>
  );
}