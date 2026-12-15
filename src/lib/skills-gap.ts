import type {
    SkillsGapAnswers,
    SkillsGapEvidenceLevel,
    SkillsGapPlanItem,
    SkillsGapResult,
    SkillsGapRoleDefinition,
    SkillsGapSkill,
    SkillsGapSkillResult,
    SkillsGapTimeline,
  } from "@/types/skills-gap";
  import type { Locale } from "@/types/common";
  
  export const skillsGapRoles:
    readonly SkillsGapRoleDefinition[] = [
      {
        id: "software-engineer",
  
        title: {
          en: "Software Engineer",
          ar: "مهندس برمجيات",
        },
  
        description: {
          en: "Designs, develops, tests, and maintains software applications and technical systems.",
          ar: "يصمم ويطور ويختبر ويصون تطبيقات البرمجيات والأنظمة التقنية.",
        },
  
        requiredSkills: [
          {
            skill: "programming",
            weight: 5,
          },
          {
            skill: "problem-solving",
            weight: 5,
          },
          {
            skill: "web-development",
            weight: 4,
          },
          {
            skill: "databases",
            weight: 4,
          },
          {
            skill: "teamwork",
            weight: 3,
          },
          {
            skill: "communication",
            weight: 3,
          },
          {
            skill: "english",
            weight: 2,
          },
        ],
  
        relatedPathSlug: "software-engineer",
      },
  
      {
        id: "data-analyst",
  
        title: {
          en: "Data Analyst",
          ar: "محلل بيانات",
        },
  
        description: {
          en: "Collects, cleans, analyzes, and presents data to support business decisions.",
          ar: "يجمع البيانات وينظفها ويحللها ويعرضها لدعم قرارات الأعمال.",
        },
  
        requiredSkills: [
          {
            skill: "data-analysis",
            weight: 5,
          },
          {
            skill: "statistics",
            weight: 4,
          },
          {
            skill: "data-visualization",
            weight: 4,
          },
          {
            skill: "databases",
            weight: 4,
          },
          {
            skill: "problem-solving",
            weight: 4,
          },
          {
            skill: "communication",
            weight: 3,
          },
          {
            skill: "english",
            weight: 2,
          },
        ],
  
        relatedPathSlug: "data-analyst",
      },
  
      {
        id: "cybersecurity-specialist",
  
        title: {
          en: "Cybersecurity Specialist",
          ar: "أخصائي أمن سيبراني",
        },
  
        description: {
          en: "Protects systems, networks, applications, and information from security threats and operational risks.",
          ar: "يحمي الأنظمة والشبكات والتطبيقات والمعلومات من التهديدات الأمنية والمخاطر التشغيلية.",
        },
  
        requiredSkills: [
          {
            skill: "cybersecurity",
            weight: 5,
          },
          {
            skill: "networking",
            weight: 5,
          },
          {
            skill: "risk-management",
            weight: 4,
          },
          {
            skill: "problem-solving",
            weight: 4,
          },
          {
            skill: "programming",
            weight: 3,
          },
          {
            skill: "communication",
            weight: 3,
          },
          {
            skill: "english",
            weight: 3,
          },
        ],
  
        relatedPathSlug:
          "cybersecurity-specialist",
      },
  
      {
        id: "project-coordinator",
  
        title: {
          en: "Project Coordinator",
          ar: "منسق مشاريع",
        },
  
        description: {
          en: "Supports project planning, task coordination, documentation, communication, and progress monitoring.",
          ar: "يدعم تخطيط المشاريع وتنسيق المهام والتوثيق والتواصل ومتابعة التقدم.",
        },
  
        requiredSkills: [
          {
            skill: "project-planning",
            weight: 5,
          },
          {
            skill: "communication",
            weight: 5,
          },
          {
            skill: "teamwork",
            weight: 4,
          },
          {
            skill: "problem-solving",
            weight: 3,
          },
          {
            skill: "business-processes",
            weight: 3,
          },
          {
            skill: "english",
            weight: 2,
          },
        ],
      },
  
      {
        id: "business-analyst",
  
        title: {
          en: "Business Analyst",
          ar: "محلل أعمال",
        },
  
        description: {
          en: "Examines business problems, gathers requirements, evaluates processes, and supports practical solutions.",
          ar: "يفحص مشكلات الأعمال ويجمع المتطلبات ويقيّم الإجراءات ويدعم الحلول العملية.",
        },
  
        requiredSkills: [
          {
            skill: "requirements-analysis",
            weight: 5,
          },
          {
            skill: "business-processes",
            weight: 5,
          },
          {
            skill: "communication",
            weight: 5,
          },
          {
            skill: "data-analysis",
            weight: 3,
          },
          {
            skill: "problem-solving",
            weight: 4,
          },
          {
            skill: "teamwork",
            weight: 3,
          },
          {
            skill: "english",
            weight: 3,
          },
        ],
      },
  
      {
        id: "digital-marketing-specialist",
  
        title: {
          en: "Digital Marketing Specialist",
          ar: "أخصائي تسويق رقمي",
        },
  
        description: {
          en: "Plans digital campaigns, creates content, studies audiences, and measures marketing performance.",
          ar: "يخطط الحملات الرقمية وينشئ المحتوى ويدرس الجمهور ويقيس أداء التسويق.",
        },
  
        requiredSkills: [
          {
            skill: "digital-marketing",
            weight: 5,
          },
          {
            skill: "content-creation",
            weight: 5,
          },
          {
            skill: "communication",
            weight: 4,
          },
          {
            skill: "data-analysis",
            weight: 3,
          },
          {
            skill: "problem-solving",
            weight: 3,
          },
          {
            skill: "english",
            weight: 2,
          },
        ],
      },
    ];
  
  const evidenceScores: Record<
    SkillsGapEvidenceLevel,
    number
  > = {
    none: 0,
    basic: 1,
    academic: 2,
    project: 3,
    professional: 4,
  };
  
  interface SkillsGapLabels {
    skills: Record<SkillsGapSkill, string>;
  
    summary: {
      prefix: string;
      readiness: string;
      suffix: string;
    };
  
    recommendations: {
      foundations: string;
      project: string;
      evidence: string;
      vacancies: string;
      communication: string;
      consistency: string;
    };
  
    cautions: {
      employerVariation: string;
      selfAssessment: string;
      certificates: string;
    };
  
    plan: {
      foundationsTitle: string;
      foundationsOutcome: string;
  
      practiceTitle: string;
      practiceOutcome: string;
  
      projectTitle: string;
      projectOutcome: string;
  
      professionalTitle: string;
      professionalOutcome: string;
  
      activities: {
        studyPrioritySkills: string;
          noPriorityGaps: string;
        completeExercises: string;
        reviewJobDescriptions: string;
        createProject: string;
        documentProject: string;
        improveCv: string;
        practiceInterview: string;
        collectEvidence: string;
      };
    };
  }
  
  const labels: Record<
    Locale,
    SkillsGapLabels
  > = {
    en: {
      skills: {
        programming: "Programming",
        "web-development": "Web development",
        databases: "Databases and SQL",
        "data-analysis": "Data analysis",
        statistics: "Statistics",
        "data-visualization":
          "Data visualization",
        networking: "Computer networking",
        cybersecurity: "Cybersecurity",
        "risk-management":
          "Risk management",
        "project-planning":
          "Project planning",
        "requirements-analysis":
          "Requirements analysis",
        "business-processes":
          "Business-process understanding",
        "digital-marketing":
          "Digital marketing",
        "content-creation":
          "Content creation",
        communication:
          "Professional communication",
        english: "Professional English",
        teamwork: "Team collaboration",
        "problem-solving":
          "Problem solving",
      },
  
      summary: {
        prefix:
          "Your current self-assessed readiness for",
        readiness: "is approximately",
        suffix:
          "The score reflects the information you provided and should be validated through practical evidence.",
      },
  
      recommendations: {
        foundations:
          "Start with the highest-priority foundational skill before adding advanced topics.",
  
        project:
          "Create a focused project that demonstrates several target-role skills together.",
  
        evidence:
          "Document what you built, what decisions you made, and what results you achieved.",
  
        vacancies:
          "Review current vacancies and compare repeated requirements with this assessment.",
  
        communication:
          "Practice explaining technical or professional work clearly in interviews and written profiles.",
  
        consistency:
          "Use a weekly schedule with measurable learning and practice outcomes.",
      },
  
      cautions: {
        employerVariation:
          "Skill requirements vary between employers, industries, and seniority levels.",
  
        selfAssessment:
          "Self-assessment can overestimate or underestimate practical capability.",
  
        certificates:
          "Courses and certificates are useful, but they do not replace practical evidence.",
      },
  
      plan: {
        foundationsTitle:
          "Build the required foundations",
  
        foundationsOutcome:
          "Understand the core concepts and complete basic exercises.",
  
        practiceTitle:
          "Apply skills through guided practice",
  
        practiceOutcome:
          "Complete structured tasks without relying entirely on copied solutions.",
  
        projectTitle:
          "Build practical evidence",
  
        projectOutcome:
          "Produce a documented project or case study relevant to the target role.",
  
        professionalTitle:
          "Prepare for the job market",
  
        professionalOutcome:
          "Present relevant skills, evidence, and learning clearly to employers.",
  
        activities: {
          studyPrioritySkills:
            "Study the highest-priority missing skills:",
  
          noPriorityGaps:
            "No major gaps were found. Strengthen the required skill you use least.",
  
          completeExercises:
            "Complete practical exercises and record difficulties.",
  
          reviewJobDescriptions:
            "Review relevant job descriptions and update the learning priorities.",
  
          createProject:
            "Build one focused project or case study.",
  
          documentProject:
            "Document the problem, process, tools, and final outcome.",
  
          improveCv:
            "Update the CV and professional profile with accurate evidence.",
  
          practiceInterview:
            "Practice explaining projects and answering role-related questions.",
  
          collectEvidence:
            "Collect project links, screenshots, reports, or other evidence.",
        },
      },
    },
  
    ar: {
      skills: {
        programming: "البرمجة",
        "web-development": "تطوير الويب",
        databases: "قواعد البيانات وSQL",
        "data-analysis": "تحليل البيانات",
        statistics: "الإحصاء",
        "data-visualization":
          "عرض البيانات",
        networking: "شبكات الحاسب",
        cybersecurity: "الأمن السيبراني",
        "risk-management":
          "إدارة المخاطر",
        "project-planning":
          "تخطيط المشاريع",
        "requirements-analysis":
          "تحليل المتطلبات",
        "business-processes":
          "فهم إجراءات الأعمال",
        "digital-marketing":
          "التسويق الرقمي",
        "content-creation":
          "إنشاء المحتوى",
        communication:
          "التواصل المهني",
        english:
          "اللغة الإنجليزية المهنية",
        teamwork: "العمل الجماعي",
        "problem-solving":
          "حل المشكلات",
      },
  
      summary: {
        prefix:
          "تبلغ جاهزيتك الحالية المقدرة ذاتياً لمسار",
        readiness: "حوالي",
        suffix:
          "تعكس النتيجة المعلومات التي قدمتها وينبغي التحقق منها من خلال أدلة عملية.",
      },
  
      recommendations: {
        foundations:
          "ابدأ بأهم مهارة أساسية مفقودة قبل الانتقال إلى الموضوعات المتقدمة.",
  
        project:
          "أنشئ مشروعاً مركزاً يثبت عدة مهارات مطلوبة للوظيفة معاً.",
  
        evidence:
          "وثق ما بنيته والقرارات التي اتخذتها والنتائج التي حققتها.",
  
        vacancies:
          "راجع الوظائف الحالية وقارن المتطلبات المتكررة بنتائج هذا التقييم.",
  
        communication:
          "تدرب على شرح عملك التقني أو المهني بوضوح في المقابلات والملفات المكتوبة.",
  
        consistency:
          "استخدم جدولاً أسبوعياً بنتائج تعلم وتدريب قابلة للقياس.",
      },
  
      cautions: {
        employerVariation:
          "تختلف متطلبات المهارات بين جهات العمل والقطاعات ومستويات الخبرة.",
  
        selfAssessment:
          "قد يبالغ التقييم الذاتي في القدرة العملية أو يقلل منها.",
  
        certificates:
          "الدورات والشهادات مفيدة، لكنها لا تحل محل الأدلة العملية.",
      },
  
      plan: {
        foundationsTitle:
          "بناء الأساس المطلوب",
  
        foundationsOutcome:
          "فهم المفاهيم الأساسية وإكمال تمارين أولية.",
  
        practiceTitle:
          "تطبيق المهارات من خلال التدريب",
  
        practiceOutcome:
          "إكمال مهام منظمة دون الاعتماد الكامل على حلول منسوخة.",
  
        projectTitle:
          "بناء أدلة عملية",
  
        projectOutcome:
          "إنتاج مشروع أو دراسة حالة موثقة ترتبط بالوظيفة المستهدفة.",
  
        professionalTitle:
          "الاستعداد لسوق العمل",
  
        professionalOutcome:
          "عرض المهارات والأدلة والتعلم بصورة واضحة لجهات العمل.",
  
        activities: {
          studyPrioritySkills:
            "ادرس أهم المهارات المفقودة ذات الأولوية:",
  
          noPriorityGaps:
            "لم تظهر فجوات كبيرة. قوِّ المهارة المطلوبة الأقل استخداماً لديك.",
  
          completeExercises:
            "أكمل تمارين عملية وسجل الصعوبات.",
  
          reviewJobDescriptions:
            "راجع أوصاف الوظائف ذات الصلة وحدّث أولويات التعلم.",
  
          createProject:
            "أنشئ مشروعاً أو دراسة حالة مركزة.",
  
          documentProject:
            "وثق المشكلة والخطوات والأدوات والنتيجة النهائية.",
  
          improveCv:
            "حدّث السيرة الذاتية والملف المهني بأدلة صحيحة.",
  
          practiceInterview:
            "تدرب على شرح المشاريع والإجابة عن أسئلة الوظيفة.",
  
          collectEvidence:
            "اجمع روابط المشاريع أو الصور أو التقارير أو الأدلة الأخرى.",
        },
      },
    },
  };
  
  export function analyzeSkillsGap(
    answers: SkillsGapAnswers,
    locale: Locale
  ): SkillsGapResult {
    const role = skillsGapRoles.find(
      (item) => item.id === answers.targetRole
    );
  
    if (!role) {
      throw new Error("Unknown target role.");
    }
  
    const currentLevels = new Map(
      answers.currentSkills.map((item) => [
        item.skill,
        evidenceScores[item.level],
      ])
    );
  
    const skillResults =
      role.requiredSkills.map(
        ({ skill, weight }) => {
          const currentScore =
            currentLevels.get(skill) ?? 0;
  
          const normalizedCurrentScore =
            Math.min(currentScore, 4);
  
          const gapScore =
            weight *
            (4 - normalizedCurrentScore);
  
          const status:
            SkillsGapSkillResult["status"] =
            normalizedCurrentScore >= 3
              ? "strength"
              : normalizedCurrentScore >= 2
                ? "developing"
                : "priority-gap";
  
          return {
            skill,
            title: labels[locale].skills[skill],
            requiredWeight: weight,
            currentScore:
              normalizedCurrentScore,
            gapScore,
            status,
          };
        }
      );
  
    const totalRequiredPoints =
      role.requiredSkills.reduce(
        (total, item) =>
          total + item.weight * 4,
        0
      );
  
    const achievedPoints =
      role.requiredSkills.reduce(
        (total, item) => {
          const level =
            currentLevels.get(item.skill) ?? 0;
  
          return (
            total +
            item.weight * Math.min(level, 4)
          );
        },
        0
      );
  
    const readinessPercentage =
      totalRequiredPoints > 0
        ? Math.round(
            (achievedPoints /
              totalRequiredPoints) *
              100
          )
        : 0;
  
    const strengths = skillResults
      .filter(
        (item) => item.status === "strength"
      )
      .sort(
        (first, second) =>
          second.requiredWeight -
          first.requiredWeight
      );
  
    const developingSkills = skillResults
      .filter(
        (item) =>
          item.status === "developing"
      )
      .sort(
        (first, second) =>
          second.gapScore - first.gapScore
      );
  
    const priorityGaps = skillResults
      .filter(
        (item) =>
          item.status === "priority-gap"
      )
      .sort(
        (first, second) =>
          second.gapScore - first.gapScore
      );
  
    const summary =
      `${labels[locale].summary.prefix} ` +
      `${role.title[locale]} ` +
      `${labels[locale].summary.readiness} ` +
      `${readinessPercentage}%. ` +
      labels[locale].summary.suffix;
  
    return {
      targetRoleTitle: role.title[locale],
  
      targetRoleDescription:
        role.description[locale],
  
      relatedPathSlug:
        role.relatedPathSlug,
  
      readinessPercentage,
  
      strengths,
      developingSkills,
      priorityGaps,
  
      recommendations:
        createRecommendations(locale),
  
      developmentPlan:
        createDevelopmentPlan(
          answers.timeline,
          answers.weeklyHours,
          priorityGaps,
          locale
        ),
  
      cautions: [
        labels[locale].cautions
          .employerVariation,
  
        labels[locale].cautions
          .selfAssessment,
  
        labels[locale].cautions
          .certificates,
      ],
  
      summary,
    };
  }
  
  function createRecommendations(
    locale: Locale
  ): string[] {
    return [
      labels[locale].recommendations
        .foundations,
  
      labels[locale].recommendations.project,
  
      labels[locale].recommendations.evidence,
  
      labels[locale].recommendations.vacancies,
  
      labels[locale].recommendations
        .communication,
  
      labels[locale].recommendations
        .consistency,
    ];
  }
  
  function createDevelopmentPlan(
    timeline: SkillsGapTimeline,
    weeklyHours: number,
    priorityGaps:
      readonly SkillsGapSkillResult[],
    locale: Locale
  ): SkillsGapPlanItem[] {
    const ranges = getPlanRanges(
      timeline,
      locale
    );
  
    const topSkills = priorityGaps
      .slice(0, 3)
      .map((item) => item.title)
      .join(locale === "ar" ? "، " : ", ");
  
    const hoursText =
      locale === "ar"
        ? `${weeklyHours} ساعات أسبوعياً`
        : `${weeklyHours} hours per week`;
  
    return [
      {
        weekRange: ranges[0],
  
        title:
          labels[locale].plan
            .foundationsTitle,
  
        activities: [
          topSkills
            ? `${labels[locale].plan.activities.studyPrioritySkills} ${topSkills}.`
            : labels[locale].plan.activities.noPriorityGaps,
  
          labels[locale].plan.activities
            .completeExercises,
  
          hoursText,
        ],
  
        outcome:
          labels[locale].plan
            .foundationsOutcome,
      },
  
      {
        weekRange: ranges[1],
  
        title:
          labels[locale].plan.practiceTitle,
  
        activities: [
          labels[locale].plan.activities
            .completeExercises,
  
          labels[locale].plan.activities
            .reviewJobDescriptions,
  
          hoursText,
        ],
  
        outcome:
          labels[locale].plan
            .practiceOutcome,
      },
  
      {
        weekRange: ranges[2],
  
        title:
          labels[locale].plan.projectTitle,
  
        activities: [
          labels[locale].plan.activities
            .createProject,
  
          labels[locale].plan.activities
            .documentProject,
  
          labels[locale].plan.activities
            .collectEvidence,
        ],
  
        outcome:
          labels[locale].plan.projectOutcome,
      },
  
      {
        weekRange: ranges[3],
  
        title:
          labels[locale].plan
            .professionalTitle,
  
        activities: [
          labels[locale].plan.activities
            .improveCv,
  
          labels[locale].plan.activities
            .practiceInterview,
  
          labels[locale].plan.activities
            .reviewJobDescriptions,
        ],
  
        outcome:
          labels[locale].plan
            .professionalOutcome,
      },
    ];
  }
  
  const planRanges: Record<
    Locale,
    Record<
      SkillsGapTimeline,
      readonly [string, string, string, string]
    >
  > = {
    en: {
      "four-weeks": ["Week 1", "Week 2", "Week 3", "Week 4"],
      "eight-weeks": ["Weeks 1–2", "Weeks 3–4", "Weeks 5–6", "Weeks 7–8"],
      "twelve-weeks": ["Weeks 1–3", "Weeks 4–6", "Weeks 7–9", "Weeks 10–12"],
      "six-months": ["Month 1", "Months 2–3", "Months 4–5", "Month 6"],
    },
    ar: {
      "four-weeks": ["الأسبوع 1", "الأسبوع 2", "الأسبوع 3", "الأسبوع 4"],
      "eight-weeks": ["الأسبوعان 1 و2", "الأسبوعان 3 و4", "الأسبوعان 5 و6", "الأسبوعان 7 و8"],
      "twelve-weeks": ["الأسابيع 1 إلى 3", "الأسابيع 4 إلى 6", "الأسابيع 7 إلى 9", "الأسابيع 10 إلى 12"],
      "six-months": ["الشهر 1", "الشهران 2 و3", "الشهران 4 و5", "الشهر 6"],
    },
  };

  function getPlanRanges(
    timeline: SkillsGapTimeline,
    locale: Locale
  ) {
    return planRanges[locale][timeline];
  }
