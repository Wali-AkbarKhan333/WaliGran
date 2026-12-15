import type { Industry } from "@/types/industry";

export const industries: readonly Industry[] = [
  {
    id: "industry-technology",
    slug: "technology",
    status: "published",

    title: {
      en: "Technology Careers in Saudi Arabia",
      ar: "المسارات المهنية في قطاع التقنية بالسعودية",
    },

    shortTitle: {
      en: "Technology",
      ar: "التقنية",
    },

    summary: {
      en: "Explore career opportunities in Saudi Arabia's technology sector across software development, cloud computing, artificial intelligence, data, cybersecurity, and digital services.",
      ar: "استكشف الفرص المهنية في قطاع التقنية بالسعودية في تطوير البرمجيات والحوسبة السحابية والذكاء الاصطناعي والبيانات والأمن السيبراني والخدمات الرقمية.",
    },

    description: {
      en: "Saudi Arabia's technology sector supports digital transformation across government, finance, healthcare, education, energy, retail, and other industries. For students, graduates, and professionals, it offers career opportunities in software engineering, data and artificial intelligence, cybersecurity, cloud infrastructure, digital products, and technology consulting.",
      ar: "يدعم قطاع التقنية في السعودية التحول الرقمي في الحكومة والقطاع المالي والصحة والتعليم والطاقة والتجزئة وقطاعات أخرى. ويوفر للطلاب والخريجين والمهنيين فرصاً في هندسة البرمجيات والبيانات والذكاء الاصطناعي والأمن السيبراني والبنية التحتية السحابية والمنتجات الرقمية والاستشارات التقنية.",
    },

    category: "technology",

    categoryLabel: {
      en: "Technology",
      ar: "التقنية",
    },

    careerAreas: [
      {
        id: "technology-software-development",
        title: {
          en: "Software Development",
          ar: "تطوير البرمجيات",
        },
        description: {
          en: "Designing, developing, testing, maintaining, and improving applications and digital systems.",
          ar: "تصميم التطبيقات والأنظمة الرقمية وتطويرها واختبارها وصيانتها وتحسينها.",
        },
      },
      {
        id: "technology-data-ai",
        title: {
          en: "Data and Artificial Intelligence",
          ar: "البيانات والذكاء الاصطناعي",
        },
        description: {
          en: "Using data, analytics, machine learning, and artificial intelligence to support decisions and automate processes.",
          ar: "استخدام البيانات والتحليلات والتعلم الآلي والذكاء الاصطناعي لدعم القرارات وأتمتة العمليات.",
        },
      },
      {
        id: "technology-cybersecurity",
        title: {
          en: "Cybersecurity",
          ar: "الأمن السيبراني",
        },
        description: {
          en: "Protecting systems, networks, applications, and information from security risks and cyber threats.",
          ar: "حماية الأنظمة والشبكات والتطبيقات والمعلومات من المخاطر الأمنية والتهديدات السيبرانية.",
        },
      },
      {
        id: "technology-cloud-infrastructure",
        title: {
          en: "Cloud and Infrastructure",
          ar: "الحوسبة السحابية والبنية التحتية",
        },
        description: {
          en: "Operating digital platforms, cloud environments, networks, servers, and enterprise technology infrastructure.",
          ar: "تشغيل المنصات الرقمية والبيئات السحابية والشبكات والخوادم والبنية التحتية التقنية للمؤسسات.",
        },
      },
    ],

    trends: [
      {
        id: "technology-digital-transformation",
        title: {
          en: "Digital transformation",
          ar: "التحول الرقمي",
        },
        description: {
          en: "Organizations continue replacing manual processes with connected digital systems and services.",
          ar: "تواصل المؤسسات استبدال العمليات اليدوية بأنظمة وخدمات رقمية مترابطة.",
        },
      },
      {
        id: "technology-ai-growth",
        title: {
          en: "Artificial intelligence adoption",
          ar: "تبني الذكاء الاصطناعي",
        },
        description: {
          en: "AI is increasingly used in analytics, automation, customer service, operations, and decision support.",
          ar: "يتزايد استخدام الذكاء الاصطناعي في التحليلات والأتمتة وخدمة العملاء والعمليات ودعم القرار.",
        },
      },
      {
        id: "technology-cybersecurity-demand",
        title: {
          en: "Greater cybersecurity demand",
          ar: "ارتفاع الطلب على الأمن السيبراني",
        },
        description: {
          en: "Digital expansion creates stronger demand for security governance, monitoring, risk management, and incident response.",
          ar: "يؤدي التوسع الرقمي إلى زيادة الطلب على الحوكمة الأمنية والمراقبة وإدارة المخاطر والاستجابة للحوادث.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Programming",
        "Data analysis",
        "Problem solving",
        "System design",
        "Cybersecurity awareness",
        "Cloud technologies",
        "Technical communication",
        "Continuous learning",
      ],
      ar: [
        "البرمجة",
        "تحليل البيانات",
        "حل المشكلات",
        "تصميم الأنظمة",
        "الوعي بالأمن السيبراني",
        "التقنيات السحابية",
        "التواصل التقني",
        "التعلم المستمر",
      ],
    },

    workEnvironments: {
      en: [
        "Technology companies",
        "Government digital programs",
        "Banks and financial institutions",
        "Telecommunications companies",
        "Consulting firms",
        "Startups",
        "Remote and hybrid teams",
      ],
      ar: [
        "شركات التقنية",
        "برامج التحول الرقمي الحكومية",
        "البنوك والمؤسسات المالية",
        "شركات الاتصالات",
        "شركات الاستشارات",
        "الشركات الناشئة",
        "فرق العمل عن بعد والهجينة",
      ],
    },

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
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

    solutionIds: [
      "solution-career-consultation",
      "solution-cv-writing",
      "solution-interview-preparation",
    ],

    resourceIds: [
      "resource-resume-guide",
      "resource-interview-guide",
      "resource-linkedin-guide",
    ],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "Technology Careers in Saudi Arabia | Wali Gran",
        ar: "المسارات المهنية في قطاع التقنية بالسعودية | واليجران",
      },
    
      description: {
        en: "Explore technology careers in Saudi Arabia across software development, artificial intelligence, data, cybersecurity, cloud computing, digital products, and technology services.",
        ar: "استكشف المسارات المهنية في قطاع التقنية بالسعودية في تطوير البرمجيات والذكاء الاصطناعي والبيانات والأمن السيبراني والحوسبة السحابية والمنتجات والخدمات الرقمية.",
      },
    
      keywords: {
        en: [
          "technology careers Saudi Arabia",
          "tech careers Saudi Arabia",
          "software careers Saudi Arabia",
          "AI careers Saudi Arabia",
          "data careers Saudi Arabia",
          "cybersecurity careers Saudi Arabia",
          "cloud careers Saudi Arabia",
        ],
    
        ar: [
          "المسارات المهنية في التقنية",
          "وظائف التقنية في السعودية",
          "وظائف البرمجة في السعودية",
          "وظائف الذكاء الاصطناعي في السعودية",
          "وظائف تحليل البيانات",
          "وظائف الأمن السيبراني",
          "وظائف الحوسبة السحابية",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },

  {
    id: "industry-energy",
    slug: "energy",
    status: "published",

    title: {
      en: "Energy Careers in Saudi Arabia",
      ar: "المسارات المهنية في قطاع الطاقة بالسعودية",
    },

    shortTitle: {
      en: "Energy",
      ar: "الطاقة",
    },

    summary: {
      en: "Explore career opportunities in Saudi Arabia's energy sector across oil and gas, petrochemicals, renewable energy, engineering, operations, maintenance, safety, and industrial services.",
      ar: "استكشف الفرص المهنية في قطاع الطاقة بالسعودية في النفط والغاز والبتروكيماويات والطاقة المتجددة والهندسة والعمليات والصيانة والسلامة والخدمات الصناعية.",
    },

    description: {
      en: "Saudi Arabia's energy sector remains a major part of the economy while expanding into renewable energy, sustainability, industrial digitalization, and energy efficiency. For students, graduates, and professionals, it offers career opportunities in engineering, operations, maintenance, safety, project management, sustainability, and technical services.",
      ar: "يظل قطاع الطاقة في السعودية من القطاعات الرئيسية في الاقتصاد مع التوسع في الطاقة المتجددة والاستدامة والرقمنة الصناعية وكفاءة الطاقة. ويوفر للطلاب والخريجين والمهنيين فرصاً مهنية في الهندسة والعمليات والصيانة والسلامة وإدارة المشاريع والاستدامة والخدمات التقنية.",
    },

    category: "energy",

    categoryLabel: {
      en: "Energy",
      ar: "الطاقة",
    },

    careerAreas: [
      {
        id: "energy-engineering",
        title: {
          en: "Engineering",
          ar: "الهندسة",
        },
        description: {
          en: "Mechanical, electrical, chemical, petroleum, industrial, civil, and process engineering roles.",
          ar: "وظائف الهندسة الميكانيكية والكهربائية والكيميائية والبترولية والصناعية والمدنية وهندسة العمليات.",
        },
      },
      {
        id: "energy-operations",
        title: {
          en: "Operations and Maintenance",
          ar: "العمليات والصيانة",
        },
        description: {
          en: "Operating facilities, maintaining equipment, controlling processes, and supporting production reliability.",
          ar: "تشغيل المنشآت وصيانة المعدات والتحكم في العمليات ودعم موثوقية الإنتاج.",
        },
      },
      {
        id: "energy-sustainability",
        title: {
          en: "Renewable Energy and Sustainability",
          ar: "الطاقة المتجددة والاستدامة",
        },
        description: {
          en: "Developing cleaner energy systems, improving efficiency, and supporting environmental performance.",
          ar: "تطوير أنظمة طاقة أنظف وتحسين الكفاءة ودعم الأداء البيئي.",
        },
      },
      {
        id: "energy-safety",
        title: {
          en: "Health, Safety, and Environment",
          ar: "الصحة والسلامة والبيئة",
        },
        description: {
          en: "Managing operational risks, workplace safety, environmental requirements, and compliance.",
          ar: "إدارة المخاطر التشغيلية وسلامة العمل والمتطلبات البيئية والامتثال.",
        },
      },
    ],

    trends: [
      {
        id: "energy-renewables",
        title: {
          en: "Renewable-energy expansion",
          ar: "التوسع في الطاقة المتجددة",
        },
        description: {
          en: "Solar, wind, hydrogen, and other cleaner-energy programs are creating new technical and commercial roles.",
          ar: "تعمل برامج الطاقة الشمسية وطاقة الرياح والهيدروجين ومصادر الطاقة النظيفة الأخرى على إيجاد وظائف تقنية وتجارية جديدة.",
        },
      },
      {
        id: "energy-digitalization",
        title: {
          en: "Industrial digitalization",
          ar: "الرقمنة الصناعية",
        },
        description: {
          en: "Automation, sensors, analytics, artificial intelligence, and predictive maintenance are changing industrial operations.",
          ar: "تغير الأتمتة والمستشعرات والتحليلات والذكاء الاصطناعي والصيانة التنبؤية طبيعة العمليات الصناعية.",
        },
      },
      {
        id: "energy-sustainability-reporting",
        title: {
          en: "Sustainability and efficiency",
          ar: "الاستدامة والكفاءة",
        },
        description: {
          en: "Organizations increasingly focus on emissions, resource efficiency, environmental performance, and sustainability reporting.",
          ar: "تركز المؤسسات بصورة متزايدة على الانبعاثات وكفاءة الموارد والأداء البيئي وتقارير الاستدامة.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Engineering analysis",
        "Process understanding",
        "Safety awareness",
        "Technical reporting",
        "Project management",
        "Data interpretation",
        "Operational problem solving",
        "Regulatory compliance",
      ],
      ar: [
        "التحليل الهندسي",
        "فهم العمليات",
        "الوعي بالسلامة",
        "إعداد التقارير التقنية",
        "إدارة المشاريع",
        "تفسير البيانات",
        "حل المشكلات التشغيلية",
        "الامتثال التنظيمي",
      ],
    },

    workEnvironments: {
      en: [
        "Oil and gas companies",
        "Petrochemical facilities",
        "Power-generation companies",
        "Renewable-energy projects",
        "Engineering consultancies",
        "Industrial plants",
        "Field and site operations",
      ],
      ar: [
        "شركات النفط والغاز",
        "منشآت البتروكيماويات",
        "شركات توليد الكهرباء",
        "مشروعات الطاقة المتجددة",
        "مكاتب الاستشارات الهندسية",
        "المصانع والمنشآت الصناعية",
        "العمليات الميدانية والمواقع",
      ],
    },

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    companyIds: [
      "company-aramco",
      "company-sabic",
    ],

    universityIds: [
      "university-kfupm",
      "university-king-saud",
    ],

    cityIds: [
      "city-dammam",
      "city-riyadh",
      "city-jubail",
    ],

    solutionIds: [
      "solution-career-consultation",
      "solution-cv-writing",
      "solution-interview-preparation",
    ],

    resourceIds: [
      "resource-resume-guide",
      "resource-interview-guide",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "Energy Careers in Saudi Arabia | Wali Gran",
        ar: "المسارات المهنية في قطاع الطاقة بالسعودية | واليجران",
      },
    
      description: {
        en: "Explore energy careers in Saudi Arabia across oil and gas, petrochemicals, renewable energy, engineering, operations, maintenance, safety, sustainability, and industrial services.",
        ar: "استكشف المسارات المهنية في قطاع الطاقة بالسعودية في النفط والغاز والبتروكيماويات والطاقة المتجددة والهندسة والعمليات والصيانة والسلامة والاستدامة والخدمات الصناعية.",
      },
    
      keywords: {
        en: [
          "energy careers Saudi Arabia",
          "oil and gas careers Saudi Arabia",
          "petrochemical careers Saudi Arabia",
          "engineering careers energy Saudi Arabia",
          "renewable energy careers Saudi Arabia",
          "energy graduate careers",
          "industrial careers Saudi Arabia",
        ],
    
        ar: [
          "المسارات المهنية في قطاع الطاقة",
          "وظائف الطاقة في السعودية",
          "وظائف النفط والغاز في السعودية",
          "وظائف البتروكيماويات",
          "وظائف الهندسة في قطاع الطاقة",
          "وظائف الطاقة المتجددة",
          "فرص الخريجين في قطاع الطاقة",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },

  {
    id: "industry-finance",
    slug: "finance",
    status: "published",

    title: {
      en: "Finance Careers in Saudi Arabia",
      ar: "المسارات المهنية في القطاع المالي بالسعودية",
    },

    shortTitle: {
      en: "Finance",
      ar: "القطاع المالي",
    },

    summary: {
      en: "Explore career opportunities in Saudi Arabia's financial sector across banking, investment, insurance, fintech, accounting, risk, compliance, data, and corporate finance.",
      ar: "استكشف الفرص المهنية في القطاع المالي بالسعودية في البنوك والاستثمار والتأمين والتقنية المالية والمحاسبة والمخاطر والامتثال والبيانات والتمويل المؤسسي.",
    },

    description: {
      en: "Saudi Arabia's financial sector is expanding through digital banking, fintech, investment activity, insurance, regulatory development, and growing demand for data and cybersecurity capabilities. For students, graduates, and professionals, it offers career opportunities across banking, investment, accounting, risk, compliance, financial technology, analytics, and corporate finance.",
      ar: "يتوسع القطاع المالي في السعودية من خلال الخدمات المصرفية الرقمية والتقنية المالية والاستثمار والتأمين والتطور التنظيمي وزيادة الطلب على البيانات والأمن السيبراني. ويوفر للطلاب والخريجين والمهنيين فرصاً مهنية في البنوك والاستثمار والمحاسبة والمخاطر والامتثال والتقنية المالية والتحليلات والتمويل المؤسسي.",
    },

    category: "finance",

    categoryLabel: {
      en: "Financial Services",
      ar: "الخدمات المالية",
    },

    careerAreas: [
      {
        id: "finance-banking",
        title: {
          en: "Banking",
          ar: "الخدمات المصرفية",
        },
        description: {
          en: "Retail banking, corporate banking, credit, operations, treasury, and customer-service roles.",
          ar: "وظائف الخدمات المصرفية للأفراد والشركات والائتمان والعمليات والخزينة وخدمة العملاء.",
        },
      },
      {
        id: "finance-investment",
        title: {
          en: "Investment and Asset Management",
          ar: "الاستثمار وإدارة الأصول",
        },
        description: {
          en: "Investment analysis, portfolio management, research, capital markets, and advisory work.",
          ar: "تحليل الاستثمار وإدارة المحافظ والبحوث وأسواق رأس المال والاستشارات.",
        },
      },
      {
        id: "finance-risk-compliance",
        title: {
          en: "Risk and Compliance",
          ar: "المخاطر والامتثال",
        },
        description: {
          en: "Managing financial, operational, regulatory, cybersecurity, and fraud risks.",
          ar: "إدارة المخاطر المالية والتشغيلية والتنظيمية والسيبرانية ومخاطر الاحتيال.",
        },
      },
      {
        id: "finance-fintech",
        title: {
          en: "Financial Technology",
          ar: "التقنية المالية",
        },
        description: {
          en: "Developing digital payments, financial platforms, banking applications, analytics, and technology-enabled services.",
          ar: "تطوير المدفوعات الرقمية والمنصات المالية والتطبيقات المصرفية والتحليلات والخدمات المدعومة بالتقنية.",
        },
      },
    ],

    trends: [
      {
        id: "finance-digital-banking",
        title: {
          en: "Digital banking",
          ar: "الخدمات المصرفية الرقمية",
        },
        description: {
          en: "Customers increasingly use digital channels, mobile applications, and automated financial services.",
          ar: "يتزايد اعتماد العملاء على القنوات الرقمية وتطبيقات الجوال والخدمات المالية الآلية.",
        },
      },
      {
        id: "finance-fintech-growth",
        title: {
          en: "Financial-technology growth",
          ar: "نمو التقنية المالية",
        },
        description: {
          en: "Fintech companies create opportunities in payments, lending, investment platforms, data, product development, and compliance.",
          ar: "توفر شركات التقنية المالية فرصاً في المدفوعات والإقراض ومنصات الاستثمار والبيانات وتطوير المنتجات والامتثال.",
        },
      },
      {
        id: "finance-data-risk",
        title: {
          en: "Data-driven risk management",
          ar: "إدارة المخاطر المعتمدة على البيانات",
        },
        description: {
          en: "Financial institutions increasingly use analytics, automation, and cybersecurity controls to manage risk.",
          ar: "تستخدم المؤسسات المالية بصورة متزايدة التحليلات والأتمتة وضوابط الأمن السيبراني لإدارة المخاطر.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Financial analysis",
        "Data analysis",
        "Risk assessment",
        "Regulatory awareness",
        "Accounting fundamentals",
        "Business communication",
        "Attention to detail",
        "Digital literacy",
      ],
      ar: [
        "التحليل المالي",
        "تحليل البيانات",
        "تقييم المخاطر",
        "الوعي التنظيمي",
        "أساسيات المحاسبة",
        "التواصل في الأعمال",
        "الاهتمام بالتفاصيل",
        "المهارات الرقمية",
      ],
    },

    workEnvironments: {
      en: [
        "Commercial banks",
        "Investment companies",
        "Insurance companies",
        "Fintech companies",
        "Government financial institutions",
        "Accounting and consulting firms",
        "Corporate finance departments",
      ],
      ar: [
        "البنوك التجارية",
        "شركات الاستثمار",
        "شركات التأمين",
        "شركات التقنية المالية",
        "المؤسسات المالية الحكومية",
        "مكاتب المحاسبة والاستشارات",
        "إدارات التمويل في الشركات",
      ],
    },

    careerPathIds: [
      "career-data-analyst",
      "career-software-engineer",
      "career-cybersecurity-specialist",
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

    solutionIds: [
      "solution-career-consultation",
      "solution-cv-writing",
      "solution-interview-preparation",
    ],

    resourceIds: [
      "resource-resume-guide",
      "resource-interview-guide",
      "resource-linkedin-guide",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "Finance Careers in Saudi Arabia | Wali Gran",
        ar: "المسارات المهنية في القطاع المالي بالسعودية | واليجران",
      },
    
      description: {
        en: "Explore finance careers in Saudi Arabia across banking, investment, insurance, fintech, accounting, risk, compliance, data analytics, and corporate finance.",
        ar: "استكشف المسارات المهنية في القطاع المالي بالسعودية في البنوك والاستثمار والتأمين والتقنية المالية والمحاسبة والمخاطر والامتثال وتحليل البيانات والتمويل المؤسسي.",
      },
    
      keywords: {
        en: [
          "finance careers Saudi Arabia",
          "banking careers Saudi Arabia",
          "fintech careers Saudi Arabia",
          "investment careers Saudi Arabia",
          "accounting careers Saudi Arabia",
          "risk and compliance careers",
          "finance graduate careers Saudi Arabia",
        ],
    
        ar: [
          "المسارات المهنية في القطاع المالي",
          "وظائف القطاع المالي في السعودية",
          "وظائف البنوك في السعودية",
          "وظائف التقنية المالية",
          "وظائف الاستثمار في السعودية",
          "وظائف المحاسبة في السعودية",
          "فرص الخريجين في القطاع المالي",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
] as const;