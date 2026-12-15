import type { ReactNode } from "react";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { LinkRows, type LinkRow } from "@/components/page/LinkRows";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { SourceList } from "@/components/page/SourceList";
import { TableOfContents } from "@/components/page/TableOfContents";
import type { ToolSharedCopy } from "@/components/tools/shared/copy";
import {
  ToolRecipe,
  type RecipeCopy,
  type RecipeShape,
} from "@/components/tools/ToolRecipe";
import type { CareerTool } from "@/types/career-tool";
import type { Locale } from "@/types/common";

export interface ToolPageCopy {
  hero: { title: string; description: string };
  recipe: RecipeCopy;
  cta: { title: string; description: string; whatsapp: string };
}

interface ToolPageProps {
  locale: Locale;
  tool: CareerTool;
  copy: ToolPageCopy;
  shared: ToolSharedCopy;
  recipe: RecipeShape;
  related: readonly LinkRow[];
  /** The working tool. It shows its result in #tool-result below. */
  children: ReactNode;
}

/** A tool page: the tool first, then the result, then how to read it. */
export function ToolPage({
  locale,
  tool,
  copy,
  shared,
  recipe,
  related,
  children,
}: Readonly<ToolPageProps>) {
  const guide = tool.guide ?? [];

  return (
    <main>
      <PageHero
        locale={locale}
        className="lg:[&>div>div:last-child]:items-start"
        crumbs={[
          { label: shared.crumb, href: "/tools" },
          { label: tool.shortName[locale], href: `/tools/${tool.slug}` },
        ]}
        title={copy.hero.title}
        description={copy.hero.description}
        actions={<ToolRecipe shape={recipe} copy={copy.recipe} />}
        media={
          <div
            id="tool-workspace"
            className="scroll-mt-28 rounded-[2rem] bg-white p-5 text-[var(--text-primary)] sm:p-8"
          >
            {children}
            <p className="mt-5 text-sm text-[var(--text-secondary)]">
              {shared.facts.replace("{minutes}", String(tool.estimatedMinutes))}
            </p>
          </div>
        }
      />

      <div id="tool-result" />

      <Section containerClassName="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <TableOfContents locale={locale} sections={guide} />
          </div>
        </div>
        <div className="min-w-0 space-y-14">
          <GuideSections locale={locale} sections={guide} />
          <SourceList locale={locale} sources={tool.sources ?? []} />
        </div>
      </Section>

      <Section spacing="sm" className="pt-0 sm:pt-0">
        <div className="grid gap-10 rounded-[2rem] bg-[#cfe5f6] p-6 text-[#0b2740] sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <PlainList title={shared.limits} items={tool.limitations[locale]} />
          <PlainList title={shared.privacy} items={tool.privacyNotes[locale]} />
        </div>
      </Section>

      <FaqSection locale={locale} items={tool.faqs ?? []} />

      <Section aria-labelledby="related-title">
        <SectionHeading id="related-title" title={shared.related} />
        <div className="mt-8">
          <LinkRows items={related} />
        </div>
      </Section>

      <CtaBand
        locale={locale}
        title={copy.cta.title}
        description={copy.cta.description}
        whatsappMessage={copy.cta.whatsapp}
        placement={`tool-${tool.slug}`}
      />
    </main>
  );
}

function PlainList({
  title,
  items,
}: Readonly<{ title: string; items: readonly string[] }>) {
  return (
    <div>
      <h2 className="text-2xl font-bold leading-snug">{title}</h2>
      <ul className="mt-4 list-disc space-y-2.5 ps-5 text-lg leading-8">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
