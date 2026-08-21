import type {
    CareerMatchAnswers,
    CareerMatchDirection,
    CareerMatchDirectionDefinition,
    CareerMatchEnvironment,
    CareerMatchPreference,
    CareerMatchResult,
    CareerMatchSkill,
  } from "@/types/career-match";
  import type { Locale } from "@/types/common";
  
  export const careerMatchDirections:
    readonly CareerMatchDirectionDefinition[] = [
      {
        id: "software-engineering",
  
        title: {
          en: "Software Engineering",
          ar: "هندسة البرمجيات",
        },
  
        description: {
          en: "Designing, building, testing, and improving software applications and technical systems.",
          ar: "تصميم وبناء واختبار وتحسين تطبيقات البرمجيات والأنظمة التقنية.",
        },
  
        relatedPathSlug: "software-engineer",
      },
  
      {
        id: "data-analytics",
  
        title: {
          en: "Data Analytics",
          ar: "تحليل البيانات",
        },
  
        description: {
          en: "Examining information, identifying patterns, and producing evidence that supports decisions.",
          ar: "فحص المعلومات وتحديد الأنماط وإنتاج أدلة تدعم اتخاذ القرارات.",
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
          en: "Protecting systems, networks, information, and organizations against digital threats and risks.",
          ar: "حماية الأنظمة والشبكات والمعلومات والمؤسسات من التهديدات والمخاطر الرقمية.",
        },
  
        relatedPathSlug:
          "cybersecurity-specialist",
      },
  
      {
        id: "project-management",
  
        title: {
          en: "Project Management",
          ar: "إدارة المشاريع",
        },
  
        description: {
          en: "Planning work, coordinating people, managing timelines, and supporting successful delivery.",
          ar: "تخطيط العمل وتنسيق الأفراد وإدارة الجداول الزمنية ودعم التسليم الناجح.",
        },
      },
  
      {
        id: "business-analysis",
  
        title: {
          en: "Business Analysis",
          ar: "تحليل الأعمال",
        },
  
        description: {
          en: "Understanding organizational problems, documenting requirements, and improving business processes.",
          ar: "فهم مشكلات المؤسسات وتوثيق المتطلبات وتحسين إجراءات الأعمال.",
        },
      },
  
      {
        id: "digital-marketing",
  
        title: {
          en: "Digital Marketing",
          ar: "التسويق الرقمي",
        },
  
        description: {
          en: "Understanding audiences and creating campaigns, content, communication, and digital experiences.",
          ar: "فهم الجمهور وإنشاء الحملات والمحتوى والاتصال والتجارب الرقمية.",
        },
      },
    ];
  
  const preferenceMap: Record<
    CareerMatchPreference,
    readonly CareerMatchDirection[]
  > = {
    "build-technology": [
      "software-engineering",
      "cybersecurity",
    ],
  
    "analyze-information": [
      "data-analytics",
      "business-analysis",
    ],
  
    "protect-systems": [
      "cybersecurity",
      "software-engineering",
    ],
  
    "organize-delivery": [
      "project-management",
      "business-analysis",
    ],
  
    "improve-business": [
      "business-analysis",
      "project-management",
    ],
  
    "communicate-creatively": [
      "digital-marketing",
      "business-analysis",
    ],
  };
  
  const skillMap: Record<
    CareerMatchSkill,
    readonly CareerMatchDirection[]
  > = {
    programming: [
      "software-engineering",
      "cybersecurity",
    ],
  
    "data-analysis": [
      "data-analytics",
      "business-analysis",
    ],
  
    "security-awareness": [
      "cybersecurity",
      "software-engineering",
    ],
  
    planning: [
      "project-management",
      "business-analysis",
    ],
  
    "business-thinking": [
      "business-analysis",
      "project-management",
    ],
  
    communication: [
      "digital-marketing",
      "project-management",
    ],
  };
  
  const environmentMap: Record<
    CareerMatchEnvironment,
    readonly CareerMatchDirection[]
  > = {
    "independent-focus": [
      "software-engineering",
      "data-analytics",
    ],
  
    "team-collaboration": [
      "project-management",
      "business-analysis",
    ],
  
    "structured-process": [
      "cybersecurity",
      "project-management",
    ],
  
    "fast-changing": [
      "digital-marketing",
      "software-engineering",
    ],
  
    "client-facing": [
      "business-analysis",
      "digital-marketing",
    ],
  
    "research-oriented": [
      "data-analytics",
      "cybersecurity",
    ],
  };
  
  interface CareerMatchLabels {
    profileSummary: {
      prefix: string;
      suffix: string;
    };
  
    explanations: Record<
      CareerMatchDirection,
      string
    >;
  
    strengths: {
      interests: Record<
        CareerMatchPreference,
        string
      >;
  
      skills: Record<
        CareerMatchSkill,
        string
      >;
    };
  
    recommendations: {
      research: string;
      project: string;
      vacancies: string;
      conversation: string;
      course: string;
    };
  
    cautions: {
      assessment: string;
      evidence: string;
      employerVariation: string;
    };
  }
  
  const labels: Record<
    Locale,
    CareerMatchLabels
  > = {
    en: {
      profileSummary: {
        prefix:
          "Your responses currently align most strongly with",
  
        suffix:
          "Use these results to guide further research and practical testing rather than treating them as a final career decision.",
      },
  
      explanations: {
        "software-engineering":
          "Your answers indicate interest in technical creation, structured problem solving, and building functional systems.",
  
        "data-analytics":
          "Your answers indicate interest in evidence, patterns, investigation, and analytical decision support.",
  
        cybersecurity:
          "Your answers indicate interest in protection, risk control, investigation, and structured technical environments.",
  
        "project-management":
          "Your answers indicate interest in planning, coordination, teamwork, organization, and delivery responsibility.",
  
        "business-analysis":
          "Your answers indicate interest in understanding organizational problems and connecting business needs with practical solutions.",
  
        "digital-marketing":
          "Your answers indicate interest in communication, audience behavior, creativity, content, and changing digital environments.",
      },
  
      strengths: {
        interests: {
          "build-technology":
            "Interest in building technology and functional systems",
  
          "analyze-information":
            "Interest in research, evidence, and analytical work",
  
          "protect-systems":
            "Interest in security, control, and risk reduction",
  
          "organize-delivery":
            "Interest in planning, coordination, and delivery",
  
          "improve-business":
            "Interest in business improvement and problem definition",
  
          "communicate-creatively":
            "Interest in communication, audiences, and creative work",
        },
  
        skills: {
          programming:
            "Programming and technical problem solving",
  
          "data-analysis":
            "Data analysis and pattern recognition",
  
          "security-awareness":
            "Security awareness and risk-focused thinking",
  
          planning:
            "Planning and task organization",
  
          "business-thinking":
            "Business understanding and process thinking",
  
          communication:
            "Communication and presentation ability",
        },
      },
  
      recommendations: {
        research:
          "Read detailed career-path guides for the highest-ranked directions.",
  
        project:
          "Complete a small practical project in the strongest matching area.",
  
        vacancies:
          "Review real job advertisements and record repeated requirements.",
  
        conversation:
          "Speak with a professional or mentor working in one of the matched areas.",
  
        course:
          "Take a short introductory course before committing to a long training program.",
      },
  
      cautions: {
        assessment:
          "A questionnaire cannot determine career suitability by itself.",
  
        evidence:
          "Interests should be tested through projects, courses, internships, or work exposure.",
  
        employerVariation:
          "Responsibilities and requirements vary between employers and industries.",
      },
    },
  
    ar: {
      profileSummary: {
        prefix:
          "تظهر إجاباتك أن أقوى توافق حالي لديك يرتبط بـ",
  
        suffix:
          "استخدم هذه النتائج لتوجيه البحث والتجربة العملية، ولا تتعامل معها كقرار مهني نهائي.",
      },
  
      explanations: {
        "software-engineering":
          "تشير إجاباتك إلى اهتمام بالإنشاء التقني وحل المشكلات المنظمة وبناء الأنظمة الوظيفية.",
  
        "data-analytics":
          "تشير إجاباتك إلى اهتمام بالأدلة والأنماط والاستقصاء ودعم القرارات بالتحليل.",
  
        cybersecurity:
          "تشير إجاباتك إلى اهتمام بالحماية وضبط المخاطر والتحقيق والبيئات التقنية المنظمة.",
  
        "project-management":
          "تشير إجاباتك إلى اهتمام بالتخطيط والتنسيق والعمل الجماعي والتنظيم ومسؤولية التسليم.",
  
        "business-analysis":
          "تشير إجاباتك إلى اهتمام بفهم مشكلات المؤسسات وربط احتياجات الأعمال بالحلول العملية.",
  
        "digital-marketing":
          "تشير إجاباتك إلى اهتمام بالتواصل وسلوك الجمهور والإبداع والمحتوى والبيئات الرقمية المتغيرة.",
      },
  
      strengths: {
        interests: {
          "build-technology":
            "الاهتمام ببناء التقنية والأنظمة الوظيفية",
  
          "analyze-information":
            "الاهتمام بالبحث والأدلة والعمل التحليلي",
  
          "protect-systems":
            "الاهتمام بالأمن والضوابط وتقليل المخاطر",
  
          "organize-delivery":
            "الاهتمام بالتخطيط والتنسيق والتسليم",
  
          "improve-business":
            "الاهتمام بتحسين الأعمال وتحديد المشكلات",
  
          "communicate-creatively":
            "الاهتمام بالتواصل والجمهور والعمل الإبداعي",
        },
  
        skills: {
          programming:
            "البرمجة وحل المشكلات التقنية",
  
          "data-analysis":
            "تحليل البيانات والتعرف على الأنماط",
  
          "security-awareness":
            "الوعي الأمني والتفكير المرتبط بالمخاطر",
  
          planning:
            "التخطيط وتنظيم المهام",
  
          "business-thinking":
            "فهم الأعمال والتفكير في الإجراءات",
  
          communication:
            "القدرة على التواصل والعرض",
        },
      },
  
      recommendations: {
        research:
          "راجع أدلة المسارات المهنية التفصيلية للاتجاهات الأعلى ترتيباً.",
  
        project:
          "نفذ مشروعاً عملياً صغيراً في أقوى مجال متوافق.",
  
        vacancies:
          "راجع إعلانات وظائف حقيقية وسجل المتطلبات المتكررة.",
  
        conversation:
          "تحدث مع مهني أو مرشد يعمل في أحد المجالات المتوافقة.",
  
        course:
          "التحق بدورة تمهيدية قصيرة قبل الالتزام ببرنامج تدريبي طويل.",
      },
  
      cautions: {
        assessment:
          "لا يمكن لاستبيان وحده تحديد الملاءمة المهنية.",
  
        evidence:
          "ينبغي اختبار الاهتمامات من خلال المشاريع أو الدورات أو التدريب أو التعرض للعمل.",
  
        employerVariation:
          "تختلف المسؤوليات والمتطلبات بين جهات العمل والقطاعات.",
      },
    },
  };
  
  export function analyzeCareerMatch(
    answers: CareerMatchAnswers,
    locale: Locale
  ): CareerMatchResult {
    const scores = createInitialScores();
  
    scoreMappedSelections(
      scores,
      answers.interests,
      preferenceMap,
      5
    );
  
    scoreMappedSelections(
      scores,
      answers.skills,
      skillMap,
      4
    );
  
    scoreMappedSelections(
      scores,
      answers.environments,
      environmentMap,
      3
    );
  
    scoreTextEvidence(scores, answers);
  
    const highestScore = Math.max(
      ...Object.values(scores),
      1
    );
  
    const matches = careerMatchDirections
      .map((direction) => ({
        id: direction.id,
  
        score: scores[direction.id],
  
        percentage: Math.round(
          (scores[direction.id] /
            highestScore) *
            100
        ),
  
        title: direction.title[locale],
  
        description:
          direction.description[locale],
  
        explanation:
          labels[locale].explanations[
            direction.id
          ],
  
        relatedPathSlug:
          direction.relatedPathSlug,
      }))
      .sort(
        (first, second) =>
          second.score - first.score
      )
      .slice(0, 3);
  
    const matchNames = matches
      .map((match) => match.title)
      .join(locale === "ar" ? "، " : ", ");
  
    const profileSummary =
      `${labels[locale].profileSummary.prefix} ` +
      `${matchNames}. ` +
      labels[locale].profileSummary.suffix;
  
    const commonStrengths =
      createStrengthSummary(
        answers,
        locale
      );
  
    const explorationRecommendations = [
      labels[locale].recommendations.research,
      labels[locale].recommendations.project,
      labels[locale].recommendations.vacancies,
      labels[locale].recommendations.conversation,
      labels[locale].recommendations.course,
    ];
  
    const cautions = [
      labels[locale].cautions.assessment,
      labels[locale].cautions.evidence,
      labels[locale].cautions.employerVariation,
    ];
  
    return {
      matches,
      profileSummary,
      commonStrengths,
      explorationRecommendations,
      cautions,
    };
  }
  
  function createInitialScores(): Record<
    CareerMatchDirection,
    number
  > {
    return {
      "software-engineering": 0,
      "data-analytics": 0,
      cybersecurity: 0,
      "project-management": 0,
      "business-analysis": 0,
      "digital-marketing": 0,
    };
  }
  
  function scoreMappedSelections<
    Selection extends string
  >(
    scores: Record<
      CareerMatchDirection,
      number
    >,
  
    selections: readonly Selection[],
  
    mapping: Record<
      Selection,
      readonly CareerMatchDirection[]
    >,
  
    weight: number
  ) {
    for (const selection of selections) {
      const directions = mapping[selection];
  
      directions.forEach(
        (direction, index) => {
          scores[direction] +=
            index === 0
              ? weight
              : Math.max(weight - 2, 1);
        }
      );
    }
  }
  
  function scoreTextEvidence(
    scores: Record<
      CareerMatchDirection,
      number
    >,
  
    answers: CareerMatchAnswers
  ) {
    const text = [
      answers.strongestAchievement,
      answers.preferredTasks,
      answers.careerConcern,
    ]
      .join(" ")
      .toLowerCase();
  
    addKeywordScore(
      scores,
      "software-engineering",
      text,
      [
        "software",
        "programming",
        "application",
        "website",
        "code",
        "برمجة",
        "برمجيات",
        "تطبيق",
        "موقع",
        "كود",
      ]
    );
  
    addKeywordScore(
      scores,
      "data-analytics",
      text,
      [
        "data",
        "analysis",
        "statistics",
        "research",
        "excel",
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
        "privacy",
        "أمن",
        "سيبراني",
        "شبكات",
        "مخاطر",
        "خصوصية",
      ]
    );
  
    addKeywordScore(
      scores,
      "project-management",
      text,
      [
        "project",
        "schedule",
        "planning",
        "team",
        "deadline",
        "مشروع",
        "جدول",
        "تخطيط",
        "فريق",
        "موعد",
      ]
    );
  
    addKeywordScore(
      scores,
      "business-analysis",
      text,
      [
        "business",
        "requirements",
        "process",
        "customer",
        "operations",
        "أعمال",
        "متطلبات",
        "إجراءات",
        "عميل",
        "عمليات",
      ]
    );
  
    addKeywordScore(
      scores,
      "digital-marketing",
      text,
      [
        "marketing",
        "content",
        "social media",
        "campaign",
        "design",
        "تسويق",
        "محتوى",
        "تواصل اجتماعي",
        "حملة",
        "تصميم",
      ]
    );
  }
  
  function addKeywordScore(
    scores: Record<
      CareerMatchDirection,
      number
    >,
  
    direction: CareerMatchDirection,
    text: string,
    keywords: readonly string[]
  ) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        scores[direction] += 2;
      }
    }
  }
  
  function createStrengthSummary(
    answers: CareerMatchAnswers,
    locale: Locale
  ): string[] {
    const interestStrengths =
      answers.interests.map(
        (interest) =>
          labels[locale].strengths.interests[
            interest
          ]
      );
  
    const skillStrengths =
      answers.skills.map(
        (skill) =>
          labels[locale].strengths.skills[
            skill
          ]
      );
  
    return Array.from(
      new Set([
        ...interestStrengths,
        ...skillStrengths,
      ])
    ).slice(0, 6);
  }