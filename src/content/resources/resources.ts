import type { Resource } from "@/types/resource";

export const resources: readonly Resource[] = [
  {
    id: "resource-resume-guide",
    slug: "professional-cv-guide",
    status: "published",

    title: {
      en: "How to Write a Professional CV",
      ar: "كيفية كتابة سيرة ذاتية احترافية",
    },

    summary: {
      en: "A practical guide to writing a professional CV, structuring key sections, presenting achievements, improving ATS readability, and tailoring your application to the target role.",
      ar: "دليل عملي لكتابة سيرة ذاتية احترافية وتنظيم أقسامها وعرض الإنجازات وتحسين قابليتها للقراءة بواسطة أنظمة التوظيف وتخصيصها للوظيفة المستهدفة.",
    },

    introduction: {
  en: "A strong CV helps employers understand your qualifications, experience, skills, and professional value quickly. Whether you are a student, fresh graduate, or experienced professional, effective CV writing requires a clear structure, relevant information, evidence-based achievements, and language aligned with the role you are targeting.",
  ar: "تساعد السيرة الذاتية القوية جهات العمل على فهم مؤهلاتك وخبراتك ومهاراتك وقيمتك المهنية بسرعة. وسواء كنت طالباً أو خريجاً حديثاً أو محترفاً ذا خبرة، فإن كتابة سيرة ذاتية فعالة تتطلب هيكلاً واضحاً ومعلومات مرتبطة بالوظيفة وإنجازات مدعومة بالأدلة ولغة مناسبة للدور المستهدف.",
},

    category: "cv-and-applications",

    categoryLabel: {
      en: "CV and Applications",
      ar: "السيرة الذاتية والتقديم",
    },

    format: "guide",

    formatLabel: {
      en: "Guide",
      ar: "دليل",
    },

    sections: [
      {
        id: "section-cv-purpose",
        heading: {
          en: "Understand the purpose of your CV",
          ar: "افهم الهدف من سيرتك الذاتية",
        },
        content: {
          en: "Your CV is not a complete personal history. It is a focused professional document designed to demonstrate why your background is relevant to a specific opportunity.",
          ar: "السيرة الذاتية ليست سجلاً كاملاً لتاريخك الشخصي، بل وثيقة مهنية مركزة توضح سبب ملاءمة خلفيتك لفرصة محددة.",
        },
      },
      {
        id: "section-cv-structure",
        heading: {
          en: "Use a clear and logical structure",
          ar: "استخدم هيكلاً واضحاً ومنطقياً",
        },
        content: {
          en: "Organize the document into contact information, professional summary, experience, education, skills, certifications, and other relevant sections. Place the most important information where it can be found quickly.",
          ar: "نظّم الوثيقة إلى معلومات الاتصال والملخص المهني والخبرة والتعليم والمهارات والشهادات والأقسام الأخرى ذات الصلة، وضع المعلومات الأهم في مواضع يسهل الوصول إليها.",
        },
      },
      {
        id: "section-cv-achievements",
        heading: {
          en: "Focus on achievements, not only duties",
          ar: "ركز على الإنجازات وليس المسؤوليات فقط",
        },
        content: {
          en: "Explain the value and results of your work. Use specific examples, numbers, improvements, responsibilities, and outcomes whenever the information is accurate and relevant.",
          ar: "وضّح قيمة عملك ونتائجه، واستخدم أمثلة وأرقاماً وتحسينات ومسؤوليات ونتائج محددة عندما تكون المعلومات صحيحة ومرتبطة بالوظيفة.",
        },
      },
      {
        id: "section-cv-tailoring",
        heading: {
          en: "Tailor the CV to the opportunity",
          ar: "خصص السيرة الذاتية للفرصة",
        },
        content: {
          en: "Review the job description carefully and prioritize the experience, qualifications, terminology, and skills most relevant to that opportunity. Match your wording naturally to the role while keeping every claim accurate. Avoid submitting the same generic CV to every employer.",
          ar: "راجع الوصف الوظيفي بعناية وأعط الأولوية للخبرات والمؤهلات والمصطلحات والمهارات الأكثر ارتباطاً بالفرصة. استخدم لغة تتناسب بصورة طبيعية مع الوظيفة مع الحفاظ على دقة جميع المعلومات، وتجنب إرسال السيرة الذاتية العامة نفسها إلى كل جهة عمل.",
        },
      },
      {
        id: "section-cv-ats",
        heading: {
          en: "Make the CV easy for ATS systems to read",
          ar: "اجعل السيرة الذاتية سهلة القراءة لأنظمة تتبع المتقدمين",
        },
        content: {
          en: "Use clear section headings, standard terminology, readable formatting, and relevant job-related language. Avoid unnecessary visual complexity that may make important information harder to identify. ATS compatibility should support readability rather than encourage artificial keyword repetition.",
          ar: "استخدم عناوين أقسام واضحة ومصطلحات مألوفة وتنسيقاً سهل القراءة ولغة مرتبطة بالوظيفة. وتجنب التعقيد البصري غير الضروري الذي قد يجعل المعلومات المهمة أصعب في التعرّف عليها. ويجب أن يدعم التوافق مع أنظمة تتبع المتقدمين وضوح السيرة الذاتية بدلاً من تكرار الكلمات المفتاحية بصورة مصطنعة.",
        },
      },
    ],

    keyTakeaways: {
      en: [
        "Keep the structure clear and easy to scan",
        "Prioritize information relevant to the target role",
        "Describe measurable achievements where possible",
        "Use consistent and professional formatting",
        "Review grammar, accuracy, and contact details",
      ],
      ar: [
        "حافظ على هيكل واضح وسهل القراءة",
        "أعط الأولوية للمعلومات المرتبطة بالوظيفة المستهدفة",
        "اعرض الإنجازات القابلة للقياس عندما يكون ذلك ممكناً",
        "استخدم تنسيقاً احترافياً ومتسقاً",
        "راجع اللغة ودقة المعلومات وبيانات الاتصال",
      ],
    },

    tags: {
      en: [
        "CV writing",
        "professional CV",
        "resume",
        "ATS",
        "job applications",
        "fresh graduates",
      ],
      ar: [
        "كتابة السيرة الذاتية",
        "السيرة الذاتية الاحترافية",
        "أنظمة تتبع المتقدمين",
        "طلبات التوظيف",
        "حديثو التخرج",
      ],
    },

    author: {
      id: "author-waligran-editorial",
      name: {
        en: "Wali Gran Editorial Team",
        ar: "فريق تحرير واليجران",
      },
      role: {
        en: "Career Content Team",
        ar: "فريق المحتوى المهني",
      },
    },

    readingTimeMinutes: 2,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    solutionIds: [
      "solution-cv-writing",
      "solution-career-consultation",
    ],

    industryIds: [],

    relatedResourceIds: [
      "resource-interview-guide",
      "resource-linkedin-guide",
    ],

    featured: true,
    displayOrder: 1,

    seo: {
      title: {
        en: "How to Write a Professional CV | CV Guide | Wali Gran",
        ar: "كيفية كتابة سيرة ذاتية احترافية | دليل شامل | واليجران",
      },
    
      description: {
        en: "Learn how to write a professional CV with clear sections, strong achievements, ATS-friendly formatting, relevant skills, and effective tailoring for job applications.",
        ar: "تعرّف على كيفية كتابة سيرة ذاتية احترافية من خلال تنظيم الأقسام وعرض الإنجازات وتحسين التوافق مع ATS وإبراز المهارات وتخصيصها لطلبات التوظيف.",
      },
    
      keywords: {
        en: [
          "how to write a professional CV",
          "CV writing guide",
          "professional CV",
          "ATS friendly CV",
          "CV for fresh graduates",
          "resume writing guide",
        ],
    
        ar: [
          "كيفية كتابة سيرة ذاتية",
          "كتابة سيرة ذاتية احترافية",
          "دليل السيرة الذاتية",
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
    id: "resource-interview-guide",
    slug: "job-interview-preparation-guide",
    status: "published",

    title: {
      en: "How to Prepare for a Job Interview",
      ar: "كيفية الاستعداد للمقابلة الوظيفية",
    },

    summary: {
      en: "A practical guide to preparing for a job interview through employer research, strong examples, structured answers, realistic practice, and professional communication.",
      ar: "دليل عملي للاستعداد للمقابلة الوظيفية من خلال البحث عن جهة العمل وإعداد أمثلة قوية وتنظيم الإجابات والتدريب الواقعي والتواصل المهني.",
    },

    introduction: {
      en: "Effective interview preparation starts with understanding the role, the employer, your own experience, and the competencies likely to be assessed. Students, graduates, and experienced candidates benefit from preparing relevant examples and practicing clear communication rather than memorizing fixed answers.",
      ar: "يبدأ الاستعداد الفعال للمقابلة بفهم الوظيفة وجهة العمل وخبرتك والكفاءات المتوقع تقييمها. ويستفيد الطلاب والخريجون وأصحاب الخبرة من إعداد أمثلة مرتبطة بالوظيفة والتدرب على التواصل الواضح بدلاً من حفظ إجابات ثابتة.",
    },

    category: "interviews",

    categoryLabel: {
      en: "Interviews",
      ar: "المقابلات",
    },

    format: "guide",

    formatLabel: {
      en: "Guide",
      ar: "دليل",
    },

    sections: [
      {
        id: "section-research-role",
        heading: {
          en: "Research the role and organization",
          ar: "ابحث عن الوظيفة والجهة",
        },
        content: {
          en: "Study the job description, required competencies, organization, industry, and likely responsibilities. Identify what the interviewer may need to confirm about your suitability.",
          ar: "ادرس الوصف الوظيفي والكفاءات المطلوبة والجهة والقطاع والمسؤوليات المحتملة، وحدد الجوانب التي قد يحتاج المقابل إلى التأكد منها بشأن ملاءمتك.",
        },
      },
      {
        id: "section-prepare-examples",
        heading: {
          en: "Prepare evidence-based examples",
          ar: "أعد أمثلة مدعومة بالأدلة",
        },
        content: {
          en: "Choose examples that demonstrate relevant skills, decisions, challenges, teamwork, leadership, problem-solving, or measurable results.",
          ar: "اختر أمثلة توضح المهارات والقرارات والتحديات والعمل الجماعي والقيادة وحل المشكلات أو النتائج القابلة للقياس.",
        },
      },
      {
        id: "section-structure-answers",
        heading: {
          en: "Structure your answers",
          ar: "نظّم إجاباتك",
        },
        content: {
          en: "For behavioral questions, use a clear structure such as Situation, Task, Action, and Result (STAR). Explain the context briefly, clarify your responsibility, describe what you did, and finish with the result or what you learned.",
          ar: "في الأسئلة السلوكية، استخدم هيكلاً واضحاً مثل الموقف والمهمة والإجراء والنتيجة (STAR). اشرح السياق باختصار وحدد مسؤوليتك وما قمت به ثم اختم بالنتيجة أو بما تعلمته من التجربة.",
        },
      },
      {
        id: "section-practice",
        heading: {
          en: "Practice delivery, not memorization",
          ar: "تدرب على التقديم لا على الحفظ",
        },
        content: {
          en: "Practice speaking clearly, controlling pace, maintaining professional body language, and adapting your prepared examples to different questions.",
          ar: "تدرب على التحدث بوضوح وضبط السرعة والحفاظ على لغة جسد مهنية وتكييف أمثلتك المعدة مع الأسئلة المختلفة.",
        },
      },
      {
        id: "section-interview-questions",
        heading: {
          en: "Prepare questions for the interviewer",
          ar: "جهز أسئلة لطرحها على المقابل",
        },
        content: {
          en: "Prepare thoughtful questions about the role, team, expectations, development opportunities, and working environment. Relevant questions demonstrate preparation and also help you evaluate whether the opportunity fits your goals.",
          ar: "جهز أسئلة مدروسة حول الوظيفة والفريق والتوقعات وفرص التطوير وبيئة العمل. فالأسئلة المناسبة تعكس استعدادك وتساعدك أيضاً على تقييم مدى ملاءمة الفرصة لأهدافك.",
        },
      },
    ],

    keyTakeaways: {
      en: [
        "Research the role and employer",
        "Prepare examples connected to key competencies",
        "Use a clear structure for behavioral answers",
        "Practice concise and natural communication",
        "Prepare relevant questions for the interviewer",
      ],
      ar: [
        "ابحث عن الوظيفة وجهة العمل",
        "أعد أمثلة مرتبطة بالكفاءات الأساسية",
        "استخدم هيكلاً واضحاً للإجابات السلوكية",
        "تدرب على تواصل مختصر وطبيعي",
        "جهز أسئلة مناسبة لطرحها على المقابل",
      ],
    },

    tags: {
      en: [
        "job interview",
        "interview preparation",
        "interview questions",
        "STAR method",
        "behavioral interview",
        "fresh graduates",
      ],
      ar: [
        "المقابلة الوظيفية",
        "الاستعداد للمقابلة",
        "أسئلة المقابلات",
        "طريقة STAR",
        "المقابلات السلوكية",
        "حديثو التخرج",
      ],
    },

    author: {
      id: "author-waligran-editorial",
      name: {
        en: "Wali Gran Editorial Team",
        ar: "فريق تحرير واليجران",
      },
      role: {
        en: "Career Content Team",
        ar: "فريق المحتوى المهني",
      },
    },

    readingTimeMinutes: 2,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    solutionIds: [
      "solution-interview-preparation",
      "solution-career-consultation",
    ],

    industryIds: [],

    relatedResourceIds: [
      "resource-resume-guide",
      "resource-linkedin-guide",
    ],

    featured: true,
    displayOrder: 2,

    seo: {
      title: {
        en: "How to Prepare for a Job Interview | Wali Gran",
        ar: "كيفية الاستعداد للمقابلة الوظيفية | واليجران",
      },
    
      description: {
        en: "Learn how to prepare for a job interview through employer research, STAR-based examples, structured answers, realistic practice, professional communication, and smart questions.",
        ar: "تعرّف على كيفية الاستعداد للمقابلة الوظيفية من خلال البحث عن جهة العمل وطريقة STAR وتنظيم الإجابات والتدريب والتواصل المهني وتجهيز الأسئلة المناسبة.",
      },
    
      keywords: {
        en: [
          "how to prepare for a job interview",
          "job interview preparation",
          "interview questions",
          "STAR interview method",
          "behavioral interview preparation",
          "interview tips for graduates",
        ],
    
        ar: [
          "كيفية الاستعداد للمقابلة الوظيفية",
          "الاستعداد للمقابلة الشخصية",
          "أسئلة المقابلات الوظيفية",
          "طريقة STAR للمقابلات",
          "المقابلات السلوكية",
          "نصائح المقابلة للخريجين",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },

  {
    id: "resource-linkedin-guide",
    slug: "linkedin-profile-guide",
    status: "published",

    title: {
      en: "How to Improve Your LinkedIn Profile",
      ar: "كيفية تحسين ملفك على لينكدإن",
    },

    summary: {
      en: "A practical guide to improving your LinkedIn profile through a stronger headline, About section, relevant experience, skills, professional visibility, and consistent positioning.",
      ar: "دليل عملي لتحسين ملفك على لينكدإن من خلال عنوان مهني أقوى وقسم نبذة أفضل وخبرة ومهارات مرتبطة بالهدف وزيادة الظهور والتموضع المهني المتسق.",
    },

    introduction: {
      en: "A strong LinkedIn profile should communicate your professional direction, experience, skills, and value clearly. For students, graduates, and professionals, the headline, About section, experience, skills, and activity should work together to present a consistent professional identity.",
      ar: "يجب أن يوضح ملف لينكدإن القوي اتجاهك المهني وخبرتك ومهاراتك وقيمتك بصورة واضحة. وبالنسبة للطلاب والخريجين والمهنيين، ينبغي أن يعمل العنوان وقسم النبذة والخبرة والمهارات والنشاط معاً لتقديم هوية مهنية متسقة.",
    },

    category: "professional-branding",

    categoryLabel: {
      en: "Professional Branding",
      ar: "الهوية المهنية",
    },

    format: "article",

    formatLabel: {
      en: "Article",
      ar: "مقال",
    },

    sections: [
      {
        id: "section-linkedin-headline",
        heading: {
          en: "Write a specific professional headline",
          ar: "اكتب عنواناً مهنياً محدداً",
        },
        content: {
          en: "Use your headline to communicate your role, specialization, strengths, or target direction. Include relevant professional terminology naturally so recruiters and other visitors can quickly understand what you do or where you are heading.",
          ar: "استخدم العنوان لتوضيح دورك أو تخصصك أو نقاط قوتك أو اتجاهك المستهدف. وأدرج المصطلحات المهنية ذات الصلة بصورة طبيعية حتى يتمكن مسؤولو التوظيف والزوار من فهم تخصصك واتجاهك بسرعة.",
        },
      },
      {
        id: "section-linkedin-about",
        heading: {
          en: "Create a focused About section",
          ar: "أنشئ قسماً مركزاً للتعريف بك",
        },
        content: {
          en: "Summarize your background, strengths, relevant experience, professional interests, and the value you can contribute. Keep the language direct and credible.",
          ar: "لخص خلفيتك ونقاط قوتك وخبرتك ذات الصلة واهتماماتك المهنية والقيمة التي يمكنك تقديمها، واستخدم لغة مباشرة وموثوقة.",
        },
      },
      {
        id: "section-linkedin-experience",
        heading: {
          en: "Present experience consistently",
          ar: "اعرض خبرتك بصورة متسقة",
        },
        content: {
          en: "Ensure job titles, dates, achievements, responsibilities, and terminology align with your CV and target professional direction.",
          ar: "تأكد من اتساق المسميات والتواريخ والإنجازات والمسؤوليات والمصطلحات مع سيرتك الذاتية واتجاهك المهني المستهدف.",
        },
      },
      {
        id: "section-linkedin-skills",
        heading: {
          en: "Choose relevant skills and keywords",
          ar: "اختر المهارات والكلمات المهنية ذات الصلة",
        },
        content: {
          en: "Add skills and professional terminology that accurately reflect your experience and target roles. Keep your headline, About section, experience, and skills aligned so your profile communicates a consistent professional direction.",
          ar: "أضف المهارات والمصطلحات المهنية التي تعكس خبرتك والوظائف المستهدفة بدقة. وحافظ على اتساق العنوان وقسم النبذة والخبرة والمهارات حتى يقدم ملفك اتجاهاً مهنياً واضحاً ومتسقاً.",
        },
      },
      {
        id: "section-linkedin-activity",
        heading: {
          en: "Use relevant professional activity",
          ar: "استخدم نشاطاً مهنياً مرتبطاً بتخصصك",
        },
        content: {
          en: "Follow relevant organizations, engage thoughtfully with useful content, and share professional learning or insights when appropriate.",
          ar: "تابع الجهات ذات الصلة وتفاعل بصورة مدروسة مع المحتوى المفيد وشارك التعلم أو الرؤى المهنية عندما يكون ذلك مناسباً.",
        },
      },
    ],

    keyTakeaways: {
      en: [
        "Use a focused professional headline",
        "Align the profile with your CV",
        "Present achievements and relevant experience",
        "Select skills that support your target direction",
        "Maintain professional and relevant activity",
      ],
      ar: [
        "استخدم عنواناً مهنياً مركزاً",
        "اجعل الملف متسقاً مع سيرتك الذاتية",
        "اعرض الإنجازات والخبرة ذات الصلة",
        "اختر مهارات تدعم اتجاهك المستهدف",
        "حافظ على نشاط مهني ومرتبط بتخصصك",
      ],
    },

    tags: {
      en: [
        "LinkedIn profile",
        "LinkedIn optimization",
        "professional branding",
        "personal branding",
        "career visibility",
        "job search",
      ],
    
      ar: [
        "لينكدإن",
        "تحسين ملف لينكدإن",
        "الهوية المهنية",
        "العلامة الشخصية",
        "الظهور المهني",
        "البحث عن الوظائف",
      ],
    },

    author: {
      id: "author-waligran-editorial",
      name: {
        en: "Wali Gran Editorial Team",
        ar: "فريق تحرير واليجران",
      },
      role: {
        en: "Career Content Team",
        ar: "فريق المحتوى المهني",
      },
    },

    readingTimeMinutes: 2,

    careerPathIds: [
      "career-software-engineer",
      "career-data-analyst",
      "career-cybersecurity-specialist",
    ],

    solutionIds: [
      "solution-cv-writing",
      "solution-career-consultation",
    ],

    industryIds: [],

    relatedResourceIds: [
      "resource-resume-guide",
      "resource-interview-guide",
    ],

    featured: true,
    displayOrder: 3,

    seo: {
      title: {
        en: "How to Improve Your LinkedIn Profile | Wali Gran",
        ar: "كيفية تحسين ملف لينكدإن المهني | واليجران",
      },
    
      description: {
        en: "Learn how to improve your LinkedIn profile with a stronger headline, About section, experience, skills, professional keywords, and consistent career positioning.",
        ar: "تعرّف على كيفية تحسين ملف لينكدإن من خلال عنوان مهني أقوى وقسم نبذة أفضل وخبرة ومهارات ومصطلحات مهنية وتموضع وظيفي متسق.",
      },
    
      keywords: {
        en: [
          "how to improve LinkedIn profile",
          "LinkedIn profile optimization",
          "professional LinkedIn profile",
          "LinkedIn for job search",
          "LinkedIn profile for graduates",
          "LinkedIn headline",
        ],
    
        ar: [
          "كيفية تحسين لينكدإن",
          "تحسين ملف لينكدإن",
          "ملف لينكدإن احترافي",
          "لينكدإن للبحث عن وظيفة",
          "لينكدإن للخريجين",
          "العنوان المهني في لينكدإن",
        ],
      },
    },

    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-08-01T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
] as const;