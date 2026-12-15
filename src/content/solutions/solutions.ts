import type { Solution } from "@/types/solution";

export const solutions: readonly Solution[] = [
  {
    id: "solution-career-consultation",
    slug: "career-consultation",
    status: "published",

    title: {
      en: "Career Consultation",
      ar: "الاستشارة المهنية",
    },

    shortTitle: {
      en: "Career Strategy",
      ar: "الاستراتيجية المهنية",
    },

    summary: {
      en: "One-to-one guidance for current students and recent graduates who want a clear direction and a practical career plan.",
      ar: "إرشاد فردي للطلاب الحاليين والخريجين الجدد لتوضيح الاتجاه وبناء خطة مهنية عملية.",
    },

    description: {
      en: "Career consultation helps you assess your current position, understand realistic professional options, identify development priorities, and create a focused plan for your next steps.",
      ar: "تساعدك الاستشارة المهنية على تقييم وضعك الحالي وفهم الخيارات المهنية الواقعية وتحديد أولويات التطوير وبناء خطة مركزة لخطواتك القادمة.",
    },

    category: "career-strategy",

    categoryLabel: {
      en: "Career Strategy",
      ar: "الاستراتيجية المهنية",
    },

    audience: {
      en: [
        "Current students choosing a professional direction",
        "Recent graduates entering the job market",
        "Recent graduates deciding between several options",
        "Students and recent graduates uncertain about their next step",
      ],
      ar: [
        "الطلاب الحاليون الذين يختارون اتجاههم المهني",
        "الخريجون الجدد الذين يدخلون سوق العمل",
        "الخريجون الجدد الذين يقارنون بين عدة خيارات",
        "الطلاب والخريجون الجدد غير المتأكدين من خطوتهم القادمة",
      ],
    },

    outcomes: {
      en: [
        "Clearer professional direction",
        "Prioritized development needs",
        "More realistic career options",
        "A practical action plan",
      ],
      ar: [
        "اتجاه مهني أكثر وضوحاً",
        "أولويات محددة للتطوير",
        "خيارات مهنية أكثر واقعية",
        "خطة عمل عملية",
      ],
    },

    features: [
      {
        id: "feature-current-position",
        title: {
          en: "Current-position assessment",
          ar: "تقييم الوضع الحالي",
        },
        description: {
          en: "Review your education, experience, skills, interests, constraints, and professional objectives.",
          ar: "مراجعة تعليمك وخبرتك ومهاراتك واهتماماتك وقيودك وأهدافك المهنية.",
        },
      },
      {
        id: "feature-career-options",
        title: {
          en: "Career-option analysis",
          ar: "تحليل الخيارات المهنية",
        },
        description: {
          en: "Identify options that reasonably align with your background, abilities, and long-term goals.",
          ar: "تحديد الخيارات التي تتوافق بصورة واقعية مع خلفيتك وقدراتك وأهدافك طويلة المدى.",
        },
      },
      {
        id: "feature-action-plan",
        title: {
          en: "Personal action plan",
          ar: "خطة عمل شخصية",
        },
        description: {
          en: "Translate the discussion into specific priorities, activities, and next steps.",
          ar: "تحويل النقاش إلى أولويات وأنشطة وخطوات قادمة محددة.",
        },
      },
    ],

    process: [
      {
        id: "process-discovery",
        title: {
          en: "Discovery",
          ar: "الاستكشاف",
        },
        description: {
          en: "Understand your current situation, questions, and objectives.",
          ar: "فهم وضعك الحالي وأسئلتك وأهدافك.",
        },
      },
      {
        id: "process-analysis",
        title: {
          en: "Analysis",
          ar: "التحليل",
        },
        description: {
          en: "Review relevant options, gaps, risks, and development priorities.",
          ar: "مراجعة الخيارات والفجوات والمخاطر وأولويات التطوير.",
        },
      },
      {
        id: "process-roadmap",
        title: {
          en: "Roadmap",
          ar: "خارطة الطريق",
        },
        description: {
          en: "Create a clear and practical sequence of next actions.",
          ar: "بناء تسلسل واضح وعملي للخطوات القادمة.",
        },
      },
    ],

    deliverables: [
      {
        id: "deliverable-consultation",
        title: {
          en: "One-to-one consultation session",
          ar: "جلسة استشارة فردية",
        },
      },
      {
        id: "deliverable-summary",
        title: {
          en: "Career direction summary",
          ar: "ملخص الاتجاه المهني",
        },
      },
      {
        id: "deliverable-action-plan",
        title: {
          en: "Personal development action plan",
          ar: "خطة عمل للتطوير الشخصي",
        },
      },
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],

    resourceIds: [],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "Career Consultation & Guidance in Saudi Arabia | Wali Gran",
        ar: "الاستشارة والإرشاد المهني في السعودية | واليجران",
      },
    
      description: {
        en: "Get personalized career consultation in Saudi Arabia to clarify your direction, compare realistic career options, identify development priorities, and build a practical action plan.",
        ar: "احصل على استشارة مهنية مخصصة في السعودية لتوضيح اتجاهك ومقارنة الخيارات المهنية الواقعية وتحديد أولويات التطوير وبناء خطة عمل عملية.",
      },
    
      keywords: {
        en: [
          "career consultation Saudi Arabia",
          "career guidance Saudi Arabia",
          "career counseling Saudi Arabia",
          "career planning",
          "career advice for graduates",
          "career direction",
        ],
    
        ar: [
          "استشارة مهنية في السعودية",
          "إرشاد مهني في السعودية",
          "توجيه مهني",
          "التخطيط المهني",
          "استشارة مهنية للخريجين",
          "اختيار المسار المهني",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },

  {
    id: "solution-cv-writing",
    slug: "cv-writing",
    status: "published",

    title: {
      en: "Professional CV Writing",
      ar: "كتابة السيرة الذاتية الاحترافية",
    },

    shortTitle: {
      en: "CV Writing",
      ar: "كتابة السيرة الذاتية",
    },

    summary: {
      en: "A professionally structured CV that presents your experience, qualifications, and achievements clearly.",
      ar: "سيرة ذاتية منظمة باحتراف تعرض خبرتك ومؤهلاتك وإنجازاتك بوضوح.",
    },

    description: {
      en: "The CV-writing solution improves structure, language, relevance, and professional positioning so employers can understand your value more quickly.",
      ar: "تعمل خدمة كتابة السيرة الذاتية على تحسين الهيكل واللغة والملاءمة والتموضع المهني حتى تتمكن جهات العمل من فهم قيمتك بصورة أسرع.",
    },

    category: "professional-branding",

    categoryLabel: {
      en: "Professional Branding",
      ar: "الهوية المهنية",
    },

    audience: {
      en: [
        "Students applying for internships",
        "Graduates seeking their first role",
        "Professionals applying for new opportunities",
        "Career changers repositioning their experience",
      ],
      ar: [
        "الطلاب المتقدمون للفرص التدريبية",
        "الخريجون الباحثون عن أول وظيفة",
        "المهنيون المتقدمون لفرص جديدة",
        "الأفراد الذين ينتقلون إلى مجال مهني جديد",
      ],
    },

    outcomes: {
      en: [
        "Clearer presentation of qualifications",
        "Stronger achievement-focused language",
        "Improved ATS compatibility",
        "More consistent professional positioning",
      ],
      ar: [
        "عرض أوضح للمؤهلات",
        "لغة أقوى تركز على الإنجازات",
        "توافق أفضل مع أنظمة تتبع المتقدمين",
        "تموضع مهني أكثر اتساقاً",
      ],
    },

    features: [
      {
        id: "feature-cv-structure",
        title: {
          en: "Professional structure",
          ar: "هيكل احترافي",
        },
        description: {
          en: "Organize information into clear, readable, and relevant sections.",
          ar: "تنظيم المعلومات ضمن أقسام واضحة وسهلة القراءة ومرتبطة بالهدف.",
        },
      },
      {
        id: "feature-achievements",
        title: {
          en: "Achievement-focused content",
          ar: "محتوى يركز على الإنجازات",
        },
        description: {
          en: "Present responsibilities and results using stronger, evidence-based language.",
          ar: "عرض المسؤوليات والنتائج باستخدام لغة أقوى ومدعومة بالأدلة.",
        },
      },
      {
        id: "feature-ats",
        title: {
          en: "ATS-aware formatting",
          ar: "تنسيق مناسب لأنظمة ATS",
        },
        description: {
          en: "Use a clean structure that supports common applicant-tracking practices.",
          ar: "استخدام هيكل واضح يدعم الممارسات الشائعة لأنظمة تتبع المتقدمين.",
        },
      },
    ],

    process: [
      {
        id: "process-information",
        title: {
          en: "Information collection",
          ar: "جمع المعلومات",
        },
        description: {
          en: "Collect education, experience, achievements, skills, and target-role information.",
          ar: "جمع معلومات التعليم والخبرة والإنجازات والمهارات والوظائف المستهدفة.",
        },
      },
      {
        id: "process-writing",
        title: {
          en: "Writing and restructuring",
          ar: "الكتابة وإعادة الهيكلة",
        },
        description: {
          en: "Rewrite and organize content around professional relevance and measurable value.",
          ar: "إعادة كتابة المحتوى وتنظيمه حول الملاءمة المهنية والقيمة القابلة للقياس.",
        },
      },
      {
        id: "process-review",
        title: {
          en: "Review and refinement",
          ar: "المراجعة والتحسين",
        },
        description: {
          en: "Review the draft and incorporate justified corrections before final delivery.",
          ar: "مراجعة المسودة وإدخال التصحيحات المناسبة قبل التسليم النهائي.",
        },
      },
    ],

    deliverables: [
      {
        id: "deliverable-cv-document",
        title: {
          en: "Professionally written CV",
          ar: "سيرة ذاتية مكتوبة باحتراف",
        },
      },
      {
        id: "deliverable-editable-file",
        title: {
          en: "Editable document",
          ar: "ملف قابل للتعديل",
        },
      },
      {
        id: "deliverable-pdf",
        title: {
          en: "Application-ready PDF",
          ar: "ملف PDF جاهز للتقديم",
        },
      },
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [],

    resourceIds: [
      "resource-resume-guide",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "Professional CV Writing Service in Saudi Arabia | Wali Gran",
        ar: "خدمة كتابة السيرة الذاتية الاحترافية في السعودية | واليجران",
      },
    
      description: {
        en: "Get a professionally written CV with clear structure, achievement-focused content, ATS-aware formatting, and stronger positioning for internships and job applications.",
        ar: "احصل على سيرة ذاتية مكتوبة باحتراف بهيكل واضح ومحتوى يبرز الإنجازات وتنسيق مناسب لأنظمة ATS وتموضع أقوى للتدريب وطلبات التوظيف.",
      },
    
      keywords: {
        en: [
          "CV writing service Saudi Arabia",
          "professional CV writing",
          "ATS CV Saudi Arabia",
          "CV for fresh graduates",
          "resume writing Saudi Arabia",
          "CV writing for jobs",
        ],
    
        ar: [
          "كتابة السيرة الذاتية في السعودية",
          "خدمة كتابة السيرة الذاتية",
          "سيرة ذاتية احترافية",
          "سيرة ذاتية ATS",
          "سيرة ذاتية لحديثي التخرج",
          "تحسين السيرة الذاتية",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },

  {
    id: "solution-interview-preparation",
    slug: "interview-preparation",
    status: "published",

    title: {
      en: "Interview Preparation",
      ar: "الاستعداد للمقابلات",
    },

    shortTitle: {
      en: "Interview Preparation",
      ar: "الاستعداد للمقابلات",
    },

    summary: {
      en: "One-to-one mock interviews that help recent graduates present their projects, skills, and potential with confidence.",
      ar: "مقابلات تجريبية فردية تساعد الخريجين الجدد على عرض مشاريعهم ومهاراتهم وإمكاناتهم بثقة.",
    },

    description: {
      en: "Interview preparation focuses on understanding likely questions, structuring relevant answers, improving communication, and practicing realistic interview scenarios.",
      ar: "يركز الاستعداد للمقابلات على فهم الأسئلة المحتملة وتنظيم الإجابات المناسبة وتحسين التواصل والتدرب على سيناريوهات واقعية.",
    },

    category: "interview-preparation",

    categoryLabel: {
      en: "Interview Preparation",
      ar: "الاستعداد للمقابلات",
    },

    audience: {
      en: [
        "Recent graduates preparing for their first interviews",
        "Recent graduates applying to graduate and entry-level programmes",
        "Recent graduates explaining projects and internships instead of work experience",
        "Recent graduates who struggle to structure their answers",
      ],
      ar: [
        "الخريجون الجدد المستعدون لأول مقابلاتهم",
        "الخريجون الجدد المتقدمون لبرامج الخريجين والوظائف المبتدئة",
        "الخريجون الجدد الذين يعرضون مشاريعهم وتدريبهم بدلاً من الخبرة الوظيفية",
        "الخريجون الجدد الذين يواجهون صعوبة في تنظيم إجاباتهم",
      ],
    },

    outcomes: {
      en: [
        "Better-structured answers",
        "Clearer professional communication",
        "Improved interview confidence",
        "Stronger explanation of experience and achievements",
      ],
      ar: [
        "إجابات أكثر تنظيماً",
        "تواصل مهني أكثر وضوحاً",
        "ثقة أكبر في المقابلات",
        "شرح أقوى للخبرة والإنجازات",
      ],
    },

    features: [
      {
        id: "feature-question-analysis",
        title: {
          en: "Question analysis",
          ar: "تحليل الأسئلة",
        },
        description: {
          en: "Understand what common behavioral, situational, and role-specific questions assess.",
          ar: "فهم ما تقيسه الأسئلة السلوكية والموقفية والمتخصصة الشائعة.",
        },
      },
      {
        id: "feature-answer-structure",
        title: {
          en: "Answer structuring",
          ar: "تنظيم الإجابات",
        },
        description: {
          en: "Develop concise, relevant, and evidence-based responses.",
          ar: "تطوير إجابات مختصرة ومرتبطة بالسؤال ومدعومة بالأدلة.",
        },
      },
      {
        id: "feature-mock-interview",
        title: {
          en: "Mock interview",
          ar: "مقابلة تجريبية",
        },
        description: {
          en: "Practice realistic questions and receive focused feedback.",
          ar: "التدرب على أسئلة واقعية والحصول على ملاحظات مركزة.",
        },
      },
    ],

    process: [
      {
        id: "process-role-review",
        title: {
          en: "Role review",
          ar: "مراجعة الوظيفة",
        },
        description: {
          en: "Review the role, organization, requirements, and likely assessment areas.",
          ar: "مراجعة الوظيفة والجهة والمتطلبات والجوانب المتوقع تقييمها.",
        },
      },
      {
        id: "process-answer-preparation",
        title: {
          en: "Answer preparation",
          ar: "إعداد الإجابات",
        },
        description: {
          en: "Prepare strong examples and structure them for clear delivery.",
          ar: "إعداد أمثلة قوية وتنظيمها لتقديمها بصورة واضحة.",
        },
      },
      {
        id: "process-practice-feedback",
        title: {
          en: "Practice and feedback",
          ar: "التدريب والملاحظات",
        },
        description: {
          en: "Conduct practice and identify specific improvements before the interview.",
          ar: "إجراء تدريب وتحديد التحسينات المطلوبة قبل المقابلة.",
        },
      },
    ],

    deliverables: [
      {
        id: "deliverable-preparation-session",
        title: {
          en: "Interview-preparation session",
          ar: "جلسة استعداد للمقابلة",
        },
      },
      {
        id: "deliverable-question-set",
        title: {
          en: "Role-relevant question set",
          ar: "مجموعة أسئلة مرتبطة بالوظيفة",
        },
      },
      {
        id: "deliverable-feedback",
        title: {
          en: "Focused feedback and improvement notes",
          ar: "ملاحظات مركزة وخطة للتحسين",
        },
      },
    ],

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],

    resourceIds: [
      "resource-interview-guide",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "Mock Interviews for Recent Graduates in Saudi Arabia | Wali Gran",
        ar: "مقابلات تجريبية للخريجين الجدد في السعودية | واليجران",
      },
    
      description: {
        en: "One-to-one mock interviews for recent graduates in Saudi Arabia, with HR and role-specific questions, structured answers, and focused feedback.",
        ar: "مقابلات تجريبية فردية للخريجين الجدد في السعودية تشمل أسئلة الموارد البشرية وأسئلة الوظيفة وتنظيم الإجابات وملاحظات مركزة.",
      },
    
      keywords: {
        en: [
          "interview preparation Saudi Arabia",
          "mock interview Saudi Arabia",
          "job interview coaching",
          "interview practice",
          "interview preparation for graduates",
          "behavioral interview preparation",
        ],
    
        ar: [
          "الاستعداد للمقابلات في السعودية",
          "مقابلة تجريبية",
          "تدريب المقابلات الوظيفية",
          "الاستعداد للمقابلة الشخصية",
          "تدريب مقابلات للخريجين",
          "المقابلات السلوكية",
        ],
      },
    },
    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "solution-final-year-project-guidance",
    slug: "final-year-project-guidance",
    status: "published",
  
    title: {
      en: "Final Year (graduation) Project Guidance",
      ar: "إرشاد مشروع التخرج",
    },
  
    shortTitle: {
      en: "Graduation Project Guidance",
      ar: "إرشاد مشروع التخرج",
    },
  
    summary: {
      en: "Strategic guidance for choosing and planning a graduation or senior project that supports both academic requirements and your entry into the job market.",
      ar: "إرشاد استراتيجي لاختيار وتخطيط مشروع تخرج يحقق المتطلبات الأكاديمية ويساعدك أيضاً في الاستعداد لدخول سوق العمل.",
    },
  
    description: {
      en: "A graduation or senior project should be more than a university requirement. We help students choose an industry-relevant project, define a realistic scope, identify the skills it can demonstrate, and plan the project so it becomes a strong portfolio asset for internships, graduate roles, and future career opportunities.",
      ar: "مشروع التخرج لا ينبغي أن يكون مجرد متطلب جامعي. نساعد الطلاب على اختيار مشروع مرتبط بسوق العمل، وتحديد نطاق واقعي له، ومعرفة المهارات التي يمكن أن يثبتها المشروع، والتخطيط له بحيث يصبح جزءاً قوياً من ملف الأعمال عند التقديم على التدريب والوظائف بعد التخرج.",
    },
  
    category: "academic-support",
  
    categoryLabel: {
      en: "Academic & Career Support",
      ar: "الدعم الأكاديمي والمهني",
    },
  
    audience: {
      en: [
        "University students preparing to choose a graduation or senior project",
"Students who want their graduation or senior project to strengthen their employability",
        "Teams deciding between several project ideas",
        "Students who need help defining a realistic project scope",
        "Students who want to turn their graduation or senior project into a portfolio project",
      ],
      ar: [
        "طلاب الجامعات الذين يستعدون لاختيار مشروع التخرج",
        "الطلاب الذين يريدون أن يعزز مشروع التخرج فرصهم الوظيفية",
        "الفرق التي تختار بين عدة أفكار للمشروع",
        "الطلاب الذين يحتاجون إلى تحديد نطاق واقعي للمشروع",
        "الطلاب الذين يريدون تحويل مشروع التخرج إلى مشروع قوي في ملف الأعمال",
      ],
    },
  
    outcomes: {
      en: [
        "A clearer and more relevant project direction",
        "Better alignment between the project and target careers",
        "A realistic project scope",
        "Identification of technical and professional skills to demonstrate",
        "A stronger project for CV, LinkedIn, interviews, and portfolio use",
      ],
      ar: [
        "اتجاه أوضح وأكثر ملاءمة لمشروع التخرج",
        "ربط أفضل بين المشروع والمسار المهني المستهدف",
        "نطاق واقعي وقابل للتنفيذ للمشروع",
        "تحديد المهارات التقنية والمهنية التي يمكن إثباتها من خلال المشروع",
        "مشروع أقوى للاستخدام في السيرة الذاتية ولينكدإن والمقابلات وملف الأعمال",
      ],
    },
  
    features: [
      {
        id: "feature-fyp-topic-selection",
        title: {
          en: "Career-focused topic selection",
          ar: "اختيار موضوع مرتبط بالمسار المهني",
        },
        description: {
          en: "Evaluate project ideas based on academic feasibility, industry relevance, learning value, and their usefulness for your target career.",
          ar: "تقييم أفكار المشاريع بناءً على إمكانية تنفيذها أكاديمياً، وارتباطها بسوق العمل، والقيمة التعليمية، وفائدتها للمسار المهني المستهدف.",
        },
      },
      {
        id: "feature-fyp-scope",
        title: {
          en: "Project scope definition",
          ar: "تحديد نطاق المشروع",
        },
        description: {
          en: "Turn a broad idea into a realistic project with clear objectives, major features, constraints, and achievable deliverables.",
          ar: "تحويل الفكرة العامة إلى مشروع واقعي بأهداف واضحة وخصائص رئيسية وقيود ومخرجات قابلة للتنفيذ.",
        },
      },
      {
        id: "feature-fyp-skills",
        title: {
          en: "Skills alignment",
          ar: "ربط المشروع بالمهارات",
        },
        description: {
          en: "Identify the technical and professional skills the project can demonstrate to employers and determine where additional learning may be needed.",
          ar: "تحديد المهارات التقنية والمهنية التي يمكن للمشروع إثباتها لأصحاب العمل ومعرفة الجوانب التي قد تحتاج إلى تعلم إضافي.",
        },
      },
      {
        id: "feature-fyp-portfolio",
        title: {
          en: "Portfolio positioning",
          ar: "توظيف المشروع في ملف الأعمال",
        },
        description: {
          en: "Plan how the completed project can later be presented on your CV, LinkedIn profile, portfolio, GitHub, and during job interviews.",
          ar: "التخطيط لكيفية عرض المشروع بعد إنجازه في السيرة الذاتية ولينكدإن وملف الأعمال وGitHub والمقابلات الوظيفية.",
        },
      },
    ],
  
    process: [
      {
        id: "process-fyp-discovery",
        title: {
          en: "Understand your direction",
          ar: "فهم اتجاهك",
        },
        description: {
          en: "Review your major, interests, current skills, project requirements, team capabilities, and target career.",
          ar: "مراجعة التخصص والاهتمامات والمهارات الحالية ومتطلبات المشروع وقدرات الفريق والمسار المهني المستهدف.",
        },
      },
      {
        id: "process-fyp-evaluation",
        title: {
          en: "Evaluate project ideas",
          ar: "تقييم أفكار المشروع",
        },
        description: {
          en: "Compare possible ideas based on relevance, difficulty, available time, required technologies, learning value, and portfolio potential.",
          ar: "مقارنة الأفكار المحتملة من حيث الارتباط بسوق العمل والصعوبة والوقت المتاح والتقنيات المطلوبة والقيمة التعليمية وقوة المشروع في ملف الأعمال.",
        },
      },
      {
        id: "process-fyp-scope",
        title: {
          en: "Define the project",
          ar: "تحديد المشروع",
        },
        description: {
          en: "Clarify the problem, objectives, users, core functionality, technical direction, and realistic boundaries of the project.",
          ar: "توضيح المشكلة والأهداف والمستخدمين والوظائف الأساسية والاتجاه التقني والحدود الواقعية للمشروع.",
        },
      },
      {
        id: "process-fyp-roadmap",
        title: {
          en: "Build a development roadmap",
          ar: "بناء خارطة طريق للتنفيذ",
        },
        description: {
          en: "Break the project into practical stages and identify the skills, technologies, and milestones required to complete it successfully.",
          ar: "تقسيم المشروع إلى مراحل عملية وتحديد المهارات والتقنيات والمعالم الرئيسية المطلوبة لإنجازه بنجاح.",
        },
      },
      {
        id: "process-fyp-career-positioning",
        title: {
          en: "Plan career positioning",
          ar: "التخطيط للاستفادة المهنية",
        },
        description: {
          en: "Identify how the project should eventually be explained and demonstrated to recruiters and employers.",
          ar: "تحديد كيفية شرح المشروع وعرضه لاحقاً لمسؤولي التوظيف وأصحاب العمل.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-fyp-direction",
        title: {
          en: "Recommended graduation / senior project direction",
          ar: "توصية باتجاه مشروع التخرج",
        },
        description: {
          en: "A recommended project direction based on your academic requirements, abilities, interests, and career goals.",
          ar: "اتجاه مقترح للمشروع بناءً على المتطلبات الأكاديمية والقدرات والاهتمامات والأهداف المهنية.",
        },
      },
      {
        id: "deliverable-fyp-scope",
        title: {
          en: "Project scope outline",
          ar: "مخطط نطاق المشروع",
        },
        description: {
          en: "A structured outline of the problem, objectives, major features, boundaries, and expected outputs.",
          ar: "مخطط منظم للمشكلة والأهداف والخصائص الرئيسية وحدود المشروع والمخرجات المتوقعة.",
        },
      },
      {
        id: "deliverable-fyp-skills",
        title: {
          en: "Skills and technology roadmap",
          ar: "خارطة المهارات والتقنيات",
        },
        description: {
          en: "A clear view of the technologies and skills required to build the project and the competencies it can demonstrate.",
          ar: "تصور واضح للتقنيات والمهارات اللازمة لتنفيذ المشروع والقدرات التي يمكن للمشروع إثباتها.",
        },
      },
      {
        id: "deliverable-fyp-career",
        title: {
          en: "Career positioning plan",
          ar: "خطة الاستفادة المهنية من المشروع",
        },
        description: {
          en: "Guidance for presenting the project later in your CV, portfolio, LinkedIn profile, and interviews.",
          ar: "إرشادات لعرض المشروع لاحقاً في السيرة الذاتية وملف الأعمال ولينكدإن والمقابلات.",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 4,
  
    seo: {
      title: {
        en: "Graduation & Senior Project Guidance | Wali Gran",
        ar: "إرشاد مشروع التخرج لطلاب الجامعات | واليجران",
      },
    
      description: {
        en: "Get guidance for choosing and planning a graduation or senior project with realistic scope, industry relevance, skills development, portfolio value, and career alignment.",
        ar: "احصل على إرشاد لاختيار وتخطيط مشروع التخرج بنطاق واقعي وارتباط بسوق العمل وتطوير المهارات وقيمة أقوى لملف الأعمال والمسار المهني.",
      },
    
      keywords: {
        en: [
          "graduation project guidance",
          "final year project guidance",
          "senior project guidance",
          "final year project ideas",
          "graduation project ideas",
          "FYP guidance",
          "career focused graduation project",
          "portfolio project for students",
        ],
    
        ar: [
          "إرشاد مشروع التخرج",
          "أفكار مشروع التخرج",
          "اختيار مشروع التخرج",
          "مساعدة مشروع التخرج",
          "مشروع التخرج وسوق العمل",
          "مشروع التخرج وملف الأعمال",
          "مشروع تخرج تقني",
        ],
      },
    },
  
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-08-07T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-linkedin-profile-optimization",
    slug: "linkedin-profile-optimization",
    status: "published",
  
    title: {
      en: "LinkedIn Profile Optimization",
      ar: "تحسين ملف لينكدإن",
    },
  
    shortTitle: {
      en: "LinkedIn Optimization",
      ar: "تحسين لينكدإن",
    },
  
    summary: {
      en: "Improve your LinkedIn profile so it communicates your strengths clearly, supports your job search, and presents a stronger professional identity.",
      ar: "حسّن ملفك على لينكدإن ليعرض نقاط قوتك بوضوح ويدعم بحثك عن الوظائف ويقدم صورة مهنية أقوى.",
    },
  
    description: {
      en: "LinkedIn is often one of the first places recruiters and employers check. We help you improve your headline, About section, experience, skills, projects, profile structure, and overall positioning so your profile better reflects your target career and professional value.",
      ar: "غالباً ما يكون لينكدإن من أول الأماكن التي يراجعها مسؤولو التوظيف وأصحاب العمل. نساعدك على تحسين العنوان المهني وقسم النبذة والخبرات والمهارات والمشاريع وبنية الملف وطريقة تقديمك المهني بحيث يعكس ملفك مسارك المستهدف وقيمتك المهنية بشكل أفضل.",
    },
  
    category: "professional-branding",
  
    categoryLabel: {
      en: "Professional Branding",
      ar: "الهوية المهنية",
    },
  
    audience: {
      en: [
        "University students preparing for internships",
        "Recent graduates entering the job market",
        "Job seekers who want stronger professional visibility",
        "Professionals planning a career move",
        "Anyone whose LinkedIn profile does not clearly reflect their target role",
      ],
      ar: [
        "طلاب الجامعات الذين يستعدون للتدريب",
        "الخريجون الجدد الذين يدخلون سوق العمل",
        "الباحثون عن عمل الذين يريدون حضوراً مهنياً أقوى",
        "المهنيون الذين يخططون للانتقال الوظيفي",
        "كل من لا يعكس ملفه على لينكدإن وظيفته أو مساره المستهدف بوضوح",
      ],
    },
  
    outcomes: {
      en: [
        "A clearer professional headline",
        "A stronger About section",
        "Better presentation of experience and projects",
        "More relevant skills and keywords",
        "Improved alignment with target roles",
        "A more professional and consistent profile",
      ],
      ar: [
        "عنوان مهني أوضح",
        "قسم نبذة أكثر قوة",
        "عرض أفضل للخبرات والمشاريع",
        "مهارات وكلمات مفتاحية أكثر ارتباطاً بالوظيفة",
        "توافق أفضل مع الوظائف المستهدفة",
        "ملف مهني أكثر اتساقاً واحترافية",
      ],
    },
  
    features: [
      {
        id: "feature-linkedin-positioning",
        title: {
          en: "Professional positioning",
          ar: "التموضع المهني",
        },
        description: {
          en: "Clarify how you should present yourself based on your background, strengths, and target roles.",
          ar: "تحديد الطريقة الأنسب لتقديم نفسك بناءً على خلفيتك ونقاط قوتك والوظائف المستهدفة.",
        },
      },
      {
        id: "feature-linkedin-headline",
        title: {
          en: "Headline optimization",
          ar: "تحسين العنوان المهني",
        },
        description: {
          en: "Create a concise headline that communicates your field, strengths, and professional direction.",
          ar: "إنشاء عنوان مختصر يوضح مجالك ونقاط قوتك واتجاهك المهني.",
        },
      },
      {
        id: "feature-linkedin-about",
        title: {
          en: "About section improvement",
          ar: "تحسين قسم النبذة",
        },
        description: {
          en: "Develop a focused About section that explains who you are, what you can do, and what opportunities you are targeting.",
          ar: "تطوير قسم نبذة مركز يوضح من أنت وما الذي تستطيع تقديمه ونوع الفرص التي تستهدفها.",
        },
      },
      {
        id: "feature-linkedin-experience",
        title: {
          en: "Experience and project presentation",
          ar: "عرض الخبرات والمشاريع",
        },
        description: {
          en: "Present your experience, internships, academic projects, and achievements in a clearer and more results-oriented way.",
          ar: "عرض الخبرات والتدريب والمشاريع الأكاديمية والإنجازات بطريقة أوضح وأكثر تركيزاً على النتائج.",
        },
      },
      {
        id: "feature-linkedin-keywords",
        title: {
          en: "Skills and keyword alignment",
          ar: "مواءمة المهارات والكلمات المفتاحية",
        },
        description: {
          en: "Improve profile discoverability by aligning skills and relevant terminology with your target roles.",
          ar: "تحسين إمكانية ظهور الملف من خلال مواءمة المهارات والمصطلحات المناسبة مع الوظائف المستهدفة.",
        },
      },
    ],
  
    process: [
      {
        id: "process-linkedin-review",
        title: {
          en: "Profile review",
          ar: "مراجعة الملف",
        },
        description: {
          en: "Review your current LinkedIn profile, CV, experience, skills, and target opportunities.",
          ar: "مراجعة ملف لينكدإن الحالي والسيرة الذاتية والخبرات والمهارات والفرص المستهدفة.",
        },
      },
      {
        id: "process-linkedin-position",
        title: {
          en: "Define your positioning",
          ar: "تحديد التموضع المهني",
        },
        description: {
          en: "Clarify the professional identity and role direction the profile should communicate.",
          ar: "تحديد الهوية المهنية والاتجاه الوظيفي الذي يجب أن يعكسه الملف.",
        },
      },
      {
        id: "process-linkedin-optimize",
        title: {
          en: "Optimize key sections",
          ar: "تحسين الأقسام الرئيسية",
        },
        description: {
          en: "Improve the headline, About section, experience, projects, skills, and other important profile sections.",
          ar: "تحسين العنوان وقسم النبذة والخبرات والمشاريع والمهارات والأقسام المهمة الأخرى.",
        },
      },
      {
        id: "process-linkedin-review-final",
        title: {
          en: "Final consistency review",
          ar: "المراجعة النهائية",
        },
        description: {
          en: "Check that the profile is clear, professional, consistent, and aligned with your target opportunities.",
          ar: "التأكد من أن الملف واضح واحترافي ومتسق ومتوافق مع الفرص المستهدفة.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-linkedin-headline",
        title: {
          en: "Optimized LinkedIn headline",
          ar: "عنوان لينكدإن محسّن",
        },
      },
      {
        id: "deliverable-linkedin-about",
        title: {
          en: "Improved About section",
          ar: "قسم نبذة محسّن",
        },
      },
      {
        id: "deliverable-linkedin-experience",
        title: {
          en: "Improved experience and project descriptions",
          ar: "صياغة محسّنة للخبرات والمشاريع",
        },
      },
      {
        id: "deliverable-linkedin-keywords",
        title: {
          en: "Recommended skills and keywords",
          ar: "مهارات وكلمات مفتاحية مقترحة",
        },
      },
      {
        id: "deliverable-linkedin-profile",
        title: {
          en: "Profile optimization recommendations",
          ar: "توصيات لتحسين الملف",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 5,
  
    seo: {
      title: {
        en: "LinkedIn Profile Optimization in Saudi Arabia | Wali Gran",
        ar: "تحسين ملف لينكدإن في السعودية | واليجران",
      },
    
      description: {
        en: "Improve your LinkedIn profile with stronger professional positioning, headline, About section, experience, projects, skills, and job-relevant keywords.",
        ar: "حسّن ملف لينكدإن من خلال تموضع مهني أقوى وعنوان احترافي وقسم نبذة وخبرات ومشاريع ومهارات ومصطلحات مرتبطة بالوظائف المستهدفة.",
      },
    
      keywords: {
        en: [
          "LinkedIn optimization Saudi Arabia",
          "LinkedIn profile optimization",
          "LinkedIn profile review",
          "professional LinkedIn profile",
          "LinkedIn for job search",
          "LinkedIn for graduates",
        ],
    
        ar: [
          "تحسين لينكدإن في السعودية",
          "تحسين ملف لينكدإن",
          "مراجعة ملف لينكدإن",
          "ملف لينكدإن احترافي",
          "لينكدإن للبحث عن عمل",
          "لينكدإن للخريجين",
        ],
      },
    },
  
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-08-07T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-job-internship-search",
    slug: "job-internship-search",
    status: "published",
  
    title: {
      en: "Job & Internship Search Support",
      ar: "دعم البحث عن الوظائف والتدريب",
    },
  
    shortTitle: {
      en: "Job & Internship Search",
      ar: "البحث عن الوظائف والتدريب",
    },
  
    summary: {
      en: "Practical support for identifying suitable jobs and internships, organizing your search, and focusing on opportunities that match your background and goals.",
      ar: "دعم عملي لتحديد الوظائف وفرص التدريب المناسبة وتنظيم عملية البحث والتركيز على الفرص التي تتوافق مع خلفيتك وأهدافك.",
    },
  
    description: {
      en: "Searching for opportunities can become unfocused and time-consuming. We help you define what roles and internships to target, identify suitable sources, organize your search, evaluate opportunities, and build a repeatable process instead of applying randomly.",
      ar: "قد يصبح البحث عن الفرص مشتتاً ويستهلك وقتاً كبيراً. نساعدك على تحديد الوظائف وفرص التدريب المستهدفة واختيار مصادر البحث المناسبة وتنظيم العملية وتقييم الفرص وبناء أسلوب مستمر بدلاً من التقديم العشوائي.",
    },
  
    category: "job-search",
  
    categoryLabel: {
      en: "Job Search",
      ar: "البحث عن عمل",
    },
  
    audience: {
      en: [
        "University students looking for internships",
        "Recent graduates entering the job market",
        "Job seekers who are unsure where to search",
        "Professionals looking for a new opportunity",
        "Candidates applying frequently without a clear search strategy",
      ],
      ar: [
        "طلاب الجامعات الباحثون عن فرص تدريب",
        "الخريجون الجدد الذين يدخلون سوق العمل",
        "الباحثون عن عمل الذين لا يعرفون أين يبحثون",
        "المهنيون الباحثون عن فرصة جديدة",
        "المتقدمون على وظائف بشكل متكرر دون استراتيجية واضحة للبحث",
      ],
    },
  
    outcomes: {
      en: [
        "Clearer target roles and internship types",
        "A focused list of job-search channels",
        "Better opportunity selection",
        "A more organized application pipeline",
        "Less time wasted on unsuitable vacancies",
        "A repeatable weekly search routine",
      ],
      ar: [
        "تحديد أوضح للوظائف وأنواع التدريب المستهدفة",
        "قائمة مركزة بمصادر البحث عن الفرص",
        "اختيار أفضل للفرص المناسبة",
        "تنظيم أفضل لطلبات التقديم",
        "تقليل الوقت الضائع على الوظائف غير المناسبة",
        "بناء روتين أسبوعي مستمر للبحث",
      ],
    },
  
    features: [
      {
        id: "feature-job-targeting",
        title: {
          en: "Target-role definition",
          ar: "تحديد الوظائف المستهدفة",
        },
        description: {
          en: "Clarify which roles, internship types, industries, and locations are realistic and relevant for your current profile.",
          ar: "تحديد الوظائف وأنواع التدريب والقطاعات والمواقع الأكثر واقعية وملاءمة لملفك الحالي.",
        },
      },
      {
        id: "feature-job-sources",
        title: {
          en: "Search-channel strategy",
          ar: "استراتيجية مصادر البحث",
        },
        description: {
          en: "Identify suitable company career pages, job platforms, professional networks, university channels, and other relevant sources.",
          ar: "تحديد صفحات التوظيف في الشركات ومنصات الوظائف والشبكات المهنية وقنوات الجامعات وغيرها من المصادر المناسبة.",
        },
      },
      {
        id: "feature-job-screening",
        title: {
          en: "Opportunity screening",
          ar: "تقييم الفرص",
        },
        description: {
          en: "Learn how to assess whether a vacancy is worth applying to based on requirements, fit, growth potential, and competitiveness.",
          ar: "تعلم كيفية تقييم ما إذا كانت الفرصة تستحق التقديم بناءً على المتطلبات ومدى التوافق وفرص التطور ومستوى المنافسة.",
        },
      },
      {
        id: "feature-job-tracking",
        title: {
          en: "Application tracking",
          ar: "متابعة طلبات التقديم",
        },
        description: {
          en: "Organize vacancies, deadlines, application status, follow-ups, and outcomes in a simple tracking process.",
          ar: "تنظيم الوظائف والمواعيد النهائية وحالة الطلبات والمتابعة والنتائج من خلال أسلوب متابعة بسيط.",
        },
      },
    ],
  
    process: [
      {
        id: "process-job-profile",
        title: {
          en: "Review your profile",
          ar: "مراجعة ملفك",
        },
        description: {
          en: "Review your education, experience, skills, location preferences, and career objectives.",
          ar: "مراجعة التعليم والخبرة والمهارات وتفضيلات الموقع والأهداف المهنية.",
        },
      },
      {
        id: "process-job-targets",
        title: {
          en: "Define search targets",
          ar: "تحديد أهداف البحث",
        },
        description: {
          en: "Select realistic job titles, internship types, industries, and employers to focus on.",
          ar: "اختيار المسميات الوظيفية وأنواع التدريب والقطاعات وجهات العمل الواقعية للتركيز عليها.",
        },
      },
      {
        id: "process-job-sources",
        title: {
          en: "Build your search channels",
          ar: "بناء قنوات البحث",
        },
        description: {
          en: "Create a practical list of platforms, companies, networks, and other sources to monitor regularly.",
          ar: "إنشاء قائمة عملية بالمنصات والشركات والشبكات والمصادر الأخرى التي يجب متابعتها باستمرار.",
        },
      },
      {
        id: "process-job-routine",
        title: {
          en: "Create a search routine",
          ar: "إنشاء روتين للبحث",
        },
        description: {
          en: "Set a manageable weekly process for finding, screening, recording, and following up on opportunities.",
          ar: "وضع عملية أسبوعية قابلة للإدارة للعثور على الفرص وتقييمها وتسجيلها ومتابعتها.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-job-targets",
        title: {
          en: "Target-role list",
          ar: "قائمة الوظائف المستهدفة",
        },
      },
      {
        id: "deliverable-job-sources",
        title: {
          en: "Recommended search channels",
          ar: "قنوات بحث مقترحة",
        },
      },
      {
        id: "deliverable-job-plan",
        title: {
          en: "Job and internship search plan",
          ar: "خطة البحث عن الوظائف والتدريب",
        },
      },
      {
        id: "deliverable-job-tracker",
        title: {
          en: "Application tracking structure",
          ar: "نظام متابعة طلبات التقديم",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 6,
  
    seo: {
      title: {
        en: "Job & Internship Search Support in Saudi Arabia | Wali Gran",
        ar: "دعم البحث عن الوظائف والتدريب في السعودية | واليجران",
      },
    
      description: {
        en: "Get structured support for finding suitable jobs and internships in Saudi Arabia, choosing search channels, evaluating opportunities, and organizing your search strategy.",
        ar: "احصل على دعم منظم للبحث عن الوظائف وفرص التدريب المناسبة في السعودية واختيار مصادر البحث وتقييم الفرص وتنظيم استراتيجية البحث.",
      },
    
      keywords: {
        en: [
          "job search support Saudi Arabia",
          "internship search Saudi Arabia",
          "graduate job search Saudi Arabia",
          "job search strategy",
          "internship search support",
          "career opportunities search",
        ],
    
        ar: [
          "دعم البحث عن وظيفة في السعودية",
          "البحث عن تدريب في السعودية",
          "البحث عن وظائف للخريجين",
          "استراتيجية البحث عن عمل",
          "دعم البحث عن تدريب",
          "البحث عن الفرص المهنية",
        ],
      },
    },
  
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-08-07T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-job-application-support",
    slug: "job-application-support",
    status: "published",
  
    title: {
      en: "We Apply for Jobs on Your Behalf",
      ar: "نقدّم على الوظائف نيابةً عنك",
    },
  
    shortTitle: {
      en: "Job Applications",
      ar: "التقديم على الوظائف",
    },
  
    summary: {
      en: "We find suitable jobs, customize your CV for each one, and submit the applications for you once you approve.",
      ar: "نبحث عن الوظائف المناسبة ونخصص سيرتك الذاتية لكل وظيفة ونرسل الطلبات نيابةً عنك بعد موافقتك.",
    },
  
    description: {
      en: "We identify suitable opportunities, review each vacancy, customize your CV to better match the role, and, with your approval, submit the applications on your behalf. Choose a package of 5, 10, or 20 applications.",
      ar: "نحدد الفرص المناسبة ونراجع كل وظيفة ونخصص سيرتك الذاتية لتتناسب بشكل أفضل مع متطلباتها، ثم نرسل الطلبات نيابةً عنك بعد موافقتك. اختر باقة من 5 أو 10 أو 20 طلباً.",
    },
  
    category: "job-search",
  
    categoryLabel: {
      en: "Job Search",
      ar: "البحث عن عمل",
    },
  
    audience: {
      en: [
        "Recent graduates entering the job market",
        "University students applying for internships",
        "Job seekers who want targeted application support",
        "Professionals actively searching for a new role",
      ],
      ar: [
        "الخريجون الجدد الذين يدخلون سوق العمل",
        "طلاب الجامعات الباحثون عن فرص تدريب",
        "الباحثون عن عمل الذين يريدون دعماً مخصصاً للتقديم",
        "المهنيون الباحثون عن فرصة وظيفية جديدة",
      ],
    },
  
    outcomes: {
      en: [
        "More targeted job applications",
        "CV customization for each selected vacancy",
        "Reduced time spent searching and applying",
        "Better alignment between the CV and job requirements",
        "A structured application process",
      ],
      ar: [
        "طلبات توظيف أكثر استهدافاً",
        "تخصيص السيرة الذاتية لكل وظيفة مختارة",
        "تقليل الوقت المستهلك في البحث والتقديم",
        "توافق أفضل بين السيرة الذاتية ومتطلبات الوظائف",
        "عملية تقديم منظمة",
      ],
    },
  
    features: [
      {
        id: "feature-application-opportunities",
        title: {
          en: "Opportunity selection",
          ar: "اختيار الفرص",
        },
        description: {
          en: "We identify vacancies that reasonably match your background, skills, location, and target roles.",
          ar: "نحدد الوظائف التي تتوافق بشكل واقعي مع خلفيتك ومهاراتك وموقعك والوظائف المستهدفة.",
        },
      },
      {
        id: "feature-application-cv",
        title: {
          en: "Job-specific CV customization",
          ar: "تخصيص السيرة الذاتية لكل وظيفة",
        },
        description: {
          en: "Your CV is customized using the responsibilities, requirements, terminology, and keywords of each vacancy.",
          ar: "يتم تخصيص سيرتك الذاتية باستخدام المسؤوليات والمتطلبات والمصطلحات والكلمات المفتاحية الخاصة بكل وظيفة.",
        },
      },
      {
        id: "feature-application-submit",
        title: {
          en: "Application submission",
          ar: "تقديم الطلبات",
        },
        description: {
          en: "We submit each approved application on your behalf, up to the number in your package.",
          ar: "نرسل كل طلب توافق عليه نيابةً عنك، حتى العدد المحدد في باقتك.",
        },
      },
      {
        id: "feature-application-tracking",
        title: {
          en: "Application tracking",
          ar: "متابعة الطلبات",
        },
        description: {
          en: "Maintain a clear record of targeted roles and completed applications.",
          ar: "الاحتفاظ بسجل واضح للوظائف المستهدفة والطلبات المكتملة.",
        },
      },
    ],
  
    process: [
      {
        id: "process-application-profile",
        title: {
          en: "Review your profile",
          ar: "مراجعة ملفك",
        },
        description: {
          en: "Review your CV, experience, skills, preferred roles, industries, and locations.",
          ar: "مراجعة سيرتك الذاتية وخبراتك ومهاراتك والوظائف والقطاعات والمواقع المفضلة.",
        },
      },
      {
        id: "process-application-search",
        title: {
          en: "Find suitable opportunities",
          ar: "البحث عن الفرص المناسبة",
        },
        description: {
          en: "Identify vacancies that reasonably match your profile and objectives.",
          ar: "تحديد الوظائف التي تتوافق بشكل مناسب مع ملفك وأهدافك.",
        },
      },
      {
        id: "process-application-tailor",
        title: {
          en: "Customize the CV",
          ar: "تخصيص السيرة الذاتية",
        },
        description: {
          en: "Tailor your CV for each selected vacancy before submission.",
          ar: "تخصيص سيرتك الذاتية لكل وظيفة مختارة قبل التقديم.",
        },
      },
      {
        id: "process-application-submit",
        title: {
          en: "Submit and record",
          ar: "التقديم والتسجيل",
        },
        description: {
          en: "Submit the agreed number of applications and maintain a record of completed submissions.",
          ar: "تقديم العدد المتفق عليه من الطلبات والاحتفاظ بسجل للطلبات المكتملة.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-application-opportunities",
        title: {
          en: "Selected job opportunities",
          ar: "فرص وظيفية مختارة",
        },
      },
      {
        id: "deliverable-application-cvs",
        title: {
          en: "Job-specific CV versions",
          ar: "نسخ سيرة ذاتية مخصصة للوظائف",
        },
      },
      {
        id: "deliverable-application-submissions",
        title: {
          en: "Completed applications",
          ar: "طلبات توظيف مكتملة",
        },
      },
      {
        id: "deliverable-application-record",
        title: {
          en: "Application record",
          ar: "سجل طلبات التقديم",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 7,
  
    seo: {
      title: {
        en: "Job Application Service in Saudi Arabia: We Apply for You | Wali Gran",
        ar: "خدمة التقديم على الوظائف نيابةً عنك في السعودية | واليجران",
      },
    
      description: {
        en: "We find suitable jobs in Saudi Arabia, tailor your CV to each one, and submit the applications on your behalf with your approval. Packages of 5, 10, or 20 applications.",
        ar: "نبحث عن الوظائف المناسبة في السعودية ونخصص سيرتك لكل وظيفة ونرسل الطلبات نيابةً عنك بعد موافقتك. باقات من 5 أو 10 أو 20 طلباً.",
      },
    
      keywords: {
        en: [
          "job application support Saudi Arabia",
          "job application service Saudi Arabia",
          "job application assistance",
          "CV customization for jobs",
          "job application submission support",
          "graduate job application support",
        ],
    
        ar: [
          "دعم التقديم على الوظائف في السعودية",
          "خدمة التقديم على الوظائف",
          "مساعدة في التقديم على الوظائف",
          "تخصيص السيرة الذاتية للوظيفة",
          "تقديم طلبات التوظيف",
          "دعم التقديم للخريجين",
        ],
      },
    },
  
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-career-roadmap",
    slug: "career-roadmap",
    status: "published",
  
    title: {
      en: "Career Roadmap",
      ar: "خارطة الطريق المهنية",
    },
  
    shortTitle: {
      en: "Career Roadmap",
      ar: "خارطة الطريق المهنية",
    },
  
    summary: {
      en: "A structured 12–24 month development plan covering skills, courses, certifications, projects, internships, portfolio milestones, and job-readiness steps.",
      ar: "خطة تطوير منظمة لمدة 12 إلى 24 شهراً تشمل المهارات والدورات والشهادات والمشاريع والتدريب ومحطات ملف الأعمال والاستعداد للوظيفة.",
    },
  
    description: {
      en: "A career goal becomes more useful when it is translated into a practical sequence of actions. We help you build a personalized roadmap that shows what to learn, what projects to complete, which certifications or courses may be useful, when to seek internships, and how to prepare your CV, LinkedIn, portfolio, and job-search strategy over the coming months.",
      ar: "يصبح الهدف المهني أكثر فائدة عندما يتحول إلى سلسلة واضحة من الخطوات العملية. نساعدك على بناء خارطة طريق شخصية تحدد ما الذي يجب تعلمه والمشاريع التي ينبغي تنفيذها والدورات أو الشهادات المناسبة ومتى تبدأ البحث عن التدريب وكيف تستعد بالسيرة الذاتية ولينكدإن وملف الأعمال واستراتيجية البحث عن الوظائف خلال الأشهر القادمة.",
    },
  
    category: "career-strategy",
  
    categoryLabel: {
      en: "Career Strategy",
      ar: "الاستراتيجية المهنية",
    },
  
    audience: {
      en: [
        "University students who want a clear plan before graduation",
        "Recent graduates who need a structured path into the job market",
        "Professionals preparing for a career transition",
        "People who know their target role but are unsure what to do next",
      ],
      ar: [
        "طلاب الجامعات الذين يريدون خطة واضحة قبل التخرج",
        "الخريجون الجدد الذين يحتاجون إلى مسار منظم لدخول سوق العمل",
        "المهنيون الذين يستعدون للانتقال إلى مسار وظيفي جديد",
        "من يعرفون الوظيفة المستهدفة لكنهم غير متأكدين من الخطوات التالية",
      ],
    },
  
    outcomes: {
      en: [
        "A clear 12–24 month development roadmap",
        "Prioritized skills and learning goals",
        "Recommended project and portfolio milestones",
        "A practical internship and job-readiness timeline",
        "Better alignment between learning activities and career goals",
      ],
      ar: [
        "خارطة تطوير واضحة لمدة 12 إلى 24 شهراً",
        "مهارات وأهداف تعلم مرتبة حسب الأولوية",
        "محطات مقترحة للمشاريع وملف الأعمال",
        "جدول عملي للتدريب والاستعداد للوظائف",
        "توافق أفضل بين التعلم والأهداف المهنية",
      ],
    },
  
    features: [
      {
        id: "feature-roadmap-target",
        title: {
          en: "Target-role alignment",
          ar: "ربط الخطة بالوظيفة المستهدفة",
        },
        description: {
          en: "Build the roadmap around a realistic target role or career direction rather than generic learning.",
          ar: "بناء الخطة حول وظيفة أو اتجاه مهني واقعي بدلاً من التعلم العام غير الموجه.",
        },
      },
      {
        id: "feature-roadmap-skills",
        title: {
          en: "Skills prioritization",
          ar: "ترتيب المهارات حسب الأولوية",
        },
        description: {
          en: "Identify which technical and professional skills should be developed first and which can wait.",
          ar: "تحديد المهارات التقنية والمهنية التي يجب تطويرها أولاً وما يمكن تأجيله.",
        },
      },
      {
        id: "feature-roadmap-projects",
        title: {
          en: "Project and portfolio planning",
          ar: "تخطيط المشاريع وملف الأعمال",
        },
        description: {
          en: "Choose practical projects and portfolio milestones that demonstrate the capabilities employers expect.",
          ar: "اختيار مشاريع عملية ومحطات لملف الأعمال تثبت القدرات التي يبحث عنها أصحاب العمل.",
        },
      },
      {
        id: "feature-roadmap-opportunities",
        title: {
          en: "Internship and job preparation",
          ar: "الاستعداد للتدريب والوظائف",
        },
        description: {
          en: "Plan when to prepare your CV, LinkedIn profile, portfolio, internship search, and job applications.",
          ar: "التخطيط لمواعيد إعداد السيرة الذاتية ولينكدإن وملف الأعمال والبحث عن التدريب والتقديم على الوظائف.",
        },
      },
    ],
  
    process: [
      {
        id: "process-roadmap-assessment",
        title: {
          en: "Assess your current position",
          ar: "تقييم وضعك الحالي",
        },
        description: {
          en: "Review your education, skills, experience, projects, interests, available time, and career objective.",
          ar: "مراجعة التعليم والمهارات والخبرة والمشاريع والاهتمامات والوقت المتاح والهدف المهني.",
        },
      },
      {
        id: "process-roadmap-target",
        title: {
          en: "Define the target",
          ar: "تحديد الهدف",
        },
        description: {
          en: "Clarify the role, industry, or professional direction the roadmap should prepare you for.",
          ar: "تحديد الوظيفة أو القطاع أو الاتجاه المهني الذي يجب أن تجهزك له الخطة.",
        },
      },
      {
        id: "process-roadmap-gaps",
        title: {
          en: "Identify development gaps",
          ar: "تحديد فجوات التطوير",
        },
        description: {
          en: "Compare your current profile with the skills, experience, and evidence expected for the target role.",
          ar: "مقارنة ملفك الحالي بالمهارات والخبرات والأدلة المطلوبة للوظيفة المستهدفة.",
        },
      },
      {
        id: "process-roadmap-plan",
        title: {
          en: "Build the roadmap",
          ar: "بناء خارطة الطريق",
        },
        description: {
          en: "Organize learning, courses, certifications, projects, internships, and job-readiness activities into a realistic timeline.",
          ar: "تنظيم التعلم والدورات والشهادات والمشاريع والتدريب وأنشطة الاستعداد للوظيفة ضمن جدول زمني واقعي.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-roadmap-plan",
        title: {
          en: "12–24 month career roadmap",
          ar: "خارطة طريق مهنية لمدة 12 إلى 24 شهراً",
        },
      },
      {
        id: "deliverable-roadmap-skills",
        title: {
          en: "Prioritized skills plan",
          ar: "خطة مهارات مرتبة حسب الأولوية",
        },
      },
      {
        id: "deliverable-roadmap-learning",
        title: {
          en: "Recommended learning and course direction",
          ar: "اتجاه مقترح للتعلم والدورات",
        },
      },
      {
        id: "deliverable-roadmap-projects",
        title: {
          en: "Project and portfolio milestones",
          ar: "محطات المشاريع وملف الأعمال",
        },
      },
      {
        id: "deliverable-roadmap-readiness",
        title: {
          en: "Internship and job-readiness timeline",
          ar: "جدول الاستعداد للتدريب والوظائف",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 8,
  
    seo: {
      title: {
        en: "Career Roadmap Planning in Saudi Arabia | Wali Gran",
        ar: "تخطيط خارطة الطريق المهنية في السعودية | واليجران",
      },
    
      description: {
        en: "Build a personalized 12–24 month career roadmap covering skills, courses, certifications, projects, portfolio development, internships, and job-readiness milestones.",
        ar: "ابنِ خارطة طريق مهنية شخصية لمدة 12 إلى 24 شهراً تشمل المهارات والدورات والشهادات والمشاريع وملف الأعمال والتدريب ومحطات الاستعداد للوظائف.",
      },
    
      keywords: {
        en: [
          "career roadmap Saudi Arabia",
          "career development plan",
          "career planning for students",
          "career roadmap for graduates",
          "skills roadmap",
          "professional development plan",
        ],
    
        ar: [
          "خارطة الطريق المهنية",
          "خارطة مهنية في السعودية",
          "خطة التطوير المهني",
          "خطة مهنية للطلاب",
          "خطة مهنية للخريجين",
          "خطة تطوير المهارات",
        ],
      },
    },
  
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-08-08T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },

  {
    id: "solution-course-selection-career-alignment",
    slug: "course-selection-career-alignment",
    status: "published",
  
    title: {
      en: "Course Selection & Career Alignment",
      ar: "اختيار الدورات وربطها بالأهداف المهنية",
    },
  
    shortTitle: {
      en: "Course Selection",
      ar: "اختيار الدورات",
    },
  
    summary: {
      en: "One-to-one guidance for current students and recent graduates on choosing courses that support a target career instead of collecting unrelated certificates.",
      ar: "إرشاد فردي للطلاب الحاليين والخريجين الجدد لاختيار الدورات التي تدعم المسار المهني المستهدف بدلاً من جمع شهادات غير مترابطة.",
    },
  
    description: {
      en: "Not every course is worth your time. We help you evaluate your target role, current skills, available time, budget, and learning priorities so you can choose courses, certifications, and learning resources that move you closer to your career goal.",
      ar: "ليست كل دورة تستحق وقتك. نساعدك على تقييم الوظيفة المستهدفة ومهاراتك الحالية والوقت والميزانية وأولويات التعلم حتى تختار الدورات والشهادات والموارد التي تقربك من هدفك المهني.",
    },
  
    category: "career-strategy",
  
    categoryLabel: {
      en: "Career Strategy",
      ar: "الاستراتيجية المهنية",
    },
  
    audience: {
      en: [
        "University students planning their learning path",
        "Recent graduates deciding which skills to learn next",
        "Students and recent graduates overwhelmed by too many courses and certifications",
      ],
      ar: [
        "طلاب الجامعات الذين يخططون لمسارهم التعليمي",
        "الخريجون الجدد الذين يقررون المهارات التي يجب تعلمها بعد ذلك",
        "الطلاب والخريجون الجدد الحائرون بسبب كثرة الدورات والشهادات",
      ],
    },
  
    outcomes: {
      en: [
        "Clear learning priorities",
        "Recommended courses and certifications",
        "Reduced time and money spent on irrelevant learning",
        "Better alignment between learning and target roles",
        "A practical learning sequence",
      ],
      ar: [
        "أولويات تعلم واضحة",
        "دورات وشهادات مقترحة",
        "تقليل الوقت والمال المهدر على تعلم غير مرتبط",
        "توافق أفضل بين التعلم والوظائف المستهدفة",
        "تسلسل تعلم عملي",
      ],
    },
  
    features: [
      {
        id: "feature-course-target",
        title: {
          en: "Career-goal alignment",
          ar: "ربط التعلم بالهدف المهني",
        },
        description: {
          en: "Select learning options based on the requirements of your target role rather than popularity alone.",
          ar: "اختيار خيارات التعلم بناءً على متطلبات الوظيفة المستهدفة وليس على الشهرة فقط.",
        },
      },
      {
        id: "feature-course-gap",
        title: {
          en: "Skills-gap review",
          ar: "مراجعة فجوات المهارات",
        },
        description: {
          en: "Identify which skills you already have and which areas actually require further learning.",
          ar: "تحديد المهارات التي تمتلكها بالفعل والجوانب التي تحتاج فعلاً إلى تطوير.",
        },
      },
      {
        id: "feature-course-priority",
        title: {
          en: "Learning prioritization",
          ar: "ترتيب التعلم حسب الأولوية",
        },
        description: {
          en: "Organize courses and certifications into a practical order based on value, difficulty, time, and career relevance.",
          ar: "تنظيم الدورات والشهادات في ترتيب عملي بناءً على القيمة والصعوبة والوقت والارتباط المهني.",
        },
      },
    ],
  
    process: [
      {
        id: "process-course-profile",
        title: {
          en: "Review your current profile",
          ar: "مراجعة ملفك الحالي",
        },
        description: {
          en: "Review your education, skills, experience, current learning, and career objective.",
          ar: "مراجعة التعليم والمهارات والخبرة والتعلم الحالي والهدف المهني.",
        },
      },
      {
        id: "process-course-gap",
        title: {
          en: "Identify relevant gaps",
          ar: "تحديد الفجوات المهمة",
        },
        description: {
          en: "Compare your current skills with the requirements of your target role.",
          ar: "مقارنة مهاراتك الحالية بمتطلبات الوظيفة المستهدفة.",
        },
      },
      {
        id: "process-course-options",
        title: {
          en: "Evaluate learning options",
          ar: "تقييم خيارات التعلم",
        },
        description: {
          en: "Compare courses, certifications, and other learning resources for relevance and value.",
          ar: "مقارنة الدورات والشهادات وموارد التعلم الأخرى من حيث الارتباط والقيمة.",
        },
      },
      {
        id: "process-course-plan",
        title: {
          en: "Build the learning plan",
          ar: "بناء خطة التعلم",
        },
        description: {
          en: "Create a practical order for completing the recommended learning activities.",
          ar: "إنشاء ترتيب عملي لإنجاز أنشطة التعلم المقترحة.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-course-list",
        title: {
          en: "Recommended course list",
          ar: "قائمة الدورات المقترحة",
        },
      },
      {
        id: "deliverable-course-priorities",
        title: {
          en: "Prioritized learning sequence",
          ar: "تسلسل تعلم مرتب حسب الأولوية",
        },
      },
      {
        id: "deliverable-course-certifications",
        title: {
          en: "Certification recommendations",
          ar: "توصيات بالشهادات المهنية",
        },
      },
      {
        id: "deliverable-course-plan",
        title: {
          en: "Career-aligned learning plan",
          ar: "خطة تعلم مرتبطة بالمسار المهني",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 9,
  
    seo: {
      title: {
        en: "Course & Certification Selection for Career Goals | Wali Gran",
        ar: "اختيار الدورات والشهادات للمسار المهني | واليجران",
      },
    
      description: {
        en: "Choose courses, certifications, and learning resources based on your target career, skills gaps, priorities, available time, and professional development goals.",
        ar: "اختر الدورات والشهادات وموارد التعلم بناءً على مسارك المهني المستهدف وفجوات المهارات والأولويات والوقت المتاح وأهداف التطوير.",
      },
    
      keywords: {
        en: [
          "course selection for career",
          "career aligned courses",
          "certification guidance",
          "which certification should I take",
          "career learning plan",
          "skills development courses",
        ],
    
        ar: [
          "اختيار الدورات للمسار المهني",
          "اختيار الشهادات المهنية",
          "ما هي الشهادة المناسبة",
          "دورات للمسار المهني",
          "خطة التعلم المهني",
          "دورات تطوير المهارات",
        ],
      },
    },
  
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  
  {
    id: "solution-cover-letter-writing",
    slug: "cover-letter-writing",
    status: "published",
  
    title: {
      en: "Professional Cover Letter Writing",
      ar: "كتابة خطاب تغطية احترافي",
    },
  
    shortTitle: {
      en: "Cover Letter Writing",
      ar: "كتابة خطاب التغطية",
    },
  
    summary: {
      en: "A professionally written cover letter tailored to a specific job, internship, or opportunity.",
      ar: "خطاب تغطية احترافي ومخصص لوظيفة أو تدريب أو فرصة محددة.",
    },
  
    description: {
      en: "A strong cover letter should connect your background directly to the opportunity. We review the vacancy, your CV, relevant strengths, and career context, then write a focused cover letter that explains why you are a suitable candidate without repeating your CV.",
      ar: "يجب أن يربط خطاب التغطية القوي خلفيتك مباشرة بالفرصة. نراجع إعلان الوظيفة وسيرتك الذاتية ونقاط القوة والسياق المهني ثم نكتب خطاباً مركزاً يوضح سبب ملاءمتك دون تكرار السيرة الذاتية.",
    },
  
    category: "professional-branding",
  
    categoryLabel: {
      en: "Professional Branding",
      ar: "الهوية المهنية",
    },
  
    audience: {
      en: [
        "Job seekers applying to competitive roles",
        "Students applying for internships",
        "Recent graduates entering the job market",
        "Professionals applying for targeted opportunities",
      ],
      ar: [
        "الباحثون عن عمل المتقدمون لوظائف تنافسية",
        "الطلاب المتقدمون لفرص تدريب",
        "الخريجون الجدد الذين يدخلون سوق العمل",
        "المهنيون المتقدمون لفرص محددة",
      ],
    },
  
    outcomes: {
      en: [
        "A role-specific professional cover letter",
        "Clear connection between your experience and the vacancy",
        "Stronger presentation of relevant strengths",
        "A more complete application package",
      ],
      ar: [
        "خطاب تغطية احترافي مخصص للوظيفة",
        "ربط واضح بين خبرتك ومتطلبات الوظيفة",
        "عرض أقوى لنقاط القوة المرتبطة بالفرصة",
        "طلب توظيف أكثر اكتمالاً",
      ],
    },
  
    features: [
      {
        id: "feature-cover-vacancy",
        title: {
          en: "Vacancy analysis",
          ar: "تحليل إعلان الوظيفة",
        },
        description: {
          en: "Review the role, responsibilities, requirements, and employer context before writing.",
          ar: "مراجعة الوظيفة والمسؤوليات والمتطلبات وسياق جهة العمل قبل الكتابة.",
        },
      },
      {
        id: "feature-cover-positioning",
        title: {
          en: "Candidate positioning",
          ar: "تقديم المرشح",
        },
        description: {
          en: "Identify the strongest evidence from your background that should be emphasized.",
          ar: "تحديد أقوى الأدلة من خلفيتك التي يجب إبرازها.",
        },
      },
      {
        id: "feature-cover-writing",
        title: {
          en: "Professional writing",
          ar: "كتابة احترافية",
        },
        description: {
          en: "Write a clear, concise, and professional letter tailored to the opportunity.",
          ar: "كتابة خطاب واضح ومختصر واحترافي ومخصص للفرصة.",
        },
      },
    ],
  
    process: [
      {
        id: "process-cover-review",
        title: {
          en: "Review the opportunity",
          ar: "مراجعة الفرصة",
        },
        description: {
          en: "Review the job description, employer, and application requirements.",
          ar: "مراجعة وصف الوظيفة وجهة العمل ومتطلبات التقديم.",
        },
      },
      {
        id: "process-cover-profile",
        title: {
          en: "Review your profile",
          ar: "مراجعة ملفك",
        },
        description: {
          en: "Review your CV, relevant experience, projects, achievements, and strengths.",
          ar: "مراجعة سيرتك الذاتية والخبرات والمشاريع والإنجازات ونقاط القوة المرتبطة.",
        },
      },
      {
        id: "process-cover-draft",
        title: {
          en: "Write the letter",
          ar: "كتابة الخطاب",
        },
        description: {
          en: "Develop a tailored letter focused on fit, motivation, and relevant value.",
          ar: "إعداد خطاب مخصص يركز على الملاءمة والدافع والقيمة التي يمكنك تقديمها.",
        },
      },
      {
        id: "process-cover-final",
        title: {
          en: "Final review",
          ar: "المراجعة النهائية",
        },
        description: {
          en: "Check clarity, tone, relevance, grammar, and consistency with your application.",
          ar: "مراجعة الوضوح والنبرة والارتباط والقواعد والاتساق مع بقية طلب التقديم.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-cover-letter",
        title: {
          en: "Professional tailored cover letter",
          ar: "خطاب تغطية احترافي ومخصص",
        },
      },
      {
        id: "deliverable-cover-editable",
        title: {
          en: "Editable final version",
          ar: "نسخة نهائية قابلة للتعديل",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
      "industry-finance",
      "industry-energy",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 10,
  
    seo: {
      title: {
        en: "Professional Cover Letter Writing Service | Wali Gran",
        ar: "خدمة كتابة خطاب تغطية احترافي | واليجران",
      },
    
      description: {
        en: "Get a professionally written cover letter tailored to a specific job, internship, or career opportunity and aligned with your CV, strengths, and target role.",
        ar: "احصل على خطاب تغطية احترافي مخصص لوظيفة أو تدريب أو فرصة مهنية ومتوافق مع سيرتك الذاتية ونقاط قوتك والوظيفة المستهدفة.",
      },
    
      keywords: {
        en: [
          "cover letter writing service",
          "professional cover letter",
          "job cover letter",
          "internship cover letter",
          "custom cover letter",
          "cover letter Saudi Arabia",
        ],
    
        ar: [
          "خدمة كتابة خطاب التغطية",
          "كتابة خطاب تقديم وظيفي",
          "خطاب تغطية احترافي",
          "خطاب تقديم لوظيفة",
          "خطاب تقديم للتدريب",
          "خطاب تغطية في السعودية",
        ],
      },
    },
  
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-08-08T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  
  {
    id: "solution-portfolio-github-review",
    slug: "portfolio-github-review",
    status: "published",
  
    title: {
      en: "GitHub & Developer Portfolio Review",
      ar: "مراجعة GitHub وملف الأعمال التقني",
    },
  
    shortTitle: {
      en: "Portfolio Review",
      ar: "مراجعة ملف الأعمال",
    },
  
    summary: {
      en: "Review and improve how your projects, GitHub repositories, documentation, and technical portfolio are presented to employers.",
      ar: "مراجعة وتحسين طريقة عرض مشاريعك ومستودعات GitHub والتوثيق وملف أعمالك التقني لأصحاب العمل.",
    },
  
    description: {
      en: "A portfolio is only useful if employers can quickly understand what you built, what you contributed, and what skills the work demonstrates. We review your GitHub profile, repositories, project selection, README files, documentation, presentation, and portfolio structure, then provide practical recommendations for improvement.",
      ar: "يكون ملف الأعمال مفيداً عندما يستطيع صاحب العمل فهم ما أنجزته وما كان دورك وما المهارات التي تثبتها مشاريعك. نراجع حساب GitHub والمستودعات واختيار المشاريع وملفات README والتوثيق وطريقة العرض وبنية ملف الأعمال ثم نقدم توصيات عملية للتحسين.",
    },
  
    category: "professional-branding",
  
    categoryLabel: {
      en: "Professional Branding",
      ar: "الهوية المهنية",
    },
  
    audience: {
      en: [
        "Computer science and software students",
        "Recent graduates building a technical portfolio",
        "Developers preparing for job applications",
        "Candidates with projects that are not presented clearly",
      ],
      ar: [
        "طلاب علوم الحاسب والبرمجيات",
        "الخريجون الجدد الذين يبنون ملف أعمال تقني",
        "المطورون الذين يستعدون للتقديم على الوظائف",
        "المرشحون الذين لديهم مشاريع لا يتم عرضها بوضوح",
      ],
    },
  
    outcomes: {
      en: [
        "A clearer and more professional GitHub profile",
        "Better project selection and presentation",
        "Improved README and project documentation",
        "Stronger evidence of technical skills",
        "Clear recommendations for portfolio improvement",
      ],
      ar: [
        "حساب GitHub أوضح وأكثر احترافية",
        "اختيار وعرض أفضل للمشاريع",
        "تحسين ملفات README وتوثيق المشاريع",
        "إثبات أقوى للمهارات التقنية",
        "توصيات واضحة لتحسين ملف الأعمال",
      ],
    },
  
    features: [
      {
        id: "feature-portfolio-profile",
        title: {
          en: "GitHub profile review",
          ar: "مراجعة حساب GitHub",
        },
        description: {
          en: "Review profile structure, pinned repositories, activity presentation, and overall professional impression.",
          ar: "مراجعة بنية الحساب والمستودعات المثبتة وطريقة عرض النشاط والانطباع المهني العام.",
        },
      },
      {
        id: "feature-portfolio-projects",
        title: {
          en: "Project selection review",
          ar: "مراجعة اختيار المشاريع",
        },
        description: {
          en: "Identify which projects should be emphasized, improved, archived, or replaced.",
          ar: "تحديد المشاريع التي يجب إبرازها أو تحسينها أو أرشفتها أو استبدالها.",
        },
      },
      {
        id: "feature-portfolio-readme",
        title: {
          en: "README and documentation review",
          ar: "مراجعة README والتوثيق",
        },
        description: {
          en: "Improve how each project explains its purpose, features, technologies, setup, screenshots, and outcomes.",
          ar: "تحسين طريقة شرح هدف المشروع وخصائصه وتقنياته وطريقة تشغيله والصور والنتائج.",
        },
      },
      {
        id: "feature-portfolio-positioning",
        title: {
          en: "Employer-focused positioning",
          ar: "عرض موجه لأصحاب العمل",
        },
        description: {
          en: "Make it easier for recruiters and technical reviewers to understand what your work demonstrates.",
          ar: "تسهيل فهم مسؤولي التوظيف والمراجعين التقنيين لما تثبته أعمالك من مهارات.",
        },
      },
    ],
  
    process: [
      {
        id: "process-portfolio-target",
        title: {
          en: "Understand your target",
          ar: "فهم هدفك المهني",
        },
        description: {
          en: "Clarify the roles and skills your portfolio should support.",
          ar: "تحديد الوظائف والمهارات التي يجب أن يدعمها ملف أعمالك.",
        },
      },
      {
        id: "process-portfolio-review",
        title: {
          en: "Review GitHub and projects",
          ar: "مراجعة GitHub والمشاريع",
        },
        description: {
          en: "Evaluate your profile, repositories, project quality, documentation, and presentation.",
          ar: "تقييم الحساب والمستودعات وجودة المشاريع والتوثيق وطريقة العرض.",
        },
      },
      {
        id: "process-portfolio-gaps",
        title: {
          en: "Identify weaknesses",
          ar: "تحديد نقاط الضعف",
        },
        description: {
          en: "Identify missing documentation, weak project descriptions, unclear contributions, and portfolio gaps.",
          ar: "تحديد نقص التوثيق وضعف وصف المشاريع وعدم وضوح المساهمات والفجوات في ملف الأعمال.",
        },
      },
      {
        id: "process-portfolio-plan",
        title: {
          en: "Build an improvement plan",
          ar: "بناء خطة للتحسين",
        },
        description: {
          en: "Prioritize the changes that will create the strongest professional improvement.",
          ar: "ترتيب التغييرات التي ستحدث أقوى تحسن مهني حسب الأولوية.",
        },
      },
    ],
  
    deliverables: [
      {
        id: "deliverable-portfolio-review",
        title: {
          en: "GitHub and portfolio assessment",
          ar: "تقييم GitHub وملف الأعمال",
        },
      },
      {
        id: "deliverable-portfolio-projects",
        title: {
          en: "Project-specific recommendations",
          ar: "توصيات خاصة بكل مشروع",
        },
      },
      {
        id: "deliverable-portfolio-readme",
        title: {
          en: "README and documentation recommendations",
          ar: "توصيات لتحسين README والتوثيق",
        },
      },
      {
        id: "deliverable-portfolio-plan",
        title: {
          en: "Prioritized improvement plan",
          ar: "خطة تحسين مرتبة حسب الأولوية",
        },
      },
    ],
  
    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],
  
    industryIds: [
      "industry-technology",
    ],
  
    resourceIds: [],
  
    featured: false,
    displayOrder: 11,
  
    seo: {
      title: {
        en: "GitHub & Developer Portfolio Review | Wali Gran",
        ar: "مراجعة GitHub وملف الأعمال التقني | واليجران",
      },
    
      description: {
        en: "Get a professional review of your GitHub profile, repositories, projects, README files, documentation, and developer portfolio with prioritized improvement recommendations.",
        ar: "احصل على مراجعة احترافية لحساب GitHub والمستودعات والمشاريع وملفات README والتوثيق وملف الأعمال التقني مع توصيات مرتبة للتحسين.",
      },
    
      keywords: {
        en: [
          "GitHub portfolio review",
          "GitHub profile review",
          "developer portfolio review",
          "software developer portfolio",
          "technical portfolio review",
          "GitHub profile improvement",
          "student developer portfolio",
        ],
    
        ar: [
          "مراجعة GitHub",
          "مراجعة ملف الأعمال التقني",
          "ملف أعمال للمبرمجين",
          "تحسين حساب GitHub",
          "ملف أعمال مطور برمجيات",
          "مراجعة المشاريع البرمجية",
        ],
      },
    },
  
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-08-08T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },

] as const;
