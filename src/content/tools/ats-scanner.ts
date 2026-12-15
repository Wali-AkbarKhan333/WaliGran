import type { CareerTool } from "@/types/career-tool";

export const atsScanner: CareerTool = {
  id: "tool-ats-scanner",
  slug: "ats-scanner",
  status: "published",
  name: { en: "ATS CV checker", ar: "فحص السيرة الذاتية ATS" },
  shortName: { en: "ATS CV checker", ar: "فحص ATS" },
  summary: {
    en: "Compare your CV with one job ad and see which of its words, skills and tools you have not mentioned.",
    ar: "قارن سيرتك بإعلان وظيفة واحد واعرف ما لم تذكره من كلماته ومهاراته وأدواته.",
  },
  description: {
    en: "A free rule-based check that compares the words of a CV with a job ad and reviews formatting, numbers and length.",
    ar: "فحص مجاني قائم على قواعد ثابتة يقارن كلمات السيرة بإعلان الوظيفة ويراجع التنسيق والأرقام والطول.",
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
    en: ["Finds missing keywords", "Checks CV formatting for ATS"],
    ar: ["يكشف الكلمات المفتاحية الناقصة", "يفحص تنسيق السيرة لأنظمة ATS"],
  },
  suitableFor: {
    en: ["Anyone applying to a specific job ad"],
    ar: ["كل من يتقدم إلى إعلان وظيفة محدد"],
  },
  privacyNotes: {
    en: [
      "Your CV and the ad are sent to our server, compared, and returned as a result. They are not saved to a database.",
      "An uploaded file is read in memory to get its text. We do not keep the file.",
      "Our team does not see your CV unless you send it to us yourself.",
      "Remove your national ID, passport and bank details first. The check does not need them, and neither does a CV.",
    ],
    ar: [
      "تُرسل سيرتك والإعلان إلى خادمنا للمقارنة ثم تعود إليك النتيجة، ولا تُحفظ في قاعدة بيانات.",
      "يُقرأ الملف المرفوع في الذاكرة لاستخراج نصه، ولا نحتفظ بالملف.",
      "لا يطّلع فريقنا على سيرتك إلا إذا أرسلتها إلينا بنفسك.",
      "احذف رقم الهوية والجواز والبيانات البنكية أولاً، فلا الفحص يحتاج إليها ولا السيرة.",
    ],
  },
  limitations: {
    en: [
      "It compares single words, not meaning. \"Customer care\" and \"client service\" do not match.",
      "It skips words shorter than three characters, so BI, HR and C# are not compared. Check those yourself.",
      "It cannot see the layout of your file, only the text taken out of it.",
      "Each employer sets up its own system. There is no single ATS score, and this one is ours.",
    ],
    ar: [
      "تقارن كلمات مفردة لا معاني، فعبارتا \"خدمة العملاء\" و\"رعاية الزبائن\" لا تتطابقان.",
      "تتجاهل الكلمات الأقصر من ثلاثة أحرف، فلا تقارن BI أو HR أو C#. راجعها بنفسك.",
      "لا ترى شكل الملف، بل النص المستخرج منه فقط.",
      "لكل جهة نظامها وإعداداته. لا توجد درجة ATS موحدة، وهذه الدرجة خاصة بأداتنا.",
    ],
  },
  guide: [
    {
      id: "what-ats-does",
      heading: {
        en: "What an ATS does with your CV",
        ar: "ماذا يفعل نظام ATS بسيرتك؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "An applicant tracking system (ATS) is the software an employer uses to collect and search applications. It takes the text out of your file. If the text comes out in the wrong order, or your CV never names the skill the recruiter searches for, you are harder to find.",
            ar: "نظام تتبع المتقدمين (ATS) برنامج تستخدمه جهة العمل لجمع الطلبات والبحث فيها. يستخرج البرنامج النص من ملفك، فإذا خرج النص بترتيب خاطئ أو لم تذكر سيرتك المهارة التي يبحث عنها مسؤول التوظيف، صار الوصول إليك أصعب.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "That leaves two jobs for you: use a layout that gives clean text, and name your skills the way the ad names them. This tool compares the words, and looks for layout problems that leave traces in the text.",
            ar: "وهذا يترك لك مهمتين: استخدم تنسيقاً يعطي نصاً سليماً، وسمِّ مهاراتك كما سماها الإعلان. وتقارن الأداة الكلمات، وتبحث عن مشكلات التنسيق التي يظهر أثرها في النص.",
          },
        },
      ],
    },
    {
      id: "how-score-works",
      heading: {
        en: "How the ATS score is worked out",
        ar: "كيف تُحسب النتيجة؟",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "What each part of the score checks",
            ar: "ما يفحصه كل جزء من النتيجة",
          },
          head: {
            en: ["Part", "Points", "What raises it"],
            ar: ["الجزء", "النقاط", "ما الذي يرفعه"],
          },
          rows: [
            {
              en: ["Words from the ad", "45", "Using the ad's own words for skills you have"],
              ar: ["كلمات الإعلان", "45", "استخدام كلمات الإعلان نفسها لمهارات تملكها"],
            },
            {
              en: ["Formatting", "20", "One column, plain bullets, normal lines"],
              ar: ["التنسيق", "20", "عمود واحد ونقاط عادية وأسطر طبيعية"],
            },
            {
              en: ["Evidence and numbers", "20", "Percentages, quantities, and verbs such as built or reduced"],
              ar: ["الأدلة والأرقام", "20", "نسب وكميات مثل 25% و12 مشروعاً، وأفعال مثل طورت ونفذت"],
            },
            {
              en: ["Clarity and length", "15", "A length that suits your level and few vague phrases"],
              ar: ["الوضوح والطول", "15", "طول يناسب مستواك وعبارات عامة أقل"],
            },
          ],
        },
        {
          type: "note",
          text: {
            en: "Long ads usually score lower, because there are more words to match. Paste only the duties and requirements, and compare your scores on the same ad, not between ads.",
            ar: "الإعلانات الطويلة تعطي غالباً نتيجة أقل، لأن الكلمات المطلوب تطابقها أكثر. الصق المهام والمتطلبات فقط، وقارن نتائجك على الإعلان نفسه لا بين إعلان وآخر.",
          },
        },
      ],
    },
    {
      id: "worked-example",
      heading: {
        en: "Example: one bullet, rewritten for the ad",
        ar: "مثال: نقطة واحدة أُعيدت كتابتها للإعلان",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "An invented example. The ad asks for someone to \"prepare dashboards in Excel and report weekly to sales\".",
            ar: "مثال افتراضي: يطلب الإعلان شخصاً \"يعد لوحات متابعة في Excel ويقدم تقارير أسبوعية لفريق المبيعات\".",
          },
        },
        {
          type: "compare",
          before: {
            en: "Responsible for reports.",
            ar: "مسؤول عن التقارير.",
          },
          after: {
            en: "Built Excel dashboards and a weekly sales report, which cut preparation time by 40%.",
            ar: "طورت لوحات متابعة في Excel وتقارير أسبوعية لفريق المبيعات، فانخفض وقت الإعداد بنسبة 40%.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "The new line repeats four terms from the ad, starts with an action, drops a vague phrase and adds a number. Use a number only if you can explain where it came from.",
            ar: "تكرر الصياغة الجديدة مصطلحات من الإعلان، وتبدأ بفعل، وتحذف عبارة عامة، وتضيف رقماً. ولا تستخدم رقماً إلا إذا استطعت شرح مصدره.",
          },
        },
      ],
    },
    {
      id: "act-on-result",
      heading: {
        en: "What to do with the missing words",
        ar: "ماذا تفعل بالكلمات الناقصة؟",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Cross out ordinary words such as \"team\" or \"including\". They do not matter.",
              "Mark the skills, tools and qualifications you really have.",
              "Add each one to the job or project where you used it. A skill in a bullet is more convincing than a skill in a list.",
              "Leave out what you do not have. If it is a core requirement, decide whether this job is the right one.",
              "Run the check again and stop when the important words are in. You do not need 100.",
            ],
            ar: [
              "استبعد الكلمات العادية مثل \"فريق\" أو \"تشمل\"، فلا أهمية لها.",
              "حدد المهارات والأدوات والمؤهلات التي تملكها فعلاً.",
              "أضف كل واحدة إلى الوظيفة أو المشروع الذي استخدمتها فيه. المهارة داخل إنجاز أقوى من المهارة في قائمة.",
              "اترك ما لا تملكه. وإن كان شرطاً أساسياً فاسأل نفسك: هل هذه الوظيفة مناسبة لي الآن؟",
              "أعد الفحص وتوقف عندما تظهر الكلمات المهمة. لست بحاجة إلى 100.",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "What is a good ATS score here?",
        ar: "ما النتيجة الجيدة في هذا الفحص؟",
      },
      answer: {
        en: "There is no pass mark. Even a well-tailored CV will miss many ordinary words in an ad. Look at whether the required skills and tools are found, then use the score to see if your next version improved.",
        ar: "لا توجد درجة نجاح. حتى السيرة المخصصة جيداً تنقصها كلمات عادية كثيرة من الإعلان. انظر أولاً إلى وجود المهارات والأدوات المطلوبة، ثم استخدم النتيجة لتعرف إن تحسنت نسختك التالية.",
      },
    },
    {
      question: {
        en: "Does it work with Arabic CVs?",
        ar: "هل يعمل الفحص مع السيرة العربية؟",
      },
      answer: {
        en: "Yes, if the CV and the ad are both in Arabic. Common prefixes such as \"ال\" and \"و\" are ignored, but singular and plural still count as different words. If the ad is in English, check your English CV.",
        ar: "نعم، بشرط أن تكون السيرة والإعلان بالعربية. وتتجاهل الأداة السوابق الشائعة، فتُعامل \"التحليل\" و\"تحليل\" و\"وتحليل\" كلمة واحدة. لكن المفرد والجمع يُحسبان كلمتين، مثل \"تقرير\" و\"تقارير\"، لذلك تأكد بنفسك قبل إضافة كلمة ظهرت ناقصة. وإن كان الإعلان بالإنجليزية فافحص سيرتك الإنجليزية.",
      },
    },
    {
      question: {
        en: "Should I send a PDF or a Word file?",
        ar: "هل أرسل السيرة بصيغة PDF أم Word؟",
      },
      answer: {
        en: "Follow what the ad asks for. If it does not say, either is fine as long as the text can be selected and copied. A scanned CV is a picture, so software finds little or no text in it.",
        ar: "التزم بما يطلبه الإعلان. وإن لم يحدد، فكلاهما مناسب ما دام النص قابلاً للتحديد والنسخ. أما السيرة الممسوحة ضوئياً فهي صورة، ولا تجد البرامج فيها نصاً يُذكر.",
      },
    },
    {
      question: {
        en: "Can I paste the whole ad into my CV in white text?",
        ar: "هل أضع نص الإعلان في السيرة بلون أبيض مخفي؟",
      },
      answer: {
        en: "No. Hidden text appears as soon as software extracts it, and a person then sees that you copied the ad. It costs you more trust than any score can win.",
        ar: "لا. يظهر النص المخفي بمجرد أن يستخرجه البرنامج، فيرى القارئ أنك نسخت الإعلان، وتخسر من الثقة أكثر مما تكسبه أي نتيجة.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "Applicant tracking systems, University of Texas at Austin, College of Natural Sciences",
        ar: "أنظمة تتبع المتقدمين، كلية العلوم الطبيعية في جامعة تكساس في أوستن (بالإنجليزية)",
      },
      url: "https://careerservices.cns.utexas.edu/resources/resumes/applicant-tracking-systems",
    },
  ],
  estimatedMinutes: 4,
  requiresAccount: false,
  acceptsFileUpload: true,
  careerPathIds: [],
  industryIds: [],
  solutionIds: ["solution-cv-writing"],
  resourceIds: ["resource-resume-guide"],
  relatedToolIds: ["tool-cv-analyzer", "tool-cover-letter"],
  featured: false,
  displayOrder: 4,
  seo: {
    title: {
      en: "Free ATS CV Checker Against a Job Ad | Wali Gran",
      ar: "فحص السيرة الذاتية ATS مجاناً | واليجران",
    },
    description: {
      en: "Compare your CV with a job ad for free. See the missing keywords, how the ATS score is worked out and what to fix first. No account needed.",
      ar: "افحص توافق سيرتك الذاتية مع إعلان الوظيفة مجاناً: الكلمات المفتاحية الناقصة، وطريقة حساب النتيجة، وما تصلحه أولاً. دون إنشاء حساب.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
