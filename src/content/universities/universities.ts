import type { University } from "@/types/university";

export const universities: readonly University[] = [
  {
    id: "university-king-saud",
    slug: "king-saud-university",
    status: "published",

    name: {
      en: "King Saud University",
      ar: "جامعة الملك سعود",
    },

    shortName: {
      en: "KSU",
      ar: "جامعة الملك سعود",
    },

    summary: {
      en: "A major public university in Riyadh offering programs across engineering, computing, business, health sciences, sciences, humanities, and other disciplines.",
      ar: "جامعة حكومية رئيسية في الرياض تقدم برامج في الهندسة والحوسبة والأعمال والعلوم الصحية والعلوم والعلوم الإنسانية وتخصصات أخرى.",
    },

    description: {
      en: "King Saud University is a comprehensive public institution with a broad range of academic disciplines, research activities, student organizations, professional development opportunities, and connections to public- and private-sector employers. Its location in Riyadh provides students and graduates with access to government organizations, technology companies, financial institutions, healthcare employers, consultancies, and major national programs.",
      ar: "جامعة الملك سعود مؤسسة حكومية شاملة تضم مجموعة واسعة من التخصصات الأكاديمية والأنشطة البحثية والمنظمات الطلابية وفرص التطوير المهني والروابط مع جهات العمل في القطاعين العام والخاص. ويوفر موقعها في الرياض للطلاب والخريجين الوصول إلى الجهات الحكومية وشركات التقنية والمؤسسات المالية وجهات العمل الصحية وشركات الاستشارات والبرامج الوطنية الكبرى.",
    },

    category: "comprehensive",

    categoryLabel: {
      en: "Comprehensive University",
      ar: "جامعة شاملة",
    },

    ownership: "public",

    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },

    cityId: "city-riyadh",
    foundedYear: 1957,
    website: "https://ksu.edu.sa",

    programAreas: [
      {
        id: "ksu-computing",
        title: {
          en: "Computing and Information Technology",
          ar: "الحوسبة وتقنية المعلومات",
        },
        description: {
          en: "Programs related to computer science, information systems, software engineering, cybersecurity, data, and digital technologies.",
          ar: "برامج مرتبطة بعلوم الحاسب ونظم المعلومات وهندسة البرمجيات والأمن السيبراني والبيانات والتقنيات الرقمية.",
        },
      },
      {
        id: "ksu-engineering",
        title: {
          en: "Engineering",
          ar: "الهندسة",
        },
        description: {
          en: "Academic pathways in civil, electrical, mechanical, industrial, chemical, and other engineering disciplines.",
          ar: "مسارات أكاديمية في الهندسة المدنية والكهربائية والميكانيكية والصناعية والكيميائية وتخصصات هندسية أخرى.",
        },
      },
      {
        id: "ksu-business",
        title: {
          en: "Business and Finance",
          ar: "الأعمال والتمويل",
        },
        description: {
          en: "Programs in management, accounting, finance, marketing, economics, entrepreneurship, and related business fields.",
          ar: "برامج في الإدارة والمحاسبة والتمويل والتسويق والاقتصاد وريادة الأعمال ومجالات الأعمال المرتبطة بها.",
        },
      },
      {
        id: "ksu-health",
        title: {
          en: "Health Sciences",
          ar: "العلوم الصحية",
        },
        description: {
          en: "Programs in medicine, dentistry, pharmacy, nursing, applied medical sciences, and healthcare-related disciplines.",
          ar: "برامج في الطب وطب الأسنان والصيدلة والتمريض والعلوم الطبية التطبيقية والتخصصات الصحية المرتبطة بها.",
        },
      },
    ],

    careerConsiderations: [
      {
        id: "ksu-program-breadth",
        title: {
          en: "Broad academic options",
          ar: "تنوع الخيارات الأكاديمية",
        },
        description: {
          en: "Students should compare programs based on curriculum, career outcomes, personal strengths, and long-term professional interests.",
          ar: "ينبغي للطلاب مقارنة البرامج بناءً على الخطة الدراسية والنتائج المهنية ونقاط القوة الشخصية والاهتمامات طويلة المدى.",
        },
      },
      {
        id: "ksu-riyadh-opportunities",
        title: {
          en: "Access to Riyadh employers",
          ar: "الوصول إلى جهات العمل في الرياض",
        },
        description: {
          en: "The university's location can support internships, cooperative training, networking, events, and employer engagement.",
          ar: "يمكن أن يدعم موقع الجامعة فرص التدريب والتدريب التعاوني وبناء العلاقات والفعاليات والتواصل مع جهات العمل.",
        },
      },
      {
        id: "ksu-student-initiative",
        title: {
          en: "Student initiative matters",
          ar: "أهمية المبادرة الطلابية",
        },
        description: {
          en: "Academic study alone may not be sufficient; projects, internships, student activities, English, and professional skills can strengthen graduate readiness.",
          ar: "قد لا تكون الدراسة الأكاديمية وحدها كافية، إذ يمكن للمشاريع والتدريب والأنشطة الطلابية واللغة الإنجليزية والمهارات المهنية أن تعزز جاهزية الخريجين.",
        },
      },
    ],

    developedSkills: {
      en: [
        "Academic research",
        "Problem solving",
        "Professional communication",
        "Team collaboration",
        "Technical knowledge",
        "Project work",
        "Presentation skills",
        "Analytical thinking",
      ],
      ar: [
        "البحث الأكاديمي",
        "حل المشكلات",
        "التواصل المهني",
        "العمل الجماعي",
        "المعرفة التقنية",
        "تنفيذ المشاريع",
        "مهارات العرض",
        "التفكير التحليلي",
      ],
    },

    graduateOpportunities: {
      en: [
        "Government organizations",
        "Technology companies",
        "Banks and financial institutions",
        "Healthcare organizations",
        "Engineering firms",
        "Consulting companies",
        "Research and academic institutions",
        "Entrepreneurship and startups",
      ],
      ar: [
        "الجهات الحكومية",
        "شركات التقنية",
        "البنوك والمؤسسات المالية",
        "المنظمات الصحية",
        "الشركات الهندسية",
        "شركات الاستشارات",
        "المؤسسات البحثية والأكاديمية",
        "ريادة الأعمال والشركات الناشئة",
      ],
    },

    studentEnvironments: {
      en: [
        "Lecture and laboratory learning",
        "Research centers",
        "Student clubs",
        "Professional events",
        "Cooperative training",
        "Innovation and entrepreneurship programs",
        "Community and volunteer activities",
      ],
      ar: [
        "التعلم في المحاضرات والمختبرات",
        "مراكز البحوث",
        "الأندية الطلابية",
        "الفعاليات المهنية",
        "التدريب التعاوني",
        "برامج الابتكار وريادة الأعمال",
        "الأنشطة المجتمعية والتطوعية",
      ],
    },

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],

    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],

    cityIds: [
      "city-riyadh",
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

    relatedUniversityIds: [
      "university-kfupm",
      "university-prince-sultan",
    ],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "King Saud University Programs & Career Paths | Wali Gran",
        ar: "برامج جامعة الملك سعود والمسارات المهنية | واليجران",
      },
    
      description: {
        en: "Explore King Saud University programs, academic areas, student skills, graduate career paths, and career considerations for students and graduates in Riyadh.",
        ar: "استكشف برامج جامعة الملك سعود ومجالات الدراسة والمهارات والمسارات المهنية للخريجين والاعتبارات المهنية للطلاب والخريجين في الرياض.",
      },
    
      keywords: {
        en: [
          "King Saud University programs",
          "KSU programs",
          "King Saud University career paths",
          "KSU careers",
          "King Saud University Riyadh",
          "universities in Riyadh",
        ],
    
        ar: [
          "جامعة الملك سعود",
          "تخصصات جامعة الملك سعود",
          "برامج جامعة الملك سعود",
          "المسارات المهنية لخريجي جامعة الملك سعود",
          "جامعة الملك سعود الرياض",
          "جامعات الرياض",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "university-kfupm",
    slug: "king-fahd-university-petroleum-minerals",
    status: "published",

    name: {
      en: "King Fahd University of Petroleum and Minerals",
      ar: "جامعة الملك فهد للبترول والمعادن",
    },

    shortName: {
      en: "KFUPM",
      ar: "جامعة الملك فهد للبترول والمعادن",
    },

    summary: {
      en: "A public science, engineering, technology, and business university in Dhahran with strong connections to energy, industry, research, and technical employers.",
      ar: "جامعة حكومية متخصصة في العلوم والهندسة والتقنية والأعمال في الظهران، وترتبط بقوة بقطاعات الطاقة والصناعة والبحوث وجهات العمل التقنية.",
    },

    description: {
      en: "King Fahd University of Petroleum and Minerals focuses strongly on engineering, science, computing, business, research, innovation, and technology-driven disciplines. Its location in the Eastern Province provides access to energy companies, industrial organizations, engineering firms, technology employers, research centers, and large-scale technical projects.",
      ar: "تركز جامعة الملك فهد للبترول والمعادن بصورة كبيرة على الهندسة والعلوم والحوسبة والأعمال والبحوث والابتكار والتخصصات المدعومة بالتقنية. ويوفر موقعها في المنطقة الشرقية الوصول إلى شركات الطاقة والمنظمات الصناعية والشركات الهندسية وجهات العمل التقنية ومراكز البحوث والمشروعات التقنية الكبرى.",
    },

    category: "science-and-engineering",

    categoryLabel: {
      en: "Science and Engineering University",
      ar: "جامعة متخصصة في العلوم والهندسة",
    },

    ownership: "public",

    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },

    cityId: "city-dammam",
    foundedYear: 1963,
    website: "https://www.kfupm.edu.sa",

    programAreas: [
      {
        id: "kfupm-engineering",
        title: {
          en: "Engineering",
          ar: "الهندسة",
        },
        description: {
          en: "Programs in petroleum, chemical, mechanical, electrical, civil, industrial, aerospace, and related engineering fields.",
          ar: "برامج في الهندسة البترولية والكيميائية والميكانيكية والكهربائية والمدنية والصناعية وهندسة الطيران ومجالات هندسية مرتبطة.",
        },
      },
      {
        id: "kfupm-computing",
        title: {
          en: "Computing and Digital Technology",
          ar: "الحوسبة والتقنية الرقمية",
        },
        description: {
          en: "Programs related to computer science, software engineering, cybersecurity, information systems, data, and artificial intelligence.",
          ar: "برامج مرتبطة بعلوم الحاسب وهندسة البرمجيات والأمن السيبراني ونظم المعلومات والبيانات والذكاء الاصطناعي.",
        },
      },
      {
        id: "kfupm-science",
        title: {
          en: "Science and Research",
          ar: "العلوم والبحوث",
        },
        description: {
          en: "Academic areas in mathematics, physics, chemistry, earth sciences, materials, and research-intensive disciplines.",
          ar: "مجالات أكاديمية في الرياضيات والفيزياء والكيمياء وعلوم الأرض والمواد والتخصصات البحثية.",
        },
      },
      {
        id: "kfupm-business",
        title: {
          en: "Business and Management",
          ar: "الأعمال والإدارة",
        },
        description: {
          en: "Programs in finance, accounting, management, information systems, operations, and business analytics.",
          ar: "برامج في التمويل والمحاسبة والإدارة ونظم المعلومات والعمليات وتحليلات الأعمال.",
        },
      },
    ],

    careerConsiderations: [
      {
        id: "kfupm-technical-intensity",
        title: {
          en: "Technically demanding programs",
          ar: "برامج ذات متطلبات تقنية مرتفعة",
        },
        description: {
          en: "Students should be prepared for quantitative, analytical, scientific, and project-based academic work.",
          ar: "ينبغي للطلاب الاستعداد لدراسة كمية وتحليلية وعلمية وعمل قائم على المشاريع.",
        },
      },
      {
        id: "kfupm-industry-links",
        title: {
          en: "Strong industry connections",
          ar: "روابط قوية مع الصناعة",
        },
        description: {
          en: "Cooperative training, research partnerships, employer engagement, and technical projects can support graduate employability.",
          ar: "يمكن أن يدعم التدريب التعاوني والشراكات البحثية والتواصل مع جهات العمل والمشاريع التقنية قابلية الخريجين للتوظيف.",
        },
      },
      {
        id: "kfupm-professional-readiness",
        title: {
          en: "Professional readiness",
          ar: "الجاهزية المهنية",
        },
        description: {
          en: "Technical depth should be combined with communication, English, teamwork, project management, and business awareness.",
          ar: "ينبغي الجمع بين العمق التقني والتواصل واللغة الإنجليزية والعمل الجماعي وإدارة المشاريع والفهم التجاري.",
        },
      },
    ],

    developedSkills: {
      en: [
        "Engineering analysis",
        "Quantitative reasoning",
        "Technical problem solving",
        "Research methods",
        "Programming and data",
        "Project execution",
        "Professional English",
        "Technical reporting",
      ],
      ar: [
        "التحليل الهندسي",
        "الاستدلال الكمي",
        "حل المشكلات التقنية",
        "مناهج البحث",
        "البرمجة والبيانات",
        "تنفيذ المشاريع",
        "اللغة الإنجليزية المهنية",
        "إعداد التقارير التقنية",
      ],
    },

    graduateOpportunities: {
      en: [
        "Energy companies",
        "Petrochemical organizations",
        "Technology companies",
        "Engineering consultancies",
        "Industrial organizations",
        "Research centers",
        "Financial institutions",
        "Government technical programs",
      ],
      ar: [
        "شركات الطاقة",
        "منظمات البتروكيماويات",
        "شركات التقنية",
        "مكاتب الاستشارات الهندسية",
        "المنظمات الصناعية",
        "مراكز البحوث",
        "المؤسسات المالية",
        "البرامج التقنية الحكومية",
      ],
    },

    studentEnvironments: {
      en: [
        "Engineering laboratories",
        "Research centers",
        "Technical projects",
        "Innovation programs",
        "Cooperative training",
        "Student technical clubs",
        "Industry-sponsored activities",
      ],
      ar: [
        "المختبرات الهندسية",
        "مراكز البحوث",
        "المشاريع التقنية",
        "برامج الابتكار",
        "التدريب التعاوني",
        "الأندية التقنية الطلابية",
        "الأنشطة المدعومة من الصناعة",
      ],
    },

    industryIds: [
      "industry-energy",
      "industry-technology",
      "industry-finance",
    ],

    companyIds: [
      "company-aramco",
      "company-sabic",
      "company-stc",
    ],

    cityIds: [
      "city-dammam",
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

    relatedUniversityIds: [
      "university-king-saud",
      "university-prince-sultan",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "KFUPM Programs & Career Paths in Saudi Arabia | Wali Gran",
        ar: "برامج جامعة الملك فهد والمسارات المهنية | واليجران",
      },
    
      description: {
        en: "Explore KFUPM programs in engineering, computing, science, and business, along with developed skills, graduate career paths, industry connections, and career considerations.",
        ar: "استكشف برامج جامعة الملك فهد للبترول والمعادن في الهندسة والحوسبة والعلوم والأعمال والمهارات والمسارات المهنية وفرص الخريجين والاعتبارات المهنية.",
      },
    
      keywords: {
        en: [
          "KFUPM programs",
          "KFUPM career paths",
          "King Fahd University programs",
          "KFUPM engineering",
          "KFUPM computer science",
          "engineering university Saudi Arabia",
          "technology university Saudi Arabia",
        ],
    
        ar: [
          "جامعة الملك فهد للبترول والمعادن",
          "تخصصات جامعة الملك فهد",
          "برامج جامعة الملك فهد",
          "المسارات المهنية لخريجي جامعة الملك فهد",
          "هندسة جامعة الملك فهد",
          "علوم الحاسب جامعة الملك فهد",
          "جامعات الهندسة في السعودية",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "university-prince-sultan",
    slug: "prince-sultan-university",
    status: "published",

    name: {
      en: "Prince Sultan University",
      ar: "جامعة الأمير سلطان",
    },

    shortName: {
      en: "PSU",
      ar: "جامعة الأمير سلطان",
    },

    summary: {
      en: "A private university in Riyadh offering programs in computing, engineering, business, law, architecture, and related professional disciplines.",
      ar: "جامعة أهلية في الرياض تقدم برامج في الحوسبة والهندسة والأعمال والقانون والعمارة والتخصصات المهنية المرتبطة بها.",
    },

    description: {
      en: "Prince Sultan University offers career-oriented programs with emphasis on professional preparation, technology, business, communication, project work, and employer relevance. Its Riyadh location provides access to corporate employers, technology firms, banks, consultancies, professional-service organizations, and startup communities.",
      ar: "تقدم جامعة الأمير سلطان برامج موجهة نحو المسار المهني مع التركيز على الاستعداد للعمل والتقنية والأعمال والتواصل والمشاريع وملاءمة احتياجات جهات العمل. ويوفر موقعها في الرياض الوصول إلى الشركات وجهات العمل التقنية والبنوك وشركات الاستشارات ومنظمات الخدمات المهنية ومجتمعات الشركات الناشئة.",
    },

    category: "technology-focused",

    categoryLabel: {
      en: "Technology and Professional University",
      ar: "جامعة تقنية ومهنية",
    },

    ownership: "private",

    ownershipLabel: {
      en: "Private university",
      ar: "جامعة أهلية",
    },

    cityId: "city-riyadh",
    foundedYear: 1999,
    website: "https://www.psu.edu.sa",

    programAreas: [
      {
        id: "psu-computing",
        title: {
          en: "Computing and Information Sciences",
          ar: "الحوسبة وعلوم المعلومات",
        },
        description: {
          en: "Programs related to computer science, software engineering, cybersecurity, data, information systems, and digital technologies.",
          ar: "برامج مرتبطة بعلوم الحاسب وهندسة البرمجيات والأمن السيبراني والبيانات ونظم المعلومات والتقنيات الرقمية.",
        },
      },
      {
        id: "psu-engineering",
        title: {
          en: "Engineering and Architecture",
          ar: "الهندسة والعمارة",
        },
        description: {
          en: "Programs in engineering, architecture, construction-related disciplines, design, and applied technical fields.",
          ar: "برامج في الهندسة والعمارة والتخصصات المرتبطة بالبناء والتصميم والمجالات التقنية التطبيقية.",
        },
      },
      {
        id: "psu-business",
        title: {
          en: "Business and Finance",
          ar: "الأعمال والتمويل",
        },
        description: {
          en: "Programs in finance, accounting, marketing, management, aviation management, and related business disciplines.",
          ar: "برامج في التمويل والمحاسبة والتسويق والإدارة وإدارة الطيران وتخصصات الأعمال المرتبطة.",
        },
      },
      {
        id: "psu-law",
        title: {
          en: "Law and Professional Studies",
          ar: "القانون والدراسات المهنية",
        },
        description: {
          en: "Programs supporting legal knowledge, professional reasoning, communication, and work in legal and corporate environments.",
          ar: "برامج تدعم المعرفة القانونية والاستدلال المهني والتواصل والعمل في البيئات القانونية والمؤسسية.",
        },
      },
    ],

    careerConsiderations: [
      {
        id: "psu-career-focus",
        title: {
          en: "Career-oriented preparation",
          ar: "الاستعداد الموجه نحو المسار المهني",
        },
        description: {
          en: "Students should use projects, internships, competitions, and employer activities to build evidence of practical ability.",
          ar: "ينبغي للطلاب استخدام المشاريع والتدريب والمسابقات وأنشطة جهات العمل لبناء أدلة على القدرات العملية.",
        },
      },
      {
        id: "psu-english",
        title: {
          en: "English communication",
          ar: "التواصل باللغة الإنجليزية",
        },
        description: {
          en: "Strong English can support academic performance, interviews, professional communication, and work in international environments.",
          ar: "يمكن للغة الإنجليزية القوية أن تدعم الأداء الأكاديمي والمقابلات والتواصل المهني والعمل في البيئات الدولية.",
        },
      },
      {
        id: "psu-professional-portfolio",
        title: {
          en: "Professional portfolio",
          ar: "الملف المهني",
        },
        description: {
          en: "Students in computing, engineering, architecture, and business can benefit from documenting projects, achievements, certifications, and practical experience.",
          ar: "يمكن لطلاب الحوسبة والهندسة والعمارة والأعمال الاستفادة من توثيق المشاريع والإنجازات والشهادات والخبرة العملية.",
        },
      },
    ],

    developedSkills: {
      en: [
        "Professional communication",
        "Project development",
        "Digital skills",
        "Business awareness",
        "Presentation skills",
        "Team collaboration",
        "Analytical thinking",
        "Professional English",
      ],
      ar: [
        "التواصل المهني",
        "تطوير المشاريع",
        "المهارات الرقمية",
        "الفهم التجاري",
        "مهارات العرض",
        "العمل الجماعي",
        "التفكير التحليلي",
        "اللغة الإنجليزية المهنية",
      ],
    },

    graduateOpportunities: {
      en: [
        "Technology companies",
        "Banks and financial institutions",
        "Consulting firms",
        "Engineering and architecture firms",
        "Professional-service organizations",
        "Corporate legal departments",
        "Startups",
        "Government and semi-government organizations",
      ],
      ar: [
        "شركات التقنية",
        "البنوك والمؤسسات المالية",
        "شركات الاستشارات",
        "الشركات الهندسية والمعمارية",
        "منظمات الخدمات المهنية",
        "الإدارات القانونية في الشركات",
        "الشركات الناشئة",
        "الجهات الحكومية وشبه الحكومية",
      ],
    },

    studentEnvironments: {
      en: [
        "Project-based learning",
        "Technical laboratories",
        "Professional clubs",
        "Competitions and hackathons",
        "Internships",
        "Entrepreneurship activities",
        "Employer workshops",
      ],
      ar: [
        "التعلم القائم على المشاريع",
        "المختبرات التقنية",
        "الأندية المهنية",
        "المسابقات والهاكاثونات",
        "التدريب",
        "أنشطة ريادة الأعمال",
        "ورش جهات العمل",
      ],
    },

    industryIds: [
      "industry-technology",
      "industry-finance",
    ],

    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],

    cityIds: [
      "city-riyadh",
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

    relatedUniversityIds: [
      "university-king-saud",
      "university-kfupm",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "Prince Sultan University Programs & Career Paths | Wali Gran",
        ar: "برامج جامعة الأمير سلطان والمسارات المهنية | واليجران",
      },
    
      description: {
        en: "Explore Prince Sultan University programs in computing, engineering, architecture, business, and law, with student skills, graduate career paths, and career considerations.",
        ar: "استكشف برامج جامعة الأمير سلطان في الحوسبة والهندسة والعمارة والأعمال والقانون والمهارات والمسارات المهنية للخريجين والاعتبارات المهنية.",
      },
    
      keywords: {
        en: [
          "Prince Sultan University programs",
          "PSU programs Saudi Arabia",
          "Prince Sultan University career paths",
          "Prince Sultan University computer science",
          "Prince Sultan University engineering",
          "private universities Riyadh",
          "universities in Riyadh",
        ],
    
        ar: [
          "جامعة الأمير سلطان",
          "تخصصات جامعة الأمير سلطان",
          "برامج جامعة الأمير سلطان",
          "المسارات المهنية لخريجي جامعة الأمير سلطان",
          "علوم الحاسب جامعة الأمير سلطان",
          "هندسة جامعة الأمير سلطان",
          "الجامعات الأهلية في الرياض",
        ],
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
  {
    id: "university-king-abdulaziz",
    slug: "king-abdulaziz-university",
    status: "published",
  
    name: {
      en: "King Abdulaziz University",
      ar: "جامعة الملك عبدالعزيز",
    },
  
    shortName: {
      en: "KAU",
      ar: "جامعة الملك عبدالعزيز",
    },
  
    summary: {
      en: "A comprehensive public university in Jeddah offering programs across computing, engineering, business, health sciences, science, humanities, and other academic disciplines.",
      ar: "جامعة حكومية شاملة في جدة تقدم برامج في الحوسبة والهندسة والأعمال والعلوم الصحية والعلوم والعلوم الإنسانية وتخصصات أكاديمية أخرى.",
    },
  
    description: {
      en: "King Abdulaziz University offers a broad academic environment covering professional, scientific, technical, health, business, and humanities disciplines. Its location in Jeddah connects students and graduates with a major commercial center that includes technology, healthcare, finance, logistics, engineering, tourism, and professional-service opportunities.",
      ar: "توفر جامعة الملك عبدالعزيز بيئة أكاديمية واسعة تشمل التخصصات المهنية والعلمية والتقنية والصحية والأعمال والعلوم الإنسانية. ويمنح موقعها في جدة الطلاب والخريجين إمكانية التعرف على فرص مهنية في التقنية والصحة والقطاع المالي والخدمات اللوجستية والهندسة والسياحة والخدمات المهنية.",
    },
  
    category: "comprehensive",
  
    categoryLabel: {
      en: "Comprehensive University",
      ar: "جامعة شاملة",
    },
  
    ownership: "public",
  
    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },
  
    cityId: "city-jeddah",
    foundedYear: 1967,
    website: "https://www.kau.edu.sa",
  
    programAreas: [
      {
        id: "kau-computing",
        title: {
          en: "Computing and Information Technology",
          ar: "الحوسبة وتقنية المعلومات",
        },
        description: {
          en: "Academic pathways related to computing, information technology, digital systems, data, software, and related technology disciplines.",
          ar: "مسارات أكاديمية مرتبطة بالحوسبة وتقنية المعلومات والأنظمة الرقمية والبيانات والبرمجيات والتخصصات التقنية المرتبطة.",
        },
      },
      {
        id: "kau-engineering",
        title: {
          en: "Engineering and Applied Sciences",
          ar: "الهندسة والعلوم التطبيقية",
        },
        description: {
          en: "Programs across engineering, architecture, environmental sciences, marine fields, and other applied scientific disciplines.",
          ar: "برامج في مجالات الهندسة والعمارة والعلوم البيئية والمجالات البحرية وغيرها من التخصصات العلمية التطبيقية.",
        },
      },
      {
        id: "kau-business",
        title: {
          en: "Business, Economics, and Administration",
          ar: "الأعمال والاقتصاد والإدارة",
        },
        description: {
          en: "Academic areas related to management, economics, administration, information systems, finance, and organizational work.",
          ar: "مجالات أكاديمية مرتبطة بالإدارة والاقتصاد ونظم المعلومات والتمويل والعمل المؤسسي.",
        },
      },
      {
        id: "kau-health",
        title: {
          en: "Health Sciences",
          ar: "العلوم الصحية",
        },
        description: {
          en: "Programs in medicine, dentistry, pharmacy, nursing, applied medical sciences, rehabilitation, and other health disciplines.",
          ar: "برامج في الطب وطب الأسنان والصيدلة والتمريض والعلوم الطبية التطبيقية والتأهيل والتخصصات الصحية الأخرى.",
        },
      },
    ],
  
    careerConsiderations: [
      {
        id: "kau-program-selection",
        title: {
          en: "Compare a broad range of programs",
          ar: "قارن بين مجموعة واسعة من البرامج",
        },
        description: {
          en: "Students should compare curricula, personal strengths, professional interests, and likely career directions before choosing between the university's many academic areas.",
          ar: "ينبغي للطلاب مقارنة الخطط الدراسية ونقاط القوة الشخصية والاهتمامات المهنية والمسارات المستقبلية قبل الاختيار بين المجالات الأكاديمية المختلفة.",
        },
      },
      {
        id: "kau-jeddah-careers",
        title: {
          en: "Use the Jeddah career environment",
          ar: "استفد من البيئة المهنية في جدة",
        },
        description: {
          en: "Students can strengthen career preparation by exploring internships, employer events, professional networks, projects, and opportunities connected with Jeddah's diverse economy.",
          ar: "يمكن للطلاب تعزيز استعدادهم المهني من خلال التدريب وفعاليات جهات العمل والعلاقات المهنية والمشاريع والفرص المرتبطة باقتصاد جدة المتنوع.",
        },
      },
      {
        id: "kau-practical-development",
        title: {
          en: "Build experience beyond coursework",
          ar: "طوّر خبرتك إلى جانب الدراسة",
        },
        description: {
          en: "Projects, internships, research, student activities, communication skills, and professional visibility can complement academic study.",
          ar: "يمكن للمشاريع والتدريب والبحث والأنشطة الطلابية ومهارات التواصل والظهور المهني أن تكمل الدراسة الأكاديمية.",
        },
      },
    ],
  
    developedSkills: {
      en: [
        "Academic research",
        "Analytical thinking",
        "Technical knowledge",
        "Problem solving",
        "Project work",
        "Professional communication",
        "Team collaboration",
        "Presentation skills",
      ],
      ar: [
        "البحث الأكاديمي",
        "التفكير التحليلي",
        "المعرفة التقنية",
        "حل المشكلات",
        "تنفيذ المشاريع",
        "التواصل المهني",
        "العمل الجماعي",
        "مهارات العرض",
      ],
    },
  
    graduateOpportunities: {
      en: [
        "Technology companies",
        "Engineering organizations",
        "Healthcare organizations",
        "Banks and financial institutions",
        "Logistics and transportation companies",
        "Consulting and professional-service firms",
        "Government organizations",
        "Research and academic institutions",
      ],
      ar: [
        "شركات التقنية",
        "المنظمات الهندسية",
        "الجهات الصحية",
        "البنوك والمؤسسات المالية",
        "شركات الخدمات اللوجستية والنقل",
        "شركات الاستشارات والخدمات المهنية",
        "الجهات الحكومية",
        "المؤسسات البحثية والأكاديمية",
      ],
    },
  
    studentEnvironments: {
      en: [
        "Lecture and laboratory learning",
        "Research activities",
        "Student clubs",
        "Academic projects",
        "Professional events",
        "Internships and training",
        "Innovation activities",
      ],
      ar: [
        "التعلم في المحاضرات والمختبرات",
        "الأنشطة البحثية",
        "الأندية الطلابية",
        "المشاريع الأكاديمية",
        "الفعاليات المهنية",
        "التدريب",
        "أنشطة الابتكار",
      ],
    },
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],
  
    cityIds: [
      "city-jeddah",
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
  
    relatedUniversityIds: [
      "university-jeddah",
      "university-king-saud",
      "university-prince-sultan",
    ],
  
    featured: true,
    displayOrder: 4,
  
    seo: {
      title: {
        en: "King Abdulaziz University Programs & Career Paths | Wali Gran",
        ar: "برامج جامعة الملك عبدالعزيز والمسارات المهنية | واليجران",
      },
      description: {
        en: "Explore King Abdulaziz University programs, academic areas, student skills, graduate career paths, and career considerations for students in Jeddah.",
        ar: "استكشف برامج جامعة الملك عبدالعزيز ومجالات الدراسة والمهارات والمسارات المهنية للخريجين والاعتبارات المهنية للطلاب في جدة.",
      },
      keywords: {
        en: [
          "King Abdulaziz University programs",
          "KAU programs",
          "King Abdulaziz University career paths",
          "King Abdulaziz University majors",
          "KAU careers",
          "universities in Jeddah",
        ],
        ar: [
          "جامعة الملك عبدالعزيز",
          "تخصصات جامعة الملك عبدالعزيز",
          "برامج جامعة الملك عبدالعزيز",
          "المسارات المهنية لخريجي جامعة الملك عبدالعزيز",
          "جامعات جدة",
        ],
      },
    },
  
    publishedAt: "2026-08-18T00:00:00.000Z",
    updatedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  {
    id: "university-princess-nourah",
    slug: "princess-nourah-bint-abdulrahman-university",
    status: "published",
  
    name: {
      en: "Princess Nourah bint Abdulrahman University",
      ar: "جامعة الأميرة نورة بنت عبدالرحمن",
    },
  
    shortName: {
      en: "PNU",
      ar: "جامعة الأميرة نورة",
    },
  
    summary: {
      en: "A public women's university in Riyadh offering programs across computing, engineering, business, health sciences, law, humanities, science, and other disciplines.",
      ar: "جامعة حكومية للطالبات في الرياض تقدم برامج في الحوسبة والهندسة والأعمال والعلوم الصحية والقانون والعلوم الإنسانية والعلوم وتخصصات أخرى.",
    },
  
    description: {
      en: "Princess Nourah bint Abdulrahman University provides women with academic pathways across technical, scientific, health, business, legal, and humanities fields. Its Riyadh location gives students access to a large professional environment spanning technology, finance, healthcare, government, consulting, and growing private-sector opportunities.",
      ar: "توفر جامعة الأميرة نورة بنت عبدالرحمن للطالبات مسارات أكاديمية في المجالات التقنية والعلمية والصحية والأعمال والقانون والعلوم الإنسانية. ويمنح موقعها في الرياض الطالبات إمكانية الوصول إلى بيئة مهنية واسعة تشمل التقنية والقطاع المالي والصحة والجهات الحكومية والاستشارات والقطاع الخاص.",
    },
  
    category: "comprehensive",
  
    categoryLabel: {
      en: "Comprehensive University",
      ar: "جامعة شاملة",
    },
  
    ownership: "public",
  
    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },
  
    cityId: "city-riyadh",
    foundedYear: 2006,
    website: "https://pnu.edu.sa",
  
    programAreas: [
      {
        id: "pnu-computing",
        title: {
          en: "Computing and Information Sciences",
          ar: "الحوسبة وعلوم المعلومات",
        },
        description: {
          en: "Programs related to computing, information systems, digital technologies, data, cybersecurity, and technology-oriented disciplines.",
          ar: "برامج مرتبطة بالحوسبة ونظم المعلومات والتقنيات الرقمية والبيانات والأمن السيبراني والتخصصات التقنية.",
        },
      },
      {
        id: "pnu-engineering",
        title: {
          en: "Engineering and Science",
          ar: "الهندسة والعلوم",
        },
        description: {
          en: "Academic pathways in engineering, mathematical and natural sciences, and related STEM disciplines.",
          ar: "مسارات أكاديمية في الهندسة والعلوم الرياضية والطبيعية والتخصصات العلمية والتقنية المرتبطة.",
        },
      },
      {
        id: "pnu-business",
        title: {
          en: "Business and Finance",
          ar: "الأعمال والتمويل",
        },
        description: {
          en: "Programs related to management, accounting, economics, marketing, finance, supply chains, and financial technology.",
          ar: "برامج مرتبطة بالإدارة والمحاسبة والاقتصاد والتسويق والتمويل وسلاسل الإمداد والتقنية المالية.",
        },
      },
      {
        id: "pnu-health",
        title: {
          en: "Health and Medical Sciences",
          ar: "العلوم الصحية والطبية",
        },
        description: {
          en: "Programs across medicine, nursing, pharmacy, dentistry, health and rehabilitation sciences, and related health fields.",
          ar: "برامج في الطب والتمريض والصيدلة وطب الأسنان وعلوم الصحة والتأهيل والمجالات الصحية المرتبطة.",
        },
      },
    ],
  
    careerConsiderations: [
      {
        id: "pnu-program-career-alignment",
        title: {
          en: "Connect the program with a career direction",
          ar: "اربط البرنامج باتجاه مهني",
        },
        description: {
          en: "Students should compare academic programs with the roles, industries, skills, and working environments they may want to pursue after graduation.",
          ar: "ينبغي للطالبات مقارنة البرامج الأكاديمية بالوظائف والقطاعات والمهارات وبيئات العمل التي قد يرغبن في استهدافها بعد التخرج.",
        },
      },
      {
        id: "pnu-riyadh-opportunities",
        title: {
          en: "Explore Riyadh's professional environment",
          ar: "استكشف البيئة المهنية في الرياض",
        },
        description: {
          en: "Internships, professional events, competitions, employer activities, and networking can help students connect academic study with the Riyadh job market.",
          ar: "يمكن للتدريب والفعاليات المهنية والمسابقات وأنشطة جهات العمل وبناء العلاقات أن تساعد الطالبات على ربط الدراسة بسوق العمل في الرياض.",
        },
      },
      {
        id: "pnu-professional-profile",
        title: {
          en: "Develop a professional profile early",
          ar: "ابدأ ببناء الملف المهني مبكراً",
        },
        description: {
          en: "Projects, practical experience, communication skills, LinkedIn, and a strong CV can strengthen preparation before graduation.",
          ar: "يمكن للمشاريع والخبرة العملية ومهارات التواصل ولينكدإن والسيرة الذاتية القوية أن تعزز الاستعداد المهني قبل التخرج.",
        },
      },
    ],
  
    developedSkills: {
      en: [
        "Professional communication",
        "Analytical thinking",
        "Digital skills",
        "Research skills",
        "Project work",
        "Team collaboration",
        "Problem solving",
        "Presentation skills",
      ],
      ar: [
        "التواصل المهني",
        "التفكير التحليلي",
        "المهارات الرقمية",
        "مهارات البحث",
        "تنفيذ المشاريع",
        "العمل الجماعي",
        "حل المشكلات",
        "مهارات العرض",
      ],
    },
  
    graduateOpportunities: {
      en: [
        "Technology companies",
        "Banks and financial institutions",
        "Healthcare organizations",
        "Government organizations",
        "Consulting firms",
        "Engineering organizations",
        "Professional-service companies",
        "Entrepreneurship and startups",
      ],
      ar: [
        "شركات التقنية",
        "البنوك والمؤسسات المالية",
        "الجهات الصحية",
        "الجهات الحكومية",
        "شركات الاستشارات",
        "المنظمات الهندسية",
        "شركات الخدمات المهنية",
        "ريادة الأعمال والشركات الناشئة",
      ],
    },
  
    studentEnvironments: {
      en: [
        "Academic laboratories",
        "Student clubs",
        "Research activities",
        "Cooperative training",
        "Professional events",
        "Innovation activities",
        "Career-development activities",
      ],
      ar: [
        "المختبرات الأكاديمية",
        "الأندية الطلابية",
        "الأنشطة البحثية",
        "التدريب التعاوني",
        "الفعاليات المهنية",
        "أنشطة الابتكار",
        "أنشطة التطوير المهني",
      ],
    },
  
    industryIds: [
      "industry-technology",
      "industry-finance",
    ],
  
    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],
  
    cityIds: [
      "city-riyadh",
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
  
    relatedUniversityIds: [
      "university-king-saud",
      "university-prince-sultan",
      "university-saudi-electronic",
    ],
  
    featured: true,
    displayOrder: 5,
  
    seo: {
      title: {
        en: "Princess Nourah University Programs & Career Paths | Wali Gran",
        ar: "برامج جامعة الأميرة نورة والمسارات المهنية | واليجران",
      },
      description: {
        en: "Explore Princess Nourah University programs, academic areas, developed skills, graduate career paths, and career considerations for students in Riyadh.",
        ar: "استكشف برامج جامعة الأميرة نورة ومجالات الدراسة والمهارات والمسارات المهنية للخريجات والاعتبارات المهنية للطالبات في الرياض.",
      },
      keywords: {
        en: [
          "Princess Nourah University programs",
          "PNU programs",
          "Princess Nourah University majors",
          "Princess Nourah University career paths",
          "PNU careers",
          "women universities Riyadh",
        ],
        ar: [
          "جامعة الأميرة نورة",
          "تخصصات جامعة الأميرة نورة",
          "برامج جامعة الأميرة نورة",
          "المسارات المهنية لخريجات جامعة الأميرة نورة",
          "جامعات البنات في الرياض",
        ],
      },
    },
  
    publishedAt: "2026-08-18T00:00:00.000Z",
    updatedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },

  {
    id: "university-imam-abdulrahman",
    slug: "imam-abdulrahman-bin-faisal-university",
    status: "published",
  
    name: {
      en: "Imam Abdulrahman Bin Faisal University",
      ar: "جامعة الإمام عبدالرحمن بن فيصل",
    },
  
    shortName: {
      en: "IAU",
      ar: "جامعة الإمام عبدالرحمن",
    },
  
    summary: {
      en: "A comprehensive public university in Dammam with programs across health sciences, engineering, computing, business, science, architecture, law, and other disciplines.",
      ar: "جامعة حكومية شاملة في الدمام تضم برامج في العلوم الصحية والهندسة والحوسبة والأعمال والعلوم والعمارة والقانون وتخصصات أخرى.",
    },
  
    description: {
      en: "Imam Abdulrahman Bin Faisal University offers academic pathways across health, engineering, computing, business, science, architecture, humanities, and professional disciplines. Its Dammam location places students and graduates within the Eastern Province's major energy, industrial, healthcare, technology, and business environment.",
      ar: "توفر جامعة الإمام عبدالرحمن بن فيصل مسارات أكاديمية في الصحة والهندسة والحوسبة والأعمال والعلوم والعمارة والعلوم الإنسانية والتخصصات المهنية. ويضع موقعها في الدمام الطلاب والخريجين ضمن البيئة المهنية الرئيسية في المنطقة الشرقية في الطاقة والصناعة والصحة والتقنية والأعمال.",
    },
  
    category: "comprehensive",
  
    categoryLabel: {
      en: "Comprehensive University",
      ar: "جامعة شاملة",
    },
  
    ownership: "public",
  
    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },
  
    cityId: "city-dammam",
    foundedYear: 1975,
    website: "https://www.iau.edu.sa",
  
    programAreas: [
      {
        id: "iau-health",
        title: {
          en: "Health Sciences",
          ar: "العلوم الصحية",
        },
        description: {
          en: "Programs across medicine, dentistry, nursing, pharmacy, public health, applied medical sciences, and other healthcare disciplines.",
          ar: "برامج في الطب وطب الأسنان والتمريض والصيدلة والصحة العامة والعلوم الطبية التطبيقية والتخصصات الصحية الأخرى.",
        },
      },
      {
        id: "iau-computing",
        title: {
          en: "Computing and Information Technology",
          ar: "الحوسبة وتقنية المعلومات",
        },
        description: {
          en: "Programs related to computer science, information systems, artificial intelligence, cybersecurity, digital forensics, and other computing areas.",
          ar: "برامج مرتبطة بعلوم الحاسب ونظم المعلومات والذكاء الاصطناعي والأمن السيبراني والأدلة الجنائية الرقمية ومجالات الحوسبة الأخرى.",
        },
      },
      {
        id: "iau-engineering",
        title: {
          en: "Engineering, Architecture, and Design",
          ar: "الهندسة والعمارة والتصميم",
        },
        description: {
          en: "Academic pathways across engineering, architecture, planning, design, and applied technical disciplines.",
          ar: "مسارات أكاديمية في الهندسة والعمارة والتخطيط والتصميم والتخصصات التقنية التطبيقية.",
        },
      },
      {
        id: "iau-business",
        title: {
          en: "Business and Management",
          ar: "الأعمال والإدارة",
        },
        description: {
          en: "Programs related to business administration, accounting, finance, marketing, information systems, and organizational management.",
          ar: "برامج مرتبطة بإدارة الأعمال والمحاسبة والتمويل والتسويق ونظم المعلومات والإدارة المؤسسية.",
        },
      },
    ],
  
    careerConsiderations: [
      {
        id: "iau-eastern-province",
        title: {
          en: "Eastern Province career access",
          ar: "الوصول إلى الفرص المهنية في المنطقة الشرقية",
        },
        description: {
          en: "Students can explore career environments connected with energy, industry, healthcare, engineering, technology, finance, and major regional employers.",
          ar: "يمكن للطلاب استكشاف بيئات مهنية مرتبطة بالطاقة والصناعة والصحة والهندسة والتقنية والقطاع المالي وجهات العمل الرئيسية في المنطقة.",
        },
      },
      {
        id: "iau-practical-training",
        title: {
          en: "Prioritize practical experience",
          ar: "أعط الأولوية للخبرة العملية",
        },
        description: {
          en: "Training, projects, laboratories, research, and applied work can strengthen the transition from academic study to employment.",
          ar: "يمكن للتدريب والمشاريع والمختبرات والبحث والعمل التطبيقي أن تعزز الانتقال من الدراسة الأكاديمية إلى سوق العمل.",
        },
      },
      {
        id: "iau-skill-combination",
        title: {
          en: "Combine technical and professional skills",
          ar: "اجمع بين المهارات التقنية والمهنية",
        },
        description: {
          en: "Technical knowledge is stronger when combined with communication, English, teamwork, analytical thinking, and project experience.",
          ar: "تصبح المعرفة التقنية أقوى عند دمجها مع التواصل واللغة الإنجليزية والعمل الجماعي والتفكير التحليلي وخبرة المشاريع.",
        },
      },
    ],
  
    developedSkills: {
      en: [
        "Technical knowledge",
        "Analytical thinking",
        "Problem solving",
        "Research methods",
        "Professional communication",
        "Project work",
        "Team collaboration",
        "Data interpretation",
      ],
      ar: [
        "المعرفة التقنية",
        "التفكير التحليلي",
        "حل المشكلات",
        "مناهج البحث",
        "التواصل المهني",
        "تنفيذ المشاريع",
        "العمل الجماعي",
        "تفسير البيانات",
      ],
    },
  
    graduateOpportunities: {
      en: [
        "Healthcare organizations",
        "Energy companies",
        "Industrial organizations",
        "Technology companies",
        "Engineering firms",
        "Banks and financial institutions",
        "Government organizations",
        "Consulting firms",
      ],
      ar: [
        "الجهات الصحية",
        "شركات الطاقة",
        "المنظمات الصناعية",
        "شركات التقنية",
        "الشركات الهندسية",
        "البنوك والمؤسسات المالية",
        "الجهات الحكومية",
        "شركات الاستشارات",
      ],
    },
  
    studentEnvironments: {
      en: [
        "Health and scientific laboratories",
        "Technical laboratories",
        "Research activities",
        "Academic projects",
        "Internships and training",
        "Student clubs",
        "Professional events",
      ],
      ar: [
        "المختبرات الصحية والعلمية",
        "المختبرات التقنية",
        "الأنشطة البحثية",
        "المشاريع الأكاديمية",
        "التدريب",
        "الأندية الطلابية",
        "الفعاليات المهنية",
      ],
    },
  
    industryIds: [
      "industry-energy",
      "industry-technology",
      "industry-finance",
    ],
  
    companyIds: [
      "company-aramco",
      "company-sabic",
      "company-stc",
    ],
  
    cityIds: [
      "city-dammam",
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
  
    relatedUniversityIds: [
      "university-kfupm",
      "university-king-saud",
      "university-saudi-electronic",
    ],
  
    featured: true,
    displayOrder: 6,
  
    seo: {
      title: {
        en: "Imam Abdulrahman University Programs & Careers | Wali Gran",
        ar: "برامج جامعة الإمام عبدالرحمن والمسارات المهنية | واليجران",
      },
      description: {
        en: "Explore Imam Abdulrahman Bin Faisal University programs, skills, graduate career paths, and opportunities across health, computing, engineering, and business.",
        ar: "استكشف برامج جامعة الإمام عبدالرحمن بن فيصل والمهارات والمسارات المهنية للخريجين في الصحة والحوسبة والهندسة والأعمال.",
      },
      keywords: {
        en: [
          "Imam Abdulrahman Bin Faisal University programs",
          "IAU programs",
          "IAU majors",
          "IAU career paths",
          "Imam Abdulrahman University careers",
          "universities in Dammam",
        ],
        ar: [
          "جامعة الإمام عبدالرحمن بن فيصل",
          "تخصصات جامعة الإمام عبدالرحمن",
          "برامج جامعة الإمام عبدالرحمن",
          "المسارات المهنية لخريجي جامعة الإمام عبدالرحمن",
          "جامعات الدمام",
        ],
      },
    },
  
    publishedAt: "2026-08-18T00:00:00.000Z",
    updatedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },

  {
    id: "university-jeddah",
    slug: "university-of-jeddah",
    status: "published",
  
    name: {
      en: "University of Jeddah",
      ar: "جامعة جدة",
    },
  
    shortName: {
      en: "UJ",
      ar: "جامعة جدة",
    },
  
    summary: {
      en: "A public university in Jeddah offering programs across computing, artificial intelligence, cybersecurity, engineering, business, health, science, and other fields.",
      ar: "جامعة حكومية في جدة تقدم برامج في الحوسبة والذكاء الاصطناعي والأمن السيبراني والهندسة والأعمال والصحة والعلوم ومجالات أخرى.",
    },
  
    description: {
      en: "The University of Jeddah offers a growing range of academic programs with emphasis on future-oriented disciplines, technology, innovation, and employability. Its Jeddah location also provides a relevant environment for students interested in digital careers, business, engineering, logistics, healthcare, and other growing professional areas.",
      ar: "تقدم جامعة جدة مجموعة متنامية من البرامج الأكاديمية مع اهتمام بالتخصصات المستقبلية والتقنية والابتكار والجاهزية المهنية. كما يوفر موقعها في جدة بيئة مناسبة للطلاب المهتمين بالمسارات الرقمية والأعمال والهندسة والخدمات اللوجستية والصحة وغيرها من المجالات المهنية المتنامية.",
    },
  
    category: "comprehensive",
  
    categoryLabel: {
      en: "Comprehensive University",
      ar: "جامعة شاملة",
    },
  
    ownership: "public",
  
    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },
  
    cityId: "city-jeddah",
    foundedYear: 2014,
    website: "https://www.uj.edu.sa",
  
    programAreas: [
      {
        id: "uj-computing-ai",
        title: {
          en: "Computing, Data, and Artificial Intelligence",
          ar: "الحوسبة والبيانات والذكاء الاصطناعي",
        },
        description: {
          en: "Programs include areas such as computer science, software engineering, cybersecurity, artificial intelligence, data science, information technology, and computer engineering.",
          ar: "تشمل البرامج مجالات مثل علوم الحاسب وهندسة البرمجيات والأمن السيبراني والذكاء الاصطناعي وعلوم البيانات وتقنية المعلومات وهندسة الحاسب.",
        },
      },
      {
        id: "uj-engineering",
        title: {
          en: "Engineering and Applied Technology",
          ar: "الهندسة والتقنية التطبيقية",
        },
        description: {
          en: "Academic areas include engineering and applied disciplines relevant to industrial, technical, infrastructure, and logistics environments.",
          ar: "تشمل المجالات الأكاديمية الهندسة والتخصصات التطبيقية المرتبطة بالبيئات الصناعية والتقنية والبنية التحتية والخدمات اللوجستية.",
        },
      },
      {
        id: "uj-business",
        title: {
          en: "Business and Management",
          ar: "الأعمال والإدارة",
        },
        description: {
          en: "Programs related to business administration, accounting, information systems, entrepreneurship, project management, and other business disciplines.",
          ar: "برامج مرتبطة بإدارة الأعمال والمحاسبة ونظم المعلومات وريادة الأعمال وإدارة المشاريع وتخصصات الأعمال الأخرى.",
        },
      },
      {
        id: "uj-health",
        title: {
          en: "Health and Medical Sciences",
          ar: "العلوم الصحية والطبية",
        },
        description: {
          en: "Academic pathways include medicine, applied medical sciences, nursing, and related health disciplines.",
          ar: "تشمل المسارات الأكاديمية الطب والعلوم الطبية التطبيقية والتمريض والتخصصات الصحية المرتبطة.",
        },
      },
    ],
  
    careerConsiderations: [
      {
        id: "uj-future-disciplines",
        title: {
          en: "Consider future-oriented disciplines",
          ar: "فكر في التخصصات المستقبلية",
        },
        description: {
          en: "Students interested in digital transformation can compare computing, data, artificial intelligence, cybersecurity, engineering, and other emerging professional directions.",
          ar: "يمكن للطلاب المهتمين بالتحول الرقمي مقارنة تخصصات الحوسبة والبيانات والذكاء الاصطناعي والأمن السيبراني والهندسة وغيرها من الاتجاهات المهنية الحديثة.",
        },
      },
      {
        id: "uj-jeddah-economy",
        title: {
          en: "Connect study with Jeddah's economy",
          ar: "اربط الدراسة باقتصاد جدة",
        },
        description: {
          en: "Jeddah creates useful context for exploring technology, logistics, supply chains, business, tourism, healthcare, and professional services.",
          ar: "توفر جدة سياقاً مناسباً لاستكشاف التقنية والخدمات اللوجستية وسلاسل الإمداد والأعمال والسياحة والصحة والخدمات المهنية.",
        },
      },
      {
        id: "uj-portfolio",
        title: {
          en: "Build evidence of practical ability",
          ar: "ابنِ أدلة على قدراتك العملية",
        },
        description: {
          en: "Students can strengthen graduate readiness through projects, internships, competitions, technical portfolios, and professional communication.",
          ar: "يمكن للطلاب تعزيز جاهزيتهم بعد التخرج من خلال المشاريع والتدريب والمسابقات وملفات الأعمال التقنية والتواصل المهني.",
        },
      },
    ],
  
    developedSkills: {
      en: [
        "Digital skills",
        "Problem solving",
        "Analytical thinking",
        "Project development",
        "Technical communication",
        "Team collaboration",
        "Research skills",
        "Innovation",
      ],
      ar: [
        "المهارات الرقمية",
        "حل المشكلات",
        "التفكير التحليلي",
        "تطوير المشاريع",
        "التواصل التقني",
        "العمل الجماعي",
        "مهارات البحث",
        "الابتكار",
      ],
    },
  
    graduateOpportunities: {
      en: [
        "Technology companies",
        "Digital-transformation programs",
        "Logistics and supply-chain organizations",
        "Engineering companies",
        "Healthcare organizations",
        "Banks and financial institutions",
        "Consulting firms",
        "Government organizations",
      ],
      ar: [
        "شركات التقنية",
        "برامج التحول الرقمي",
        "منظمات الخدمات اللوجستية وسلاسل الإمداد",
        "الشركات الهندسية",
        "الجهات الصحية",
        "البنوك والمؤسسات المالية",
        "شركات الاستشارات",
        "الجهات الحكومية",
      ],
    },
  
    studentEnvironments: {
      en: [
        "Technical laboratories",
        "Academic projects",
        "Innovation activities",
        "Student clubs",
        "Training opportunities",
        "Competitions",
        "Career-development activities",
      ],
      ar: [
        "المختبرات التقنية",
        "المشاريع الأكاديمية",
        "أنشطة الابتكار",
        "الأندية الطلابية",
        "فرص التدريب",
        "المسابقات",
        "أنشطة التطوير المهني",
      ],
    },
  
    industryIds: [
      "industry-technology",
      "industry-finance",
    ],
  
    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],
  
    cityIds: [
      "city-jeddah",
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
  
    relatedUniversityIds: [
      "university-king-abdulaziz",
      "university-king-saud",
      "university-prince-sultan",
    ],
  
    featured: true,
    displayOrder: 7,
  
    seo: {
      title: {
        en: "University of Jeddah Programs & Career Paths | Wali Gran",
        ar: "برامج جامعة جدة والمسارات المهنية | واليجران",
      },
      description: {
        en: "Explore University of Jeddah programs in computing, AI, cybersecurity, engineering, business, and health, with skills and graduate career paths.",
        ar: "استكشف برامج جامعة جدة في الحوسبة والذكاء الاصطناعي والأمن السيبراني والهندسة والأعمال والصحة والمسارات المهنية للخريجين.",
      },
      keywords: {
        en: [
          "University of Jeddah programs",
          "University of Jeddah majors",
          "University of Jeddah career paths",
          "University of Jeddah computer science",
          "University of Jeddah artificial intelligence",
          "universities in Jeddah",
        ],
        ar: [
          "جامعة جدة",
          "تخصصات جامعة جدة",
          "برامج جامعة جدة",
          "المسارات المهنية لخريجي جامعة جدة",
          "الذكاء الاصطناعي جامعة جدة",
          "جامعات جدة",
        ],
      },
    },
  
    publishedAt: "2026-08-18T00:00:00.000Z",
    updatedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  
  {
    id: "university-saudi-electronic",
    slug: "saudi-electronic-university",
    status: "published",
  
    name: {
      en: "Saudi Electronic University",
      ar: "الجامعة السعودية الإلكترونية",
    },
  
    shortName: {
      en: "SEU",
      ar: "الجامعة السعودية الإلكترونية",
    },
  
    summary: {
      en: "A public university based in Riyadh using electronic and blended learning, with programs in computing, business, health sciences, law, digital media, and related fields.",
      ar: "جامعة حكومية مقرها الرياض تعتمد التعليم الإلكتروني والمدمج، وتقدم برامج في الحوسبة والأعمال والعلوم الصحية والقانون والإعلام الرقمي ومجالات أخرى.",
    },
  
    description: {
      en: "Saudi Electronic University provides undergraduate and graduate education through technology-supported and blended learning models. Its programs cover computing and informatics, business and finance, health sciences, law, digital media, languages, data, and related professional fields, with university branches in multiple Saudi regions.",
      ar: "تقدم الجامعة السعودية الإلكترونية برامج البكالوريوس والدراسات العليا من خلال نماذج تعليم مدعومة بالتقنية والتعليم المدمج. وتشمل برامجها الحوسبة والمعلوماتية والأعمال والتمويل والعلوم الصحية والقانون والإعلام الرقمي واللغات والبيانات ومجالات مهنية أخرى، مع فروع للجامعة في عدة مناطق سعودية.",
    },
  
    category: "digital-learning",
  
    categoryLabel: {
      en: "Digital and Blended-Learning University",
      ar: "جامعة للتعليم الرقمي والمدمج",
    },
  
    ownership: "public",
  
    ownershipLabel: {
      en: "Public university",
      ar: "جامعة حكومية",
    },
  
    cityId: "city-riyadh",
    foundedYear: 2011,
    website: "https://seu.edu.sa",
  
    programAreas: [
      {
        id: "seu-computing",
        title: {
          en: "Computing and Informatics",
          ar: "الحوسبة والمعلوماتية",
        },
        description: {
          en: "Programs include computer science, information technology, data science, cybersecurity, and other digital disciplines.",
          ar: "تشمل البرامج علوم الحاسب وتقنية المعلومات وعلوم البيانات والأمن السيبراني والتخصصات الرقمية الأخرى.",
        },
      },
      {
        id: "seu-business",
        title: {
          en: "Business and Finance",
          ar: "الأعمال والتمويل",
        },
        description: {
          en: "Programs include management, accounting, finance, e-commerce, digital marketing, and related business disciplines.",
          ar: "تشمل البرامج الإدارة والمحاسبة والتمويل والتجارة الإلكترونية والتسويق الرقمي وتخصصات الأعمال المرتبطة.",
        },
      },
      {
        id: "seu-health",
        title: {
          en: "Health Sciences",
          ar: "العلوم الصحية",
        },
        description: {
          en: "Programs include health informatics, public health, healthcare administration, and healthcare quality-related study.",
          ar: "تشمل البرامج المعلوماتية الصحية والصحة العامة وإدارة الرعاية الصحية والمجالات المرتبطة بجودة الرعاية الصحية.",
        },
      },
      {
        id: "seu-professional",
        title: {
          en: "Law, Media, and Professional Studies",
          ar: "القانون والإعلام والدراسات المهنية",
        },
        description: {
          en: "Programs include law, digital media, English language and translation, applied statistics, and other professional areas.",
          ar: "تشمل البرامج القانون والإعلام الرقمي واللغة الإنجليزية والترجمة والإحصاء التطبيقي ومجالات مهنية أخرى.",
        },
      },
    ],
  
    careerConsiderations: [
      {
        id: "seu-learning-model",
        title: {
          en: "Be prepared for blended learning",
          ar: "استعد لنموذج التعليم المدمج",
        },
        description: {
          en: "Students should be comfortable managing independent learning, digital platforms, deadlines, communication, and technology-supported study.",
          ar: "ينبغي للطلاب أن يكونوا مستعدين لإدارة التعلم المستقل والمنصات الرقمية والمواعيد والتواصل والدراسة المدعومة بالتقنية.",
        },
      },
      {
        id: "seu-digital-skills",
        title: {
          en: "Use digital study to strengthen workplace skills",
          ar: "استفد من الدراسة الرقمية لتطوير مهارات العمل",
        },
        description: {
          en: "Digital collaboration, self-management, online communication, data literacy, and technology use can complement discipline-specific knowledge.",
          ar: "يمكن للتعاون الرقمي وإدارة الذات والتواصل الإلكتروني ومهارات البيانات واستخدام التقنية أن تكمل المعرفة التخصصية.",
        },
      },
      {
        id: "seu-career-evidence",
        title: {
          en: "Build practical evidence alongside study",
          ar: "ابنِ خبرة عملية إلى جانب الدراسة",
        },
        description: {
          en: "Projects, internships, certifications, portfolios, and professional activities can help demonstrate practical capability to employers.",
          ar: "يمكن للمشاريع والتدريب والشهادات وملفات الأعمال والأنشطة المهنية أن تساعد في إثبات القدرات العملية لجهات العمل.",
        },
      },
    ],
  
    developedSkills: {
      en: [
        "Digital literacy",
        "Self-management",
        "Professional communication",
        "Data literacy",
        "Technology use",
        "Analytical thinking",
        "Problem solving",
        "Online collaboration",
      ],
      ar: [
        "المهارات الرقمية",
        "إدارة الذات",
        "التواصل المهني",
        "مهارات البيانات",
        "استخدام التقنية",
        "التفكير التحليلي",
        "حل المشكلات",
        "التعاون عبر الإنترنت",
      ],
    },
  
    graduateOpportunities: {
      en: [
        "Technology companies",
        "Banks and financial institutions",
        "Digital businesses",
        "Healthcare organizations",
        "Government organizations",
        "E-commerce companies",
        "Professional-service firms",
        "Data and analytics teams",
      ],
      ar: [
        "شركات التقنية",
        "البنوك والمؤسسات المالية",
        "الأعمال الرقمية",
        "الجهات الصحية",
        "الجهات الحكومية",
        "شركات التجارة الإلكترونية",
        "شركات الخدمات المهنية",
        "فرق البيانات والتحليلات",
      ],
    },
  
    studentEnvironments: {
      en: [
        "Blended learning",
        "Electronic learning platforms",
        "Online collaboration",
        "Academic projects",
        "Digital resources",
        "Training opportunities",
        "Student activities",
      ],
      ar: [
        "التعليم المدمج",
        "منصات التعليم الإلكتروني",
        "التعاون عبر الإنترنت",
        "المشاريع الأكاديمية",
        "الموارد الرقمية",
        "فرص التدريب",
        "الأنشطة الطلابية",
      ],
    },
  
    industryIds: [
      "industry-technology",
      "industry-finance",
    ],
  
    companyIds: [
      "company-stc",
      "company-aramco",
      "company-sabic",
    ],
  
    cityIds: [
      "city-riyadh",
      "city-jeddah",
      "city-dammam",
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
  
    relatedUniversityIds: [
      "university-king-saud",
      "university-prince-sultan",
      "university-princess-nourah",
    ],
  
    featured: true,
    displayOrder: 8,
  
    seo: {
      title: {
        en: "Saudi Electronic University Programs & Careers | Wali Gran",
        ar: "برامج الجامعة السعودية الإلكترونية والمسارات المهنية | واليجران",
      },
      description: {
        en: "Explore Saudi Electronic University programs in computing, business, health, law, data, and digital fields, with skills and graduate career paths.",
        ar: "استكشف برامج الجامعة السعودية الإلكترونية في الحوسبة والأعمال والصحة والقانون والبيانات والمجالات الرقمية والمسارات المهنية للخريجين.",
      },
      keywords: {
        en: [
          "Saudi Electronic University programs",
          "SEU programs",
          "Saudi Electronic University majors",
          "SEU career paths",
          "Saudi Electronic University computer science",
          "Saudi Electronic University data science",
        ],
        ar: [
          "الجامعة السعودية الإلكترونية",
          "تخصصات الجامعة السعودية الإلكترونية",
          "برامج الجامعة السعودية الإلكترونية",
          "المسارات المهنية لخريجي الجامعة السعودية الإلكترونية",
          "علوم الحاسب الجامعة السعودية الإلكترونية",
          "علوم البيانات الجامعة السعودية الإلكترونية",
        ],
      },
    },
  
    publishedAt: "2026-08-18T00:00:00.000Z",
    updatedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  }
] as const;