import type { CareerTool } from "@/types/career-tool";

export const interviewCoach: CareerTool = {
  id: "tool-interview-coach",
  slug: "interview-coach",
  status: "published",
  name: { en: "Interview practice", ar: "التدريب على المقابلة الشخصية" },
  shortName: { en: "Interview practice", ar: "تدريب المقابلة" },
  summary: {
    en: "Answer three to seven interview questions in writing and see what each answer leaves out.",
    ar: "أجب كتابةً عن 3 إلى 7 أسئلة مقابلة، واعرف ما ينقص كل إجابة.",
  },
  description: {
    en: "Free written interview practice with rule-based feedback on structure, evidence, relevance, clarity and length.",
    ar: "تدريب كتابي مجاني على المقابلة مع ملاحظات قائمة على قواعد ثابتة حول التسلسل والأدلة والصلة والوضوح والطول.",
  },
  category: "interview-support",
  categoryLabel: { en: "Interviews", ar: "المقابلات" },
  interaction: "interactive-coaching",
  interactionLabel: { en: "Practice session", ar: "جلسة تدريب" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Practises common interview questions", "Reviews each answer"],
    ar: ["يدربك على أسئلة المقابلة الشائعة", "يراجع كل إجابة"],
  },
  suitableFor: {
    en: ["Graduates before a first interview", "Anyone returning to interviews"],
    ar: ["الخريجون قبل أول مقابلة", "كل من يعود إلى المقابلات بعد انقطاع"],
  },
  privacyNotes: {
    en: [
      "Each answer goes to our server for review. At the end, all answers are sent once more to work out your average.",
      "Nothing is saved to a database. If you refresh the page, the session is gone.",
      "The tool does not use your microphone or camera.",
      "Change the names of people and companies in your stories.",
    ],
    ar: [
      "تُرسل كل إجابة إلى خادمنا لمراجعتها، ثم تُرسل الإجابات كلها مرة أخرى في النهاية لحساب المتوسط.",
      "لا يُحفظ شيء في قاعدة بيانات، وإذا حدّثت الصفحة انتهت الجلسة.",
      "لا تستخدم الأداة الميكروفون أو الكاميرا.",
      "غيّر أسماء الأشخاص والشركات في قصصك.",
    ],
  },
  limitations: {
    en: [
      "Your voice, pace, eye contact and confidence.",
      "Whether a technical answer is correct. It looks at how the answer is built.",
      "Good answers in unusual words. It searches for signals such as \"my task\", \"I developed\" and \"as a result\", so a fine answer can score low.",
      "The questions your interviewer will choose. These are common ones, not leaked ones.",
    ],
    ar: [
      "صوتك وسرعتك وتواصلك البصري وثقتك.",
      "صحة الإجابة التقنية. فهي تنظر إلى بناء الإجابة لا إلى صحتها.",
      "الإجابة الجيدة بكلمات غير متوقعة. تبحث الأداة عن إشارات مثل \"مهمتي\" و\"طورت\" و\"النتيجة\"، فقد تنخفض درجة إجابة ممتازة.",
      "الأسئلة التي سيختارها من يقابلك. هذه أسئلة شائعة وليست مسربة.",
    ],
  },
  guide: [
    {
      id: "star-method",
      heading: {
        en: "Answer with the STAR method",
        ar: "أجب بطريقة STAR",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "When a question starts with \"Tell me about a time\", the interviewer wants one real story. STAR keeps it in order: situation, task, action, result. The tool gives 30 of 100 points for finding these four parts.",
            ar: "عندما يبدأ السؤال بعبارة \"حدثني عن موقف\" فالمطلوب قصة حقيقية واحدة. ترتبها طريقة STAR في أربعة أجزاء: الموقف، والمهمة، والإجراء، والنتيجة. وتمنح الأداة 30 نقطة من 100 لوجود هذه الأجزاء.",
          },
        },
        {
          type: "table",
          caption: {
            en: "An invented answer, part by part",
            ar: "إجابة افتراضية مقسمة إلى أجزائها",
          },
          head: {
            en: ["Part", "Example: a difficult problem you solved"],
            ar: ["الجزء", "مثال: مشكلة صعبة وكيف حللتها"],
          },
          rows: [
            {
              en: ["Situation", "During my internship, the weekly report was always two days late."],
              ar: ["الموقف", "خلال تدريبي الصيفي كان التقرير الأسبوعي يتأخر يومين دائماً."],
            },
            {
              en: ["Task", "My task was to find out why."],
              ar: ["المهمة", "كانت مهمتي معرفة السبب."],
            },
            {
              en: ["Action", "I analyzed the steps, found that three people retyped the same data, and I developed one shared sheet."],
              ar: ["الإجراء", "حللت الخطوات فوجدت أن ثلاثة أشخاص يعيدون كتابة البيانات نفسها، ثم طورت جدولاً مشتركاً واحداً."],
            },
            {
              en: ["Result", "As a result, the report went out on time, and I learned to ask about the process first."],
              ar: ["النتيجة", "كانت النتيجة أن التقرير صار يصدر في موعده، وتعلمت أن أسأل عن خطوات العمل أولاً."],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "Spend most of your words on the action, and say \"I\", not \"we\". The interviewer is hiring you, not your team.",
            ar: "خصص معظم كلماتك للإجراء، وقل \"أنا\" لا \"نحن\"، فمن يقابلك يريد توظيفك أنت لا فريقك.",
          },
        },
      ],
    },
    {
      id: "which-questions",
      heading: {
        en: "Which questions to practise",
        ar: "أي الأسئلة تتدرب عليها؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Every session opens with why you suit the role. The rest come from the types you choose.",
            ar: "تبدأ كل جلسة بسؤال عن سبب ملاءمتك للوظيفة، ثم تأتي بقية الأسئلة من الأنواع التي تختارها.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Question types and how to prepare",
            ar: "أنواع الأسئلة وكيف تستعد لها",
          },
          head: {
            en: ["Type", "Example", "Prepare"],
            ar: ["النوع", "مثال", "استعد بـ"],
          },
          rows: [
            {
              en: ["Past experience", "A mistake you made and what you did next", "Three true stories"],
              ar: ["خبرات سابقة", "خطأ ارتكبته وماذا فعلت بعده", "ثلاث قصص حقيقية"],
            },
            {
              en: ["What would you do", "Several urgent tasks with competing deadlines", "Your steps for deciding"],
              ar: ["ماذا ستفعل لو", "عدة مهام عاجلة بمواعيد متعارضة", "خطواتك في اتخاذ القرار"],
            },
            {
              en: ["Motivation", "Why this role and this organization", "Two facts about them"],
              ar: ["الدافع", "لماذا هذه الوظيفة وهذه الجهة؟", "معلومتين عن الجهة"],
            },
            {
              en: ["Technical", "Explain a concept to someone outside the field", "One example in plain words"],
              ar: ["أسئلة تقنية", "اشرح مفهوماً لغير المختص", "مثال واحد بكلمات بسيطة"],
            },
          ],
        },
      ],
    },
    {
      id: "use-feedback",
      heading: {
        en: "How to use the feedback",
        ar: "كيف تستفيد من الملاحظات؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Low structure: you skipped a part, usually the task or the result.",
              "Low evidence: add a number, a size or a clear outcome.",
              "Low relevance: use some of the question's own words in your first sentence.",
              "Low clarity: split sentences longer than about 28 words.",
              "Low length: aim for 80 to 250 words, then practise saying it in about two minutes.",
            ],
            ar: [
              "انخفاض التسلسل: تجاوزت جزءاً، وغالباً المهمة أو النتيجة.",
              "انخفاض الأدلة: أضف رقماً أو حجماً أو نتيجة واضحة.",
              "انخفاض الصلة: استخدم في جملتك الأولى بعض كلمات السؤال نفسه.",
              "انخفاض الوضوح: قسّم الجمل التي تزيد على 28 كلمة تقريباً.",
              "انخفاض الطول: اكتب بين 80 و250 كلمة، ثم تدرّب على قولها في نحو دقيقتين.",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "The scores for motivation and \"what would you do\" questions are less reliable, because the structure check expects a story. For those, read the list of points to cover and ignore a low structure score.",
            ar: "تقل دقة النتيجة في أسئلة الدافع وأسئلة \"ماذا ستفعل لو\"، لأن فحص التسلسل يتوقع قصة. راجع في هذه الأسئلة النقاط المطلوب تغطيتها، ولا تقلق من انخفاض درجة التسلسل.",
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I practise out loud instead of typing?",
        ar: "هل أستطيع التدرب بصوتي بدل الكتابة؟",
      },
      answer: {
        en: "Not in this tool. Write first to fix the content, then record yourself on your phone and listen for long pauses and missing results.",
        ar: "ليس في هذه الأداة. اكتب أولاً لتضبط المحتوى، ثم سجّل صوتك بالجوال واستمع إلى التوقفات الطويلة والنتائج الغائبة.",
      },
    },
    {
      question: {
        en: "What if I have no work stories?",
        ar: "ماذا لو لم تكن لدي قصص من العمل؟",
      },
      answer: {
        en: "Use a course project, volunteering, a student club or a family responsibility. The skill matters more than the place, as long as the story is true and recent.",
        ar: "استخدم مشروعاً دراسياً أو تطوعاً أو نادياً طلابياً أو مسؤولية عائلية. المهارة أهم من المكان، ما دامت القصة حقيقية وحديثة.",
      },
    },
    {
      question: {
        en: "Should I memorise my answers?",
        ar: "هل أحفظ إجاباتي؟",
      },
      answer: {
        en: "No. Remember the four parts of each story as key words. Memorised answers fall apart when the interviewer asks a follow-up question.",
        ar: "لا. احفظ الأجزاء الأربعة لكل قصة على شكل كلمات مفتاحية. فالإجابة المحفوظة تتعثر عند أول سؤال متابعة.",
      },
    },
    {
      question: {
        en: "Is this the same as your mock interview?",
        ar: "هل هذه الأداة هي المقابلة التجريبية لديكم؟",
      },
      answer: {
        en: "No. This is a free tool with fixed rules and is open to everyone. Our mock interviews are with a person and are for recent graduates only.",
        ar: "لا. هذه أداة مجانية بقواعد ثابتة ومتاحة للجميع. أما المقابلات التجريبية لدينا فتكون مع شخص، وهي للخريجين الجدد فقط.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "The STAR method, National Careers Service (UK)",
        ar: "طريقة STAR، الخدمة الوطنية للوظائف في بريطانيا (بالإنجليزية)",
      },
      url: "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method",
    },
  ],
  estimatedMinutes: 10,
  requiresAccount: false,
  acceptsFileUpload: false,
  careerPathIds: [],
  industryIds: [],
  solutionIds: ["solution-interview-preparation"],
  resourceIds: ["resource-interview-guide"],
  relatedToolIds: ["tool-skills-gap", "tool-cv-analyzer"],
  featured: true,
  displayOrder: 6,
  seo: {
    title: {
      en: "Free Interview Practice With Feedback | Wali Gran",
      ar: "تدريب على أسئلة المقابلة الشخصية مجاناً | واليجران",
    },
    description: {
      en: "Practise common interview questions for free. Write your answer, see what is missing and improve it with the STAR method. English and Arabic.",
      ar: "تدرّب مجاناً على أسئلة المقابلة الشخصية الشائعة: اكتب إجابتك، واعرف ما ينقصها، وحسّنها بطريقة STAR مع مثال كامل. بالعربية والإنجليزية.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
