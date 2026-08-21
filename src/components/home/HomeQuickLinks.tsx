import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  FileCheck2,
  FileText,
  GraduationCap,
  Linkedin,
  MessageSquareText,
  Search,
  Send,
  Target,
  UserRoundSearch,
} from "lucide-react";

import { Section } from "@/components/layout/Section";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type HomeQuickLinkKey =
  | "consultation"
  | "cvWriting"
  | "coverLetter"
  | "linkedinOptimization"
  | "jobInternshipSearch"
  | "applicationSupport"
  | "skillsGap"
  | "interviewPreparation"
  | "careerMatch"
  | "fypGuidance";

interface HomeQuickLink {
  key: HomeQuickLinkKey;
  href: string;
  icon: LucideIcon;
}

interface HomeQuickLinksProps {
  eyebrow: string;
  title: string;
  description: string;

  items: Record<
    HomeQuickLinkKey,
    {
      title: string;
      description: string;
    }
  >;
}

const quickLinks: readonly HomeQuickLink[] = [
  {
    key: "consultation",
    href: "/solutions/career-consultation",
    icon: MessageSquareText,
  },
  {
    key: "cvWriting",
    href: "/solutions/cv-writing",
    icon: FileText,
  },
  {
    key: "coverLetter",
    href: "/solutions/cover-letter-writing",
    icon: Send,
  },
  {
    key: "linkedinOptimization",
    href: "/solutions/linkedin-profile-optimization",
    icon: Linkedin,
  },
  {
    key: "jobInternshipSearch",
    href: "/solutions/job-internship-search",
    icon: Search,
  },
  {
    key: "applicationSupport",
    href: "/solutions/job-application-support",
    icon: FileCheck2,
  },
  {
    key: "skillsGap",
    href: "/tools/skills-gap",
    icon: Target,
  },
  {
    key: "interviewPreparation",
    href: "/solutions/interview-preparation",
    icon: UserRoundSearch,
  },
  {
    key: "careerMatch",
    href: "/tools/career-match",
    icon: BriefcaseBusiness,
  },
  {
    key: "fypGuidance",
    href: "/solutions/final-year-project-guidance",
    icon: GraduationCap,
  },
] as const;

export function HomeQuickLinks({
  eyebrow,
  title,
  description,
  items,
}: Readonly<HomeQuickLinksProps>) {
  return (
    <Section
      aria-labelledby="quick-links-title"
      background="muted"
      spacing="md"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
          {eyebrow}
        </p>

        <h2
          id="quick-links-title"
          className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {title}
        </h2>

        <p className="mt-4 text-lg leading-8 text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          const content = items[item.key];

          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "group flex min-h-44 flex-col",
                "rounded-[var(--radius-xl)]",
                "border border-[var(--border-color)]",
                "bg-[var(--background-card)] p-5",
                "shadow-[var(--shadow-sm)]",
                "transition-all duration-200",
                "hover:-translate-y-1",
                "hover:border-[var(--color-primary)]",
                "hover:shadow-[var(--shadow-md)]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[var(--color-primary)]",
                "focus-visible:ring-offset-2"
              )}
            >
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center",
                  "rounded-[var(--radius-md)]",
                  "bg-[var(--color-primary-light)]",
                  "text-[var(--color-primary)]",
                  "transition-colors duration-200",
                  "group-hover:bg-[var(--color-primary)]",
                  "group-hover:text-white"
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5"
                  strokeWidth={1.9}
                />
              </div>

              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                {content.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                {content.description}
              </p>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

