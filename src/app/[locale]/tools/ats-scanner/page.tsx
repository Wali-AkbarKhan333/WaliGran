import type { Metadata } from "next";

import {
  createCareerToolMetadata,
  renderCareerToolPage,
} from "@/lib/career-tool-route";

interface PageProps {
  params: Promise<{
    locale: string;
  }>;
}

const toolSlug = "ats-scanner";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  return createCareerToolMetadata({
    locale,
    slug: toolSlug,
  });
}

export default async function AtsScannerPage({
  params,
}: Readonly<PageProps>) {
  const { locale } = await params;

  return renderCareerToolPage({
    locale,
    slug: toolSlug,
  });
}