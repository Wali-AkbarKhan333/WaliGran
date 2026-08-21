import type { Metadata } from "next";

import {
  createCareerToolMetadata,
  renderCareerToolPage,
} from "@/lib/career-tool-route";

interface InterviewCoachPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export async function generateMetadata({
  params,
}: InterviewCoachPageProps): Promise<Metadata> {
  const { locale } = await params;

  return createCareerToolMetadata({
    locale,
    slug: "interview-coach",
  });
}

export default async function InterviewCoachPage({
  params,
}: Readonly<InterviewCoachPageProps>) {
  const { locale } = await params;

  return renderCareerToolPage({
    locale,
    slug: "interview-coach",
  });
}