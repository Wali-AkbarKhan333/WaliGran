import type {
  MetadataRoute,
} from "next";

import {
  careerPathRepository,
  cityRepository,
  companyRepository,
  industryRepository,
  resourceRepository,
  solutionRepository,
  universityRepository,
} from "@/data/repositories";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://waligran.com"
).replace(/\/+$/, "");

const locales = [
  "en",
  "ar",
] as const;

const staticRoutes = [
  "",
  "/about",
  "/career-paths",
  "/cities",
  "/companies",
  "/consultation",
  "/contact",
  "/industries",
  "/pricing",
  "/resources",
  "/solutions",
  "/tools",
  "/universities",
  "/privacy",
  "/terms",
  "/accessibility",

  "/tools/ats-scanner",
  "/tools/career-advisor",
  "/tools/career-match",
  "/tools/cover-letter",
  "/tools/cv-analyzer",
  "/tools/interview-coach",
  "/tools/skills-gap",
] as const;

export default async function sitemap():
  Promise<MetadataRoute.Sitemap> {
  const [
    careerPaths,
    cities,
    companies,
    industries,
    resources,
    solutions,
    universities,
  ] = await Promise.all([
    careerPathRepository.getAll(),
    cityRepository.getAll(),
    companyRepository.getAll(),
    industryRepository.getAll(),
    resourceRepository.getAll(),
    solutionRepository.getAll(),
    universityRepository.getAll(),
  ]);

  const dynamicRoutes = [
    ...careerPaths.map(
      (item) =>
        `/career-paths/${item.slug}`
    ),

    ...cities.map(
      (item) =>
        `/cities/${item.slug}`
    ),

    ...companies.map(
      (item) =>
        `/companies/${item.slug}`
    ),

    ...industries.map(
      (item) =>
        `/industries/${item.slug}`
    ),

    ...resources.map(
      (item) =>
        `/resources/${item.slug}`
    ),

    ...solutions.map(
      (item) =>
        `/solutions/${item.slug}`
    ),

    ...universities.map(
      (item) =>
        `/universities/${item.slug}`
    ),
  ];

  const routes = [
    ...staticRoutes,
    ...dynamicRoutes,
  ];

  return routes.flatMap(
    (route): MetadataRoute.Sitemap =>
      locales.map((locale) => {
        const url =
          `${siteUrl}/${locale}${route}`;

        return {
          url,

          alternates: {
            languages: {
              en:
                `${siteUrl}/en${route}`,

              ar:
                `${siteUrl}/ar${route}`,

              "x-default":
                `${siteUrl}/ar${route}`,
            },
          },
        };
      })
  );
}