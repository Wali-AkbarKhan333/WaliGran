import { dammamGuide } from "@/content/cities/dammam";
import { jeddahGuide } from "@/content/cities/jeddah";
import { riyadhGuide } from "@/content/cities/riyadh";
import type { City } from "@/types/city";

export const cities: readonly City[] = [
  {
    id: "city-riyadh",
    slug: "riyadh",
    status: "published",

    title: {
      en: "Jobs in Riyadh: where to look and how to apply",
      ar: "وظائف الرياض: أين تبحث وكيف تقدّم؟",
    },

    shortTitle: {
      en: "Riyadh",
      ar: "الرياض",
    },

    summary: {
      en: "Head offices, banks, government and technology, with factories in the south-east. This guide shows where each sector sits in Riyadh, which graduate job titles to search for and what to change in your CV.",
      ar: "مقار رئيسية وبنوك وجهات حكومية وشركات تقنية، ومصانع في الجنوب الشرقي. يوضح هذا الدليل موقع كل قطاع في الرياض، ومسميات الوظائف التي يبحث عنها الخريج، وما تعدّله في سيرتك الذاتية.",
    },

    description: {
      en: "Riyadh is Saudi Arabia's main administrative, financial, corporate, and government center. It is home to ministries, major banks, consulting firms, technology organizations, hospitals, universities, startups, and large development programs. For students, graduates, and professionals, the city offers broad career opportunities across multiple sectors, although competition and living costs can be higher than in many other Saudi cities.",
      ar: "تعد الرياض المركز الإداري والمالي والمؤسسي والحكومي الرئيسي في السعودية، وتضم الوزارات والبنوك الكبرى وشركات الاستشارات والمؤسسات التقنية والمستشفيات والجامعات والشركات الناشئة وبرامج التطوير الكبرى. وتوفر المدينة للطلاب والخريجين والمهنيين فرصاً مهنية واسعة في قطاعات متعددة، مع سوق عمل تنافسي وتكاليف معيشة قد تكون أعلى من كثير من المدن السعودية الأخرى.",
    },

    region: "riyadh-region",

    regionLabel: {
      en: "Riyadh Region",
      ar: "منطقة الرياض",
    },

    careerAreas: [
      {
        id: "riyadh-government",
        title: {
          en: "Government and Public Sector",
          ar: "القطاع الحكومي والعام",
        },
        description: {
          en: "Roles in ministries, authorities, regulatory bodies, national programs, public administration, digital transformation, and policy development.",
          ar: "وظائف في الوزارات والهيئات والجهات التنظيمية والبرامج الوطنية والإدارة العامة والتحول الرقمي وتطوير السياسات.",
        },
      },
      {
        id: "riyadh-finance",
        title: {
          en: "Finance and Investment",
          ar: "القطاع المالي والاستثمار",
        },
        description: {
          en: "Opportunities in banking, investment, insurance, fintech, accounting, risk, compliance, and corporate finance.",
          ar: "فرص في البنوك والاستثمار والتأمين والتقنية المالية والمحاسبة والمخاطر والامتثال والتمويل المؤسسي.",
        },
      },
      {
        id: "riyadh-technology",
        title: {
          en: "Technology and Digital Services",
          ar: "التقنية والخدمات الرقمية",
        },
        description: {
          en: "Software, cybersecurity, cloud, data, artificial intelligence, product management, digital consulting, and enterprise systems roles.",
          ar: "وظائف في البرمجيات والأمن السيبراني والحوسبة السحابية والبيانات والذكاء الاصطناعي وإدارة المنتجات والاستشارات الرقمية وأنظمة المؤسسات.",
        },
      },
      {
        id: "riyadh-consulting",
        title: {
          en: "Consulting and Professional Services",
          ar: "الاستشارات والخدمات المهنية",
        },
        description: {
          en: "Management consulting, technology consulting, legal services, accounting, audit, advisory, and project-management roles.",
          ar: "وظائف في الاستشارات الإدارية والتقنية والخدمات القانونية والمحاسبة والمراجعة والخدمات الاستشارية وإدارة المشاريع.",
        },
      },
    ],

    considerations: [
      {
        id: "riyadh-competition",
        title: {
          en: "Competitive job market",
          ar: "سوق عمل تنافسي",
        },
        description: {
          en: "Riyadh attracts candidates from across Saudi Arabia and abroad, so strong qualifications, communication, and professional positioning are important.",
          ar: "تجذب الرياض مرشحين من مختلف مناطق السعودية ومن خارجها، لذلك تعد المؤهلات القوية والتواصل الجيد والتموضع المهني الواضح عوامل مهمة.",
        },
      },
      {
        id: "riyadh-living-costs",
        title: {
          en: "Living costs",
          ar: "تكاليف المعيشة",
        },
        description: {
          en: "Housing, transportation, and lifestyle costs may be higher than in smaller Saudi cities.",
          ar: "قد تكون تكاليف السكن والنقل ونمط الحياة أعلى مقارنة بالمدن السعودية الأصغر.",
        },
      },
      {
        id: "riyadh-networking",
        title: {
          en: "Professional networking",
          ar: "بناء العلاقات المهنية",
        },
        description: {
          en: "The city hosts many conferences, exhibitions, professional communities, and industry events.",
          ar: "تستضيف المدينة العديد من المؤتمرات والمعارض والمجتمعات المهنية والفعاليات القطاعية.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Professional communication",
        "Project management",
        "Digital literacy",
        "Data analysis",
        "English language",
        "Stakeholder management",
        "Business writing",
        "Adaptability",
      ],
      ar: [
        "التواصل المهني",
        "إدارة المشاريع",
        "المهارات الرقمية",
        "تحليل البيانات",
        "اللغة الإنجليزية",
        "إدارة أصحاب المصلحة",
        "الكتابة في بيئة الأعمال",
        "القدرة على التكيف",
      ],
    },

    workEnvironments: {
      en: [
        "Government organizations",
        "Corporate headquarters",
        "Banks and investment companies",
        "Technology companies",
        "Consulting firms",
        "Hospitals and healthcare groups",
        "Universities and research centers",
        "Startups and innovation hubs",
      ],
      ar: [
        "الجهات الحكومية",
        "المقار الرئيسية للشركات",
        "البنوك وشركات الاستثمار",
        "شركات التقنية",
        "شركات الاستشارات",
        "المستشفيات والمجموعات الصحية",
        "الجامعات ومراكز البحوث",
        "الشركات الناشئة ومراكز الابتكار",
      ],
    },

    industryIds: [
      "industry-finance",
      "industry-technology",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    companyIds: [
      "company-stc",
      "company-sabic",
    ],

    universityIds: [
      "university-king-saud",
      "university-princess-nourah",
      "university-prince-sultan",
      "university-saudi-electronic",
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
        en: "Jobs in Riyadh: Where to Look and Apply | Wali Gran",
        ar: "وظائف الرياض للخريجين: أين تبحث وكيف تقدّم | واليجران",
      },
    
      description: {
        en: "See which parts of Riyadh hold finance, government, technology and factory jobs, the graduate titles to search for, and how to adapt your CV.",
        ar: "تعرّف على مناطق العمل في الرياض: المركز المالي والجهات الحكومية والتقنية والمدن الصناعية، ومسميات وظائف الخريجين وطريقة تعديل سيرتك الذاتية للتقديم.",
      },
    
      keywords: {
        en: [
          "career opportunities in Riyadh",
          "careers in Riyadh",
          "Riyadh job market",
          "graduate careers Riyadh",
          "technology careers Riyadh",
          "finance careers Riyadh",
        ],
    
        ar: [
          "الفرص المهنية في الرياض",
          "المسارات المهنية في الرياض",
          "سوق العمل في الرياض",
          "فرص الخريجين في الرياض",
          "وظائف التقنية في الرياض",
          "وظائف القطاع المالي في الرياض",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
    ...riyadhGuide,
  },

  {
    id: "city-jeddah",
    slug: "jeddah",
    status: "published",

    title: {
      en: "Jobs in Jeddah: from the port to the airport",
      ar: "وظائف جدة: من الميناء إلى المطار",
    },

    shortTitle: {
      en: "Jeddah",
      ar: "جدة",
    },

    summary: {
      en: "Shipping, aviation, hospitals, hospitality and family businesses, spread along a long coast. Find the sector that fits you, reach employers who never post a job ad, and check the commute before you accept.",
      ar: "شحن وطيران ومستشفيات وضيافة وشركات عائلية تمتد على ساحل طويل. اختر القطاع المناسب لك، وتواصل مع جهات لا تنشر إعلانات، وتحقق من المسافة قبل قبول العرض.",
    },

    description: {
      en: "Jeddah is one of Saudi Arabia's major commercial gateways and an important center for trade, logistics, tourism, aviation, healthcare, retail, finance, and family-owned businesses. For students, graduates, and professionals, its diverse economy creates career opportunities across large organizations, small and medium enterprises, and growing service industries.",
      ar: "تعد جدة إحدى أهم البوابات التجارية في السعودية ومركزاً رئيسياً للتجارة والخدمات اللوجستية والسياحة والطيران والصحة والتجزئة والقطاع المالي والشركات العائلية. ويوفر تنوعها الاقتصادي للطلاب والخريجين والمهنيين فرصاً مهنية في المؤسسات الكبرى والمنشآت الصغيرة والمتوسطة والقطاعات الخدمية المتنامية.",
    },

    region: "makkah-region",

    regionLabel: {
      en: "Makkah Region",
      ar: "منطقة مكة المكرمة",
    },

    careerAreas: [
      {
        id: "jeddah-trade-logistics",
        title: {
          en: "Trade and Logistics",
          ar: "التجارة والخدمات اللوجستية",
        },
        description: {
          en: "Roles in shipping, supply chains, warehousing, customs, transportation, procurement, and port-related services.",
          ar: "وظائف في الشحن وسلاسل الإمداد والمستودعات والجمارك والنقل والمشتريات والخدمات المرتبطة بالموانئ.",
        },
      },
      {
        id: "jeddah-tourism-hospitality",
        title: {
          en: "Tourism and Hospitality",
          ar: "السياحة والضيافة",
        },
        description: {
          en: "Opportunities in hotels, travel, events, restaurants, tourism services, and destination development.",
          ar: "فرص في الفنادق والسفر والفعاليات والمطاعم والخدمات السياحية وتطوير الوجهات.",
        },
      },
      {
        id: "jeddah-healthcare",
        title: {
          en: "Healthcare",
          ar: "الرعاية الصحية",
        },
        description: {
          en: "Clinical, administrative, diagnostic, technology, pharmaceutical, and healthcare-management roles.",
          ar: "وظائف سريرية وإدارية وتشخيصية وتقنية وفي الأدوية وإدارة المؤسسات الصحية.",
        },
      },
      {
        id: "jeddah-commercial-services",
        title: {
          en: "Commercial and Professional Services",
          ar: "الخدمات التجارية والمهنية",
        },
        description: {
          en: "Sales, marketing, finance, human resources, consulting, legal, and business-development roles.",
          ar: "وظائف في المبيعات والتسويق والتمويل والموارد البشرية والاستشارات والقانون وتطوير الأعمال.",
        },
      },
    ],

    considerations: [
      {
        id: "jeddah-commercial-network",
        title: {
          en: "Commercial relationships",
          ar: "العلاقات التجارية",
        },
        description: {
          en: "Professional networks and business relationships are important in many Jeddah industries.",
          ar: "تعد العلاقات المهنية والتجارية مهمة في كثير من قطاعات جدة.",
        },
      },
      {
        id: "jeddah-sector-diversity",
        title: {
          en: "Diverse sectors",
          ar: "تنوع القطاعات",
        },
        description: {
          en: "The city offers a mix of corporate, family-business, healthcare, retail, tourism, logistics, and entrepreneurial opportunities.",
          ar: "توفر المدينة مزيجاً من الفرص المؤسسية والعائلية والصحية والتجارية والسياحية واللوجستية وريادة الأعمال.",
        },
      },
      {
        id: "jeddah-transport",
        title: {
          en: "Transportation considerations",
          ar: "اعتبارات النقل",
        },
        description: {
          en: "Commute time and workplace location should be considered when evaluating opportunities.",
          ar: "يجب أخذ مدة التنقل وموقع جهة العمل بعين الاعتبار عند تقييم الفرص.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Customer communication",
        "Sales and negotiation",
        "Supply-chain awareness",
        "Digital literacy",
        "Business development",
        "English language",
        "Service orientation",
        "Relationship management",
      ],
      ar: [
        "التواصل مع العملاء",
        "المبيعات والتفاوض",
        "فهم سلاسل الإمداد",
        "المهارات الرقمية",
        "تطوير الأعمال",
        "اللغة الإنجليزية",
        "تقديم الخدمات",
        "إدارة العلاقات",
      ],
    },

    workEnvironments: {
      en: [
        "Commercial companies",
        "Logistics and shipping organizations",
        "Healthcare groups",
        "Hotels and tourism companies",
        "Retail organizations",
        "Banks and financial institutions",
        "Technology companies",
        "Family-owned businesses",
      ],
      ar: [
        "الشركات التجارية",
        "منظمات الخدمات اللوجستية والشحن",
        "المجموعات الصحية",
        "الفنادق وشركات السياحة",
        "منشآت التجزئة",
        "البنوك والمؤسسات المالية",
        "شركات التقنية",
        "الشركات العائلية",
      ],
    },

    industryIds: [
      "industry-technology",
      "industry-finance",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    companyIds: [
      "company-stc",
    ],

    universityIds: [
      "university-king-abdulaziz",
      "university-jeddah",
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
    displayOrder: 2,

    seo: {
      title: {
        en: "Jobs in Jeddah by Sector and Area | Wali Gran",
        ar: "وظائف جدة للخريجين حسب القطاع والمنطقة | واليجران",
      },
    
      description: {
        en: "A guide to Jeddah work: the port, airport, hospitals and industrial cities, starter jobs for graduates, and how to reach employers who do not advertise.",
        ar: "دليل العمل في جدة: الميناء والمطار والمستشفيات والمدن الصناعية، ووظائف البداية للخريجين، وكيف تصل إلى جهات لا تنشر وظائفها في إعلانات.",
      },
    
      keywords: {
        en: [
          "career opportunities in Jeddah",
          "careers in Jeddah",
          "Jeddah job market",
          "graduate careers Jeddah",
          "logistics careers Jeddah",
          "tourism careers Jeddah",
          "healthcare careers Jeddah",
        ],
    
        ar: [
          "الفرص المهنية في جدة",
          "المسارات المهنية في جدة",
          "سوق العمل في جدة",
          "فرص الخريجين في جدة",
          "وظائف الخدمات اللوجستية في جدة",
          "وظائف السياحة في جدة",
          "وظائف الصحة في جدة",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
    ...jeddahGuide,
  },

  {
    id: "city-dammam",
    slug: "dammam",
    status: "published",

    title: {
      en: "Jobs in Dammam and the Eastern Province",
      ar: "وظائف الدمام والمنطقة الشرقية",
    },

    shortTitle: {
      en: "Dammam",
      ar: "الدمام",
    },

    summary: {
      en: "Energy, petrochemicals and heavy industry from Ras Al-Khair to Abqaiq, with offices in Dhahran, Khobar and Dammam. Learn who hires besides the biggest names, when to apply and what a plant wants to read.",
      ar: "طاقة وبتروكيماويات وصناعات ثقيلة من رأس الخير إلى بقيق، ومكاتب في الظهران والخبر والدمام. اعرف من يوظف غير الأسماء الكبرى، ومتى تقدّم، وما الذي يريد المصنع أن يقرأه في سيرتك.",
    },

    description: {
      en: "Dammam and the wider Eastern Province form one of Saudi Arabia's most important energy and industrial regions. The area includes oil and gas companies, petrochemical organizations, industrial facilities, engineering firms, logistics operators, technology teams, banks, hospitals, and universities. For students, graduates, and professionals, the region offers strong career opportunities in technical, engineering, operational, digital, and business roles.",
      ar: "تشكل الدمام والمنطقة الشرقية إحدى أهم مناطق الطاقة والصناعة في السعودية، وتضم شركات النفط والغاز والبتروكيماويات والمنشآت الصناعية والشركات الهندسية ومشغلي الخدمات اللوجستية والفرق التقنية والبنوك والمستشفيات والجامعات. وتوفر المنطقة للطلاب والخريجين والمهنيين فرصاً مهنية قوية في المجالات التقنية والهندسية والتشغيلية والرقمية والأعمال.",
    },

    region: "eastern-province",

    regionLabel: {
      en: "Eastern Province",
      ar: "المنطقة الشرقية",
    },

    careerAreas: [
      {
        id: "dammam-energy",
        title: {
          en: "Energy and Petrochemicals",
          ar: "الطاقة والبتروكيماويات",
        },
        description: {
          en: "Engineering, operations, maintenance, safety, project management, finance, supply-chain, and technology roles.",
          ar: "وظائف في الهندسة والعمليات والصيانة والسلامة وإدارة المشاريع والتمويل وسلاسل الإمداد والتقنية.",
        },
      },
      {
        id: "dammam-engineering",
        title: {
          en: "Engineering and Industrial Services",
          ar: "الهندسة والخدمات الصناعية",
        },
        description: {
          en: "Mechanical, electrical, civil, chemical, industrial, quality, inspection, and technical-service careers.",
          ar: "مسارات في الهندسة الميكانيكية والكهربائية والمدنية والكيميائية والصناعية والجودة والتفتيش والخدمات التقنية.",
        },
      },
      {
        id: "dammam-logistics",
        title: {
          en: "Logistics and Supply Chain",
          ar: "الخدمات اللوجستية وسلاسل الإمداد",
        },
        description: {
          en: "Procurement, warehousing, transportation, ports, inventory, distribution, and supply-chain planning roles.",
          ar: "وظائف في المشتريات والمستودعات والنقل والموانئ والمخزون والتوزيع وتخطيط سلاسل الإمداد.",
        },
      },
      {
        id: "dammam-digital",
        title: {
          en: "Industrial Technology",
          ar: "التقنية الصناعية",
        },
        description: {
          en: "Automation, data analytics, cybersecurity, enterprise systems, cloud platforms, and industrial digitalization.",
          ar: "وظائف في الأتمتة وتحليل البيانات والأمن السيبراني وأنظمة المؤسسات والمنصات السحابية والرقمنة الصناعية.",
        },
      },
    ],

    considerations: [
      {
        id: "dammam-industrial-experience",
        title: {
          en: "Industry-specific experience",
          ar: "الخبرة المرتبطة بالصناعة",
        },
        description: {
          en: "Technical and operational employers often value experience with industrial environments, safety systems, and regulated processes.",
          ar: "تقدر جهات العمل التقنية والتشغيلية الخبرة في البيئات الصناعية وأنظمة السلامة والعمليات المنظمة.",
        },
      },
      {
        id: "dammam-professional-certifications",
        title: {
          en: "Professional certifications",
          ar: "الشهادات المهنية",
        },
        description: {
          en: "Engineering, safety, project-management, quality, cloud, cybersecurity, and technical certifications may strengthen applications.",
          ar: "قد تعزز شهادات الهندسة والسلامة وإدارة المشاريع والجودة والحوسبة السحابية والأمن السيبراني والشهادات التقنية طلبات التوظيف.",
        },
      },
      {
        id: "dammam-regional-mobility",
        title: {
          en: "Regional mobility",
          ar: "التنقل داخل المنطقة",
        },
        description: {
          en: "Opportunities may be distributed across Dammam, Khobar, Dhahran, Jubail, and industrial areas.",
          ar: "قد تتوزع الفرص بين الدمام والخبر والظهران والجبيل والمناطق الصناعية.",
        },
      },
    ],

    commonSkills: {
      en: [
        "Engineering fundamentals",
        "Safety awareness",
        "Project management",
        "Technical reporting",
        "Data analysis",
        "Quality management",
        "Supply-chain awareness",
        "Professional English",
      ],
      ar: [
        "الأساسيات الهندسية",
        "الوعي بالسلامة",
        "إدارة المشاريع",
        "إعداد التقارير التقنية",
        "تحليل البيانات",
        "إدارة الجودة",
        "فهم سلاسل الإمداد",
        "اللغة الإنجليزية المهنية",
      ],
    },

    workEnvironments: {
      en: [
        "Energy companies",
        "Petrochemical organizations",
        "Industrial plants",
        "Engineering firms",
        "Logistics operators",
        "Technology departments",
        "Banks and corporate offices",
        "Hospitals and universities",
      ],
      ar: [
        "شركات الطاقة",
        "منظمات البتروكيماويات",
        "المصانع والمنشآت الصناعية",
        "الشركات الهندسية",
        "مشغلو الخدمات اللوجستية",
        "إدارات التقنية",
        "البنوك والمكاتب المؤسسية",
        "المستشفيات والجامعات",
      ],
    },

    industryIds: [
      "industry-energy",
      "industry-technology",
      "industry-finance",
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    companyIds: [
      "company-aramco",
      "company-sabic",
      "company-stc",
    ],

    universityIds: [
      "university-kfupm",
      "university-imam-abdulrahman",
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
        en: "Jobs in Dammam and Eastern Province | Wali Gran",
        ar: "وظائف الدمام والخبر والجبيل للخريجين | واليجران",
      },
    
      description: {
        en: "Where engineers and graduates find work in Dhahran, Dammam, Khobar, Jubail and SPARK, when to apply, and how to write a CV a plant can use.",
        ar: "أين يجد المهندسون والخريجون عملاً في الظهران والدمام والخبر والجبيل وسبارك، ومتى يقدّمون، وكيف تُكتب سيرة ذاتية تناسب المصانع وشركات الخدمات.",
      },
    
      keywords: {
        en: [
          "career opportunities in Dammam",
          "careers in Eastern Province Saudi Arabia",
          "Dammam job market",
          "graduate careers Dammam",
          "engineering careers Dammam",
          "energy careers Eastern Province",
          "petrochemical careers Saudi Arabia",
          "industrial careers Dammam",
        ],
    
        ar: [
          "الفرص المهنية في الدمام",
          "الفرص المهنية في المنطقة الشرقية",
          "المسارات المهنية في الدمام",
          "سوق العمل في الدمام",
          "فرص الخريجين في الدمام",
          "وظائف الهندسة في الدمام",
          "وظائف الطاقة في المنطقة الشرقية",
          "وظائف البتروكيماويات في المنطقة الشرقية",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
    ...dammamGuide,
  },
] as const;