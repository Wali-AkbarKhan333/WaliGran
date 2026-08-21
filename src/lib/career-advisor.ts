import type {
    CareerAdvisorAnswers,
    CareerAdvisorDirection,
    CareerAdvisorDirectionDefinition,
    CareerAdvisorResult,
    CareerAdvisorWorkPreference,
  } from "@/types/career-advisor";
  import type { Locale } from "@/types/common";
  
  export const careerAdvisorDirections:
    readonly CareerAdvisorDirectionDefinition[] = [
      {
        id: "software-development",
        title: {
          en: "Software Development",
          ar: "تطوير البرمجيات",
        },
        description: {
          en: "Designing, building, testing, and maintaining digital applications and software systems.",
          ar: "تصميم وبناء واختبار وصيانة التطبيقات الرقمية وأنظمة البرمجيات.",
        },
        relatedPathSlug: "software-engineer",
      },
      {
        id: "data-analytics",
        title: {
          en: "Data and Analytics",
          ar: "البيانات والتحليلات",
        },
        description: {
          en: "Using data, research, statistics, and analytical tools to support decisions and solve problems.",
          ar: "استخدام البيانات والبحث والإحصاء والأدوات التحليلية لدعم القرارات وحل المشكلات.",
        },
        relatedPathSlug: "data-analyst",
      },
      {
        id: "cybersecurity",
        title: {
          en: "Cybersecurity",
          ar: "الأمن السيبراني",
        },
        description: {
          en: "Protecting systems, networks, information, and organizations from digital risks and threats.",
          ar: "حماية الأنظمة والشبكات والمعلومات والمؤسسات من المخاطر والتهديدات الرقمية.",
        },
        relatedPathSlug: "cybersecurity-specialist",
      },
      {
        id: "business-management",
        title: {
          en: "Business and Management",
          ar: "الأعمال والإدارة",
        },
        description: {
          en: "Supporting organizational performance through leadership, operations, finance, and business decision-making.",
          ar: "دعم أداء المؤسسات من خلال القيادة والعمليات والتمويل واتخاذ القرارات التجارية.",
        },
      },
      {
        id: "project-management",
        title: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
        description: {
          en: "Planning, coordinating, monitoring, and delivering work across teams, budgets, and timelines.",
          ar: "تخطيط وتنسيق ومتابعة وتسليم الأعمال عبر الفرق والميزانيات والجداول الزمنية.",
        },
      },
      {
        id: "marketing-communication",
        title: {
          en: "Marketing and Communication",
          ar: "التسويق والاتصال",
        },
        description: {
          en: "Understanding audiences and creating messages, campaigns, content, and customer experiences.",
          ar: "فهم الجمهور وإنشاء الرسائل والحملات والمحتوى وتجارب العملاء.",
        },
      },
    ];
  
  const preferenceDirectionMap: Record<
    CareerAdvisorWorkPreference,
    readonly CareerAdvisorDirection[]
  > = {
    "technical-problems": [
      "software-development",
      "cybersecurity",
    ],
  
    "data-and-research": [
      "data-analytics",
      "software-development",
    ],
  
    "security-and-risk": [
      "cybersecurity",
      "project-management",
    ],
  
    "people-and-leadership": [
      "business-management",
      "project-management",
    ],
  
    "planning-and-coordination": [
      "project-management",
      "business-management",
    ],
  
    "communication-and-creativity": [
      "marketing-communication",
      "business-management",
    ],
  };
  
  interface AnalysisLabels {
    summary: {
      prefix: string;
      suffix: string;
    };
  
    strengths: Record<
      CareerAdvisorWorkPreference,
      string
    >;
  
    development: {
      technicalFoundation: string;
      practicalEvidence: string;
      communication: string;
      marketResearch: string;
      focusedGoal: string;
      experience: string;
    };
  
    nextSteps: {
      explorePath: string;
      completeProject: string;
      reviewVacancies: string;
      improveProfile: string;
      createPlan: string;
    };
  }
  
  const labels: Record<Locale, AnalysisLabels> = {
    en: {
      summary: {
        prefix:
          "Your answers show the strongest current alignment with",
        suffix:
          "These directions should be treated as starting points for practical exploration rather than final decisions.",
      },
  
      strengths: {
        "technical-problems":
          "Logical and technical problem solving",
        "data-and-research":
          "Analytical thinking and interest in evidence",
        "security-and-risk":
          "Risk awareness and attention to control",
        "people-and-leadership":
          "Leadership and people coordination",
        "planning-and-coordination":
          "Planning, organization, and follow-through",
        "communication-and-creativity":
          "Communication, creativity, and audience awareness",
      },
  
      development: {
        technicalFoundation:
          "Develop stronger technical foundations related to the selected direction.",
        practicalEvidence:
          "Build practical evidence through projects, case studies, internships, or volunteer work.",
        communication:
          "Improve professional communication, presentation, and business-writing skills.",
        marketResearch:
          "Research real vacancies to understand current employer expectations.",
        focusedGoal:
          "Convert the general career goal into a specific role, industry, and development timeline.",
        experience:
          "Gain practical exposure before making a major career decision.",
      },
  
      nextSteps: {
        explorePath:
          "Review the detailed career-path guides for the highest-ranked directions.",
        completeProject:
          "Complete one small practical project related to the strongest direction.",
        reviewVacancies:
          "Review at least ten relevant vacancies and record repeated skills and requirements.",
        improveProfile:
          "Update your CV and professional profile to present relevant strengths and evidence.",
        createPlan:
          "Create a twelve-week development plan with weekly learning and practice targets.",
      },
    },
  
    ar: {
      summary: {
        prefix:
          "تظهر إجاباتك أن أقوى توافق حالي لديك يرتبط بـ",
        suffix:
          "ينبغي التعامل مع هذه الاتجاهات كنقاط بداية للاستكشاف العملي وليست قرارات نهائية.",
      },
  
      strengths: {
        "technical-problems":
          "حل المشكلات المنطقي والتقني",
        "data-and-research":
          "التفكير التحليلي والاهتمام بالأدلة",
        "security-and-risk":
          "الوعي بالمخاطر والاهتمام بالضوابط",
        "people-and-leadership":
          "القيادة وتنسيق الأفراد",
        "planning-and-coordination":
          "التخطيط والتنظيم والمتابعة",
        "communication-and-creativity":
          "التواصل والإبداع وفهم الجمهور",
      },
  
      development: {
        technicalFoundation:
          "طوّر أساساً تقنياً أقوى يرتبط بالاتجاه المهني المختار.",
        practicalEvidence:
          "ابنِ أدلة عملية من خلال المشاريع أو دراسات الحالة أو التدريب أو العمل التطوعي.",
        communication:
          "حسّن مهارات التواصل المهني والعرض والكتابة في بيئة الأعمال.",
        marketResearch:
          "ابحث في الوظائف الحقيقية لفهم توقعات جهات العمل الحالية.",
        focusedGoal:
          "حوّل الهدف المهني العام إلى وظيفة وقطاع وإطار زمني محدد.",
        experience:
          "احصل على تعرض عملي قبل اتخاذ قرار مهني رئيسي.",
      },
  
      nextSteps: {
        explorePath:
          "راجع أدلة المسارات المهنية التفصيلية للاتجاهات الأعلى ترتيباً.",
        completeProject:
          "نفذ مشروعاً عملياً صغيراً يرتبط بأقوى اتجاه مهني.",
        reviewVacancies:
          "راجع عشر وظائف ذات صلة على الأقل وسجل المهارات والمتطلبات المتكررة.",
        improveProfile:
          "حدّث سيرتك الذاتية وملفك المهني لإظهار نقاط القوة والأدلة ذات الصلة.",
        createPlan:
          "أنشئ خطة تطوير لمدة اثني عشر أسبوعاً بأهداف أسبوعية للتعلم والتدريب.",
      },
    },
  };
  
  export function analyzeCareerAdvisorAnswers(
    answers: CareerAdvisorAnswers,
    locale: Locale
  ): CareerAdvisorResult {
    const scores = createInitialScores();
  
    scorePreferences(
      scores,
      answers.interests,
      4
    );
  
    scorePreferences(
      scores,
      answers.strengths,
      3
    );
  
    scorePriorities(scores, answers);
    scoreTextEvidence(scores, answers);
  
    const maxPossibleScore = Math.max(
      ...Object.values(scores),
      1
    );
  
    const directions = careerAdvisorDirections
      .map((direction) => ({
        id: direction.id,
        score: scores[direction.id],
        percentage: Math.round(
          (scores[direction.id] /
            maxPossibleScore) *
            100
        ),
        title: direction.title[locale],
        description:
          direction.description[locale],
        relatedPathSlug:
          direction.relatedPathSlug,
      }))
      .sort(
        (first, second) =>
          second.score - first.score
      )
      .slice(0, 3);
  
    const userStrengths = Array.from(
      new Set(
        answers.strengths.map(
          (strength) =>
            labels[locale].strengths[strength]
        )
      )
    );
  
    const developmentPriorities =
      createDevelopmentPriorities(
        answers,
        locale
      );
  
    const nextSteps = [
      labels[locale].nextSteps.explorePath,
      labels[locale].nextSteps.completeProject,
      labels[locale].nextSteps.reviewVacancies,
      labels[locale].nextSteps.improveProfile,
      labels[locale].nextSteps.createPlan,
    ];
  
    const directionNames = directions
      .map((direction) => direction.title)
      .join(locale === "ar" ? "، " : ", ");
  
    const summary =
      `${labels[locale].summary.prefix} ` +
      `${directionNames}. ` +
      labels[locale].summary.suffix;
  
    return {
      directions,
      strengths:
        userStrengths.length > 0
          ? userStrengths
          : [
              labels[locale].development
                .communication,
            ],
  
      developmentPriorities,
      nextSteps,
      summary,
    };
  }
  
  function createInitialScores(): Record<
    CareerAdvisorDirection,
    number
  > {
    return {
      "software-development": 0,
      "data-analytics": 0,
      cybersecurity: 0,
      "business-management": 0,
      "project-management": 0,
      "marketing-communication": 0,
    };
  }
  
  function scorePreferences(
    scores: Record<
      CareerAdvisorDirection,
      number
    >,
    preferences:
      readonly CareerAdvisorWorkPreference[],
    weight: number
  ) {
    for (const preference of preferences) {
      const directions =
        preferenceDirectionMap[preference];
  
      directions.forEach(
        (direction, index) => {
          scores[direction] +=
            index === 0
              ? weight
              : Math.max(weight - 1, 1);
        }
      );
    }
  }
  
  function scorePriorities(
    scores: Record<
      CareerAdvisorDirection,
      number
    >,
    answers: CareerAdvisorAnswers
  ) {
    for (const priority of answers.priorities) {
      switch (priority) {
        case "leadership":
          scores["business-management"] += 3;
          scores["project-management"] += 3;
          break;
  
        case "specialization":
          scores["software-development"] += 2;
          scores["data-analytics"] += 2;
          scores.cybersecurity += 2;
          break;
  
        case "flexibility":
          scores["software-development"] += 2;
          scores["marketing-communication"] += 2;
          break;
  
        case "growth":
          scores["software-development"] += 1;
          scores["data-analytics"] += 1;
          scores.cybersecurity += 1;
          scores["project-management"] += 1;
          break;
  
        case "stability":
          scores.cybersecurity += 2;
          scores["project-management"] += 1;
          scores["business-management"] += 1;
          break;
  
        case "income":
          scores["software-development"] += 1;
          scores["data-analytics"] += 1;
          scores.cybersecurity += 1;
          scores["business-management"] += 1;
          break;
      }
    }
  }
  
  function scoreTextEvidence(
    scores: Record<
      CareerAdvisorDirection,
      number
    >,
    answers: CareerAdvisorAnswers
  ) {
    const text = [
      answers.fieldOfStudy,
      answers.currentSkills,
      answers.careerGoal,
      answers.preferredEnvironment,
    ]
      .join(" ")
      .toLowerCase();
  
    addKeywordScore(
      scores,
      "software-development",
      text,
      [
        "software",
        "programming",
        "developer",
        "coding",
        "computer science",
        "برمجة",
        "برمجيات",
        "تطوير",
        "حاسب",
      ]
    );
  
    addKeywordScore(
      scores,
      "data-analytics",
      text,
      [
        "data",
        "analytics",
        "statistics",
        "research",
        "excel",
        "power bi",
        "بيانات",
        "تحليل",
        "إحصاء",
        "بحث",
      ]
    );
  
    addKeywordScore(
      scores,
      "cybersecurity",
      text,
      [
        "security",
        "cyber",
        "network",
        "risk",
        "أمن",
        "سيبراني",
        "شبكات",
        "مخاطر",
      ]
    );
  
    addKeywordScore(
      scores,
      "business-management",
      text,
      [
        "business",
        "management",
        "finance",
        "leadership",
        "إدارة",
        "أعمال",
        "تمويل",
        "قيادة",
      ]
    );
  
    addKeywordScore(
      scores,
      "project-management",
      text,
      [
        "project",
        "planning",
        "coordination",
        "operations",
        "مشروع",
        "تخطيط",
        "تنسيق",
        "عمليات",
      ]
    );
  
    addKeywordScore(
      scores,
      "marketing-communication",
      text,
      [
        "marketing",
        "communication",
        "content",
        "design",
        "social media",
        "تسويق",
        "تواصل",
        "محتوى",
        "تصميم",
      ]
    );
  }
  
  function addKeywordScore(
    scores: Record<
      CareerAdvisorDirection,
      number
    >,
    direction: CareerAdvisorDirection,
    text: string,
    keywords: readonly string[]
  ) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        scores[direction] += 2;
      }
    }
  }
  
  function createDevelopmentPriorities(
    answers: CareerAdvisorAnswers,
    locale: Locale
  ): string[] {
    const priorities: string[] = [];
  
    if (
      answers.experienceLevel === "none" ||
      answers.experienceLevel ===
        "less-than-one"
    ) {
      priorities.push(
        labels[locale].development.experience,
        labels[locale].development
          .practicalEvidence
      );
    }
  
    if (
      answers.currentSkills.trim().length < 30
    ) {
      priorities.push(
        labels[locale].development
          .technicalFoundation
      );
    }
  
    if (
      answers.careerGoal.trim().length < 25
    ) {
      priorities.push(
        labels[locale].development.focusedGoal
      );
    }
  
    priorities.push(
      labels[locale].development
        .marketResearch,
      labels[locale].development.communication
    );
  
    return Array.from(
      new Set(priorities)
    ).slice(0, 5);
  }