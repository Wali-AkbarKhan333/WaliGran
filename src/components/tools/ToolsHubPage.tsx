import { ArrowRight } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqSection } from "@/components/page/FaqSection";
import { GuideSections } from "@/components/page/GuideSections";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/page/SectionHeading";
import { toolsHubFaqs, toolsHubGuide } from "@/content/tools/hub";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type messages from "@/messages/en/career-tools.json";
import type { Locale } from "@/types/common";

interface ToolsHubPageProps {
  locale: Locale;
  copy: (typeof messages)["CareerTools"];
  crumb: string;
}

const routeStyles = [
  "bg-[var(--color-primary)] text-white lg:col-span-2",
  "bg-[#c5e8d5] text-[#0c2b1d]",
  "bg-[#ffdc94] text-[#1b1304]",
] as const;

/** Sends visitors to a tool by the question they arrive with. */
export function ToolsHubPage({
  locale,
  copy,
  crumb,
}: Readonly<ToolsHubPageProps>) {
  return (
    <main>
      <PageHero
        locale={locale}
        className="lg:[&>div>div:last-child]:items-start"
        crumbs={[{ label: crumb, href: "/tools" }]}
        title={copy.hero.title}
        description={copy.hero.description}
        facts={copy.hero.facts}
        media={
          <nav
            aria-labelledby="question-title"
            className="rounded-[2rem] bg-white p-5 text-[var(--text-primary)] sm:p-8"
          >
            <h2 id="question-title" className="text-2xl font-bold">
              {copy.questions.title}
            </h2>
            <ul className="mt-4 border-t border-[var(--gray-200)]">
              {copy.questions.items.map((item) => (
                <li
                  key={item.slug}
                  className="border-b border-[var(--gray-200)]"
                >
                  <Link
                    href={`/tools/${item.slug}`}
                    className="group flex min-h-16 items-center justify-between gap-4 rounded-[var(--radius-xs)] py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>
                      <span className="block text-lg font-semibold leading-snug group-hover:text-[var(--color-primary)]">
                        {item.question}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {item.tool}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[var(--color-primary)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <Section aria-labelledby="routes-title">
        <SectionHeading
          id="routes-title"
          title={copy.routes.title}
          description={copy.routes.description}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {copy.routes.items.map((route, index) => (
            <div
              key={route.title}
              className={cn("rounded-[2rem] p-6 sm:p-10", routeStyles[index])}
            >
              <h3 className="max-w-[24ch] text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.15]">
                {route.title}
              </h3>
              <p className="mt-3 max-w-[60ch] text-lg leading-8">
                {route.text}
              </p>
              <ol
                className={cn(
                  "mt-7 grid gap-x-8 gap-y-5",
                  index === 0 && "md:grid-cols-3"
                )}
              >
                {route.steps.map((step, stepIndex) => (
                  <li
                    key={step.href}
                    className="border-t-2 border-current/30 pt-4"
                  >
                    <Link
                      href={step.href}
                      className="inline-flex min-h-11 items-center rounded-[var(--radius-xs)] text-lg font-bold underline decoration-current/40 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                    >
                      {stepIndex + 1}. {step.label}
                    </Link>
                    <p className="mt-1 max-w-[46ch] leading-7">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section spacing="sm" className="pt-0 sm:pt-0">
        <GuideSections locale={locale} sections={toolsHubGuide} />
      </Section>

      <FaqSection locale={locale} items={toolsHubFaqs} />

      <CtaBand
        locale={locale}
        title={copy.cta.title}
        description={copy.cta.description}
        whatsappMessage={copy.cta.whatsapp}
        placement="tools-hub"
      />
    </main>
  );
}
