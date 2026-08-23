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
  "https://www.waligran.com"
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
      (item) => ({
        path: `/career-paths/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...cities.map(
      (item) => ({
        path: `/cities/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...companies.map(
      (item) => ({
        path: `/companies/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...industries.map(
      (item) => ({
        path: `/industries/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...resources.map(
      (item) => ({
        path: `/resources/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...solutions.map(
      (item) => ({
        path: `/solutions/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),

    ...universities.map(
      (item) => ({
        path: `/universities/${item.slug}`,
        lastModified: new Date(item.updatedAt),
      })
    ),
  ];

  const routes = [
    ...staticRoutes.map((path) => ({
      path,
      lastModified: undefined,
    })),
    ...dynamicRoutes,
  ];

  return routes.flatMap(
    ({ path, lastModified }): MetadataRoute.Sitemap =>
      locales.map((locale) => {
        const url =
          `${siteUrl}/${locale}${path}`;

        return {
          url,
          lastModified,

          alternates: {
            languages: {
              en:
                `${siteUrl}/en${path}`,

              ar:
                `${siteUrl}/ar${path}`,

              "x-default":
                `${siteUrl}/ar${path}`,
            },
          },
        };
      })
  );
}
