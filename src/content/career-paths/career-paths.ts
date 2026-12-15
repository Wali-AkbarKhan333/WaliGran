import { cybersecuritySpecialistDetails } from "@/content/career-paths/cybersecurity-specialist";
import { dataAnalystDetails } from "@/content/career-paths/data-analyst";
import { softwareEngineerDetails } from "@/content/career-paths/software-engineer";
import type { CareerPath } from "@/types/career-path";

export const careerPaths: readonly CareerPath[] = [
  {
    id: "career-software-engineer",
    slug: "software-engineer",
    status: "published",

    title: {
      en: "Software Engineer",
      ar: "مهندس برمجيات",
    },

    summary: {
      en: "Designs, develops, tests, and maintains software applications and digital systems.",
      ar: "يصمم التطبيقات والأنظمة الرقمية ويطورها ويختبرها ويعمل على صيانتها.",
    },

    description: {
      en: "Software engineers use programming, system design, testing, and problem-solving skills to create reliable digital products. They may work on websites, business systems, mobile applications, cloud platforms, or embedded technologies.",
      ar: "يستخدم مهندسو البرمجيات مهارات البرمجة وتصميم الأنظمة والاختبار وحل المشكلات لإنشاء منتجات رقمية موثوقة. وقد يعملون على المواقع الإلكترونية أو أنظمة الأعمال أو تطبيقات الجوال أو المنصات السحابية أو التقنيات المدمجة.",
    },

    careerFamily: {
      id: "family-technology",
      slug: "technology",
      name: {
        en: "Technology",
        ar: "التقنية",
      },
    },

    occupationGroup: {
      id: "group-software-development",
      slug: "software-development",
      name: {
        en: "Software Development",
        ar: "تطوير البرمجيات",
      },
    },

    responsibilities: {
      en: [
        "Analyze software and user requirements",
        "Design application and system architecture",
        "Write and review maintainable code",
        "Test and troubleshoot software",
        "Collaborate with technical and business teams",
        "Maintain and improve existing systems",
      ],
      ar: [
        "تحليل متطلبات البرامج والمستخدمين",
        "تصميم بنية التطبيقات والأنظمة",
        "كتابة الشفرة البرمجية ومراجعتها",
        "اختبار البرامج ومعالجة المشكلات",
        "التعاون مع الفرق التقنية وفرق الأعمال",
        "صيانة الأنظمة الحالية وتحسينها",
      ],
    },

    workEnvironments: {
      en: [
        "Technology companies",
        "Government organizations",
        "Banks and financial institutions",
        "Consulting companies",
        "Remote and hybrid teams",
      ],
      ar: [
        "شركات التقنية",
        "الجهات الحكومية",
        "البنوك والمؤسسات المالية",
        "شركات الاستشارات",
        "فرق العمل عن بعد والهجينة",
      ],
    },

    skills: [
      {
        id: "skill-programming",
        name: {
          en: "Programming",
          ar: "البرمجة",
        },
        type: "technical",
      },
      {
        id: "skill-databases",
        name: {
          en: "Databases",
          ar: "قواعد البيانات",
        },
        type: "technical",
      },
      {
        id: "skill-system-design",
        name: {
          en: "System Design",
          ar: "تصميم الأنظمة",
        },
        type: "technical",
      },
      {
        id: "skill-problem-solving",
        name: {
          en: "Problem Solving",
          ar: "حل المشكلات",
        },
        type: "professional",
      },
      {
        id: "skill-teamwork",
        name: {
          en: "Teamwork",
          ar: "العمل الجماعي",
        },
        type: "professional",
      },
    ],

    qualifications: [
      {
        id: "qualification-cs-bachelor",
        name: {
          en: "Bachelor's degree in Computer Science or a related field",
          ar: "درجة البكالوريوس في علوم الحاسب أو مجال ذي صلة",
        },
        description: {
          en: "Commonly requested by employers, although practical skills and experience may also be considered.",
          ar: "تطلبها جهات عمل كثيرة، وقد تؤخذ المهارات العملية والخبرة بعين الاعتبار أيضاً.",
        },
        required: false,
      },
    ],

    certifications: [
      {
        id: "cert-aws-cloud-practitioner",
        name: {
          en: "AWS Certified Cloud Practitioner",
          ar: "AWS Certified Cloud Practitioner",
        },
        provider: {
          en: "Amazon Web Services",
          ar: "أمازون ويب سيرفيسز",
        },
      },
      {
        id: "cert-aws-developer",
        name: {
          en: "AWS Certified Developer - Associate",
          ar: "AWS Certified Developer - Associate",
        },
        provider: {
          en: "Amazon Web Services",
          ar: "أمازون ويب سيرفيسز",
        },
      },
    ],

    progression: [
      {
        id: "progression-junior-software-engineer",
        title: {
          en: "Junior Software Engineer",
          ar: "مهندس برمجيات مبتدئ",
        },
      },
      {
        id: "progression-software-engineer",
        title: {
          en: "Software Engineer",
          ar: "مهندس برمجيات",
        },
      },
      {
        id: "progression-senior-software-engineer",
        title: {
          en: "Senior Software Engineer",
          ar: "مهندس برمجيات أول",
        },
      },
      {
        id: "progression-technical-lead",
        title: {
          en: "Technical Lead",
          ar: "قائد تقني",
        },
      },
      {
        id: "progression-engineering-manager",
        title: {
          en: "Engineering Manager",
          ar: "مدير هندسي",
        },
      },
    ],

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-telecommunications",
      "industry-government",
    ],

    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],

    universityIds: [
      "university-king-saud",
      "university-kfupm",
      "university-prince-sultan",
    ],

    cityIds: [
      "city-riyadh",
      "city-jeddah",
      "city-dammam",
    ],

    resourceIds: [
      "resource-software-engineering-guide",
      "resource-technical-interview-guide",
    ],

    solutionIds: [
      "solution-career-consultation",
      "solution-interview-preparation",
    ],

    relatedCareerPathIds: [
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    featured: true,
    displayOrder: 1,

    guide: softwareEngineerDetails.guide,
    faqs: softwareEngineerDetails.faqs,
    sources: softwareEngineerDetails.sources,

    seo: {
      title: {
        en: "Software Engineer in Saudi Arabia: How to Start | Wali Gran",
        ar: "كيف تصبح مهندس برمجيات في السعودية؟ | واليجران",
      },
      description: {
        en: "Grow one app through four versions, see what juniors must know, fix your GitHub, and apply for developer jobs in Saudi Arabia.",
        ar: "خطة عملية لتصبح مهندس برمجيات في السعودية: تطبيق واحد بأربعة إصدارات، ومهارات المبتدئ، وما يُظهره GitHub، ومسميات الوظائف وطريقة التقديم.",
      },
      keywords: {
        en: [
          "software engineer career Saudi Arabia",
          "software engineering jobs",
          "software engineer skills",
        ],
        ar: [
          "مسار مهندس البرمجيات",
          "وظائف البرمجة في السعودية",
          "مهارات مهندس البرمجيات",
        ],
      },
    },

    publishedAt: "2026-07-31T00:00:00.000Z",
    updatedAt: "2026-12-15",
    reviewedAt: "2026-07-31T00:00:00.000Z",
  },

  {
    id: "career-data-analyst",
    slug: "data-analyst",
    status: "published",

    title: {
      en: "Data Analyst",
      ar: "محلل بيانات",
    },

    summary: {
      en: "Collects, organizes, analyzes, and presents data to support organizational decisions.",
      ar: "يجمع البيانات وينظمها ويحللها ويعرضها لدعم القرارات المؤسسية.",
    },

    description: {
      en: "Data analysts transform raw data into useful findings through statistical analysis, reporting, visualization, and communication with decision-makers.",
      ar: "يحوّل محللو البيانات البيانات الخام إلى نتائج مفيدة من خلال التحليل الإحصائي وإعداد التقارير وتصور البيانات والتواصل مع صناع القرار.",
    },

    careerFamily: {
      id: "family-technology",
      slug: "technology",
      name: {
        en: "Technology",
        ar: "التقنية",
      },
    },

    occupationGroup: {
      id: "group-data-and-analytics",
      slug: "data-and-analytics",
      name: {
        en: "Data and Analytics",
        ar: "البيانات والتحليلات",
      },
    },

    responsibilities: {
      en: [
        "Collect and clean data",
        "Analyze trends and patterns",
        "Create reports and dashboards",
        "Communicate findings",
        "Support evidence-based decisions",
      ],
      ar: [
        "جمع البيانات وتنظيفها",
        "تحليل الاتجاهات والأنماط",
        "إنشاء التقارير ولوحات المعلومات",
        "توضيح النتائج",
        "دعم القرارات المبنية على الأدلة",
      ],
    },

    workEnvironments: {
      en: [
        "Banks",
        "Government organizations",
        "Technology companies",
        "Healthcare organizations",
        "Consulting firms",
      ],
      ar: [
        "البنوك",
        "الجهات الحكومية",
        "شركات التقنية",
        "المنظمات الصحية",
        "شركات الاستشارات",
      ],
    },

    skills: [
      {
        id: "skill-data-analysis",
        name: {
          en: "Data Analysis",
          ar: "تحليل البيانات",
        },
        type: "technical",
      },
      {
        id: "skill-sql",
        name: {
          en: "SQL",
          ar: "SQL",
        },
        type: "technical",
      },
      {
        id: "skill-data-visualization",
        name: {
          en: "Data Visualization",
          ar: "تصور البيانات",
        },
        type: "technical",
      },
      {
        id: "skill-statistics",
        name: {
          en: "Statistics",
          ar: "الإحصاء",
        },
        type: "technical",
      },
      {
        id: "skill-communication",
        name: {
          en: "Communication",
          ar: "التواصل",
        },
        type: "professional",
      },
    ],

    qualifications: [
      {
        id: "qualification-data-bachelor",
        name: {
          en: "Bachelor's degree in Data Science, Statistics, Computer Science, Business, or a related field",
          ar: "درجة البكالوريوس في علم البيانات أو الإحصاء أو علوم الحاسب أو الأعمال أو مجال ذي صلة",
        },
        required: false,
      },
    ],

    certifications: [
      {
        id: "cert-google-data-analytics",
        name: {
          en: "Google Data Analytics Certificate",
          ar: "شهادة جوجل الاحترافية في تحليل البيانات",
        },
        provider: {
          en: "Google",
          ar: "جوجل",
        },
      },
      {
        id: "cert-power-bi",
        name: {
          en: "Microsoft Certified: Power BI Data Analyst Associate",
          ar: "شهادة محلل بيانات Power BI",
        },
        provider: {
          en: "Microsoft",
          ar: "مايكروسوفت",
        },
      },
    ],

    progression: [
      {
        id: "progression-junior-data-analyst",
        title: {
          en: "Junior Data Analyst",
          ar: "محلل بيانات مبتدئ",
        },
      },
      {
        id: "progression-data-analyst",
        title: {
          en: "Data Analyst",
          ar: "محلل بيانات",
        },
      },
      {
        id: "progression-senior-data-analyst",
        title: {
          en: "Senior Data Analyst",
          ar: "محلل بيانات أول",
        },
      },
      {
        id: "progression-analytics-manager",
        title: {
          en: "Analytics Manager",
          ar: "مدير التحليلات",
        },
      },
    ],

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-healthcare",
      "industry-government",
    ],

    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],

    universityIds: [
      "university-king-saud",
      "university-kfupm",
    ],

    cityIds: [
      "city-riyadh",
      "city-jeddah",
      "city-dammam",
    ],

    resourceIds: [
      "resource-data-analytics-guide",
      "resource-analyst-interview-guide",
    ],

    solutionIds: [
      "solution-career-consultation",
      "solution-interview-preparation",
    ],

    relatedCareerPathIds: [
      "career-software-engineer",
      "career-business-analyst",
    ],

    featured: true,
    displayOrder: 2,

    guide: dataAnalystDetails.guide,
    faqs: dataAnalystDetails.faqs,
    sources: dataAnalystDetails.sources,

    seo: {
      title: {
        en: "How to Become a Data Analyst in Saudi Arabia | Wali Gran",
        ar: "كيف أصبح محلل بيانات في السعودية؟ | واليجران",
      },
      description: {
        en: "A four-stage plan to become a data analyst in Saudi Arabia: SQL, dashboards, projects, portfolio checklist, certificates and how to apply.",
        ar: "خطة من أربع مراحل لتصبح محلل بيانات في السعودية: SQL ولوحات المعلومات والمشاريع ومعرض الأعمال والشهادات المفيدة وطريقة التقديم على الوظائف.",
      },
    },

    publishedAt: "2026-07-31T00:00:00.000Z",
    updatedAt: "2026-12-15",
    reviewedAt: "2026-07-31T00:00:00.000Z",
  },

  {
    id: "career-cybersecurity-specialist",
    slug: "cybersecurity-specialist",
    status: "published",

    title: {
      en: "Cybersecurity Specialist",
      ar: "أخصائي أمن سيبراني",
    },

    summary: {
      en: "Protects systems, networks, applications, and information from security risks and cyberattacks.",
      ar: "يحمي الأنظمة والشبكات والتطبيقات والمعلومات من المخاطر الأمنية والهجمات السيبرانية.",
    },

    description: {
      en: "Cybersecurity specialists identify vulnerabilities, monitor security events, respond to incidents, and help organizations apply appropriate security controls.",
      ar: "يحدد أخصائيو الأمن السيبراني نقاط الضعف ويراقبون الأحداث الأمنية ويستجيبون للحوادث ويساعدون المؤسسات على تطبيق الضوابط الأمنية المناسبة.",
    },

    careerFamily: {
      id: "family-technology",
      slug: "technology",
      name: {
        en: "Technology",
        ar: "التقنية",
      },
    },

    occupationGroup: {
      id: "group-cybersecurity",
      slug: "cybersecurity",
      name: {
        en: "Cybersecurity",
        ar: "الأمن السيبراني",
      },
    },

    responsibilities: {
      en: [
        "Monitor systems and security alerts",
        "Assess vulnerabilities and risks",
        "Respond to security incidents",
        "Apply security policies and controls",
        "Document findings and recommendations",
      ],
      ar: [
        "مراقبة الأنظمة والتنبيهات الأمنية",
        "تقييم نقاط الضعف والمخاطر",
        "الاستجابة للحوادث الأمنية",
        "تطبيق السياسات والضوابط الأمنية",
        "توثيق النتائج والتوصيات",
      ],
    },

    workEnvironments: {
      en: [
        "Government organizations",
        "Banks",
        "Technology companies",
        "Telecommunications companies",
        "Security consulting firms",
      ],
      ar: [
        "الجهات الحكومية",
        "البنوك",
        "شركات التقنية",
        "شركات الاتصالات",
        "شركات الاستشارات الأمنية",
      ],
    },

    skills: [
      {
        id: "skill-network-security",
        name: {
          en: "Network Security",
          ar: "أمن الشبكات",
        },
        type: "technical",
      },
      {
        id: "skill-risk-assessment",
        name: {
          en: "Risk Assessment",
          ar: "تقييم المخاطر",
        },
        type: "technical",
      },
      {
        id: "skill-incident-response",
        name: {
          en: "Incident Response",
          ar: "الاستجابة للحوادث",
        },
        type: "technical",
      },
      {
        id: "skill-attention-to-detail",
        name: {
          en: "Attention to Detail",
          ar: "الاهتمام بالتفاصيل",
        },
        type: "professional",
      },
    ],

    qualifications: [
      {
        id: "qualification-cybersecurity-bachelor",
        name: {
          en: "Bachelor's degree in Cybersecurity, Computer Science, Information Technology, or a related field",
          ar: "درجة البكالوريوس في الأمن السيبراني أو علوم الحاسب أو تقنية المعلومات أو مجال ذي صلة",
        },
        required: false,
      },
    ],

    certifications: [
      {
        id: "cert-security-plus",
        name: {
          en: "CompTIA Security+",
          ar: "CompTIA Security+",
        },
        provider: {
          en: "CompTIA",
          ar: "CompTIA",
        },
      },
      {
        id: "cert-cissp",
        name: {
          en: "Certified Information Systems Security Professional",
          ar: "شهادة محترف أمن نظم المعلومات",
        },
        provider: {
          en: "ISC2",
          ar: "ISC2",
        },
      },
    ],

    progression: [
      {
        id: "progression-security-analyst",
        title: {
          en: "Security Analyst",
          ar: "محلل أمن سيبراني",
        },
      },
      {
        id: "progression-cybersecurity-specialist",
        title: {
          en: "Cybersecurity Specialist",
          ar: "أخصائي أمن سيبراني",
        },
      },
      {
        id: "progression-senior-security-specialist",
        title: {
          en: "Senior Cybersecurity Specialist",
          ar: "أخصائي أمن سيبراني أول",
        },
      },
      {
        id: "progression-security-manager",
        title: {
          en: "Cybersecurity Manager",
          ar: "مدير الأمن السيبراني",
        },
      },
    ],

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-telecommunications",
      "industry-government",
    ],

    companyIds: [
      "company-stc",
      "company-aramco",
    ],

    universityIds: [
      "university-king-saud",
      "university-kfupm",
    ],

    cityIds: [
      "city-riyadh",
      "city-jeddah",
      "city-dammam",
    ],

    resourceIds: [
      "resource-cybersecurity-career-guide",
    ],

    solutionIds: [
      "solution-career-consultation",
      "solution-interview-preparation",
    ],

    relatedCareerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
    ],

    featured: true,
    displayOrder: 3,

    guide: cybersecuritySpecialistDetails.guide,
    faqs: cybersecuritySpecialistDetails.faqs,
    sources: cybersecuritySpecialistDetails.sources,

    seo: {
      title: {
        en: "Start a Cybersecurity Career in Saudi Arabia | Wali Gran",
        ar: "كيف أدخل مجال الأمن السيبراني في السعودية؟ | واليجران",
      },
      description: {
        en: "See which cybersecurity roles in Saudi Arabia accept beginners, how to build a home lab, which certifications to take first, and how to apply.",
        ar: "اعرف أدوار الأمن السيبراني التي تقبل المبتدئين في السعودية، وكيف تبني معملاً منزلياً، وترتيب الشهادات، ومسميات الوظائف وطريقة التقديم.",
      },
    },

    publishedAt: "2026-07-31T00:00:00.000Z",
    updatedAt: "2026-12-15",
    reviewedAt: "2026-07-31T00:00:00.000Z",
  },
] as const;