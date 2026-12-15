import type { CareerTool } from "@/types/career-tool";

export const cvAnalyzer: CareerTool = {
  id: "tool-cv-analyzer",
  slug: "cv-analyzer",
  status: "published",
  name: { en: "CV checker", ar: "تقييم السيرة الذاتية" },
  shortName: { en: "CV checker", ar: "تقييم السيرة" },
  summary: {
    en: "Score your CV on structure, wording, numbers and length, and get three things to fix first.",
    ar: "قيّم سيرتك من حيث الأقسام والصياغة والأرقام والطول، واعرف أول ثلاثة أشياء تصلحها.",
  },
  description: {
    en: "A free rule-based CV check. It needs a target job title but no job ad.",
    ar: "تقييم مجاني للسيرة قائم على قواعد ثابتة، يحتاج إلى مسمى وظيفي مستهدف دون إعلان وظيفة.",
  },
  category: "cv-support",
  categoryLabel: { en: "CV", ar: "السيرة الذاتية" },
  interaction: "document-analysis",
  interactionLabel: { en: "Document check", ar: "فحص مستند" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Scores CV structure and wording", "Lists missing CV sections"],
    ar: ["يقيّم أقسام السيرة وصياغتها", "يعرض الأقسام الناقصة في السيرة"],
  },
  suitableFor: {
    en: ["Students writing a first CV", "Graduates and employees updating a CV"],
    ar: ["الطلاب الذين يكتبون أول سيرة", "الخريجون والموظفون الذين يحدثون سيرهم"],
  },
  privacyNotes: {
    en: [
      "Your CV text is sent to our server to be scored. It is not saved to a database, and the score disappears when you close the page.",
      "If you upload a file, we read its text and discard the file.",
      "Nobody on our team receives your CV from this tool.",
      "Delete ID and passport numbers and your full home address before you upload. A city and a phone number are enough.",
    ],
    ar: [
      "يُرسل نص السيرة إلى خادمنا لتقييمه، ولا يُحفظ في قاعدة بيانات، وتختفي النتيجة عند إغلاق الصفحة.",
      "إذا رفعت ملفاً فإننا نقرأ نصه ثم نتخلص من الملف.",
      "لا تصل سيرتك إلى أي شخص في فريقنا من خلال هذه الأداة.",
      "احذف أرقام الهوية والجواز وعنوان السكن الكامل قبل الرفع. تكفي المدينة ورقم الجوال.",
    ],
  },
  limitations: {
    en: [
      "Whether your experience fits the job, or whether a claim is true.",
      "Spelling, grammar and design. A CV full of typing errors can still score well here.",
      "Headings it does not know. If you call a section \"My journey\", the tool will say experience is missing.",
      "Context. It can count the word \"courses\" inside a sentence as a section heading.",
    ],
    ar: [
      "مدى ملاءمة خبرتك للوظيفة، أو صحة ما كتبته.",
      "الإملاء والنحو والتصميم. قد تحصل سيرة مليئة بالأخطاء الإملائية على نتيجة جيدة هنا.",
      "العناوين غير المألوفة. إذا سميت القسم \"رحلتي\" فستقول الأداة إن قسم الخبرة غير موجود.",
      "السياق. قد تحسب كلمة \"التدريب\" داخل جملة على أنها عنوان قسم.",
    ],
  },
  guide: [
    {
      id: "read-your-score",
      heading: {
        en: "How to read your CV score",
        ar: "كيف تقرأ نتيجة سيرتك؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Look at where you lost points, not at the total. Two CVs with 70 points can have opposite problems: one is well written but too short, the other is long and has no numbers.",
            ar: "انظر إلى مواضع خسارة النقاط لا إلى المجموع. فقد تحصل سيرتان على 70 نقطة ومشكلتاهما متعاكستان: الأولى جيدة الصياغة لكنها قصيرة، والثانية طويلة بلا أرقام.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Expected CV length by level in this tool",
            ar: "الطول الذي تتوقعه الأداة حسب المستوى",
          },
          head: {
            en: ["Your level", "Words expected", "Spend most of them on"],
            ar: ["مستواك", "عدد الكلمات المتوقع", "أين تضع معظمها"],
          },
          rows: [
            {
              en: ["Student", "150 to 650", "Projects, coursework, volunteering"],
              ar: ["طالب", "150 إلى 650", "المشاريع والمقررات والتطوع"],
            },
            {
              en: ["Recent graduate", "200 to 750", "Graduation project, internship, skills in use"],
              ar: ["خريج جديد", "200 إلى 750", "مشروع التخرج والتدريب والمهارات المطبقة"],
            },
            {
              en: ["Early career", "250 to 850", "Results from your current job"],
              ar: ["بداية المسار", "250 إلى 850", "نتائج عملك الحالي"],
            },
            {
              en: ["Mid-level", "350 to 1,000", "Scope: team, budget, systems, outcomes"],
              ar: ["خبرة متوسطة", "350 إلى 1000", "حجم المسؤولية: الفريق والميزانية والأنظمة والنتائج"],
            },
            {
              en: ["Senior", "450 to 1,200", "Decisions and what they changed"],
              ar: ["خبرة طويلة", "450 إلى 1200", "القرارات وما غيّرته"],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "These ranges are our own guide, not a rule that employers share. If an ad gives a page limit, follow the ad.",
            ar: "هذه الحدود إرشادية وضعناها نحن، وليست قاعدة متفقاً عليها بين جهات العمل. إذا حدد الإعلان عدد صفحات فالتزم به.",
          },
        },
      ],
    },
    {
      id: "fix-weak-bullets",
      heading: {
        en: "Turn a weak bullet into a strong one",
        ar: "كيف تحول نقطة ضعيفة إلى نقطة قوية؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Most lost points sit in the bullets. Answer three questions in order: what did you do, with what, and what came of it? Here is an invented student example.",
            ar: "تضيع معظم النقاط في جمل الخبرة. أجب بالترتيب عن ثلاثة أسئلة: ماذا فعلت؟ وبأي وسيلة؟ وما النتيجة؟ وهذا مثال افتراضي لطالب.",
          },
        },
        {
          type: "compare",
          before: {
            en: "Participated in a university project. Hardworking and a fast learner.",
            ar: "شاركت في مشروع جامعي. مجتهد وأتعلم بسرعة.",
          },
          after: {
            en: "Designed a room booking app with three classmates and tested it with 25 students. Missed bookings fell by 30% during the trial.",
            ar: "صممت مع ثلاثة زملاء تطبيقاً لحجز القاعات وجربناه مع 25 طالباً، فانخفضت الحجوزات الفائتة بنسبة 30% خلال التجربة.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "No result to report? Give the size instead: how many pages, users, records or weeks. Size is still evidence.",
            ar: "ليست لديك نتيجة؟ اذكر الحجم: كم صفحة أو مستخدماً أو سجلاً أو أسبوعاً. فالحجم دليل أيضاً.",
          },
        },
      ],
    },
    {
      id: "ten-minute-fix",
      heading: {
        en: "A 10-minute plan after the check",
        ar: "خطة من 10 دقائق بعد التقييم",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Put your target job title under your name.",
              "Rename unusual headings to plain ones: Summary, Experience, Education, Skills, Projects, Certificates.",
              "Rewrite the three bullets a recruiter will read first.",
              "Delete \"hardworking\", \"team player\" and any skill you could not answer a question about.",
              "Check again, then ask one person to look for typing errors. The tool will not catch them.",
            ],
            ar: [
              "اكتب المسمى الوظيفي المستهدف تحت اسمك.",
              "غيّر العناوين غير المألوفة إلى عناوين واضحة: النبذة، الخبرة العملية، التعليم، المهارات، المشاريع، الشهادات.",
              "أعد كتابة أول ثلاث نقاط سيقرؤها مسؤول التوظيف.",
              "احذف \"مجتهد\" و\"أتعلم بسرعة\" وكل مهارة لا تستطيع الإجابة عن سؤال حولها.",
              "أعد التقييم، ثم اطلب من شخص آخر البحث عن الأخطاء الإملائية، فالأداة لا تكتشفها.",
            ],
          },
        },
      ],
    },
    {
      id: "cv-checker-or-ats",
      heading: {
        en: "CV checker or ATS checker?",
        ar: "تقييم السيرة أم فحص ATS؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Use this page to fix the CV itself, once. When you find a job to apply for, use the ATS checker to compare the CV with that ad. A CV can be well written and still not mention what one employer asks for.",
            ar: "استخدم هذه الصفحة لإصلاح السيرة نفسها مرة واحدة. وعندما تجد وظيفة تتقدم إليها، استخدم فحص ATS لمقارنة السيرة بذلك الإعلان. فقد تكون السيرة جيدة الكتابة ولا تذكر ما تطلبه جهة معينة.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/tools/ats-scanner",
              label: { en: "Compare with a job ad", ar: "قارن سيرتك بإعلان وظيفة" },
            },
            {
              href: "/resources/professional-cv-guide",
              label: { en: "Read the CV guide", ar: "اقرأ دليل السيرة الذاتية" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Is the CV check really free?",
        ar: "هل التقييم مجاني فعلاً؟",
      },
      answer: {
        en: "Yes. You see the full result without paying, signing up or leaving an email address. CV writing by our team is a separate paid service.",
        ar: "نعم. تظهر لك النتيجة كاملة دون دفع أو تسجيل أو بريد إلكتروني. أما كتابة السيرة بواسطة فريقنا فهي خدمة منفصلة مدفوعة.",
      },
    },
    {
      question: {
        en: "Why did a good CV get a low score?",
        ar: "لماذا حصلت سيرة جيدة على نتيجة منخفضة؟",
      },
      answer: {
        en: "Usually because results are described without numbers, headings have unusual names, or text was lost when the file was read. Look at the text box in step 1. If parts are missing there, paste the text instead of uploading the file.",
        ar: "غالباً لأن النتائج مكتوبة بلا أرقام، أو لأن العناوين غير مألوفة، أو لأن جزءاً من النص ضاع عند قراءة الملف. راجع مربع النص في الخطوة 1، وإن كان ناقصاً فالصق النص بدلاً من رفع الملف.",
      },
    },
    {
      question: {
        en: "I have no work experience. What do I put under Experience?",
        ar: "ليست لدي خبرة، فماذا أكتب في قسم الخبرة؟",
      },
      answer: {
        en: "Use internships, volunteering, part-time work or work you did for family or a student club. If you have none of these, put Projects first and describe them in the same way: task, method, result.",
        ar: "اكتب التدريب أو التطوع أو العمل الجزئي أو ما أنجزته لعائلتك أو لنادٍ طلابي. وإن لم يوجد شيء من ذلك فابدأ بقسم المشاريع واكتبه بالطريقة نفسها: المهمة ثم الطريقة ثم النتيجة.",
      },
    },
    {
      question: {
        en: "Can I check an English CV and an Arabic CV?",
        ar: "هل أستطيع تقييم سيرة عربية وأخرى إنجليزية؟",
      },
      answer: {
        en: "Yes. Both languages are recognised on both versions of the site. Check them separately, because a translated CV often loses its action verbs.",
        ar: "نعم، تتعرف الأداة على اللغتين في نسختي الموقع. قيّم كل سيرة وحدها، فكثيراً ما تفقد السيرة المترجمة أفعال الإنجاز.",
      },
    },
  ],
  estimatedMinutes: 3,
  requiresAccount: false,
  acceptsFileUpload: true,
  careerPathIds: [],
  industryIds: [],
  solutionIds: ["solution-cv-writing"],
  resourceIds: ["resource-resume-guide"],
  relatedToolIds: ["tool-ats-scanner", "tool-cover-letter"],
  featured: true,
  displayOrder: 3,
  seo: {
    title: {
      en: "Free CV Checker: Score and Fixes | Wali Gran",
      ar: "تقييم السيرة الذاتية مجاناً وكيف تحسّنها | واليجران",
    },
    description: {
      en: "Upload your CV for a free score out of 100. See missing sections, weak wording and the three fixes that matter most. No sign-up, English or Arabic.",
      ar: "ارفع سيرتك الذاتية واحصل على تقييم مجاني من 100، مع الأقسام الناقصة والعبارات الضعيفة وأهم ثلاثة تعديلات. دون تسجيل، بالعربية والإنجليزية.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
