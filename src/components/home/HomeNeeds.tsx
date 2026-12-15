import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ComponentType } from "react";

import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import {
  ApplicationsIllustration,
  DirectionIllustration,
  InterviewIllustration,
  ProfileIllustration,
} from "@/components/home/NeedIllustrations";
import { Section } from "@/components/layout/Section";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface NeedGroup {
  key: "applications" | "profile" | "direction" | "firstJob";
  href: string;
  panel: string;
  action: string;
  divider: string;
  Illustration: ComponentType;
  links: ReadonlyArray<readonly [key: string, href: string]>;
}

const groups: readonly NeedGroup[] = [
  {
    key: "applications",
    href: "/solutions/job-application-support",
    panel: "bg-[var(--color-primary)] text-white",
    action: "bg-[var(--color-accent)] text-[#1b1304]",
    divider: "border-white/25",
    Illustration: ApplicationsIllustration,
    links: [["search", "/solutions/job-internship-search"]],
  },
  {
    key: "profile",
    href: "/solutions/linkedin-profile-optimization",
    panel: "bg-[#ffdc94] text-[#1b1304]",
    action: "bg-[#1b1304] text-white",
    divider: "border-[#1b1304]/20",
    Illustration: ProfileIllustration,
    links: [
      ["cv", "/solutions/cv-writing"],
      ["coverLetter", "/solutions/cover-letter-writing"],
      ["portfolio", "/solutions/portfolio-github-review"],
    ],
  },
  {
    key: "direction",
    href: "/solutions/career-consultation",
    panel: "bg-[#cfe5f6] text-[#0b2740]",
    action: "bg-[var(--color-primary)] text-white",
    divider: "border-[#0b2740]/20",
    Illustration: DirectionIllustration,
    links: [
      ["courses", "/solutions/course-selection-career-alignment"],
      ["roadmap", "/solutions/career-roadmap"],
      ["match", "/tools/career-match"],
      ["skills", "/tools/skills-gap"],
    ],
  },
  {
    key: "firstJob",
    href: "/solutions/interview-preparation",
    panel: "bg-[#c5e8d5] text-[#0c2b1d]",
    action: "bg-[#0c2b1d] text-white",
    divider: "border-[#0c2b1d]/20",
    Illustration: InterviewIllustration,
    links: [["project", "/solutions/final-year-project-guidance"]],
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export async function HomeNeeds() {
  const t = await getTranslations("Home.needs");

  const renderLinks = (group: NeedGroup, Wrapper: "li" | "div" = "div") =>
    group.links.map(([key, href]) => (
      <Wrapper key={key}>
        <Link
          href={href}
          className={cn(
            "inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
            focusRing
          )}
        >
          {t(`groups.${group.key}.links.${key}`)}
        </Link>
      </Wrapper>
    ));

  return (
    <Section aria-labelledby="needs-title">
      <HomeSectionHeader
        id="needs-title"
        title={t("title")}
        description={t("description")}
      />

      <div className="mt-10 space-y-6">
        {groups.map((group, index) => {
          const { Illustration } = group;

          return (
            <div
              key={group.key}
              className={cn(
                "stack-panel grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-12",
                group.panel
              )}
              style={{ "--stack-index": index } as React.CSSProperties}
            >
              <div>
                <p className="font-semibold">
                  {t(`groups.${group.key}.audience`)}
                </p>

                <h3 className="mt-2 max-w-[18ch] text-balance text-[clamp(1.75rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                  {t(`groups.${group.key}.title`)}
                </h3>

                <p className="mt-4 max-w-[48ch] text-lg leading-8">
                  {t(`groups.${group.key}.description`)}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={group.href}
                    className={cn(
                      "group inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-md)] px-5 text-lg font-semibold",
                      focusRing,
                      group.action
                    )}
                  >
                    {t(`groups.${group.key}.action`)}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    />
                  </Link>

                  {group.links.length === 1 ? renderLinks(group) : null}
                </div>

                {group.links.length > 1 ? (
                  <ul
                    className={cn(
                      "mt-7 flex flex-wrap gap-x-6 border-t pt-4",
                      group.divider
                    )}
                  >
                    {renderLinks(group, "li")}
                  </ul>
                ) : null}
              </div>

              <div className="mx-auto w-full max-w-md rtl:-scale-x-100">
                <Illustration />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
