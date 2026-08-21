import type { Metadata } from "next";

import {
  createCareerToolMetadata,
  renderCareerToolPage,
} from "@/lib/career-tool-route";

interface CvAnalyzerPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: CvAnalyzerPageProps): Promise<Metadata> {
  const { locale } = await params;

  return createCareerToolMetadata({
    locale,
    slug: "cv-analyzer",
  });
}

export default async function CvAnalyzerPage({
  params,
}: Readonly<CvAnalyzerPageProps>) {
  const { locale } = await params;

  return renderCareerToolPage({
    locale,
    slug: "cv-analyzer",
  });
}