import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  CircleAlert,
  Clock3,
  Compass,
  FileInput,
  FileOutput,
  ListChecks,
  LockKeyhole,
  Sparkles,
  Upload,
  UserRoundCheck,
  Wrench,
} from "lucide-react";

import { CareerToolInputs } from "@/components/tools/CareerToolInputs";
import { CareerToolOutputs } from "@/components/tools/CareerToolOutputs";
import { CareerToolSteps } from "@/components/tools/CareerToolSteps";
import { CareerToolWorkspace } from "@/components/tools/CareerToolWorkspace";
import { RelatedCareerTools } from "@/components/tools/RelatedCareerTools";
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

import type {
  CareerTool,
} from "@/types/career-tool";
import type { Locale } from "@/types/common";
import type { ReactNode } from "react";


export interface CareerToolDetailTranslations {
  breadcrumbHome: string;
  breadcrumbTools: string;

  overview: string;
  inputs: string;
  outputs: string;
  steps: string;
  benefits: string;
  suitableFor: string;
  privacy: string;
  limitations: string;
  relatedTools: string;

  required: string;
  optional: string;
  step: string;

  estimatedTime: string;
  fileUpload: string;
  noAccount: string;

  openWorkspace: string;
  backToTools: string;
  relatedToolAction: string;

  workspaceTitle: string;
  workspaceDescription: string;
  workspaceAvailable: string;
  workspaceComingSoon: string;
  workspaceMaintenance: string;
  workspacePrivacy: string;
  workspaceStart: string;

  disclaimer: string;
}

interface CareerToolDetailPageProps {
    locale: Locale;
    tool: CareerTool;
    relatedTools: readonly CareerTool[];
    translations: CareerToolDetailTranslations;
    customWorkspace?: ReactNode;
  }

export function CareerToolDetailPage({
  locale,
  tool,
  relatedTools,
  translations,
  customWorkspace,
}: Readonly<CareerToolDetailPageProps>) {
  const benefits = getLocalizedList(
    tool.benefits,
    locale
  );

  const suitableFor = getLocalizedList(
    tool.suitableFor,
    locale
  );

  const privacyNotes = getLocalizedList(
    tool.privacyNotes,
    locale
  );

  const limitations = getLocalizedList(
    tool.limitations,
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
                  href="/tools"
                  className="hover:text-[var(--color-primary)]"
                >
                  {translations.breadcrumbTools}
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-[var(--text-primary)]"
              >
                {getLocalizedText(
                  tool.shortName,
                  locale
                )}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">
                {getLocalizedText(
                  tool.categoryLabel,
                  locale
                )}
              </Badge>

              <Badge variant="outline">
                {getLocalizedText(
                  tool.interactionLabel,
                  locale
                )}
              </Badge>

              <Badge variant="default">
                {getLocalizedText(
                  tool.availabilityLabel,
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
                tool.name,
                locale
              )}
            </Typography>

            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mt-5 max-w-3xl text-pretty"
            >
              {getLocalizedText(
                tool.summary,
                locale
              )}
            </Typography>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <Clock3
                  aria-hidden="true"
                  focusable="false"
                  className="h-4 w-4"
                />

                <span>
                  {tool.estimatedMinutes}{" "}
                  {translations.estimatedTime}
                </span>
              </div>

              {tool.acceptsFileUpload ? (
                <div className="flex items-center gap-2">
                  <Upload
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>
                    {translations.fileUpload}
                  </span>
                </div>
              ) : null}

              {!tool.requiresAccount ? (
                <div className="flex items-center gap-2">
                  <LockKeyhole
                    aria-hidden="true"
                    focusable="false"
                    className="h-4 w-4"
                  />

                  <span>
                    {translations.noAccount}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#tool-workspace"
                className={cn(
                  "inline-flex min-h-12 items-center justify-center",
                  "rounded-[var(--radius-md)]",
                  "bg-[var(--color-primary)] px-6",
                  "font-semibold text-white",
                  "transition-colors duration-200",
                  "hover:bg-[var(--color-primary-dark)]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[var(--color-primary)]",
                  "focus-visible:ring-offset-2"
                )}
              >
                {translations.openWorkspace}
              </a>

              <ButtonLink
               href="/tools"
                variant="outline"
                size="lg"
              >
                {translations.backToTools}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-12">
            <section aria-labelledby="tool-overview-title">
              <SectionHeading
                id="tool-overview-title"
                icon={Compass}
                title={translations.overview}
              />

              <Typography
                tone="secondary"
                className="mt-5 text-lg leading-8"
              >
                {getLocalizedText(
                  tool.description,
                  locale
                )}
              </Typography>
            </section>

            <section aria-labelledby="tool-inputs-title">
              <SectionHeading
                id="tool-inputs-title"
                icon={FileInput}
                title={translations.inputs}
              />

              <div className="mt-6">
                <CareerToolInputs
                  locale={locale}
                  inputs={tool.inputs}
                  requiredLabel={
                    translations.required
                  }
                  optionalLabel={
                    translations.optional
                  }
                />
              </div>
            </section>

            <section aria-labelledby="tool-outputs-title">
              <SectionHeading
                id="tool-outputs-title"
                icon={FileOutput}
                title={translations.outputs}
              />

              <div className="mt-6">
                <CareerToolOutputs
                  locale={locale}
                  outputs={tool.outputs}
                />
              </div>
            </section>

            <section aria-labelledby="tool-steps-title">
              <SectionHeading
                id="tool-steps-title"
                icon={ListChecks}
                title={translations.steps}
              />

              <div className="mt-6">
                <CareerToolSteps
                  locale={locale}
                  steps={tool.steps}
                  stepLabel={translations.step}
                />
              </div>
            </section>

            <section aria-labelledby="tool-benefits-title">
              <SectionHeading
                id="tool-benefits-title"
                icon={Sparkles}
                title={translations.benefits}
              />

              <CheckGrid
                items={benefits}
                className="mt-6"
              />
            </section>

            {customWorkspace ?? (
  <CareerToolWorkspace
    availability={tool.availability}
    estimatedMinutes={
      tool.estimatedMinutes
    }
    acceptsFileUpload={
      tool.acceptsFileUpload
    }
    title={translations.workspaceTitle}
    description={
      translations.workspaceDescription
    }
    availableLabel={
      translations.workspaceAvailable
    }
    comingSoonLabel={
      translations.workspaceComingSoon
    }
    maintenanceLabel={
      translations.workspaceMaintenance
    }
    estimatedTimeLabel={
      translations.estimatedTime
    }
    fileUploadLabel={
      translations.fileUpload
    }
    privacyLabel={
      translations.workspacePrivacy
    }
    startLabel={
      translations.workspaceStart
    }
  />
)}

            {relatedTools.length > 0 ? (
              <section aria-labelledby="related-tools-title">
                <SectionHeading
                  id="related-tools-title"
                  icon={Wrench}
                  title={translations.relatedTools}
                />

                <div className="mt-6">
                  <RelatedCareerTools
                    locale={locale}
                    tools={relatedTools}
                    actionLabel={
                      translations.relatedToolAction
                    }
                  />
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6">
            <ListCard
              icon={UserRoundCheck}
              title={translations.suitableFor}
              items={suitableFor}
            />

            <ListCard
              icon={LockKeyhole}
              title={translations.privacy}
              items={privacyNotes}
            />

            <ListCard
              icon={CircleAlert}
              title={translations.limitations}
              items={limitations}
            />

            <ButtonLink
             href="/tools"
              variant="outline"
              fullWidth
            >
              {translations.backToTools}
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

interface SectionHeadingProps {
  id: string;
  title: string;
  icon: LucideIcon;
}

function SectionHeading({
  id,
  title,
  icon: Icon,
}: Readonly<SectionHeadingProps>) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <Icon
          aria-hidden="true"
          focusable="false"
          className="h-5 w-5"
        />
      </div>

      <Typography
        id={id}
        as="h2"
        variant="heading3"
      >
        {title}
      </Typography>
    </div>
  );
}

interface CheckGridProps {
  items: readonly string[];
  className?: string;
}

function CheckGrid({
  items,
  className,
}: Readonly<CheckGridProps>) {
  return (
    <div
      className={cn(
        "grid gap-3 sm:grid-cols-2",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-white p-4"
        >
          <CheckCircle2
            aria-hidden="true"
            focusable="false"
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
          />

          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

interface ListCardProps {
  icon: LucideIcon;
  title: string;
  items: readonly string[];
}

function ListCard({
  icon: Icon,
  title,
  items,
}: Readonly<ListCardProps>) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Icon
            aria-hidden="true"
            focusable="false"
            className="h-5 w-5 text-[var(--color-primary)]"
          />

          <Typography
            as="h2"
            variant="heading4"
          >
            {title}
          </Typography>
        </div>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                aria-hidden="true"
                focusable="false"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
              />

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}