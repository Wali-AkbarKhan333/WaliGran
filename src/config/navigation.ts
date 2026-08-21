export type NavigationGroupKey =
  | "explore"
  | "services"
  | "careerTools"
  | "support";

export type NavigationSectionKey =
  | "careerPlanning"
  | "applicationsBranding"
  | "academicPortfolio";

export type NavigationLinkKey =
  | "careerPaths"
  | "industries"
  | "cities"
  | "companies"
  | "universities"
  | "careerConsultation"
  | "careerRoadmap"
  | "courseSelection"
  | "cvWriting"
  | "coverLetterWriting"
  | "linkedinOptimization"
  | "jobInternshipSearch"
  | "jobApplicationSupport"
  | "interviewPreparation"
  | "fypGuidance"
  | "portfolioReview"
  | "careerAdvisor"
  | "careerMatch"
  | "cvAnalyzer"
  | "atsScanner"
  | "coverLetter"
  | "interviewCoach"
  | "skillsGap"
  | "resources"
  | "pricing"
  | "consultation"
  | "about"
  | "contact";

export interface NavigationLink {
  key: NavigationLinkKey;
  href: string;
}

export interface NavigationSection {
  key: NavigationSectionKey;
  items: readonly NavigationLink[];
}

export interface NavigationGroup {
  key: NavigationGroupKey;
  items?: readonly NavigationLink[];
  sections?: readonly NavigationSection[];
}

export const primaryNavigation: readonly NavigationGroup[] = [
  {
    key: "explore",
    items: [
      {
        key: "careerPaths",
        href: "/career-paths",
      },
      {
        key: "industries",
        href: "/industries",
      },
      {
        key: "cities",
        href: "/cities",
      },
      {
        key: "companies",
        href: "/companies",
      },
      {
        key: "universities",
        href: "/universities",
      },
    ],
  },

  {
    key: "services",
    sections: [
      {
        key: "careerPlanning",
        items: [
          {
            key: "careerConsultation",
            href: "/solutions/career-consultation",
          },
          {
            key: "careerRoadmap",
            href: "/solutions/career-roadmap",
          },
          {
            key: "courseSelection",
            href: "/solutions/course-selection-career-alignment",
          },
        ],
      },

      {
        key: "applicationsBranding",
        items: [
          {
            key: "cvWriting",
            href: "/solutions/cv-writing",
          },
          {
            key: "coverLetterWriting",
            href: "/solutions/cover-letter-writing",
          },
          {
            key: "linkedinOptimization",
            href: "/solutions/linkedin-profile-optimization",
          },
          {
            key: "jobInternshipSearch",
            href: "/solutions/job-internship-search",
          },
          {
            key: "jobApplicationSupport",
            href: "/solutions/job-application-support",
          },
        ],
      },

      {
        key: "academicPortfolio",
        items: [
          {
            key: "interviewPreparation",
            href: "/solutions/interview-preparation",
          },
          {
            key: "fypGuidance",
            href: "/solutions/final-year-project-guidance",
          },
          {
            key: "portfolioReview",
            href: "/solutions/portfolio-github-review",
          },
        ],
      },
    ],
  },

  {
    key: "careerTools",
    items: [
      {
        key: "careerAdvisor",
        href: "/tools/career-advisor",
      },
      {
        key: "careerMatch",
        href: "/tools/career-match",
      },
      {
        key: "cvAnalyzer",
        href: "/tools/cv-analyzer",
      },
      {
        key: "atsScanner",
        href: "/tools/ats-scanner",
      },
      {
        key: "coverLetter",
        href: "/tools/cover-letter",
      },
      {
        key: "interviewCoach",
        href: "/tools/interview-coach",
      },
      {
        key: "skillsGap",
        href: "/tools/skills-gap",
      },
    ],
  },

  {
    key: "support",
    items: [
      {
        key: "resources",
        href: "/resources",
      },
      {
        key: "pricing",
        href: "/pricing",
      },
      {
        key: "consultation",
        href: "/consultation",
      },
      {
        key: "about",
        href: "/about",
      },
      {
        key: "contact",
        href: "/contact",
      },
    ],
  },
] as const;