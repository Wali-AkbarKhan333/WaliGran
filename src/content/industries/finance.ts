import type { IndustryDetails } from "@/content/industries/industry-details";
import type { GuideContent } from "@/types/common";

export const financeDetails: IndustryDetails = {
  heading: {
    en: "Starting a finance career in Saudi Arabia",
    ar: "العمل في البنوك والقطاع المالي في السعودية",
  },
  intro: {
    en: "Finance is wider than the branch counter. Banks, insurers, investment firms, payment companies and the accounting team of every large employer hire juniors. Find out who regulates the employer first: that tells you which certificate and which CV they expect.",
    ar: "القطاع المالي أوسع من شباك الفرع. فالبنوك وشركات التأمين والاستثمار والمدفوعات، والإدارة المالية في كل شركة كبيرة، توظّف مبتدئين. اعرف أولاً من يشرف على جهة العمل، فذلك يحدد الشهادة والسيرة الذاتية المطلوبتين.",
  },
  trailTitle: {
    en: "Follow one card payment",
    ar: "تتبّع عملية دفع واحدة بالبطاقة",
  },
  trailNote: {
    en: "A customer pays 45 riyals for lunch. A simplified route, with the people who work at each stop.",
    ar: "عميل يدفع 45 ريالاً ثمن غدائه. مسار مبسّط، ومعه من يعمل في كل محطة.",
  },
  trail: [
    {
      title: { en: "The customer", ar: "العميل" },
      what: {
        en: "A bank issued the card after checking who the customer is.",
        ar: "أصدر البنك البطاقة بعد التحقق من هوية العميل.",
      },
      roles: {
        en: "Customer service, account opening, KYC checks",
        ar: "خدمة العملاء، فتح الحسابات، التحقق من الهوية",
      },
    },
    {
      title: { en: "The shop", ar: "المتجر" },
      what: {
        en: "A terminal from a bank or payment company reads the card.",
        ar: "يقرأ البطاقةَ جهازٌ من بنك أو شركة مدفوعات.",
      },
      roles: {
        en: "Merchant sales, onboarding, technical support",
        ar: "مبيعات التجار، تهيئة التجار، الدعم الفني",
      },
    },
    {
      title: { en: "The network", ar: "الشبكة" },
      what: {
        en: "mada, the national payment network owned by the Saudi Central Bank, routes the request to the card's bank.",
        ar: "توجّه «مدى»، شبكة المدفوعات الوطنية المملوكة للبنك المركزي السعودي، الطلب إلى بنك البطاقة.",
      },
      roles: {
        en: "Systems operations, software, cybersecurity",
        ar: "تشغيل الأنظمة، البرمجيات، الأمن السيبراني",
      },
    },
    {
      title: { en: "The decision", ar: "القرار" },
      what: {
        en: "The bank checks the balance and looks for signs of fraud, then approves or declines.",
        ar: "يتحقق البنك من الرصيد ومؤشرات الاحتيال، ثم يوافق أو يرفض.",
      },
      roles: {
        en: "Fraud analysis, risk, data analysis",
        ar: "تحليل الاحتيال، المخاطر، تحليل البيانات",
      },
    },
    {
      title: { en: "The books", ar: "السجلات" },
      what: {
        en: "Totals are matched, the shop is paid, and reports go to management and the regulator.",
        ar: "تُطابَق المبالغ ويُحوَّل المبلغ للمتجر، وتُرفع التقارير للإدارة والجهة الإشرافية.",
      },
      roles: {
        en: "Reconciliation, accounting, compliance, internal audit",
        ar: "التسويات، المحاسبة، الالتزام، المراجعة الداخلية",
      },
    },
  ],
  related: [
    {
      href: "/career-paths/data-analyst",
      title: { en: "Data analyst path", ar: "مسار محلل البيانات" },
      description: {
        en: "The shortest bridge from accounting or business into reporting and fraud teams.",
        ar: "أقصر جسر من المحاسبة أو الأعمال إلى فرق التقارير والاحتيال.",
      },
    },
    {
      href: "/career-paths/cybersecurity-specialist",
      title: { en: "Cybersecurity path", ar: "مسار الأمن السيبراني" },
      description: {
        en: "Compliance and risk roles that suit law and audit graduates.",
        ar: "أدوار الالتزام والمخاطر المناسبة لخريجي القانون والمراجعة.",
      },
    },
    {
      href: "/cities/riyadh",
      title: { en: "Working in Riyadh", ar: "العمل في الرياض" },
      description: {
        en: "The regulators and many bank head offices are here.",
        ar: "هنا مقار الجهات الإشرافية وكثير من المراكز الرئيسية للبنوك.",
      },
    },
    {
      href: "/solutions/interview-preparation",
      title: { en: "Mock interviews for recent graduates", ar: "مقابلات تجريبية للخريجين الجدد" },
      description: {
        en: "Practise explaining numbers and answering \"why banking?\" without clichés.",
        ar: "تدرّب على شرح الأرقام والإجابة عن «لماذا القطاع البنكي؟» دون عبارات محفوظة.",
      },
    },
  ],
  ctaTitle: {
    en: "One CV will not suit a bank and a fintech",
    ar: "سيرة ذاتية واحدة لا تناسب البنك وشركة التقنية المالية معاً",
  },
  ctaDescription: {
    en: "We prepare the right version for each employer and submit it for you after you approve the job.",
    ar: "نجهّز النسخة المناسبة لكل جهة ونتقدم نيابةً عنك بعد موافقتك على الوظيفة.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I am looking for work in banking or finance and would like help.",
    ar: "السلام عليكم، أبحث عن عمل في البنوك أو القطاع المالي وأحتاج إلى مساعدتكم.",
  },
};

export const financeGuide: Required<GuideContent> = {
  guide: [
    {
      id: "regulators",
      heading: {
        en: "Who regulates your future employer?",
        ar: "من يشرف على جهة عملك القادمة؟",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "Financial regulators in Saudi Arabia",
            ar: "الجهات الإشرافية المالية في السعودية",
          },
          head: {
            en: ["Regulator", "Covers", "What it means for you"],
            ar: ["الجهة", "تشرف على", "ماذا يعني لك؟"],
          },
          rows: [
            {
              en: [
                "Saudi Central Bank (SAMA)",
                "Banks, finance companies, payment companies",
                "Its site lists licensed entities. Use the list to find employers beyond the famous banks, and to check that a company is real",
              ],
              ar: [
                "البنك المركزي السعودي (ساما)",
                "البنوك وشركات التمويل وشركات المدفوعات",
                "ينشر موقعه قائمة الجهات المرخصة. استخدمها لاكتشاف جهات غير البنوك المعروفة وللتأكد من أن الشركة حقيقية",
              ],
            },
            {
              en: [
                "Capital Market Authority (CMA)",
                "The securities market and its institutions",
                "Many registered functions require a qualifying exam, see below",
              ],
              ar: [
                "هيئة السوق المالية",
                "سوق الأوراق المالية ومؤسساتها",
                "كثير من الوظائف واجبة التسجيل يتطلب اختباراً تأهيلياً، انظر أدناه",
              ],
            },
            {
              en: [
                "Insurance Authority",
                "The insurance sector",
                "Claims, underwriting and sales roles are open to many majors",
              ],
              ar: [
                "هيئة التأمين",
                "قطاع التأمين",
                "أدوار المطالبات والاكتتاب والمبيعات متاحة لتخصصات كثيرة",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "roles",
      heading: { en: "Entry roles by degree", ar: "وظائف البداية حسب التخصص" },
      blocks: [
        {
          type: "table",
          caption: { en: "Entry roles in finance", ar: "وظائف البداية في القطاع المالي" },
          head: {
            en: ["Degree", "Look for", "Start building"],
            ar: ["التخصص", "ابحث عن", "ابدأ ببناء"],
          },
          rows: [
            {
              en: ["Accounting", "Junior accountant, reconciliation, audit associate", "A worked bank reconciliation and one set of statements you can explain"],
              ar: ["المحاسبة", "محاسب مبتدئ، تسويات، مساعد مراجع", "تسوية بنكية مكتملة وقوائم مالية تستطيع شرحها"],
            },
            {
              en: ["Finance, economics", "Credit analyst, treasury, investment operations", "A two-page credit view of a listed company"],
              ar: ["المالية أو الاقتصاد", "محلل ائتمان، خزينة، عمليات استثمار", "رأي ائتماني من صفحتين في شركة مدرجة"],
            },
            {
              en: ["Business, marketing", "Branch, merchant sales, product support", "Any role where you handled customers and cash"],
              ar: ["إدارة الأعمال أو التسويق", "الفروع، مبيعات التجار، دعم المنتجات", "أي عمل تعاملت فيه مع العملاء والنقد"],
            },
            {
              en: ["Law", "Compliance, anti-money-laundering, contracts", "A one-page summary of a published rule, in plain Arabic"],
              ar: ["القانون", "الالتزام، مكافحة غسل الأموال، العقود", "ملخص من صفحة واحدة لأحد الأنظمة المنشورة بعربية واضحة"],
            },
            {
              en: ["Computer science, data", "Developer, fraud or reporting analyst, security", "A small project using transactions, even invented ones"],
              ar: ["علوم الحاسب أو البيانات", "مطور، محلل احتيال أو تقارير، أمن سيبراني", "مشروع صغير على عمليات مالية ولو كانت افتراضية"],
            },
          ],
        },
      ],
    },
    {
      id: "certificates",
      heading: {
        en: "Two certificates worth understanding",
        ar: "شهادتان تستحقان الفهم",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "CME-1 is for the capital market. It now has two exams taken through the Financial Academy: CME\u20111A, an international introduction to securities and investment, and CME\u20111B, on Saudi capital market rules. You need both for the certificate. Exemptions exist for some functions, so ask the employer which exam your role requires before paying.",
            ar: "شهادة CME-1 مخصصة للسوق المالية. تتكون الآن من اختبارين عبر الأكاديمية المالية: CME\u20111A وهو مقدمة دولية في الأوراق المالية والاستثمار، وCME\u20111B في لوائح السوق المالية السعودية. ويلزم اجتيازهما معاً للحصول على الشهادة. توجد استثناءات لبعض الوظائف، فاسأل جهة العمل عن الاختبار المطلوب قبل الدفع.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "The SOCPA fellowship is for accountants and auditors. The Saudi Organization for Chartered and Professional Accountants accepts accounting graduates, and graduates of related degrees with enough credit hours in accounting. Check the current number on its site before you register. The exam is offered in Arabic and English. Treat it as a goal for your first working years, not a condition for the first job.",
            ar: "زمالة SOCPA للمحاسبين والمراجعين. تقبل الهيئة السعودية للمراجعين والمحاسبين خريجي المحاسبة، وخريجي التخصصات ذات الصلة الذين أتموا عدداً كافياً من الساعات المعتمدة في المحاسبة. تحقق من العدد المطلوب حالياً في موقعها قبل التسجيل. ويُقدَّم الاختبار بالعربية والإنجليزية. اجعلها هدفاً لسنوات عملك الأولى، لا شرطاً لأول وظيفة.",
          },
        },
      ],
    },
    {
      id: "recruiters",
      heading: {
        en: "What recruiters look for, and how to write it",
        ar: "ما يبحث عنه مسؤول التوظيف وكيف تكتبه",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Accuracy, discretion and comfort with customers. A CV with two different date formats fails the first test. These lines are invented examples.",
            ar: "الدقة والأمانة على المعلومات والارتياح في التعامل مع العملاء. سيرة ذاتية بتنسيقين مختلفين للتواريخ تسقط في الاختبار الأول. الأسطر التالية أمثلة افتراضية.",
          },
        },
        {
          type: "compare",
          before: {
            en: "Responsible for cash at a retail shop.",
            ar: "مسؤول عن الصندوق في متجر.",
          },
          after: {
            en: "Closed the till daily for 8 months at a retail shop and reported differences the same evening.",
            ar: "أغلقت الصندوق يومياً لمدة 8 أشهر في متجر تجزئة، وأبلغت عن الفروقات في المساء نفسه.",
          },
        },
        {
          type: "compare",
          before: {
            en: "Good knowledge of financial analysis.",
            ar: "معرفة جيدة بالتحليل المالي.",
          },
          after: {
            en: "Compared three years of published statements for two Saudi retailers and presented the cash flow risk to a class of 30.",
            ar: "قارنت القوائم المالية المنشورة لشركتي تجزئة سعوديتين على مدى ثلاث سنوات، وعرضت مخاطر التدفق النقدي أمام 30 طالباً.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/cv-writing",
              label: { en: "CV writing", ar: "كتابة السيرة الذاتية" },
            },
            {
              href: "/solutions/cover-letter-writing",
              label: { en: "Cover letters for banks", ar: "خطابات التقديم للبنوك" },
            },
          ],
        },
      ],
    },
    {
      id: "where",
      heading: { en: "Where graduates get in", ar: "من أين يدخل الخريجون؟" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Graduate programmes. Al Rajhi Bank runs the Blue Generation programme with business and technical tracks, and Riyad Bank has run Fursan Al Riyad. Each intake has its own graduation year and grade conditions.",
              "Operations teams, which get less attention than investment teams and teach you how the bank works",
              "Licensed payment and finance companies, where a junior sees more than one function",
              "Finance departments outside the sector: hospitals, retailers and contractors need accountants too",
            ],
            ar: [
              "برامج الخريجين. لدى مصرف الراجحي برنامج «الجيل الأزرق» (Blue Generation) بمسارين للأعمال والتقنية، وقدّم بنك الرياض برنامج «فرسان الرياض». ولكل دفعة شروطها في سنة التخرج والمعدل.",
              "فرق العمليات، فهي أقل شهرة من فرق الاستثمار وتعلّمك كيف يعمل البنك",
              "شركات المدفوعات والتمويل المرخصة، حيث يطّلع المبتدئ على أكثر من وظيفة",
              "الإدارات المالية خارج القطاع: المستشفيات وشركات التجزئة والمقاولات تحتاج إلى محاسبين أيضاً",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I work in a bank without a finance degree?",
        ar: "هل أستطيع العمل في بنك دون تخصص مالي؟",
      },
      answer: {
        en: "Yes. Branch, operations, technology, marketing, legal and compliance teams take other majors. Credit, treasury and investment roles usually ask for finance, accounting or economics.",
        ar: "نعم. تقبل الفروع والعمليات والتقنية والتسويق والقانون والالتزام تخصصات أخرى. أما الائتمان والخزينة والاستثمار فتطلب عادةً المالية أو المحاسبة أو الاقتصاد.",
      },
    },
    {
      question: {
        en: "Should I take CME-1 before I have a job offer?",
        ar: "هل آخذ اختبار CME-1 قبل الحصول على عرض؟",
      },
      answer: {
        en: "Only if you are set on brokerage, asset management or similar firms, where it shows commitment. For retail banking, insurance or accounting, spend the money and time elsewhere first.",
        ar: "فقط إن كنت عازماً على العمل في الوساطة أو إدارة الأصول وما يشبهها، فهناك يُظهر جديتك. أما البنوك التجارية والتأمين والمحاسبة فابدأ بما هو أنفع لها.",
      },
    },
    {
      question: {
        en: "Bank or fintech for a first job?",
        ar: "بنك أم شركة تقنية مالية لأول وظيفة؟",
      },
      answer: {
        en: "A bank gives structured training and clear procedures. A fintech gives wider tasks with less guidance. If you need someone to teach you, choose the bank. If you already build things alone, the fintech may suit you.",
        ar: "يمنحك البنك تدريباً منظماً وإجراءات واضحة، وتمنحك شركة التقنية المالية مهام أوسع بتوجيه أقل. إن كنت تحتاج إلى من يعلّمك فاختر البنك، وإن كنت معتاداً على الإنجاز وحدك فقد تناسبك الشركة الناشئة.",
      },
    },
    {
      question: {
        en: "How do I know a financial job advert is genuine?",
        ar: "كيف أتأكد من صحة إعلان وظيفة مالية؟",
      },
      answer: {
        en: "Find the same advert on the company's own careers page and check the company on the regulator's licensed list. Never pay a fee or share bank details, card numbers or verification codes to be considered.",
        ar: "ابحث عن الإعلان نفسه في صفحة التوظيف الرسمية للشركة، وتحقق من الشركة في قائمة المرخصين لدى الجهة الإشرافية. لا تدفع رسوماً ولا تشارك بياناتك البنكية أو رقم بطاقتك أو رموز التحقق مقابل النظر في طلبك.",
      },
    },
  ],
  sources: [
    {
      label: { en: "Saudi Central Bank: licensed entities", ar: "البنك المركزي السعودي: الجهات المرخصة" },
      url: "https://www.sama.gov.sa/en-US/Supervision/LicenseEntities/Pages/default.aspx",
    },
    {
      label: { en: "Saudi Central Bank: mada", ar: "البنك المركزي السعودي: مدى" },
      url: "https://www.sama.gov.sa/en-US/Payment/Pages/mada.aspx",
    },
    {
      label: { en: "Capital Market Authority: qualification exams", ar: "هيئة السوق المالية: الاختبارات التأهيلية" },
      url: "https://cma.gov.sa/en/AboutCMA/CME",
    },
    {
      label: { en: "Financial Academy: CME-1B exam", ar: "الأكاديمية المالية: اختبار CME-1B" },
      url: "https://fa.gov.sa/Services/ExamDetails/ed46c1eb-1262-4bd4-81a9-af0d00b0517b",
    },
    {
      label: { en: "Insurance Authority: about", ar: "هيئة التأمين: عن الهيئة" },
      url: "https://www.ia.gov.sa/en/About/",
    },
    {
      label: { en: "SOCPA: fellowship", ar: "الهيئة السعودية للمراجعين والمحاسبين: الزمالة" },
      url: "https://socpa.org.sa/sfx",
    },
    {
      label: { en: "Al Rajhi Bank: graduate programme", ar: "مصرف الراجحي: برنامج الخريجين" },
      url: "https://careers.alrajhibank.com.sa/en/page/gdp-program/",
    },
    {
      label: { en: "Riyad Bank: Fursan Al Riyad (closed intake)", ar: "بنك الرياض: فرسان الرياض (دفعة مغلقة)" },
      url: "https://careers.riyadbank.com/en/saudi-arabia/jobs/fursan-al-riyad-program-1100065493/",
    },
  ],
};
