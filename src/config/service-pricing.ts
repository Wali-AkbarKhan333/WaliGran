export type PricingCategory =
  | "career"
  | "branding"
  | "jobSearch"
  | "academic"
  | "portfolio"
  | "freeTools";

export type PricingType =
  | "fixed"
  | "starting"
  | "range"
  | "free";

export interface ServicePricingItem {
  key: string;
  category: PricingCategory;
  price?: number;
  maxPrice?: number;
  pricingType: PricingType;
  href: string;
  featured?: boolean;
  noteKey?: string;
}

export const servicePricing: readonly ServicePricingItem[] = [
  // Career strategy
  {
    key: "careerConsultation",
    category: "career",
    price: 500,
    pricingType: "fixed",
    href: "/solutions/career-consultation",
    featured: true,
  },
  {
    key: "careerRoadmap",
    category: "career",
    price: 300,
    pricingType: "fixed",
    href: "/solutions/career-roadmap",
  },
  {
    key: "courseSelection",
    category: "career",
    price: 200,
    pricingType: "fixed",
    href: "/solutions/course-selection-career-alignment",
  },

  // CV and professional branding
  {
    key: "cvWriting",
    category: "branding",
    price: 250,
    pricingType: "fixed",
    href: "/solutions/cv-writing",
    featured: true,
  },
  {
    key: "cvCustomization",
    category: "branding",
    price: 250,
    pricingType: "fixed",
    href: "/consultation",
  },
  {
    key: "coverLetterWriting",
    category: "branding",
    price: 100,
    pricingType: "fixed",
    href: "/solutions/cover-letter-writing",
  },
  {
    key: "linkedinCreation",
    category: "branding",
    price: 400,
    pricingType: "fixed",
    href: "/solutions/linkedin-profile-optimization",
    featured: true,
  },
  {
    key: "linkedinReview",
    category: "branding",
    price: 150,
    pricingType: "fixed",
    href: "/solutions/linkedin-profile-optimization",
  },

  // Job search
  {
    key: "jobSearchStrategy",
    category: "jobSearch",
    price: 200,
    pricingType: "fixed",
    href: "/solutions/job-internship-search",
  },
  {
    key: "applications5",
    category: "jobSearch",
    price: 250,
    pricingType: "fixed",
    href: "/solutions/job-application-support",
    noteKey: "applicationCvNote",
  },
  {
    key: "applications10",
    category: "jobSearch",
    price: 485,
    pricingType: "fixed",
    href: "/solutions/job-application-support",
    featured: true,
    noteKey: "applicationCvNote",
  },
  {
    key: "applications20",
    category: "jobSearch",
    price: 900,
    pricingType: "fixed",
    href: "/solutions/job-application-support",
    noteKey: "applicationCvNote",
  },
  {
    key: "mockInterview",
    category: "jobSearch",
    price: 300,
    pricingType: "fixed",
    href: "/solutions/interview-preparation",
  },

 // Graduation / senior project guidance
  {
    key: "fypDirection",
    category: "academic",
    price: 400,
    pricingType: "fixed",
    href: "/solutions/final-year-project-guidance",
    featured: true,
  },
  {
    key: "fypEndToEnd",
    category: "academic",
    price: 1500,
    maxPrice: 3000,
    pricingType: "range",
    href: "/solutions/final-year-project-guidance",
    noteKey: "fypScopeNote",
  },

  // Portfolio
  {
    key: "portfolioReview",
    category: "portfolio",
    price: 200,
    pricingType: "fixed",
    href: "/solutions/portfolio-github-review",
  },

 // Career tools
  {
    key: "careerAdvisor",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/career-advisor",
  },
  {
    key: "careerMatch",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/career-match",
  },
  {
    key: "atsScanner",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/ats-scanner",
  },
  {
    key: "cvAnalyzer",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/cv-analyzer",
  },
  {
    key: "skillsGap",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/skills-gap",
  },
  {
    key: "interviewCoach",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/interview-coach",
  },
  {
    key: "coverLetterGenerator",
    category: "freeTools",
    pricingType: "free",
    href: "/tools/cover-letter",
  },
] as const;
