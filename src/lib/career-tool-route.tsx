import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  CareerToolDetailPage,
  type CareerToolDetailTranslations,
} from "@/components/tools/CareerToolDetailPage";
import { careerToolRepository } from "@/data/repositories";
import {
  getLocalizedList,
  getLocalizedText,
  normalizeLocale,
} from "@/lib/localization";
import { CareerAdvisorWorkspace } from "@/components/tools/career-advisor/CareerAdvisorWorkspace";
import { CareerMatchWorkspace } from "@/components/tools/career-match/CareerMatchWorkspace";
import { SkillsGapWorkspace } from "@/components/tools/skills-gap/SkillsGapWorkspace";
import { CvAnalyzerWorkspace } from "@/components/tools/cv-analyzer/CvAnalyzerWorkspace";

import type { CvAnalyzerFormTranslations } from "@/components/tools/cv-analyzer/CvAnalyzerForm";

import { AtsScannerWorkspace } from "@/components/tools/ats-scanner/AtsScannerWorkspace";

import { CoverLetterWorkspace } from "@/components/tools/cover-letter/CoverLetterWorkspace";
import { InterviewCoachWorkspace } from "@/components/tools/interview-coach/InterviewCoachWorkspace";

import type { InterviewCoachSetupTranslations } from "@/components/tools/interview-coach/InterviewCoachSetup";

import type { InterviewCoachSessionTranslations } from "@/components/tools/interview-coach/InterviewCoachSession";

import type { InterviewCoachSummaryTranslations } from "@/components/tools/interview-coach/InterviewCoachSummary";

import type { CoverLetterFormTranslations } from "@/components/tools/cover-letter/CoverLetterForm";
import type { AtsScannerFormTranslations } from "@/components/tools/ats-scanner/AtsScannerForm";

import type { SkillsGapAssessmentTranslations } from "@/components/tools/skills-gap/SkillsGapAssessment";

import type { CareerMatchAssessmentTranslations } from "@/components/tools/career-match/CareerMatchAssessment";
import type { CareerAdvisorQuestionnaireTranslations } from "@/components/tools/career-advisor/CareerAdvisorQuestionnaire";

interface CareerToolRouteParameters {
  locale: string;
  slug: string;
}

export async function createCareerToolMetadata({
  locale,
  slug,
}: CareerToolRouteParameters): Promise<Metadata> {
  const currentLocale =
    normalizeLocale(locale);

  const tool =
    await careerToolRepository.getBySlug(slug);

  if (!tool) {
    return {};
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.waligran.com";

  const pageUrl =
    `${siteUrl}/${currentLocale}/tools/${tool.slug}`;

  const socialImageUrl =
    `${siteUrl}/brand/waligran-social.png`;

  const title =
    getLocalizedText(
      tool.seo.title,
      currentLocale
    );

  const description =
    getLocalizedText(
      tool.seo.description,
      currentLocale
    );

  return {
    title,

    description,

    keywords: tool.seo.keywords
      ? [
          ...getLocalizedList(
            tool.seo.keywords,
            currentLocale
          ),
        ]
      : undefined,

    alternates: {
      canonical: pageUrl,

      languages: {
        en:
          `${siteUrl}/en/tools/${tool.slug}`,

        ar:
          `${siteUrl}/ar/tools/${tool.slug}`,

        "x-default":
          `${siteUrl}/ar/tools/${tool.slug}`,
      },
    },

    openGraph: {
      type: "website",

      title,

      description,

      url: pageUrl,

      siteName: "Wali Gran",

      locale:
        currentLocale === "ar"
          ? "ar_SA"
          : "en_SA",

      alternateLocale: [
        currentLocale === "ar"
          ? "en_SA"
          : "ar_SA",
      ],

      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt:
            "Wali Gran - Your Career. Our Guidance.",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title,

      description,

      images: [socialImageUrl],
    },
  };
}

export async function renderCareerToolPage({
  locale,
  slug,
}: CareerToolRouteParameters) {
  const currentLocale = normalizeLocale(locale);

  setRequestLocale(currentLocale);

  const tool = await careerToolRepository.getBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = await careerToolRepository.getRelated(tool.id, 2);

  const t = await getTranslations("CareerToolDetail");
  const careerAdvisorT =
    slug === "career-advisor"
      ? await getTranslations("CareerAdvisorQuestionnaire")
      : null;

  const careerMatchT =
    slug === "career-match"
      ? await getTranslations("CareerMatchAssessment")
      : null;

  const skillsGapT =
    slug === "skills-gap" ? await getTranslations("SkillsGapAssessment") : null;

  const cvAnalyzerT =
    slug === "cv-analyzer" ? await getTranslations("CvAnalyzer") : null;
  const atsScannerT =
    slug === "ats-scanner" ? await getTranslations("AtsScanner") : null;

  const coverLetterT =
    slug === "cover-letter"
      ? await getTranslations("CoverLetterBuilder")
      : null;

  const interviewCoachT =
    slug === "interview-coach" ? await getTranslations("InterviewCoach") : null;

  const translations: CareerToolDetailTranslations = {
    breadcrumbHome: t("breadcrumb.home"),

    breadcrumbTools: t("breadcrumb.tools"),

    overview: t("sections.overview"),

    inputs: t("sections.inputs"),

    outputs: t("sections.outputs"),

    steps: t("sections.steps"),

    benefits: t("sections.benefits"),

    suitableFor: t("sections.suitableFor"),

    privacy: t("sections.privacy"),

    limitations: t("sections.limitations"),

    relatedTools: t("sections.relatedTools"),

    required: t("labels.required"),

    optional: t("labels.optional"),

    step: t("labels.step"),

    estimatedTime: t("labels.estimatedTime"),

    fileUpload: t("labels.fileUpload"),

    noAccount: t("labels.noAccount"),

    openWorkspace: t("actions.openWorkspace"),

    backToTools: t("actions.backToTools"),

    relatedToolAction: t("actions.viewRelated"),

    workspaceTitle: t("workspace.title"),

    workspaceDescription: t("workspace.description"),

    workspaceAvailable: t("workspace.available"),

    workspaceComingSoon: t("workspace.comingSoon"),

    workspaceMaintenance: t("workspace.maintenance"),

    workspacePrivacy: t("workspace.privacy"),

    workspaceStart: t("workspace.start"),

    disclaimer: t("disclaimer"),
  };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.waligran.com";

  const pageUrl = `${siteUrl}/${currentLocale}/tools/${tool.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",

    name: getLocalizedText(tool.name, currentLocale),

    description: getLocalizedText(tool.description, currentLocale),

    applicationCategory: "BusinessApplication",

    operatingSystem: "Web",

    url: pageUrl,

    inLanguage: currentLocale === "ar" ? "ar-SA" : "en-SA",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "SAR",
    },

    publisher: {
      "@type": "Organization",
      name: "Wali Gran",
      url: siteUrl,
    },
  };

  const customWorkspace = careerAdvisorT ? (
    <CareerAdvisorWorkspace
      locale={currentLocale}
      translations={{
        questionnaire: createCareerAdvisorTranslations(careerAdvisorT),

        results: {
          title: careerAdvisorT("results.title"),

          description: careerAdvisorT("results.description"),

          strongestDirections: careerAdvisorT("results.strongestDirections"),

          matchLabel: careerAdvisorT("results.matchLabel"),

          strengths: careerAdvisorT("results.strengths"),

          developmentPriorities: careerAdvisorT(
            "results.developmentPriorities"
          ),

          nextSteps: careerAdvisorT("results.nextSteps"),

          explorePath: careerAdvisorT("results.explorePath"),

          restart: careerAdvisorT("results.restart"),
        },
      }}
    />
  ) : careerMatchT ? (
    <CareerMatchWorkspace
      locale={currentLocale}
      translations={{
        assessment: createCareerMatchTranslations(careerMatchT),

        results: {
          title: careerMatchT("results.title"),

          strongestMatches: careerMatchT("results.strongestMatches"),

          alignment: careerMatchT("results.alignment"),

          whyMatch: careerMatchT("results.whyMatch"),

          strengths: careerMatchT("results.strengths"),

          recommendations: careerMatchT("results.recommendations"),

          cautions: careerMatchT("results.cautions"),

          explorePath: careerMatchT("results.explorePath"),

          restart: careerMatchT("results.restart"),
        },
      }}
    />
  ) : skillsGapT ? (
    <SkillsGapWorkspace
      locale={currentLocale}
      translations={{
        assessment: createSkillsGapTranslations(skillsGapT),

        results: {
          title: skillsGapT("results.title"),

          readiness: skillsGapT("results.readiness"),

          strengths: skillsGapT("results.strengths"),

          developing: skillsGapT("results.developing"),

          priorityGaps: skillsGapT("results.priorityGaps"),

          noStrengths: skillsGapT("results.noStrengths"),

          noDevelopingSkills: skillsGapT("results.noDevelopingSkills"),

          noPriorityGaps: skillsGapT("results.noPriorityGaps"),

          evidenceLevel: skillsGapT("results.evidenceLevel"),

          requiredImportance: skillsGapT("results.requiredImportance"),

          recommendations: skillsGapT("results.recommendations"),

          developmentPlan: skillsGapT("results.developmentPlan"),

          expectedOutcome: skillsGapT("results.expectedOutcome"),

          cautions: skillsGapT("results.cautions"),

          explorePath: skillsGapT("results.explorePath"),

          restart: skillsGapT("results.restart"),
        },
      }}
    />
  ) : cvAnalyzerT ? (
    <CvAnalyzerWorkspace
      locale={currentLocale}
      translations={{
        form: createCvAnalyzerTranslations(cvAnalyzerT),

        results: {
          title: cvAnalyzerT("results.title"),

          overallScore: cvAnalyzerT("results.overallScore"),

          wordCount: cvAnalyzerT("results.wordCount"),

          detectedSections: cvAnalyzerT("results.detectedSections"),

          missingSections: cvAnalyzerT("results.missingSections"),

          sectionScores: cvAnalyzerT("results.sectionScores"),

          strengths: cvAnalyzerT("results.strengths"),

          improvements: cvAnalyzerT("results.improvements"),

          recommendedActions: cvAnalyzerT("results.recommendedActions"),

          matchedKeywords: cvAnalyzerT("results.matchedKeywords"),

          missingKeywords: cvAnalyzerT("results.missingKeywords"),

          noKeywords: cvAnalyzerT("results.noKeywords"),

          restart: cvAnalyzerT("results.restart"),
        },
      }}
    />
  ) : atsScannerT ? (
    <AtsScannerWorkspace
      locale={currentLocale}
      translations={{
        form: createAtsScannerTranslations(atsScannerT),

        results: {
          title: atsScannerT("results.title"),

          overallScore: atsScannerT("results.overallScore"),

          keywordScore: atsScannerT("results.keywordScore"),

          formattingScore: atsScannerT("results.formattingScore"),

          evidenceScore: atsScannerT("results.evidenceScore"),

          readabilityScore: atsScannerT("results.readabilityScore"),

          cvWordCount: atsScannerT("results.cvWordCount"),

          jobWordCount: atsScannerT("results.jobWordCount"),

          detailedReview: atsScannerT("results.detailedReview"),

          strengths: atsScannerT("results.strengths"),

          improvements: atsScannerT("results.improvements"),

          recommendations: atsScannerT("results.recommendations"),

          matchedKeywords: atsScannerT("results.matchedKeywords"),

          missingKeywords: atsScannerT("results.missingKeywords"),

          keywordImportance: atsScannerT("results.keywordImportance"),

          cvOccurrences: atsScannerT("results.cvOccurrences"),

          jobOccurrences: atsScannerT("results.jobOccurrences"),

          noKeywords: atsScannerT("results.noKeywords"),

          restart: atsScannerT("results.restart"),
        },
      }}
    />
  ) : coverLetterT ? (
    <CoverLetterWorkspace
      locale={currentLocale}
      translations={{
        form: createCoverLetterTranslations(coverLetterT),

        result: {
          title: coverLetterT("result.title"),

          wordCount: coverLetterT("result.wordCount"),

          generatedLetter: coverLetterT("result.generatedLetter"),

          matchedKeywords: coverLetterT("result.matchedKeywords"),

          missingKeywords: coverLetterT("result.missingKeywords"),

          recommendations: coverLetterT("result.recommendations"),

          noKeywords: coverLetterT("result.noKeywords"),

          copy: coverLetterT("actions.copy"),

          copied: coverLetterT("actions.copied"),

          restart: coverLetterT("actions.restart"),
        },
      }}
    />
  ) : interviewCoachT ? (
    <InterviewCoachWorkspace
      locale={currentLocale}
      translations={{
        setup: createInterviewCoachSetupTranslations(interviewCoachT),

        session: createInterviewCoachSessionTranslations(interviewCoachT),

        summary: createInterviewCoachSummaryTranslations(interviewCoachT),
      }}
    />
  ) : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <CareerToolDetailPage
        locale={currentLocale}
        tool={tool}
        relatedTools={relatedTools}
        translations={translations}
        customWorkspace={customWorkspace}
      />
    </>
  );
}
type TranslationFunction = (key: string) => string;

function createCareerAdvisorTranslations(
  t: TranslationFunction
): CareerAdvisorQuestionnaireTranslations {
  return {
    progress: t("progress"),
    step: t("step"),
    of: t("of"),

    previous: t("actions.previous"),
    next: t("actions.next"),
    analyze: t("actions.analyze"),
    analyzing: t("actions.analyzing"),

    requiredMessage: t("validation.required"),

    selectAtLeastOne: t("validation.selectAtLeastOne"),

    requestError: t("validation.requestError"),

    steps: {
      background: {
        title: t("steps.background.title"),

        description: t("steps.background.description"),
      },

      interests: {
        title: t("steps.interests.title"),

        description: t("steps.interests.description"),
      },

      strengths: {
        title: t("steps.strengths.title"),

        description: t("steps.strengths.description"),
      },

      preferences: {
        title: t("steps.preferences.title"),

        description: t("steps.preferences.description"),
      },

      goals: {
        title: t("steps.goals.title"),

        description: t("steps.goals.description"),
      },
    },

    fields: {
      educationLevel: t("fields.educationLevel"),

      fieldOfStudy: t("fields.fieldOfStudy"),

      fieldOfStudyPlaceholder: t("fields.fieldOfStudyPlaceholder"),

      experienceLevel: t("fields.experienceLevel"),

      interests: t("fields.interests"),

      strengths: t("fields.strengths"),

      priorities: t("fields.priorities"),

      preferredEnvironment: t("fields.preferredEnvironment"),

      preferredEnvironmentPlaceholder: t(
        "fields.preferredEnvironmentPlaceholder"
      ),

      currentSkills: t("fields.currentSkills"),

      currentSkillsPlaceholder: t("fields.currentSkillsPlaceholder"),

      careerGoal: t("fields.careerGoal"),

      careerGoalPlaceholder: t("fields.careerGoalPlaceholder"),
    },

    educationOptions: {
      secondary: t("education.secondary"),

      diploma: t("education.diploma"),

      bachelor: t("education.bachelor"),

      master: t("education.master"),

      doctorate: t("education.doctorate"),

      other: t("education.other"),
    },

    experienceOptions: {
      none: t("experience.none"),

      "less-than-one": t("experience.lessThanOne"),

      "one-to-three": t("experience.oneToThree"),

      "three-to-five": t("experience.threeToFive"),

      "more-than-five": t("experience.moreThanFive"),
    },

    preferenceOptions: {
      "technical-problems": t("preferences.technicalProblems"),

      "data-and-research": t("preferences.dataResearch"),

      "security-and-risk": t("preferences.securityRisk"),

      "people-and-leadership": t("preferences.peopleLeadership"),

      "planning-and-coordination": t("preferences.planningCoordination"),

      "communication-and-creativity": t("preferences.communicationCreativity"),
    },

    priorityOptions: {
      growth: t("priorities.growth"),

      income: t("priorities.income"),

      stability: t("priorities.stability"),

      flexibility: t("priorities.flexibility"),

      leadership: t("priorities.leadership"),

      specialization: t("priorities.specialization"),
    },
  };
}

function createCareerMatchTranslations(
  t: TranslationFunction
): CareerMatchAssessmentTranslations {
  return {
    progress: t("progress"),
    step: t("step"),
    of: t("of"),

    previous: t("actions.previous"),
    next: t("actions.next"),
    analyze: t("actions.analyze"),
    analyzing: t("actions.analyzing"),

    selectAtLeastOne: t("validation.selectAtLeastOne"),

    requiredMessage: t("validation.required"),

    requestError: t("validation.requestError"),

    steps: {
      interests: {
        title: t("steps.interests.title"),

        description: t("steps.interests.description"),
      },

      skills: {
        title: t("steps.skills.title"),

        description: t("steps.skills.description"),
      },

      environment: {
        title: t("steps.environment.title"),

        description: t("steps.environment.description"),
      },

      reflection: {
        title: t("steps.reflection.title"),

        description: t("steps.reflection.description"),
      },
    },

    fields: {
      interests: t("fields.interests"),

      skills: t("fields.skills"),

      environments: t("fields.environments"),

      strongestAchievement: t("fields.strongestAchievement"),

      strongestAchievementPlaceholder: t(
        "fields.strongestAchievementPlaceholder"
      ),

      preferredTasks: t("fields.preferredTasks"),

      preferredTasksPlaceholder: t("fields.preferredTasksPlaceholder"),

      careerConcern: t("fields.careerConcern"),

      careerConcernPlaceholder: t("fields.careerConcernPlaceholder"),
    },

    interestOptions: {
      "build-technology": t("interests.buildTechnology"),

      "analyze-information": t("interests.analyzeInformation"),

      "protect-systems": t("interests.protectSystems"),

      "organize-delivery": t("interests.organizeDelivery"),

      "improve-business": t("interests.improveBusiness"),

      "communicate-creatively": t("interests.communicateCreatively"),
    },

    skillOptions: {
      programming: t("skills.programming"),

      "data-analysis": t("skills.dataAnalysis"),

      "security-awareness": t("skills.securityAwareness"),

      planning: t("skills.planning"),

      "business-thinking": t("skills.businessThinking"),

      communication: t("skills.communication"),
    },

    environmentOptions: {
      "independent-focus": t("environments.independentFocus"),

      "team-collaboration": t("environments.teamCollaboration"),

      "structured-process": t("environments.structuredProcess"),

      "fast-changing": t("environments.fastChanging"),

      "client-facing": t("environments.clientFacing"),

      "research-oriented": t("environments.researchOriented"),
    },
  };
}

function createSkillsGapTranslations(
  t: TranslationFunction
): SkillsGapAssessmentTranslations {
  return {
    progress: t("progress"),
    step: t("step"),
    of: t("of"),

    previous: t("actions.previous"),
    next: t("actions.next"),
    analyze: t("actions.analyze"),
    analyzing: t("actions.analyzing"),

    requiredMessage: t("validation.required"),

    selectAtLeastOne: t("validation.selectAtLeastOne"),

    invalidHours: t("validation.invalidHours"),

    requestError: t("validation.requestError"),

    steps: {
      target: {
        title: t("steps.target.title"),

        description: t("steps.target.description"),
      },

      skills: {
        title: t("steps.skills.title"),

        description: t("steps.skills.description"),
      },

      evidence: {
        title: t("steps.evidence.title"),

        description: t("steps.evidence.description"),
      },

      plan: {
        title: t("steps.plan.title"),

        description: t("steps.plan.description"),
      },
    },

    fields: {
      targetRole: t("fields.targetRole"),

      currentSkills: t("fields.currentSkills"),

      additionalSkills: t("fields.additionalSkills"),

      additionalSkillsPlaceholder: t("fields.additionalSkillsPlaceholder"),

      strongestProject: t("fields.strongestProject"),

      strongestProjectPlaceholder: t("fields.strongestProjectPlaceholder"),

      currentExperience: t("fields.currentExperience"),

      currentExperiencePlaceholder: t("fields.currentExperiencePlaceholder"),

      weeklyHours: t("fields.weeklyHours"),

      timeline: t("fields.timeline"),

      developmentGoal: t("fields.developmentGoal"),

      developmentGoalPlaceholder: t("fields.developmentGoalPlaceholder"),
    },

    roleOptions: {
      "software-engineer": t("roles.softwareEngineer"),

      "data-analyst": t("roles.dataAnalyst"),

      "cybersecurity-specialist": t("roles.cybersecuritySpecialist"),

      "project-coordinator": t("roles.projectCoordinator"),

      "business-analyst": t("roles.businessAnalyst"),

      "digital-marketing-specialist": t("roles.digitalMarketingSpecialist"),
    },

    skillOptions: {
      programming: t("skills.programming"),

      "web-development": t("skills.webDevelopment"),

      databases: t("skills.databases"),

      "data-analysis": t("skills.dataAnalysis"),

      statistics: t("skills.statistics"),

      "data-visualization": t("skills.dataVisualization"),

      networking: t("skills.networking"),

      cybersecurity: t("skills.cybersecurity"),

      "risk-management": t("skills.riskManagement"),

      "project-planning": t("skills.projectPlanning"),

      "requirements-analysis": t("skills.requirementsAnalysis"),

      "business-processes": t("skills.businessProcesses"),

      "digital-marketing": t("skills.digitalMarketing"),

      "content-creation": t("skills.contentCreation"),

      communication: t("skills.communication"),

      english: t("skills.english"),

      teamwork: t("skills.teamwork"),

      "problem-solving": t("skills.problemSolving"),
    },

    evidenceOptions: {
      none: t("evidence.none"),

      basic: t("evidence.basic"),

      academic: t("evidence.academic"),

      project: t("evidence.project"),

      professional: t("evidence.professional"),
    },

    timelineOptions: {
      "four-weeks": t("timelines.fourWeeks"),

      "eight-weeks": t("timelines.eightWeeks"),

      "twelve-weeks": t("timelines.twelveWeeks"),

      "six-months": t("timelines.sixMonths"),
    },
  };
}
function createCvAnalyzerTranslations(
  t: TranslationFunction
): CvAnalyzerFormTranslations {
  return {
    title: t("form.title"),
    description: t("form.description"),
    documentUpload: createDocumentUploadTranslations(t),

    cvText: t("form.cvText"),

    cvTextPlaceholder: t("form.cvTextPlaceholder"),

    targetRole: t("form.targetRole"),

    targetRolePlaceholder: t("form.targetRolePlaceholder"),

    jobDescription: t("form.jobDescription"),

    jobDescriptionPlaceholder: t("form.jobDescriptionPlaceholder"),

    experienceLevel: t("form.experienceLevel"),

    analyze: t("actions.analyze"),

    analyzing: t("actions.analyzing"),

    requiredError: t("validation.required"),

    minimumLengthError: t("validation.minimumLength"),

    requestError: t("validation.requestError"),

    experienceOptions: {
      student: t("experience.student"),

      graduate: t("experience.graduate"),

      junior: t("experience.junior"),

      "mid-level": t("experience.midLevel"),

      senior: t("experience.senior"),
    },
  };
}
function createAtsScannerTranslations(
  t: TranslationFunction
): AtsScannerFormTranslations {
  return {
    title: t("form.title"),

    description: t("form.description"),
    documentUpload: createDocumentUploadTranslations(t),

    cvText: t("form.cvText"),

    cvTextPlaceholder: t("form.cvTextPlaceholder"),

    targetRole: t("form.targetRole"),

    targetRolePlaceholder: t("form.targetRolePlaceholder"),

    jobDescription: t("form.jobDescription"),

    jobDescriptionPlaceholder: t("form.jobDescriptionPlaceholder"),

    experienceLevel: t("form.experienceLevel"),

    scan: t("actions.scan"),

    scanning: t("actions.scanning"),

    requiredError: t("validation.required"),

    cvLengthError: t("validation.cvLength"),

    jobLengthError: t("validation.jobLength"),

    requestError: t("validation.requestError"),

    experienceOptions: {
      student: t("experience.student"),

      graduate: t("experience.graduate"),

      junior: t("experience.junior"),

      "mid-level": t("experience.midLevel"),

      senior: t("experience.senior"),
    },
  };
}
function createCoverLetterTranslations(
  t: TranslationFunction
): CoverLetterFormTranslations {
  return {
    title: t("form.title"),

    description: t("form.description"),

    applicantName: t("form.applicantName"),

    applicantNamePlaceholder: t("form.applicantNamePlaceholder"),

    targetRole: t("form.targetRole"),

    targetRolePlaceholder: t("form.targetRolePlaceholder"),

    companyName: t("form.companyName"),

    companyNamePlaceholder: t("form.companyNamePlaceholder"),

    experienceLevel: t("form.experienceLevel"),

    tone: t("form.tone"),

    professionalSummary: t("form.professionalSummary"),

    professionalSummaryPlaceholder: t("form.professionalSummaryPlaceholder"),

    keySkills: t("form.keySkills"),

    keySkillsPlaceholder: t("form.keySkillsPlaceholder"),

    achievements: t("form.achievements"),

    achievementsPlaceholder: t("form.achievementsPlaceholder"),

    motivation: t("form.motivation"),

    motivationPlaceholder: t("form.motivationPlaceholder"),

    jobDescription: t("form.jobDescription"),

    jobDescriptionPlaceholder: t("form.jobDescriptionPlaceholder"),

    generate: t("actions.generate"),

    generating: t("actions.generating"),

    requiredError: t("validation.required"),

    minimumDetailError: t("validation.minimumDetail"),

    requestError: t("validation.requestError"),

    experienceOptions: {
      student: t("experience.student"),

      graduate: t("experience.graduate"),

      junior: t("experience.junior"),

      "mid-level": t("experience.midLevel"),

      senior: t("experience.senior"),
    },

    toneOptions: {
      professional: t("tones.professional"),

      confident: t("tones.confident"),

      concise: t("tones.concise"),

      enthusiastic: t("tones.enthusiastic"),
    },
  };
}
function createInterviewCoachSetupTranslations(
  t: TranslationFunction
): InterviewCoachSetupTranslations {
  return {
    title: t("setup.title"),

    description: t("setup.description"),

    targetRole: t("setup.targetRole"),

    targetRolePlaceholder: t("setup.targetRolePlaceholder"),

    industry: t("setup.industry"),

    industryPlaceholder: t("setup.industryPlaceholder"),

    experienceLevel: t("setup.experienceLevel"),

    focusAreas: t("setup.focusAreas"),

    jobDescription: t("setup.jobDescription"),

    jobDescriptionPlaceholder: t("setup.jobDescriptionPlaceholder"),

    backgroundSummary: t("setup.backgroundSummary"),

    backgroundSummaryPlaceholder: t("setup.backgroundSummaryPlaceholder"),

    questionCount: t("setup.questionCount"),

    start: t("actions.start"),

    starting: t("actions.starting"),

    requiredError: t("validation.required"),

    focusError: t("validation.focus"),

    backgroundLengthError: t("validation.backgroundLength"),

    requestError: t("validation.requestError"),

    experienceOptions: {
      student: t("experience.student"),

      graduate: t("experience.graduate"),

      junior: t("experience.junior"),

      "mid-level": t("experience.midLevel"),

      senior: t("experience.senior"),
    },

    focusOptions: {
      behavioral: t("focus.behavioral"),

      technical: t("focus.technical"),

      situational: t("focus.situational"),

      motivation: t("focus.motivation"),
    },
  };
}

function createInterviewCoachSessionTranslations(
  t: TranslationFunction
): InterviewCoachSessionTranslations {
  return {
    question: t("session.question"),

    of: t("session.of"),

    purpose: t("session.purpose"),

    answerGuidance: t("session.answerGuidance"),

    answerLabel: t("session.answerLabel"),

    answerPlaceholder: t("session.answerPlaceholder"),

    submit: t("actions.submitAnswer"),

    evaluating: t("actions.evaluating"),

    requiredError: t("validation.answerRequired"),

    minimumLengthError: t("validation.answerLength"),

    requestError: t("validation.requestError"),

    feedbackTitle: t("feedback.title"),

    overallScore: t("feedback.overallScore"),

    relevance: t("feedback.relevance"),

    structure: t("feedback.structure"),

    evidence: t("feedback.evidence"),

    clarity: t("feedback.clarity"),

    length: t("feedback.length"),

    wordCount: t("feedback.wordCount"),

    strengths: t("feedback.strengths"),

    improvements: t("feedback.improvements"),

    recommendedStructure: t("feedback.recommendedStructure"),

    improvedGuidance: t("feedback.improvedGuidance"),

    nextQuestion: t("actions.nextQuestion"),

    finishSession: t("actions.finishSession"),
  };
}

function createInterviewCoachSummaryTranslations(
  t: TranslationFunction
): InterviewCoachSummaryTranslations {
  return {
    title: t("summary.title"),

    averageScore: t("summary.averageScore"),

    strongestArea: t("summary.strongestArea"),

    developmentPriority: t("summary.developmentPriority"),

    strengths: t("summary.strengths"),

    improvements: t("summary.improvements"),

    nextSteps: t("summary.nextSteps"),

    answerReview: t("summary.answerReview"),

    question: t("summary.question"),

    score: t("summary.score"),

    restart: t("actions.restart"),
  };
}
function createDocumentUploadTranslations(t: TranslationFunction) {
  return {
    label: t("documentUpload.label"),

    description: t("documentUpload.description"),

    chooseFile: t("documentUpload.chooseFile"),

    replaceFile: t("documentUpload.replaceFile"),

    removeFile: t("documentUpload.removeFile"),

    extracting: t("documentUpload.extracting"),

    extracted: t("documentUpload.extracted"),

    supportedFiles: t("documentUpload.supportedFiles"),

    maximumSize: t("documentUpload.maximumSize"),

    fileName: t("documentUpload.fileName"),

    fileType: t("documentUpload.fileType"),

    pageCount: t("documentUpload.pageCount"),

    wordCount: t("documentUpload.wordCount"),

    invalidType: t("documentUpload.invalidType"),

    tooLarge: t("documentUpload.tooLarge"),

    extractionError: t("documentUpload.extractionError"),
  };
}
