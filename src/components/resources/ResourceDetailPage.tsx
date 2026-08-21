import {
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Lightbulb,
    Tags,
    UserRound,
  } from "lucide-react";
  
  import { RelatedResources } from "@/components/resources/RelatedResources";
  import { Container } from "@/components/layout/Container";
  import { Section } from "@/components/layout/Section";
  import { Badge } from "@/components/ui/Badge";
  import { ButtonLink } from "@/components/ui/Button";
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  import { Link } from "@/i18n/navigation";
  import {
    getLocalizedList,
    getLocalizedText,
  } from "@/lib/localization";
  import { cn } from "@/lib/utils";
  import type { Locale } from "@/types/common";
  import type { Resource } from "@/types/resource";
  
  interface ResourceDetailTranslations {
    breadcrumbHome: string;
    breadcrumbResources: string;
    readingTime: string;
    published: string;
    updated: string;
    author: string;
    keyTakeaways: string;
    relatedResources: string;
    relatedAction: string;
    consultationTitle: string;
    consultationDescription: string;
    consultationAction: string;
    backToResources: string;
    disclaimer: string;
  }
  
  interface ResourceDetailPageProps {
    locale: Locale;
    resource: Resource;
    relatedResources: readonly Resource[];
    translations: ResourceDetailTranslations;
  }
  
  export function ResourceDetailPage({
    locale,
    resource,
    relatedResources,
    translations,
  }: Readonly<ResourceDetailPageProps>) {
    const publishedDate = formatDate(
      resource.publishedAt,
      locale
    );
  
    const updatedDate = formatDate(
      resource.updatedAt,
      locale
    );
  
    const tags = getLocalizedList(
      resource.tags,
      locale
    );
  
    return (
      <main>
        <section className="border-b border-[var(--border-color)] bg-[var(--background-section)] py-14 sm:py-20 lg:py-24">
          <Container size="wide">
            <nav
              aria-label="Breadcrumb"
              className="text-sm text-[var(--text-muted)]"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbHome}
                  </Link>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li>
                  <Link
                    href="/resources"
                    className="hover:text-[var(--color-primary)]"
                  >
                    {translations.breadcrumbResources}
                  </Link>
                </li>
  
                <li aria-hidden="true">/</li>
  
                <li
                  aria-current="page"
                  className="text-[var(--text-primary)]"
                >
                  {getLocalizedText(
                    resource.title,
                    locale
                  )}
                </li>
              </ol>
            </nav>
  
            <div className="mt-8 max-w-4xl">
              <div className="flex flex-wrap gap-2">
                <Badge variant="primary">
                  {getLocalizedText(
                    resource.categoryLabel,
                    locale
                  )}
                </Badge>
  
                <Badge variant="outline">
                  {getLocalizedText(
                    resource.formatLabel,
                    locale
                  )}
                </Badge>
              </div>
  
              <Typography
                as="h1"
                variant="heading1"
                className="mt-6 text-balance"
              >
                {getLocalizedText(
                  resource.title,
                  locale
                )}
              </Typography>
  
              <Typography
                variant="bodyLarge"
                tone="secondary"
                className="mt-5 max-w-3xl text-pretty"
              >
                {getLocalizedText(
                  resource.summary,
                  locale
                )}
              </Typography>
  
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--text-muted)]">
                <MetaItem
                  icon={Clock3}
                  label={`${resource.readingTimeMinutes} ${translations.readingTime}`}
                />
  
                <MetaItem
                  icon={CalendarDays}
                  label={`${translations.published}: ${publishedDate}`}
                />
  
                <MetaItem
                  icon={UserRound}
                  label={`${translations.author}: ${getLocalizedText(
                    resource.author.name,
                    locale
                  )}`}
                />
              </div>
            </div>
          </Container>
        </section>
  
        <Section>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
            <article className="min-w-0">
              <Typography
                variant="bodyLarge"
                tone="secondary"
                className="text-lg leading-8"
              >
                {getLocalizedText(
                  resource.introduction,
                  locale
                )}
              </Typography>
  
              <div className="mt-10 space-y-10">
                {resource.sections.map((section) => (
                  <section
                    key={section.id}
                    aria-labelledby={`${section.id}-title`}
                  >
                    <Typography
                      id={`${section.id}-title`}
                      as="h2"
                      variant="heading3"
                    >
                      {getLocalizedText(
                        section.heading,
                        locale
                      )}
                    </Typography>
  
                    <Typography
                      tone="secondary"
                      className="mt-4 text-lg leading-8"
                    >
                      {getLocalizedText(
                        section.content,
                        locale
                      )}
                    </Typography>
                  </section>
                ))}
              </div>
  
              <section
                aria-labelledby="resource-takeaways-title"
                className="mt-12"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    <Lightbulb
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5"
                    />
                  </div>
  
                  <Typography
                    id="resource-takeaways-title"
                    as="h2"
                    variant="heading3"
                  >
                    {translations.keyTakeaways}
                  </Typography>
                </div>
  
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {getLocalizedList(
                    resource.keyTakeaways,
                    locale
                  ).map((takeaway) => (
                    <li
                      key={takeaway}
                      className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        focusable="false"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                      />
  
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </section>
  
              <section
                aria-labelledby="related-resources-title"
                className="mt-12"
              >
                <Typography
                  id="related-resources-title"
                  as="h2"
                  variant="heading3"
                >
                  {translations.relatedResources}
                </Typography>
  
                <div className="mt-6">
                  <RelatedResources
                    locale={locale}
                    resources={relatedResources}
                    actionLabel={
                      translations.relatedAction
                    }
                  />
                </div>
              </section>
            </article>
  
            <aside className="space-y-6">
              <Card variant="elevated">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Tags
                      aria-hidden="true"
                      focusable="false"
                      className="h-5 w-5 text-[var(--color-primary)]"
                    />
  
                    <Typography
                      as="h2"
                      variant="heading4"
                    >
                      {getLocalizedText(
                        resource.categoryLabel,
                        locale
                      )}
                    </Typography>
                  </div>
                </CardHeader>
  
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="default"
                        size="sm"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
  
                  <dl className="mt-6 space-y-4 text-sm">
                    <div>
                      <dt className="font-medium text-[var(--text-muted)]">
                        {translations.author}
                      </dt>
  
                      <dd className="mt-1 text-[var(--text-primary)]">
                        {getLocalizedText(
                          resource.author.name,
                          locale
                        )}
                      </dd>
                    </div>
  
                    <div>
                      <dt className="font-medium text-[var(--text-muted)]">
                        {translations.updated}
                      </dt>
  
                      <dd className="mt-1 text-[var(--text-primary)]">
                        {updatedDate}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
  
              <Card
                variant="elevated"
                className="bg-[var(--color-primary)] text-white"
              >
                <CardHeader>
                  <Typography
                    as="h2"
                    variant="heading4"
                    tone="inverse"
                  >
                    {translations.consultationTitle}
                  </Typography>
                </CardHeader>
  
                <CardContent>
                  <Typography
                    tone="inverse"
                    className="text-white/80"
                  >
                    {translations.consultationDescription}
                  </Typography>
                </CardContent>
  
                <div className="mt-6">
                  <ButtonLink
                    href="/consultation"
                    variant="secondary"
                    fullWidth
                  >
                    {translations.consultationAction}
                  </ButtonLink>
                </div>
              </Card>
  
              <ButtonLink
                href="/resources"
                variant="outline"
                fullWidth
              >
                {translations.backToResources}
              </ButtonLink>
  
              <Typography
                variant="bodySmall"
                tone="muted"
                className="leading-6"
              >
                {translations.disclaimer}
              </Typography>
            </aside>
          </div>
        </Section>
      </main>
    );
  }
  
  interface MetaItemProps {
    icon: typeof Clock3;
    label: string;
  }
  
  function MetaItem({
    icon: Icon,
    label,
  }: Readonly<MetaItemProps>) {
    return (
      <div className="flex items-center gap-2">
        <Icon
          aria-hidden="true"
          focusable="false"
          className="h-4 w-4 shrink-0"
        />
  
        <span>{label}</span>
      </div>
    );
  }
  
  function formatDate(
    value: string,
    locale: Locale
  ): string {
    return new Intl.DateTimeFormat(
      locale === "ar" ? "ar-SA" : "en-SA",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    ).format(new Date(value));
  }