import type { CareerTool } from "@/types/career-tool";

export const careerTools: readonly CareerTool[] = [
  {
    id: "tool-career-advisor",
    slug: "career-advisor",
    status: "published",

    name: {
      en: "Career Advisor",
      ar: "المستشار المهني",
    },

    shortName: {
      en: "Career Advisor",
      ar: "المستشار المهني",
    },

    summary: {
      en: "Answer structured questions about your interests, strengths, education, and goals to receive practical career-direction guidance.",
      ar: "أجب عن أسئلة منظمة حول اهتماماتك ونقاط قوتك وتعليمك وأهدافك للحصول على إرشاد عملي لاتجاهك المهني.",
    },

    description: {
      en: "The Career Advisor helps users organize personal information that affects career decisions. It reviews interests, strengths, qualifications, preferred work environments, professional priorities, and development needs before presenting possible directions and practical next steps.",
      ar: "يساعد المستشار المهني المستخدم على تنظيم المعلومات الشخصية المؤثرة في القرارات المهنية. ويراجع الاهتمامات ونقاط القوة والمؤهلات وبيئات العمل المفضلة والأولويات المهنية واحتياجات التطوير قبل تقديم اتجاهات محتملة وخطوات عملية تالية.",
    },

    category: "career-discovery",

    categoryLabel: {
      en: "Career Discovery",
      ar: "اكتشاف المسار المهني",
    },

    interaction: "questionnaire",

    interactionLabel: {
      en: "Guided Questionnaire",
      ar: "استبيان إرشادي",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "career-advisor-education",
        label: {
          en: "Education and qualifications",
          ar: "التعليم والمؤهلات",
        },
        description: {
          en: "Your academic background, training, certificates, and relevant areas of study.",
          ar: "خلفيتك الأكاديمية والتدريب والشهادات ومجالات الدراسة ذات الصلة.",
        },
        required: true,
      },
      {
        id: "career-advisor-interests",
        label: {
          en: "Professional interests",
          ar: "الاهتمامات المهنية",
        },
        description: {
          en: "The subjects, activities, industries, and responsibilities that interest you.",
          ar: "الموضوعات والأنشطة والقطاعات والمسؤوليات التي تهمك.",
        },
        required: true,
      },
      {
        id: "career-advisor-strengths",
        label: {
          en: "Strengths and skills",
          ar: "نقاط القوة والمهارات",
        },
        description: {
          en: "Your current technical, analytical, communication, business, and personal strengths.",
          ar: "نقاط قوتك الحالية التقنية والتحليلية والتواصلية والتجارية والشخصية.",
        },
        required: true,
      },
      {
        id: "career-advisor-goals",
        label: {
          en: "Career goals",
          ar: "الأهداف المهنية",
        },
        description: {
          en: "Your preferred direction, timeline, priorities, and desired professional outcomes.",
          ar: "اتجاهك المفضل والإطار الزمني والأولويات والنتائج المهنية المستهدفة.",
        },
        required: true,
      },
    ],

    outputs: [
      {
        id: "career-advisor-directions",
        title: {
          en: "Suggested career directions",
          ar: "اتجاهات مهنية مقترحة",
        },
        description: {
          en: "Possible career areas aligned with the information provided.",
          ar: "مجالات مهنية محتملة تتوافق مع المعلومات المقدمة.",
        },
      },
      {
        id: "career-advisor-strengths-output",
        title: {
          en: "Strengths summary",
          ar: "ملخص نقاط القوة",
        },
        description: {
          en: "A structured summary of capabilities that may support your career development.",
          ar: "ملخص منظم للقدرات التي قد تدعم تطورك المهني.",
        },
      },
      {
        id: "career-advisor-actions",
        title: {
          en: "Recommended next steps",
          ar: "الخطوات التالية المقترحة",
        },
        description: {
          en: "Practical actions related to skills, experience, research, and professional preparation.",
          ar: "إجراءات عملية مرتبطة بالمهارات والخبرة والبحث والاستعداد المهني.",
        },
      },
    ],

    steps: [
      {
        id: "career-advisor-step-profile",
        title: {
          en: "Describe your background",
          ar: "صف خلفيتك",
        },
        description: {
          en: "Provide information about education, experience, skills, and professional interests.",
          ar: "قدم معلومات حول التعليم والخبرة والمهارات والاهتمامات المهنية.",
        },
      },
      {
        id: "career-advisor-step-priorities",
        title: {
          en: "Set your priorities",
          ar: "حدد أولوياتك",
        },
        description: {
          en: "Explain what matters to you in a career, such as growth, stability, specialization, income, or work environment.",
          ar: "وضح ما يهمك في المسار المهني مثل التطور والاستقرار والتخصص والدخل وبيئة العمل.",
        },
      },
      {
        id: "career-advisor-step-results",
        title: {
          en: "Review your guidance",
          ar: "راجع الإرشاد",
        },
        description: {
          en: "Compare suggested directions, strengths, development needs, and next actions.",
          ar: "قارن الاتجاهات المقترحة ونقاط القوة واحتياجات التطوير والخطوات التالية.",
        },
      },
    ],

    benefits: {
      en: [
        "Organizes career-related information",
        "Identifies possible professional directions",
        "Highlights strengths and development needs",
        "Provides practical next actions",
      ],
      ar: [
        "ينظم المعلومات المرتبطة بالمسار المهني",
        "يحدد اتجاهات مهنية محتملة",
        "يوضح نقاط القوة واحتياجات التطوير",
        "يقدم خطوات عملية تالية",
      ],
    },

    suitableFor: {
      en: [
        "Students choosing a field",
        "Graduates entering the job market",
        "Professionals considering a career change",
        "Users uncertain about their next step",
      ],
      ar: [
        "الطلاب الذين يختارون تخصصاً أو مجالاً",
        "الخريجون الداخلون إلى سوق العمل",
        "المهنيون الذين يفكرون في تغيير المسار",
        "المستخدمون غير المتأكدين من خطوتهم التالية",
      ],
    },

    privacyNotes: {
      en: [
        "Avoid entering passwords, identification numbers, or confidential employer information",
        "Review generated guidance before using it in important decisions",
      ],
      ar: [
        "تجنب إدخال كلمات المرور أو أرقام الهوية أو معلومات جهة العمل السرية",
        "راجع الإرشاد الناتج قبل استخدامه في القرارات المهمة",
      ],
    },

    limitations: {
      en: [
        "Results depend on the accuracy and completeness of the information provided",
        "The tool does not replace professional counseling or employer-specific advice",
      ],
      ar: [
        "تعتمد النتائج على دقة واكتمال المعلومات المقدمة",
        "لا تحل الأداة محل الاستشارة المهنية أو النصيحة الخاصة بجهة عمل محددة",
      ],
    },

    estimatedMinutes: 12,
    requiresAccount: false,
    acceptsFileUpload: false,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [
      "industry-technology",
      "industry-energy",
      "industry-finance",
    ],

    solutionIds: [
      "solution-career-consultation",
    ],

    resourceIds: [
      "resource-resume-guide",
      "resource-interview-guide",
      "resource-linkedin-guide",
    ],

    relatedToolIds: [
      "tool-career-match",
      "tool-skills-gap",
    ],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "Career Advisor Tool | Wali Gran",
        ar: "أداة المستشار المهني | واليجران",
      },
      description: {
        en: "Use a structured career questionnaire to explore professional directions, strengths, development needs, and practical next steps.",
        ar: "استخدم استبياناً مهنياً منظماً لاستكشاف الاتجاهات المهنية ونقاط القوة واحتياجات التطوير والخطوات العملية التالية.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-career-match",
    slug: "career-match",
    status: "published",

    name: {
      en: "Career Match",
      ar: "مطابقة المسار المهني",
    },

    shortName: {
      en: "Career Match",
      ar: "مطابقة المسار",
    },

    summary: {
      en: "Compare your interests, strengths, qualifications, and work preferences with possible career paths.",
      ar: "قارن اهتماماتك ونقاط قوتك ومؤهلاتك وتفضيلات العمل مع مسارات مهنية محتملة.",
    },

    description: {
      en: "Career Match evaluates several dimensions of your profile and compares them with structured career-path characteristics. It is designed to support exploration rather than declare that one career is automatically correct for every user.",
      ar: "تقيّم أداة مطابقة المسار عدة جوانب من ملفك وتقارنها بخصائص منظمة للمسارات المهنية. وهي مصممة لدعم الاستكشاف وليس لإعلان أن مساراً واحداً مناسب تلقائياً لكل مستخدم.",
    },

    category: "career-discovery",

    categoryLabel: {
      en: "Career Discovery",
      ar: "اكتشاف المسار المهني",
    },

    interaction: "assessment",

    interactionLabel: {
      en: "Career Assessment",
      ar: "تقييم مهني",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "career-match-interests",
        label: {
          en: "Interests",
          ar: "الاهتمامات",
        },
        description: {
          en: "Activities, subjects, and responsibilities you prefer.",
          ar: "الأنشطة والموضوعات والمسؤوليات التي تفضلها.",
        },
        required: true,
      },
      {
        id: "career-match-skills",
        label: {
          en: "Current skills",
          ar: "المهارات الحالية",
        },
        description: {
          en: "Technical, analytical, business, and communication capabilities.",
          ar: "القدرات التقنية والتحليلية والتجارية والتواصلية.",
        },
        required: true,
      },
      {
        id: "career-match-environment",
        label: {
          en: "Preferred work environment",
          ar: "بيئة العمل المفضلة",
        },
        description: {
          en: "Your preferences regarding teamwork, independence, structure, creativity, and work setting.",
          ar: "تفضيلاتك المتعلقة بالعمل الجماعي والاستقلالية والتنظيم والإبداع وبيئة العمل.",
        },
        required: true,
      },
    ],

    outputs: [
      {
        id: "career-match-ranking",
        title: {
          en: "Career-path matches",
          ar: "المسارات المهنية المتوافقة",
        },
        description: {
          en: "A ranked comparison of possible career directions.",
          ar: "مقارنة مرتبة للاتجاهات المهنية المحتملة.",
        },
      },
      {
        id: "career-match-reasons",
        title: {
          en: "Match explanation",
          ar: "تفسير المطابقة",
        },
        description: {
          en: "Reasons each career path may or may not align with your profile.",
          ar: "أسباب توافق أو عدم توافق كل مسار مع ملفك.",
        },
      },
      {
        id: "career-match-exploration",
        title: {
          en: "Exploration recommendations",
          ar: "توصيات الاستكشاف",
        },
        description: {
          en: "Suggested research, projects, courses, or experiences to validate your interest.",
          ar: "بحوث أو مشاريع أو دورات أو تجارب مقترحة للتحقق من اهتمامك.",
        },
      },
    ],

    steps: [
      {
        id: "career-match-step-preferences",
        title: {
          en: "Complete the assessment",
          ar: "أكمل التقييم",
        },
        description: {
          en: "Answer questions about interests, strengths, and preferred work conditions.",
          ar: "أجب عن أسئلة حول الاهتمامات ونقاط القوة وظروف العمل المفضلة.",
        },
      },
      {
        id: "career-match-step-compare",
        title: {
          en: "Compare possible matches",
          ar: "قارن المسارات المحتملة",
        },
        description: {
          en: "Review how your profile aligns with several career paths.",
          ar: "راجع مدى توافق ملفك مع عدة مسارات مهنية.",
        },
      },
      {
        id: "career-match-step-validate",
        title: {
          en: "Validate the result",
          ar: "تحقق من النتيجة",
        },
        description: {
          en: "Use research, projects, courses, and conversations to test the suggested directions.",
          ar: "استخدم البحث والمشاريع والدورات والمحادثات لاختبار الاتجاهات المقترحة.",
        },
      },
    ],

    benefits: {
      en: [
        "Compares multiple career paths",
        "Explains the reasons behind each match",
        "Supports informed exploration",
        "Identifies areas requiring further validation",
      ],
      ar: [
        "يقارن عدة مسارات مهنية",
        "يفسر أسباب كل مطابقة",
        "يدعم الاستكشاف المدروس",
        "يحدد الجوانب التي تحتاج إلى تحقق إضافي",
      ],
    },

    suitableFor: {
      en: [
        "Students comparing majors",
        "Graduates considering different occupations",
        "Professionals exploring alternative careers",
      ],
      ar: [
        "الطلاب الذين يقارنون بين التخصصات",
        "الخريجون الذين يفكرون في وظائف مختلفة",
        "المهنيون الذين يستكشفون مسارات بديلة",
      ],
    },

    privacyNotes: {
      en: [
        "Do not submit confidential personal or employer information",
        "Assessment responses are intended for career exploration",
      ],
      ar: [
        "لا تقدم معلومات شخصية أو مؤسسية سرية",
        "إجابات التقييم مخصصة لاستكشاف المسار المهني",
      ],
    },

    limitations: {
      en: [
        "Career fit cannot be determined by a questionnaire alone",
        "Users should validate results through practical exploration",
      ],
      ar: [
        "لا يمكن تحديد الملاءمة المهنية من خلال استبيان وحده",
        "ينبغي التحقق من النتائج من خلال الاستكشاف العملي",
      ],
    },

    estimatedMinutes: 10,
    requiresAccount: false,
    acceptsFileUpload: false,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [
      "industry-technology",
      "industry-energy",
      "industry-finance",
    ],

    solutionIds: [
      "solution-career-consultation",
    ],

    resourceIds: [],

    relatedToolIds: [
      "tool-career-advisor",
      "tool-skills-gap",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "Career Match Assessment | Wali Gran",
        ar: "تقييم مطابقة المسار المهني | واليجران",
      },
      description: {
        en: "Compare your interests, strengths, qualifications, and work preferences with possible career paths.",
        ar: "قارن اهتماماتك ونقاط قوتك ومؤهلاتك وتفضيلات العمل مع مسارات مهنية محتملة.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-cv-analyzer",
    slug: "cv-analyzer",
    status: "published",

    name: {
      en: "CV Analyzer",
      ar: "محلل السيرة الذاتية",
    },

    shortName: {
      en: "CV Analyzer",
      ar: "محلل السيرة",
    },

    summary: {
      en: "Review the structure, clarity, relevance, achievements, and professional presentation of your CV.",
      ar: "راجع هيكل سيرتك الذاتية ووضوحها وملاءمتها وإنجازاتها وطريقة عرضها المهنية.",
    },

    description: {
      en: "The CV Analyzer reviews uploaded or pasted CV content against general professional-writing principles. It identifies strengths, unclear sections, missing evidence, formatting concerns, and areas that may require tailoring for a target role.",
      ar: "يراجع محلل السيرة الذاتية المحتوى المرفوع أو الملصق وفق مبادئ عامة للكتابة المهنية. ويحدد نقاط القوة والأقسام غير الواضحة والأدلة المفقودة ومشكلات التنسيق والجوانب التي قد تحتاج إلى تخصيص لوظيفة مستهدفة.",
    },

    category: "cv-support",

    categoryLabel: {
      en: "CV Support",
      ar: "دعم السيرة الذاتية",
    },

    interaction: "document-analysis",

    interactionLabel: {
      en: "Document Analysis",
      ar: "تحليل مستند",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "cv-analyzer-document",
        label: {
          en: "CV content",
          ar: "محتوى السيرة الذاتية",
        },
        description: {
          en: "Upload a supported file or paste the text of your CV.",
          ar: "ارفع ملفاً مدعوماً أو الصق نص سيرتك الذاتية.",
        },
        required: true,
      },
      {
        id: "cv-analyzer-target",
        label: {
          en: "Target role",
          ar: "الوظيفة المستهدفة",
        },
        description: {
          en: "Optional role or job description used to assess relevance.",
          ar: "وظيفة أو وصف وظيفي اختياري لتقييم الملاءمة.",
        },
        required: false,
      },
    ],

    outputs: [
      {
        id: "cv-analyzer-score",
        title: {
          en: "CV review summary",
          ar: "ملخص مراجعة السيرة الذاتية",
        },
        description: {
          en: "A structured review of clarity, relevance, evidence, and organization.",
          ar: "مراجعة منظمة للوضوح والملاءمة والأدلة والتنظيم.",
        },
      },
      {
        id: "cv-analyzer-issues",
        title: {
          en: "Improvement areas",
          ar: "جوانب التحسين",
        },
        description: {
          en: "Sections and statements that may require rewriting, evidence, or better prioritization.",
          ar: "الأقسام والعبارات التي قد تحتاج إلى إعادة كتابة أو أدلة أو ترتيب أفضل.",
        },
      },
      {
        id: "cv-analyzer-actions",
        title: {
          en: "Recommended revisions",
          ar: "التعديلات المقترحة",
        },
        description: {
          en: "Practical recommendations for improving the document.",
          ar: "توصيات عملية لتحسين المستند.",
        },
      },
    ],

    steps: [
      {
        id: "cv-analyzer-step-upload",
        title: {
          en: "Provide your CV",
          ar: "قدم سيرتك الذاتية",
        },
        description: {
          en: "Upload the document or paste its text.",
          ar: "ارفع المستند أو الصق نصه.",
        },
      },
      {
        id: "cv-analyzer-step-target",
        title: {
          en: "Add a target role",
          ar: "أضف الوظيفة المستهدفة",
        },
        description: {
          en: "Include a role or job description for a more relevant review.",
          ar: "أضف وظيفة أو وصفاً وظيفياً للحصول على مراجعة أكثر ارتباطاً.",
        },
      },
      {
        id: "cv-analyzer-step-review",
        title: {
          en: "Review the analysis",
          ar: "راجع التحليل",
        },
        description: {
          en: "Use the findings to revise and verify your CV.",
          ar: "استخدم النتائج لتعديل سيرتك الذاتية والتحقق منها.",
        },
      },
    ],

    benefits: {
      en: [
        "Reviews CV structure and clarity",
        "Highlights weak or unsupported statements",
        "Identifies relevance gaps",
        "Provides revision priorities",
      ],
      ar: [
        "يراجع هيكل السيرة الذاتية ووضوحها",
        "يوضح العبارات الضعيفة أو غير المدعومة",
        "يحدد فجوات الملاءمة",
        "يقدم أولويات للتعديل",
      ],
    },

    suitableFor: {
      en: [
        "Students preparing their first CV",
        "Graduates applying for jobs",
        "Professionals updating their CV",
        "Career changers tailoring their experience",
      ],
      ar: [
        "الطلاب الذين يعدون أول سيرة ذاتية",
        "الخريجون المتقدمون للوظائف",
        "المهنيون الذين يحدثون سيرهم الذاتية",
        "من يغيرون مسارهم ويخصصون خبراتهم",
      ],
    },

    privacyNotes: {
      en: [
        "Remove identification numbers, passwords, and unnecessary confidential information",
        "Only upload documents you are authorized to use",
      ],
      ar: [
        "احذف أرقام الهوية وكلمات المرور والمعلومات السرية غير الضرورية",
        "ارفع فقط المستندات المصرح لك باستخدامها",
      ],
    },

    limitations: {
      en: [
        "The analysis does not guarantee interviews or employment",
        "Employer preferences and ATS systems differ",
        "Users must verify all final content",
      ],
      ar: [
        "لا يضمن التحليل الحصول على مقابلات أو وظيفة",
        "تختلف تفضيلات جهات العمل وأنظمة تتبع المتقدمين",
        "يجب على المستخدم التحقق من جميع المحتويات النهائية",
      ],
    },

    estimatedMinutes: 6,
    requiresAccount: false,
    acceptsFileUpload: true,

    careerPathIds: [],

    industryIds: [],

    solutionIds: [
      "solution-cv-writing",
    ],

    resourceIds: [
      "resource-resume-guide",
    ],

    relatedToolIds: [
      "tool-ats-scanner",
      "tool-cover-letter",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "CV Analyzer Tool | Wali Gran",
        ar: "أداة تحليل السيرة الذاتية | واليجران",
      },
      description: {
        en: "Analyze your CV structure, relevance, achievements, clarity, and professional presentation.",
        ar: "حلل هيكل سيرتك الذاتية وملاءمتها وإنجازاتها ووضوحها وطريقة عرضها المهنية.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-ats-scanner",
    slug: "ats-scanner",
    status: "published",

    name: {
      en: "ATS Scanner",
      ar: "فاحص توافق أنظمة التوظيف",
    },

    shortName: {
      en: "ATS Scanner",
      ar: "فاحص ATS",
    },

    summary: {
      en: "Compare your CV with a job description and identify possible keyword, relevance, and formatting gaps.",
      ar: "قارن سيرتك الذاتية بوصف وظيفي وحدد فجوات الكلمات المفتاحية والملاءمة والتنسيق المحتملة.",
    },

    description: {
      en: "The ATS Scanner compares CV content with a target job description. It reviews terminology, role-related skills, experience evidence, section clarity, and common formatting risks. It provides guidance rather than claiming to reproduce every employer's applicant-tracking system.",
      ar: "يقارن فاحص ATS محتوى السيرة الذاتية بوصف وظيفي مستهدف. ويراجع المصطلحات والمهارات المرتبطة بالدور وأدلة الخبرة ووضوح الأقسام ومخاطر التنسيق الشائعة. ويقدم إرشاداً دون الادعاء بمحاكاة كل نظام تستخدمه جهات العمل.",
    },

    category: "application-support",

    categoryLabel: {
      en: "Application Support",
      ar: "دعم التقديم للوظائف",
    },

    interaction: "document-analysis",

    interactionLabel: {
      en: "CV and Job Comparison",
      ar: "مقارنة السيرة والوصف الوظيفي",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "ats-cv",
        label: {
          en: "CV",
          ar: "السيرة الذاتية",
        },
        description: {
          en: "Upload or paste the CV you intend to submit.",
          ar: "ارفع أو الصق السيرة الذاتية التي تنوي تقديمها.",
        },
        required: true,
      },
      {
        id: "ats-job-description",
        label: {
          en: "Job description",
          ar: "الوصف الوظيفي",
        },
        description: {
          en: "Paste the complete target job description.",
          ar: "الصق الوصف الوظيفي المستهدف كاملاً.",
        },
        required: true,
      },
    ],

    outputs: [
      {
        id: "ats-relevance",
        title: {
          en: "Relevance comparison",
          ar: "مقارنة الملاءمة",
        },
        description: {
          en: "A comparison of CV content with role requirements.",
          ar: "مقارنة محتوى السيرة الذاتية بمتطلبات الوظيفة.",
        },
      },
      {
        id: "ats-keywords",
        title: {
          en: "Keyword observations",
          ar: "ملاحظات الكلمات المفتاحية",
        },
        description: {
          en: "Relevant terms present, missing, or unsupported by evidence.",
          ar: "المصطلحات ذات الصلة الموجودة أو المفقودة أو غير المدعومة بأدلة.",
        },
      },
      {
        id: "ats-formatting",
        title: {
          en: "Formatting risks",
          ar: "مخاطر التنسيق",
        },
        description: {
          en: "Common document structures that may reduce readability or automated parsing.",
          ar: "هياكل مستند شائعة قد تقلل سهولة القراءة أو التحليل الآلي.",
        },
      },
    ],

    steps: [
      {
        id: "ats-step-cv",
        title: {
          en: "Add your CV",
          ar: "أضف سيرتك الذاتية",
        },
        description: {
          en: "Upload the document or paste its text.",
          ar: "ارفع المستند أو الصق نصه.",
        },
      },
      {
        id: "ats-step-description",
        title: {
          en: "Paste the job description",
          ar: "الصق الوصف الوظيفي",
        },
        description: {
          en: "Provide the complete description for a more useful comparison.",
          ar: "قدم الوصف كاملاً للحصول على مقارنة أكثر فائدة.",
        },
      },
      {
        id: "ats-step-improve",
        title: {
          en: "Review and revise",
          ar: "راجع وعدل",
        },
        description: {
          en: "Improve relevance without adding inaccurate skills or experience.",
          ar: "حسن الملاءمة دون إضافة مهارات أو خبرات غير صحيحة.",
        },
      },
    ],

    benefits: {
      en: [
        "Compares CV content with a target role",
        "Highlights missing terminology",
        "Identifies weak evidence",
        "Reviews common formatting risks",
      ],
      ar: [
        "يقارن محتوى السيرة بالوظيفة المستهدفة",
        "يوضح المصطلحات المفقودة",
        "يحدد الأدلة الضعيفة",
        "يراجع مخاطر التنسيق الشائعة",
      ],
    },

    suitableFor: {
      en: [
        "Job applicants tailoring a CV",
        "Graduates applying to structured recruitment programs",
        "Professionals applying to specific vacancies",
      ],
      ar: [
        "المتقدمون الذين يخصصون سيرتهم الذاتية",
        "الخريجون المتقدمون لبرامج توظيف منظمة",
        "المهنيون المتقدمون لوظائف محددة",
      ],
    },

    privacyNotes: {
      en: [
        "Remove sensitive personal data before submitting documents",
        "Do not upload confidential employer documents without authorization",
      ],
      ar: [
        "احذف البيانات الشخصية الحساسة قبل تقديم المستندات",
        "لا ترفع مستندات سرية لجهة عمل دون تصريح",
      ],
    },

    limitations: {
      en: [
        "The tool does not reproduce every employer ATS",
        "A high relevance result does not guarantee selection",
        "Keywords should never replace accurate evidence",
      ],
      ar: [
        "لا تحاكي الأداة كل أنظمة التوظيف المستخدمة",
        "لا تضمن نتيجة الملاءمة المرتفعة الاختيار",
        "يجب ألا تحل الكلمات المفتاحية محل الأدلة الصحيحة",
      ],
    },

    estimatedMinutes: 5,
    requiresAccount: false,
    acceptsFileUpload: true,

    careerPathIds: [],

    industryIds: [],

    solutionIds: [
      "solution-cv-writing",
    ],

    resourceIds: [
      "resource-resume-guide",
    ],

    relatedToolIds: [
      "tool-cv-analyzer",
      "tool-cover-letter",
    ],

    featured: false,
    displayOrder: 4,

    seo: {
      title: {
        en: "ATS CV Scanner | Wali Gran",
        ar: "فاحص توافق السيرة الذاتية مع ATS | واليجران",
      },
      description: {
        en: "Compare your CV with a job description and review possible keyword, relevance, evidence, and formatting gaps.",
        ar: "قارن سيرتك الذاتية بوصف وظيفي وراجع فجوات الكلمات المفتاحية والملاءمة والأدلة والتنسيق المحتملة.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-cover-letter",
    slug: "cover-letter",
    status: "published",

    name: {
      en: "Cover Letter Builder",
      ar: "منشئ خطاب التقديم",
    },

    shortName: {
      en: "Cover Letter",
      ar: "خطاب التقديم",
    },

    summary: {
      en: "Create a structured cover-letter draft based on your background and a target opportunity.",
      ar: "أنشئ مسودة منظمة لخطاب التقديم بناءً على خلفيتك والفرصة المستهدفة.",
    },

    description: {
      en: "The Cover Letter Builder helps users create a focused draft connecting their background, motivation, and relevant evidence with a target role. The generated draft should be reviewed, personalized, and verified before submission.",
      ar: "يساعد منشئ خطاب التقديم المستخدم على إعداد مسودة مركزة تربط خلفيته ودوافعه وأدلته ذات الصلة بالوظيفة المستهدفة. وينبغي مراجعة المسودة وتخصيصها والتحقق منها قبل التقديم.",
    },

    category: "application-support",

    categoryLabel: {
      en: "Application Support",
      ar: "دعم التقديم للوظائف",
    },

    interaction: "guided-generator",

    interactionLabel: {
      en: "Guided Document Builder",
      ar: "منشئ مستند إرشادي",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "cover-letter-background",
        label: {
          en: "Professional background",
          ar: "الخلفية المهنية",
        },
        description: {
          en: "Relevant education, experience, skills, projects, and achievements.",
          ar: "التعليم والخبرة والمهارات والمشاريع والإنجازات ذات الصلة.",
        },
        required: true,
      },
      {
        id: "cover-letter-role",
        label: {
          en: "Target role",
          ar: "الوظيفة المستهدفة",
        },
        description: {
          en: "The job title and description of the opportunity.",
          ar: "المسمى الوظيفي ووصف الفرصة.",
        },
        required: true,
      },
      {
        id: "cover-letter-motivation",
        label: {
          en: "Motivation",
          ar: "الدافع",
        },
        description: {
          en: "Why the role and organization interest you.",
          ar: "سبب اهتمامك بالوظيفة والجهة.",
        },
        required: true,
      },
    ],

    outputs: [
      {
        id: "cover-letter-draft",
        title: {
          en: "Cover-letter draft",
          ar: "مسودة خطاب التقديم",
        },
        description: {
          en: "A structured draft aligned with the provided role and background.",
          ar: "مسودة منظمة تتوافق مع الوظيفة والخلفية المقدمتين.",
        },
      },
      {
        id: "cover-letter-editing",
        title: {
          en: "Editing guidance",
          ar: "إرشادات التعديل",
        },
        description: {
          en: "Suggestions for personalization, evidence, tone, and final review.",
          ar: "اقتراحات للتخصيص والأدلة والنبرة والمراجعة النهائية.",
        },
      },
    ],

    steps: [
      {
        id: "cover-letter-step-role",
        title: {
          en: "Describe the opportunity",
          ar: "صف الفرصة",
        },
        description: {
          en: "Provide the role, employer, and relevant job requirements.",
          ar: "قدم الوظيفة وجهة العمل والمتطلبات ذات الصلة.",
        },
      },
      {
        id: "cover-letter-step-evidence",
        title: {
          en: "Add relevant evidence",
          ar: "أضف الأدلة ذات الصلة",
        },
        description: {
          en: "Include accurate examples from your education, work, projects, or achievements.",
          ar: "أضف أمثلة صحيحة من تعليمك أو عملك أو مشاريعك أو إنجازاتك.",
        },
      },
      {
        id: "cover-letter-step-review",
        title: {
          en: "Personalize the draft",
          ar: "خصص المسودة",
        },
        description: {
          en: "Review the language, remove generic statements, and verify every claim.",
          ar: "راجع اللغة واحذف العبارات العامة وتحقق من كل ادعاء.",
        },
      },
    ],

    benefits: {
      en: [
        "Creates a structured starting draft",
        "Connects experience with role requirements",
        "Improves focus and organization",
        "Supports personalization",
      ],
      ar: [
        "ينشئ مسودة أولية منظمة",
        "يربط الخبرة بمتطلبات الوظيفة",
        "يحسن التركيز والتنظيم",
        "يدعم التخصيص",
      ],
    },

    suitableFor: {
      en: [
        "Graduates applying for jobs",
        "Professionals applying to targeted roles",
        "Applicants who need help organizing a cover letter",
      ],
      ar: [
        "الخريجون المتقدمون للوظائف",
        "المهنيون المتقدمون لوظائف مستهدفة",
        "المتقدمون الذين يحتاجون إلى تنظيم خطاب التقديم",
      ],
    },

    privacyNotes: {
      en: [
        "Avoid confidential employer information",
        "Verify all names, dates, achievements, and claims before submission",
      ],
      ar: [
        "تجنب معلومات جهة العمل السرية",
        "تحقق من جميع الأسماء والتواريخ والإنجازات والادعاءات قبل التقديم",
      ],
    },

    limitations: {
      en: [
        "Generated drafts may contain generic language",
        "Users must personalize and verify the final document",
        "A cover letter does not guarantee selection",
      ],
      ar: [
        "قد تتضمن المسودات الناتجة لغة عامة",
        "يجب على المستخدم تخصيص المستند النهائي والتحقق منه",
        "لا يضمن خطاب التقديم الاختيار",
      ],
    },

    estimatedMinutes: 8,
    requiresAccount: false,
    acceptsFileUpload: false,

    careerPathIds: [],

    industryIds: [],

    solutionIds: [
      "solution-cv-writing",
    ],

    resourceIds: [
      "resource-resume-guide",
    ],

    relatedToolIds: [
      "tool-cv-analyzer",
      "tool-ats-scanner",
    ],

    featured: false,
    displayOrder: 5,

    seo: {
      title: {
        en: "Cover Letter Builder | Wali Gran",
        ar: "منشئ خطاب التقديم | واليجران",
      },
      description: {
        en: "Create and personalize a structured cover-letter draft for a target job opportunity.",
        ar: "أنشئ وخصص مسودة منظمة لخطاب تقديم لفرصة وظيفية مستهدفة.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-interview-coach",
    slug: "interview-coach",
    status: "published",

    name: {
      en: "Interview Coach",
      ar: "مدرب المقابلات",
    },

    shortName: {
      en: "Interview Coach",
      ar: "مدرب المقابلات",
    },

    summary: {
      en: "Practice interview questions, structure stronger answers, and receive feedback on relevance and clarity.",
      ar: "تدرب على أسئلة المقابلات ونظم إجابات أقوى واحصل على ملاحظات حول الملاءمة والوضوح.",
    },

    description: {
      en: "The Interview Coach provides role-related practice questions and structured feedback. It helps users prepare examples, improve answer organization, identify weak evidence, and practice clear communication without encouraging memorized scripts.",
      ar: "يقدم مدرب المقابلات أسئلة تدريبية مرتبطة بالوظيفة وملاحظات منظمة. ويساعد المستخدم على إعداد أمثلة وتحسين تنظيم الإجابات وتحديد الأدلة الضعيفة والتدرب على التواصل الواضح دون تشجيع النصوص المحفوظة.",
    },

    category: "interview-support",

    categoryLabel: {
      en: "Interview Support",
      ar: "دعم المقابلات",
    },

    interaction: "interactive-coaching",

    interactionLabel: {
      en: "Interactive Coaching",
      ar: "تدريب تفاعلي",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "interview-coach-role",
        label: {
          en: "Target role",
          ar: "الوظيفة المستهدفة",
        },
        description: {
          en: "The role, seniority level, and relevant job description.",
          ar: "الوظيفة ومستوى الخبرة والوصف الوظيفي ذي الصلة.",
        },
        required: true,
      },
      {
        id: "interview-coach-background",
        label: {
          en: "Your background",
          ar: "خلفيتك",
        },
        description: {
          en: "Relevant experience, projects, achievements, and skills.",
          ar: "الخبرة والمشاريع والإنجازات والمهارات ذات الصلة.",
        },
        required: true,
      },
      {
        id: "interview-coach-mode",
        label: {
          en: "Practice mode",
          ar: "نوع التدريب",
        },
        description: {
          en: "Choose behavioral, technical, general, or mixed interview practice.",
          ar: "اختر تدريباً سلوكياً أو تقنياً أو عاماً أو مختلطاً.",
        },
        required: true,
      },
    ],

    outputs: [
      {
        id: "interview-coach-questions",
        title: {
          en: "Practice questions",
          ar: "أسئلة تدريبية",
        },
        description: {
          en: "Questions selected according to the target role and practice mode.",
          ar: "أسئلة مختارة وفق الوظيفة المستهدفة ونوع التدريب.",
        },
      },
      {
        id: "interview-coach-feedback",
        title: {
          en: "Answer feedback",
          ar: "ملاحظات على الإجابات",
        },
        description: {
          en: "Feedback on structure, relevance, evidence, and clarity.",
          ar: "ملاحظات حول التنظيم والملاءمة والأدلة والوضوح.",
        },
      },
      {
        id: "interview-coach-improvements",
        title: {
          en: "Improvement plan",
          ar: "خطة التحسين",
        },
        description: {
          en: "Areas to practice before the real interview.",
          ar: "الجوانب التي ينبغي التدرب عليها قبل المقابلة الفعلية.",
        },
      },
    ],

    steps: [
      {
        id: "interview-coach-step-role",
        title: {
          en: "Set the interview context",
          ar: "حدد سياق المقابلة",
        },
        description: {
          en: "Provide the role, level, employer type, and practice mode.",
          ar: "قدم الوظيفة والمستوى ونوع جهة العمل ونمط التدريب.",
        },
      },
      {
        id: "interview-coach-step-answer",
        title: {
          en: "Answer practice questions",
          ar: "أجب عن الأسئلة التدريبية",
        },
        description: {
          en: "Respond naturally using accurate examples from your experience.",
          ar: "أجب بصورة طبيعية باستخدام أمثلة صحيحة من خبرتك.",
        },
      },
      {
        id: "interview-coach-step-feedback",
        title: {
          en: "Review feedback",
          ar: "راجع الملاحظات",
        },
        description: {
          en: "Improve answer structure, relevance, evidence, and delivery.",
          ar: "حسن تنظيم الإجابة وملاءمتها وأدلتها وطريقة تقديمها.",
        },
      },
    ],

    benefits: {
      en: [
        "Provides role-related practice",
        "Improves answer structure",
        "Identifies weak evidence",
        "Supports clearer communication",
      ],
      ar: [
        "يقدم تدريباً مرتبطاً بالوظيفة",
        "يحسن تنظيم الإجابات",
        "يحدد الأدلة الضعيفة",
        "يدعم تواصلاً أوضح",
      ],
    },

    suitableFor: {
      en: [
        "Students preparing for internships",
        "Graduates preparing for first interviews",
        "Professionals preparing for role changes",
        "Candidates practicing behavioral interviews",
      ],
      ar: [
        "الطلاب المستعدون لمقابلات التدريب",
        "الخريجون المستعدون لأول مقابلاتهم",
        "المهنيون المستعدون لتغيير الوظيفة",
        "المرشحون المتدربون على المقابلات السلوكية",
      ],
    },

    privacyNotes: {
      en: [
        "Do not disclose confidential employer or client information",
        "Use anonymized examples when necessary",
      ],
      ar: [
        "لا تفصح عن معلومات سرية لجهة عمل أو عميل",
        "استخدم أمثلة دون أسماء عند الحاجة",
      ],
    },

    limitations: {
      en: [
        "The tool cannot predict actual interview questions",
        "Feedback should be combined with human practice where possible",
        "Users should not memorize generated answers word for word",
      ],
      ar: [
        "لا يمكن للأداة التنبؤ بالأسئلة الفعلية للمقابلة",
        "يفضل دمج الملاحظات مع تدريب بشري عند الإمكان",
        "ينبغي ألا يحفظ المستخدم الإجابات الناتجة حرفياً",
      ],
    },

    estimatedMinutes: 15,
    requiresAccount: false,
    acceptsFileUpload: false,

    careerPathIds: [],

    industryIds: [],

    solutionIds: [
      "solution-interview-preparation",
    ],

    resourceIds: [
      "resource-interview-guide",
    ],

    relatedToolIds: [
      "tool-career-advisor",
    ],

    featured: true,
    displayOrder: 6,

    seo: {
      title: {
        en: "Interview Coach Tool | Wali Gran",
        ar: "أداة مدرب المقابلات | واليجران",
      },
      description: {
        en: "Practice job interview questions and receive structured feedback on clarity, relevance, evidence, and answer organization.",
        ar: "تدرب على أسئلة المقابلات الوظيفية واحصل على ملاحظات منظمة حول الوضوح والملاءمة والأدلة وتنظيم الإجابات.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },

  {
    id: "tool-skills-gap",
    slug: "skills-gap",
    status: "published",

    name: {
      en: "Skills Gap Analyzer",
      ar: "محلل فجوة المهارات",
    },

    shortName: {
      en: "Skills Gap",
      ar: "فجوة المهارات",
    },

    summary: {
      en: "Compare your current skills with the requirements of a target role and create a practical development plan.",
      ar: "قارن مهاراتك الحالية بمتطلبات وظيفة مستهدفة وأنشئ خطة تطوير عملية.",
    },

    description: {
      en: "The Skills Gap Analyzer compares a user's current capabilities with the skills commonly associated with a target role. It separates existing strengths, partial capabilities, missing requirements, and suggested development actions.",
      ar: "يقارن محلل فجوة المهارات قدرات المستخدم الحالية بالمهارات المرتبطة عادة بوظيفة مستهدفة. ويفصل بين نقاط القوة الحالية والقدرات الجزئية والمتطلبات المفقودة وإجراءات التطوير المقترحة.",
    },

    category: "skills-development",

    categoryLabel: {
      en: "Skills Development",
      ar: "تطوير المهارات",
    },

    interaction: "assessment",

    interactionLabel: {
      en: "Skills Assessment",
      ar: "تقييم المهارات",
    },

    availability: "available",

    availabilityLabel: {
      en: "Available",
      ar: "متاح",
    },

    inputs: [
      {
        id: "skills-gap-current",
        label: {
          en: "Current skills",
          ar: "المهارات الحالية",
        },
        description: {
          en: "Skills supported by education, projects, certifications, or experience.",
          ar: "المهارات المدعومة بالتعليم أو المشاريع أو الشهادات أو الخبرة.",
        },
        required: true,
      },
      {
        id: "skills-gap-target",
        label: {
          en: "Target role",
          ar: "الوظيفة المستهدفة",
        },
        description: {
          en: "The career path or job description you want to compare against.",
          ar: "المسار المهني أو الوصف الوظيفي الذي تريد المقارنة معه.",
        },
        required: true,
      },
      {
        id: "skills-gap-time",
        label: {
          en: "Development timeline",
          ar: "الإطار الزمني للتطوير",
        },
        description: {
          en: "The time you can realistically dedicate to skill development.",
          ar: "الوقت الذي يمكنك تخصيصه بصورة واقعية لتطوير المهارات.",
        },
        required: false,
      },
    ],

    outputs: [
      {
        id: "skills-gap-existing",
        title: {
          en: "Existing strengths",
          ar: "نقاط القوة الحالية",
        },
        description: {
          en: "Skills already supported by evidence.",
          ar: "المهارات المدعومة بالفعل بأدلة.",
        },
      },
      {
        id: "skills-gap-missing",
        title: {
          en: "Priority gaps",
          ar: "الفجوات ذات الأولوية",
        },
        description: {
          en: "Missing or weak capabilities that may affect readiness.",
          ar: "القدرات المفقودة أو الضعيفة التي قد تؤثر في الجاهزية.",
        },
      },
      {
        id: "skills-gap-plan",
        title: {
          en: "Development plan",
          ar: "خطة التطوير",
        },
        description: {
          en: "Suggested learning, projects, practice, and evidence-building activities.",
          ar: "أنشطة مقترحة للتعلم والمشاريع والتدريب وبناء الأدلة.",
        },
      },
    ],

    steps: [
      {
        id: "skills-gap-step-profile",
        title: {
          en: "Document your current skills",
          ar: "وثق مهاراتك الحالية",
        },
        description: {
          en: "List capabilities and the evidence supporting each one.",
          ar: "اذكر القدرات والأدلة التي تدعم كل قدرة.",
        },
      },
      {
        id: "skills-gap-step-target",
        title: {
          en: "Choose a target",
          ar: "اختر هدفاً",
        },
        description: {
          en: "Select a career path or provide a target job description.",
          ar: "اختر مساراً مهنياً أو قدم وصفاً وظيفياً مستهدفاً.",
        },
      },
      {
        id: "skills-gap-step-plan",
        title: {
          en: "Build your development plan",
          ar: "أنشئ خطة التطوير",
        },
        description: {
          en: "Prioritize gaps based on importance, effort, and available time.",
          ar: "رتب الفجوات حسب الأهمية والجهد والوقت المتاح.",
        },
      },
    ],

    benefits: {
      en: [
        "Separates strengths from development needs",
        "Prioritizes important skill gaps",
        "Creates a practical learning plan",
        "Encourages evidence-based skill claims",
      ],
      ar: [
        "يفصل نقاط القوة عن احتياجات التطوير",
        "يرتب فجوات المهارات المهمة",
        "ينشئ خطة تعلم عملية",
        "يشجع على ادعاءات مهارية مدعومة بالأدلة",
      ],
    },

    suitableFor: {
      en: [
        "Students planning career preparation",
        "Graduates targeting specific roles",
        "Professionals moving into a new specialization",
        "Users planning courses or certifications",
      ],
      ar: [
        "الطلاب الذين يخططون للاستعداد المهني",
        "الخريجون الذين يستهدفون وظائف محددة",
        "المهنيون المنتقلون إلى تخصص جديد",
        "المستخدمون الذين يخططون للدورات أو الشهادات",
      ],
    },

    privacyNotes: {
      en: [
        "Do not include confidential project or employer information",
        "Describe skills honestly and distinguish knowledge from practical experience",
      ],
      ar: [
        "لا تدرج معلومات سرية عن مشروع أو جهة عمل",
        "صف مهاراتك بصدق وميز بين المعرفة والخبرة العملية",
      ],
    },

    limitations: {
      en: [
        "Role requirements differ between employers",
        "The analysis depends on the quality of the target information",
        "Learning recommendations must be adapted to personal circumstances",
      ],
      ar: [
        "تختلف متطلبات الوظائف بين جهات العمل",
        "يعتمد التحليل على جودة معلومات الهدف",
        "يجب تكييف توصيات التعلم مع الظروف الشخصية",
      ],
    },

    estimatedMinutes: 10,
    requiresAccount: false,
    acceptsFileUpload: false,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    industryIds: [
      "industry-technology",
      "industry-energy",
      "industry-finance",
    ],

    solutionIds: [
      "solution-career-consultation",
    ],

    resourceIds: [],

    relatedToolIds: [
      "tool-career-advisor",
      "tool-career-match",
    ],

    featured: false,
    displayOrder: 7,

    seo: {
      title: {
        en: "Skills Gap Analyzer | Wali Gran",
        ar: "محلل فجوة المهارات | واليجران",
      },
      description: {
        en: "Compare your current capabilities with target-role requirements and create a prioritized development plan.",
        ar: "قارن قدراتك الحالية بمتطلبات وظيفة مستهدفة وأنشئ خطة تطوير مرتبة حسب الأولوية.",
      },
    },

    publishedAt: "2026-08-02T00:00:00.000Z",
    updatedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
] as const;