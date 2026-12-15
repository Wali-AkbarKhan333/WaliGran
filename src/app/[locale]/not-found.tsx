import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/page/PageHero";
import { QuickLinks } from "@/components/search/quick-links";
import { SearchBox } from "@/components/search/search-box";
import { normalizeLocale } from "@/lib/localization";

// Static on purpose: reading the language here would make static routes fail.
export const metadata: Metadata = {
  title: "الصفحة غير موجودة | Page not found | Wali Gran",
};

export default async function LocaleNotFoundPage() {
  const locale = normalizeLocale(await getLocale());
  const t = await getTranslations({ locale, namespace: "NotFoundPage" });

  return (
    <main>
      <PageHero
        locale={locale}
        crumbs={[{ label: t("crumb"), href: "/search" }]}
        title={t("title")}
        description={t("description")}
        actions={<SearchBox locale={locale} />}
      />

      <Section spacing="sm" aria-labelledby="not-found-links">
        <h2 id="not-found-links" className="mb-6 text-2xl font-bold">
          {t("linksTitle")}
        </h2>
        <QuickLinks locale={locale} />
      </Section>
    </main>
  );
}
