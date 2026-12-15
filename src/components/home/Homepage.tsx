import { getTranslations } from "next-intl/server";

import { FeaturedResources } from "@/components/home/FeaturedResources";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeNeeds } from "@/components/home/HomeNeeds";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeSample } from "@/components/home/HomeSample";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { resourceRepository } from "@/data/repositories";
import { getLocalizedText, normalizeLocale } from "@/lib/localization";

interface HomepageProps {
  locale: string;
}

const exploreLinks = [
  ["careerPaths", "/career-paths"],
  ["universities", "/universities"],
  ["companies", "/companies"],
  ["industries", "/industries"],
  ["cities", "/cities"],
  ["tools", "/tools"],
] as const;

export async function Homepage({ locale }: Readonly<HomepageProps>) {
  const currentLocale = normalizeLocale(locale);
  const t = await getTranslations("Home");
  const resources = await resourceRepository.getFeatured(3);

  return (
    <main>
      <HomeHero locale={currentLocale} />
      <HomeNeeds />
      <HomeProcess />
      <HomeSample locale={currentLocale} />
      <HomeAbout />

      <FeaturedResources
        title={t("resources.title")}
        description={t("resources.description")}
        action={t("resources.actions.read")}
        viewAll={t("resources.actions.viewAll")}
        exploreLabel={t("explore.title")}
        exploreLinks={exploreLinks.map(([key, href]) => ({
          href,
          label: t(`explore.items.${key}`),
        }))}
        resources={resources.map((resource) => ({
          id: resource.id,
          slug: resource.slug,
          title: getLocalizedText(resource.title, currentLocale),
          description: getLocalizedText(resource.summary, currentLocale),
          category: getLocalizedText(resource.categoryLabel, currentLocale),
          format: resource.format,
          readTime: t("resources.readTime", {
            minutes: resource.readingTimeMinutes,
          }),
        }))}
      />

      <Section aria-labelledby="final-cta-title" background="primary">
        <HomeSectionHeader
          id="final-cta-title"
          title={t("finalCta.title")}
          description={t("finalCta.description")}
          align="center"
          inverse
        />

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink
            href="/consultation"
            size="lg"
            className="border-white bg-white text-[var(--color-primary)] hover:border-white hover:bg-[var(--color-primary-light)]"
          >
            {t("finalCta.primaryAction")}
          </ButtonLink>

          <ButtonLink
            href="/pricing"
            variant="outline"
            size="lg"
            className="border-white/60 text-white hover:border-white hover:bg-white/10 hover:text-white"
          >
            {t("finalCta.secondaryAction")}
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
