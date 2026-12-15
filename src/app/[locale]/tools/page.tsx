import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ToolsHubPage } from "@/components/tools/ToolsHubPage";
import { createToolMetadata } from "@/lib/career-tool-route";
import { normalizeLocale } from "@/lib/localization";
import { messages } from "@/messages";

interface ToolsRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ToolsRouteProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);

  return createToolMetadata({
    locale,
    path: "/tools",
    ...messages[locale].CareerTools.metadata,
  });
}

export default async function ToolsRoute({
  params,
}: Readonly<ToolsRouteProps>) {
  const locale = normalizeLocale((await params).locale);

  setRequestLocale(locale);

  return (
    <ToolsHubPage
      locale={locale}
      copy={messages[locale].CareerTools}
      crumb={messages[locale].CareerToolDetail.crumb}
    />
  );
}
