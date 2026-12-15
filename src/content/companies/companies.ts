import type { Company } from "@/types/company";

export const companies: readonly Company[] = [
  {
    id: "company-aramco",
    slug: "saudi-aramco",
    status: "published",

    name: {
      en: "Saudi Aramco",
      ar: "أرامكو السعودية",
    },

    shortName: {
      en: "Aramco",
      ar: "أرامكو",
    },

    summary: {
      en: "Explore career areas associated with Saudi Aramco across engineering, operations, digital technology, data, cybersecurity, finance, research, project management, and corporate services.",
      ar: "استكشف المجالات المهنية المرتبطة بأرامكو السعودية في الهندسة والعمليات والتقنية الرقمية والبيانات والأمن السيبراني والتمويل والبحوث وإدارة المشاريع والخدمات المؤسسية.",
    },

    description: {
  en: "Saudi Aramco operates across energy production, refining, chemicals, research, digital technology, industrial services, supply chains, and major development programs. This career profile helps students, graduates, and professionals understand relevant career areas, commonly valued skills, candidate profiles, work environments, and hiring considerations associated with the company.",
  ar: "تعمل أرامكو السعودية في إنتاج الطاقة والتكرير والكيميائيات والبحوث والتقنية الرقمية والخدمات الصناعية وسلاسل الإمداد وبرامج التطوير الكبرى. ويساعد هذا الملف المهني الطلاب والخريجين والمهنيين على فهم المجالات المهنية والمهارات المطلوبة وملفات المرشحين وبيئات العمل واعتبارات التوظيف المرتبطة بالشركة.",
},

    category: "energy",

    categoryLabel: {
      en: "Energy and Chemicals",
      ar: "الطاقة والكيميائيات",
    },

    ownership: "government-related",

    ownershipLabel: {
      en: "Government-related public company",
      ar: "شركة مساهمة مرتبطة بالحكومة",
    },

    headquartersCityId: "city-dammam",
    foundedYear: 1933,
    website: "https://www.aramco.com",

    careerAreas: [
      {
        id: "aramco-engineering",
        title: {
          en: "Engineering",
          ar: "الهندسة",
        }, 
        description: {
          en: "Mechanical, electrical, chemical, petroleum, civil, industrial, process, reliability, and project-engineering roles.",
          ar: "وظائف الهندسة الميكانيكية والكهربائية والكيميائية والبترولية والمدنية والصناعية وهندسة العمليات والموثوقية والمشاريع.",
        },
      },
      {
        id: "aramco-operations",
        title: {
          en: "Operations and Maintenance",
          ar: "العمليات والصيانة",
        },
        description: {
          en: "Facility operations, production, maintenance, inspection, safety, quality, and process-control roles.",
          ar: "وظائف تشغيل المنشآت والإنتاج والصيانة والتفتيش والسلامة والجودة والتحكم في العمليات.",
        },
      },
      {
        id: "aramco-digital",
        title: {
          en: "Digital Technology",
          ar: "التقنية الرقمية",
        },
        description: {
          en: "Software engineering, cloud platforms, enterprise systems, data analytics, artificial intelligence, automation, and cybersecurity.",
          ar: "هندسة البرمجيات والمنصات السحابية وأنظمة المؤسسات وتحليل البيانات والذكاء الاصطناعي والأتمتة والأمن السيبراني.",
        },
      },
      {
        id: "aramco-business",
        title: {
          en: "Business and Corporate Services",
          ar: "الأعمال والخدمات المؤسسية",
        },
        description: {
          en: "Finance, procurement, supply chain, human resources, legal, communications, strategy, and project-management roles.",
          ar: "وظائف التمويل والمشتريات وسلاسل الإمداد والموارد البشرية والشؤون القانونية والاتصال والاستراتيجية وإدارة المشاريع.",
        },
      },
    ],

    hiringConsiderations: [
      {
        id: "aramco-technical-standards",
        title: {
          en: "Strong technical standards",
          ar: "معايير تقنية مرتفعة",
        },
        description: {
          en: "Technical roles commonly require solid academic foundations, relevant technical knowledge, safety awareness, and attention to detail.",
          ar: "تتطلب الوظائف التقنية غالباً أساساً أكاديمياً قوياً ومعرفة تقنية مرتبطة بالدور ووعياً بالسلامة واهتماماً بالتفاصيل.",
        },
      },
      {
        id: "aramco-english",
        title: {
          en: "Professional English",
          ar: "اللغة الإنجليزية المهنية",
        },
        description: {
          en: "English communication and technical documentation are important in many professional and technical roles.",
          ar: "يعد التواصل باللغة الإنجليزية وإعداد الوثائق التقنية مهمين في كثير من الوظائف المهنية والتقنية.",
        },
      },
      {
        id: "aramco-competition",
        title: {
          en: "Competitive selection",
          ar: "اختيار تنافسي",
        },
        description: {
          en: "Applications may involve academic screening, assessments, technical interviews, behavioral interviews, and medical or compliance requirements.",
          ar: "قد تشمل عملية التقديم مراجعة المؤهلات والاختبارات والمقابلات التقنية والسلوكية والمتطلبات الطبية أو التنظيمية.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Engineering analysis",
        "Safety awareness",
        "Technical communication",
        "Project management",
        "Data analysis",
        "Problem solving",
        "Professional English",
        "Team collaboration",
      ],
      ar: [
        "التحليل الهندسي",
        "الوعي بالسلامة",
        "التواصل التقني",
        "إدارة المشاريع",
        "تحليل البيانات",
        "حل المشكلات",
        "اللغة الإنجليزية المهنية",
        "العمل الجماعي",
      ],
    },

    workEnvironments: {
      en: [
        "Corporate offices",
        "Industrial facilities",
        "Research centers",
        "Engineering departments",
        "Field operations",
        "Technology teams",
        "Project sites",
      ],
      ar: [
        "المكاتب المؤسسية",
        "المنشآت الصناعية",
        "مراكز البحوث",
        "الإدارات الهندسية",
        "العمليات الميدانية",
        "فرق التقنية",
        "مواقع المشاريع",
      ],
    },

    candidateProfiles: {
      en: [
        "Engineering graduates",
        "Technology and cybersecurity professionals",
        "Data and analytics specialists",
        "Experienced industrial professionals",
        "Finance and business graduates",
        "Researchers and technical specialists",
      ],
      ar: [
        "خريجو الهندسة",
        "متخصصو التقنية والأمن السيبراني",
        "متخصصو البيانات والتحليلات",
        "أصحاب الخبرة الصناعية",
        "خريجو التمويل والأعمال",
        "الباحثون والمتخصصون التقنيون",
      ],
    },

    industryIds: [
      "industry-energy",
      "industry-technology",
      "industry-finance",
    ],

    cityIds: [
      "city-dammam",
      "city-riyadh",
    ],

    universityIds: [
      "university-kfupm",
      "university-king-saud",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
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

    relatedCompanyIds: [
      "company-sabic",
      "company-stc",
    ],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "Saudi Aramco Careers & Career Guide | Wali Gran",
        ar: "دليل المسارات المهنية في أرامكو السعودية | واليجران",
      },
    
      description: {
        en: "Explore Saudi Aramco career areas, skills, candidate profiles, work environments, and hiring considerations across engineering, technology, operations, finance, research, and corporate roles.",
        ar: "استكشف المسارات المهنية في أرامكو السعودية والمهارات وملفات المرشحين وبيئات العمل واعتبارات التوظيف في الهندسة والتقنية والعمليات والتمويل والبحوث والوظائف المؤسسية.",
      },
    
      keywords: {
        en: [
          "Saudi Aramco careers",
          "Aramco careers",
          "Aramco career guide",
          "Aramco career opportunities",
          "engineering careers Aramco",
          "technology careers Aramco",
          "Aramco graduate careers",
        ],
    
        ar: [
          "المسارات المهنية في أرامكو",
          "وظائف أرامكو",
          "دليل وظائف أرامكو",
          "الفرص المهنية في أرامكو",
          "وظائف الهندسة في أرامكو",
          "وظائف التقنية في أرامكو",
          "فرص الخريجين في أرامكو",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "company-stc",
    slug: "stc",
    status: "published",

    name: {
      en: "stc Group",
      ar: "مجموعة stc",
    },

    shortName: {
      en: "stc",
      ar: "stc",
    },

    summary: {
      en: "Explore career areas associated with stc Group across telecommunications, networks, software, cloud, cybersecurity, data, digital products, sales, finance, and corporate services.",
      ar: "استكشف المجالات المهنية المرتبطة بمجموعة stc في الاتصالات والشبكات والبرمجيات والحوسبة السحابية والأمن السيبراني والبيانات والمنتجات الرقمية والمبيعات والتمويل والخدمات المؤسسية.",
    },

    description: {
      en: "stc Group operates across telecommunications, digital infrastructure, cloud services, cybersecurity, financial technology, data centers, digital products, and enterprise services. This career profile helps students, graduates, and professionals understand relevant career areas, commonly valued skills, candidate profiles, work environments, and hiring considerations associated with the group.",
      ar: "تعمل مجموعة stc في الاتصالات والبنية التحتية الرقمية والخدمات السحابية والأمن السيبراني والتقنية المالية ومراكز البيانات والمنتجات الرقمية وخدمات المؤسسات. ويساعد هذا الملف المهني الطلاب والخريجين والمهنيين على فهم المجالات المهنية والمهارات المطلوبة وملفات المرشحين وبيئات العمل واعتبارات التوظيف المرتبطة بالمجموعة.",
    },

    category: "telecommunications",

    categoryLabel: {
      en: "Telecommunications and Digital Services",
      ar: "الاتصالات والخدمات الرقمية",
    },

    ownership: "public",

    ownershipLabel: {
      en: "Public company",
      ar: "شركة مساهمة عامة",
    },

    headquartersCityId: "city-riyadh",
    foundedYear: 1998,
    website: "https://www.stc.com.sa",

    careerAreas: [
      {
        id: "stc-networks",
        title: {
          en: "Networks and Infrastructure",
          ar: "الشبكات والبنية التحتية",
        },
        description: {
          en: "Telecommunications networks, infrastructure operations, network planning, radio systems, cloud, and data-center roles.",
          ar: "وظائف شبكات الاتصالات وتشغيل البنية التحتية وتخطيط الشبكات والأنظمة اللاسلكية والحوسبة السحابية ومراكز البيانات.",
        },
      },
      {
        id: "stc-digital-products",
        title: {
          en: "Software and Digital Products",
          ar: "البرمجيات والمنتجات الرقمية",
        },
        description: {
          en: "Software engineering, mobile applications, digital platforms, product management, user experience, and enterprise systems.",
          ar: "هندسة البرمجيات وتطبيقات الجوال والمنصات الرقمية وإدارة المنتجات وتجربة المستخدم وأنظمة المؤسسات.",
        },
      },
      {
        id: "stc-data-security",
        title: {
          en: "Data and Cybersecurity",
          ar: "البيانات والأمن السيبراني",
        },
        description: {
          en: "Data analytics, artificial intelligence, information security, governance, risk, compliance, and security operations.",
          ar: "تحليل البيانات والذكاء الاصطناعي وأمن المعلومات والحوكمة والمخاطر والامتثال والعمليات الأمنية.",
        },
      },
      {
        id: "stc-commercial",
        title: {
          en: "Commercial and Corporate Roles",
          ar: "الوظائف التجارية والمؤسسية",
        },
        description: {
          en: "Sales, marketing, customer experience, finance, strategy, human resources, procurement, and business development.",
          ar: "وظائف المبيعات والتسويق وتجربة العملاء والتمويل والاستراتيجية والموارد البشرية والمشتريات وتطوير الأعمال.",
        },
      },
    ],

    hiringConsiderations: [
      {
        id: "stc-digital-skills",
        title: {
          en: "Digital capability",
          ar: "القدرات الرقمية",
        },
        description: {
          en: "Many roles value practical knowledge of digital platforms, data, cloud services, software, telecommunications, or customer technology.",
          ar: "تقدر وظائف كثيرة المعرفة العملية بالمنصات الرقمية والبيانات والخدمات السحابية والبرمجيات والاتصالات وتقنيات العملاء.",
        },
      },
      {
        id: "stc-business-awareness",
        title: {
          en: "Commercial awareness",
          ar: "الفهم التجاري",
        },
        description: {
          en: "Candidates benefit from understanding customers, digital markets, competition, service quality, and business outcomes.",
          ar: "يستفيد المرشحون من فهم العملاء والأسواق الرقمية والمنافسة وجودة الخدمات والنتائج التجارية.",
        },
      },
      {
        id: "stc-adaptability",
        title: {
          en: "Adaptability",
          ar: "القدرة على التكيف",
        },
        description: {
          en: "Telecommunications and digital services change quickly, making continuous learning and adaptability important.",
          ar: "تتغير الاتصالات والخدمات الرقمية بسرعة، مما يجعل التعلم المستمر والقدرة على التكيف عاملين مهمين.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Digital literacy",
        "Telecommunications knowledge",
        "Data analysis",
        "Cloud technologies",
        "Cybersecurity awareness",
        "Customer orientation",
        "Professional communication",
        "Agile collaboration",
      ],
      ar: [
        "المهارات الرقمية",
        "معرفة الاتصالات",
        "تحليل البيانات",
        "التقنيات السحابية",
        "الوعي بالأمن السيبراني",
        "التركيز على العميل",
        "التواصل المهني",
        "العمل بأساليب أجايل",
      ],
    },

    workEnvironments: {
      en: [
        "Corporate offices",
        "Network operations centers",
        "Digital product teams",
        "Cybersecurity operations",
        "Cloud and data-center teams",
        "Customer-service organizations",
        "Sales and enterprise teams",
      ],
      ar: [
        "المكاتب المؤسسية",
        "مراكز تشغيل الشبكات",
        "فرق المنتجات الرقمية",
        "عمليات الأمن السيبراني",
        "فرق الحوسبة السحابية ومراكز البيانات",
        "إدارات خدمة العملاء",
        "فرق المبيعات وخدمات المؤسسات",
      ],
    },

    candidateProfiles: {
      en: [
        "Computer science and IT graduates",
        "Telecommunications engineers",
        "Software and cloud professionals",
        "Cybersecurity specialists",
        "Data analysts",
        "Business, marketing, and finance graduates",
      ],
      ar: [
        "خريجو علوم الحاسب وتقنية المعلومات",
        "مهندسو الاتصالات",
        "متخصصو البرمجيات والحوسبة السحابية",
        "متخصصو الأمن السيبراني",
        "محللو البيانات",
        "خريجو الأعمال والتسويق والتمويل",
      ],
    },

    industryIds: [
      "industry-technology",
      "industry-finance",
    ],

    cityIds: [
      "city-riyadh",
      "city-jeddah",
      "city-dammam",
    ],

    universityIds: [
      "university-king-saud",
      "university-kfupm",
      "university-prince-sultan",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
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

    relatedCompanyIds: [
      "company-aramco",
      "company-sabic",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "stc Careers & Career Guide | Wali Gran",
        ar: "دليل المسارات المهنية في stc | واليجران",
      },
    
      description: {
        en: "Explore stc career areas, skills, candidate profiles, work environments, and hiring considerations across telecommunications, software, cloud, cybersecurity, data, and digital roles.",
        ar: "استكشف المسارات المهنية في stc والمهارات وملفات المرشحين وبيئات العمل واعتبارات التوظيف في الاتصالات والبرمجيات والحوسبة السحابية والأمن السيبراني والبيانات والمجالات الرقمية.",
      },
    
      keywords: {
        en: [
          "stc careers",
          "stc career guide",
          "stc career opportunities",
          "stc graduate careers",
          "technology careers stc",
          "cybersecurity careers stc",
          "software careers stc",
          "telecommunications careers stc",
        ],
    
        ar: [
          "المسارات المهنية في stc",
          "وظائف stc",
          "دليل وظائف stc",
          "الفرص المهنية في stc",
          "فرص الخريجين في stc",
          "وظائف التقنية في stc",
          "وظائف الأمن السيبراني في stc",
          "وظائف الاتصالات في stc",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "company-sabic",
    slug: "sabic",
    status: "published",

    name: {
      en: "SABIC",
      ar: "سابك",
    },

    shortName: {
      en: "SABIC",
      ar: "سابك",
    },

    summary: {
      en: "Explore career areas associated with SABIC across engineering, manufacturing, plant operations, research, sustainability, supply chain, technology, finance, and corporate functions.",
      ar: "استكشف المجالات المهنية المرتبطة بشركة سابك في الهندسة والتصنيع وتشغيل المصانع والبحوث والاستدامة وسلاسل الإمداد والتقنية والتمويل والوظائف المؤسسية.",
    },

    description: {
      en: "SABIC operates across chemicals, manufacturing, industrial materials, research, sustainability, supply chains, and international business. This career profile helps students, graduates, and professionals understand relevant career areas, commonly valued skills, candidate profiles, work environments, and hiring considerations associated with the company.",
      ar: "تعمل سابك في الكيميائيات والتصنيع والمواد الصناعية والبحوث والاستدامة وسلاسل الإمداد والأعمال الدولية. ويساعد هذا الملف المهني الطلاب والخريجين والمهنيين على فهم المجالات المهنية والمهارات المطلوبة وملفات المرشحين وبيئات العمل واعتبارات التوظيف المرتبطة بالشركة.",
    },

    category: "industrial",

    categoryLabel: {
      en: "Chemicals and Manufacturing",
      ar: "الكيميائيات والتصنيع",
    },

    ownership: "public",

    ownershipLabel: {
      en: "Public company",
      ar: "شركة مساهمة عامة",
    },

    headquartersCityId: "city-riyadh",
    foundedYear: 1976,
    website: "https://www.sabic.com",

    careerAreas: [
      {
        id: "sabic-engineering",
        title: {
          en: "Engineering and Manufacturing",
          ar: "الهندسة والتصنيع",
        },
        description: {
          en: "Chemical, mechanical, electrical, industrial, process, reliability, production, and manufacturing engineering.",
          ar: "وظائف الهندسة الكيميائية والميكانيكية والكهربائية والصناعية وهندسة العمليات والموثوقية والإنتاج والتصنيع.",
        },
      },
      {
        id: "sabic-operations",
        title: {
          en: "Plant Operations and Maintenance",
          ar: "تشغيل المصانع والصيانة",
        },
        description: {
          en: "Production operations, maintenance, inspection, quality, safety, process control, and industrial services.",
          ar: "عمليات الإنتاج والصيانة والتفتيش والجودة والسلامة والتحكم في العمليات والخدمات الصناعية.",
        },
      },
      {
        id: "sabic-research",
        title: {
          en: "Research and Innovation",
          ar: "البحوث والابتكار",
        },
        description: {
          en: "Materials research, chemistry, product development, laboratory work, sustainability, and process improvement.",
          ar: "بحوث المواد والكيمياء وتطوير المنتجات والعمل المخبري والاستدامة وتحسين العمليات.",
        },
      },
      {
        id: "sabic-corporate",
        title: {
          en: "Corporate and Digital Functions",
          ar: "الوظائف المؤسسية والرقمية",
        },
        description: {
          en: "Supply chain, procurement, finance, information technology, data, cybersecurity, human resources, and strategy.",
          ar: "وظائف سلاسل الإمداد والمشتريات والتمويل وتقنية المعلومات والبيانات والأمن السيبراني والموارد البشرية والاستراتيجية.",
        },
      },
    ],

    hiringConsiderations: [
      {
        id: "sabic-industrial-knowledge",
        title: {
          en: "Industrial understanding",
          ar: "فهم البيئة الصناعية",
        },
        description: {
          en: "Technical roles benefit from knowledge of manufacturing, process safety, quality, reliability, and industrial operations.",
          ar: "تستفيد الوظائف التقنية من معرفة التصنيع وسلامة العمليات والجودة والموثوقية والعمليات الصناعية.",
        },
      },
      {
        id: "sabic-safety",
        title: {
          en: "Safety and quality",
          ar: "السلامة والجودة",
        },
        description: {
          en: "Attention to safety, process discipline, quality standards, and compliance is important across industrial roles.",
          ar: "يعد الاهتمام بالسلامة والانضباط في العمليات ومعايير الجودة والامتثال مهماً في مختلف الوظائف الصناعية.",
        },
      },
      {
        id: "sabic-global-work",
        title: {
          en: "International collaboration",
          ar: "التعاون الدولي",
        },
        description: {
          en: "Professional English and the ability to work with distributed and multidisciplinary teams can be important.",
          ar: "قد تكون اللغة الإنجليزية المهنية والقدرة على العمل مع فرق موزعة ومتعددة التخصصات من المتطلبات المهمة.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Engineering fundamentals",
        "Process safety",
        "Quality management",
        "Technical reporting",
        "Data analysis",
        "Supply-chain awareness",
        "Problem solving",
        "Professional English",
      ],
      ar: [
        "الأساسيات الهندسية",
        "سلامة العمليات",
        "إدارة الجودة",
        "إعداد التقارير التقنية",
        "تحليل البيانات",
        "فهم سلاسل الإمداد",
        "حل المشكلات",
        "اللغة الإنجليزية المهنية",
      ],
    },

    workEnvironments: {
      en: [
        "Industrial plants",
        "Corporate offices",
        "Research laboratories",
        "Engineering departments",
        "Supply-chain teams",
        "Technology departments",
        "Project sites",
      ],
      ar: [
        "المصانع والمنشآت الصناعية",
        "المكاتب المؤسسية",
        "المختبرات البحثية",
        "الإدارات الهندسية",
        "فرق سلاسل الإمداد",
        "إدارات التقنية",
        "مواقع المشاريع",
      ],
    },

    candidateProfiles: {
      en: [
        "Engineering graduates",
        "Chemistry and materials graduates",
        "Industrial operations professionals",
        "Supply-chain specialists",
        "Technology and data professionals",
        "Finance and business graduates",
      ],
      ar: [
        "خريجو الهندسة",
        "خريجو الكيمياء وعلوم المواد",
        "متخصصو العمليات الصناعية",
        "متخصصو سلاسل الإمداد",
        "متخصصو التقنية والبيانات",
        "خريجو التمويل والأعمال",
      ],
    },

    industryIds: [
      "industry-energy",
      "industry-technology",
      "industry-finance",
    ],

    cityIds: [
      "city-riyadh",
      "city-dammam",
    ],

    universityIds: [
      "university-kfupm",
      "university-king-saud",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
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

    relatedCompanyIds: [
      "company-aramco",
      "company-stc",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "SABIC Careers & Career Guide | Wali Gran",
        ar: "دليل المسارات المهنية في سابك | واليجران",
      },
    
      description: {
        en: "Explore SABIC career areas, skills, candidate profiles, work environments, and hiring considerations across engineering, manufacturing, research, supply chain, technology, and corporate roles.",
        ar: "استكشف المسارات المهنية في سابك والمهارات وملفات المرشحين وبيئات العمل واعتبارات التوظيف في الهندسة والتصنيع والبحوث وسلاسل الإمداد والتقنية والوظائف المؤسسية.",
      },
    
      keywords: {
        en: [
          "SABIC careers",
          "SABIC career guide",
          "SABIC career opportunities",
          "SABIC graduate careers",
          "engineering careers SABIC",
          "manufacturing careers SABIC",
          "research careers SABIC",
          "technology careers SABIC",
        ],
    
        ar: [
          "المسارات المهنية في سابك",
          "وظائف سابك",
          "دليل وظائف سابك",
          "الفرص المهنية في سابك",
          "فرص الخريجين في سابك",
          "وظائف الهندسة في سابك",
          "وظائف التصنيع في سابك",
          "وظائف التقنية في سابك",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
] as const;
