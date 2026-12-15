import type { IndustryDetails } from "@/content/industries/industry-details";
import type { GuideContent } from "@/types/common";

export const technologyDetails: IndustryDetails = {
  heading: {
    en: "Getting into the Saudi technology sector",
    ar: "كيف تدخل قطاع التقنية في السعودية؟",
  },
  intro: {
    en: "The employer matters as much as the role. A telecom group, a company that builds systems for government, a startup and the technology team of a bank all hire developers, yet they test different things and teach different habits. Choose the type first, then write the CV.",
    ar: "جهة العمل لا تقل أهمية عن المسمى. مجموعة اتصالات، وشركة تنفّذ أنظمة حكومية، وشركة ناشئة، وإدارة تقنية في بنك: كلها توظّف مطورين، لكنها تختبر أشياء مختلفة وتعلّم عادات مختلفة. اختر النوع أولاً ثم اكتب سيرتك الذاتية.",
  },
  trailTitle: {
    en: "Follow one tap in an app",
    ar: "تتبّع نقرة واحدة في تطبيق",
  },
  trailNote: {
    en: "Someone books a doctor's appointment. In two seconds the request passes through five layers, and different people look after each one.",
    ar: "شخص يحجز موعداً مع طبيب. في ثانيتين يمر الطلب بخمس طبقات، ولكل طبقة من يعتني بها.",
  },
  trail: [
    {
      title: { en: "The screen", ar: "الشاشة" },
      what: {
        en: "The button is clear in Arabic and works on an old phone.",
        ar: "الزر واضح بالعربية ويعمل على جوال قديم.",
      },
      roles: {
        en: "Product design, front-end, mobile, testing",
        ar: "تصميم المنتجات، الواجهات، تطبيقات الجوال، الاختبار",
      },
    },
    {
      title: { en: "The rules", ar: "القواعد" },
      what: {
        en: "A service checks that the slot is free and the user is signed in.",
        ar: "تتأكد خدمة برمجية من أن الموعد متاح وأن المستخدم مسجّل الدخول.",
      },
      roles: {
        en: "Back-end, systems analysis, integration",
        ar: "الواجهة الخلفية، تحليل الأنظمة، الربط بين الأنظمة",
      },
    },
    {
      title: { en: "The data", ar: "البيانات" },
      what: {
        en: "The booking is stored, and later counted in a report.",
        ar: "يُحفظ الحجز، ثم يُحتسب لاحقاً في تقرير.",
      },
      roles: {
        en: "Data analysis, data engineering, governance",
        ar: "تحليل البيانات، هندسة البيانات، حوكمة البيانات",
      },
    },
    {
      title: { en: "The machines", ar: "البنية التحتية" },
      what: {
        en: "Cloud servers and networks carry the request without delay.",
        ar: "تنقل الخوادم السحابية والشبكات الطلب دون تأخير.",
      },
      roles: {
        en: "Cloud, networks, systems administration",
        ar: "السحابة، الشبكات، إدارة الأنظمة",
      },
    },
    {
      title: { en: "The watch", ar: "المراقبة" },
      what: {
        en: "Someone notices errors and strange sign-ins before patients do.",
        ar: "يلاحظ أحدهم الأعطال ومحاولات الدخول الغريبة قبل المرضى.",
      },
      roles: {
        en: "IT support, security operations, reliability",
        ar: "الدعم الفني، العمليات الأمنية، موثوقية الأنظمة",
      },
    },
  ],
  related: [
    {
      href: "/career-paths",
      title: { en: "Compare three tech careers", ar: "قارن ثلاثة مسارات تقنية" },
      description: {
        en: "Software, data and security, with the dull parts included.",
        ar: "البرمجيات والبيانات والأمن السيبراني، مع الجوانب المملة.",
      },
    },
    {
      href: "/companies/stc",
      title: { en: "stc Group", ar: "مجموعة stc" },
      description: {
        en: "What the group does and how to prepare an application.",
        ar: "ما تعمل عليه المجموعة وكيف تجهّز طلبك.",
      },
    },
    {
      href: "/cities/riyadh",
      title: { en: "Working in Riyadh", ar: "العمل في الرياض" },
      description: {
        en: "Government platforms and many head offices are based here.",
        ar: "هنا كثير من المنصات الحكومية والمراكز الرئيسية للشركات.",
      },
    },
    {
      href: "/solutions/linkedin-profile-optimization",
      title: { en: "LinkedIn optimisation", ar: "تحسين حساب لينكدإن" },
      description: {
        en: "Technology recruiters search by skill. Make sure yours can be found.",
        ar: "يبحث مسؤولو التوظيف التقني بالمهارة. تأكد أن مهارتك تظهر لهم.",
      },
    },
  ],
  ctaTitle: {
    en: "Tell us which type of employer you want",
    ar: "أخبرنا أي نوع من جهات العمل تريد",
  },
  ctaDescription: {
    en: "We look for matching technology roles, adjust the CV for each, and apply on your behalf once you approve.",
    ar: "نبحث عن الوظائف التقنية المناسبة، ونعدّل السيرة الذاتية لكل منها، ونتقدم نيابةً عنك بعد موافقتك.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I am looking for work in technology and would like help.",
    ar: "السلام عليكم، أبحث عن عمل في قطاع التقنية وأحتاج إلى مساعدتكم.",
  },
};

export const technologyGuide: Required<GuideContent> = {
  guide: [
    {
      id: "employers",
      heading: {
        en: "Five kinds of employer, and what each tests",
        ar: "خمسة أنواع من جهات العمل وما يختبره كل منها",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Types of technology employer", ar: "أنواع جهات العمل التقنية" },
          head: {
            en: ["Employer", "You learn", "They tend to test"],
            ar: ["جهة العمل", "تتعلم فيها", "تختبر غالباً"],
          },
          rows: [
            {
              en: ["Telecom and digital groups", "Large systems, clear processes", "Degree, English, structured interviews"],
              ar: ["مجموعات الاتصالات والخدمات الرقمية", "الأنظمة الكبيرة والإجراءات الواضحة", "الشهادة والإنجليزية والمقابلات المنظمة"],
            },
            {
              en: ["System integrators and consultancies", "Many clients, deadlines, documents", "Communication, certificates named in tenders"],
              ar: ["شركات تنفيذ الأنظمة والاستشارات", "عملاء متعددون ومواعيد تسليم ووثائق", "التواصل والشهادات المذكورة في المنافسات"],
            },
            {
              en: ["Government platforms", "Services used by millions, security rules", "Major, eligibility conditions, Arabic writing"],
              ar: ["المنصات الحكومية", "خدمات يستخدمها الملايين وضوابط أمنية", "التخصص وشروط الأهلية والكتابة بالعربية"],
            },
            {
              en: ["Startups", "Everything, quickly, with little guidance", "What you have built, speed, honesty about gaps"],
              ar: ["الشركات الناشئة", "كل شيء بسرعة وبتوجيه قليل", "ما بنيته وسرعتك وصدقك بشأن ما تجهله"],
            },
            {
              en: ["Technology teams in banks, energy, health", "How a business works, long-lived systems", "Databases, care with changes, sector knowledge"],
              ar: ["الإدارات التقنية في البنوك والطاقة والصحة", "كيف يعمل النشاط، وأنظمة طويلة العمر", "قواعد البيانات والحذر في التغييرات ومعرفة القطاع"],
            },
          ],
        },
      ],
    },
    {
      id: "regulators",
      heading: {
        en: "Four authorities whose names appear in adverts",
        ar: "أربع جهات ترد أسماؤها في الإعلانات",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Communications, Space and Technology Commission (CST): regulates communications, space and technology. Relevant to telecom and cloud employers.",
              "Digital Government Authority (DGA): regulates digital government work and its standards. Relevant if you build for ministries.",
              "Saudi Data and AI Authority (SDAIA): leads data and AI, and oversees the Personal Data Protection Law. Anyone who stores customer data should know its basics.",
              "National Cybersecurity Authority (NCA): publishes security controls and the national list of cybersecurity roles.",
            ],
            ar: [
              "هيئة الاتصالات والفضاء والتقنية: تنظّم قطاعات الاتصالات والفضاء والتقنية، وتهم جهات الاتصالات والسحابة.",
              "هيئة الحكومة الرقمية: تنظّم أعمال الحكومة الرقمية ومعاييرها، وتهمك إن كنت تبني للوزارات.",
              "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا): تقود ملف البيانات والذكاء الاصطناعي وتشرف على نظام حماية البيانات الشخصية. على كل من يحفظ بيانات عملاء أن يعرف أساسياته.",
              "الهيئة الوطنية للأمن السيبراني: تنشر الضوابط الأمنية والقائمة الوطنية لأدوار الأمن السيبراني.",
            ],
          },
        },
        {
          type: "note",
          text: {
            en: "A useful interview sentence: \"My project stores names and phone numbers, so I kept only what the booking needs and documented who can see it.\"",
            ar: "جملة مفيدة في المقابلة: «يحفظ مشروعي الأسماء وأرقام الجوال، لذلك اكتفيت بما يحتاجه الحجز ووثّقت من يستطيع الاطلاع عليه».",
          },
        },
      ],
    },
    {
      id: "roles",
      heading: {
        en: "Ways in, including without a computing degree",
        ar: "طرق الدخول، حتى دون تخصص حاسب",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Entry roles in technology", ar: "وظائف البداية في قطاع التقنية" },
          head: {
            en: ["You come from", "Try first", "Why it works"],
            ar: ["خلفيتك", "جرّب أولاً", "لماذا يناسبك؟"],
          },
          rows: [
            {
              en: ["Computer science, software engineering", "Junior developer, test engineer", "Testing uses the same skills, and moving across later is possible"],
              ar: ["علوم الحاسب أو هندسة البرمجيات", "مطور مبتدئ، مهندس اختبار", "يستخدم الاختبار المهارات نفسها، والانتقال إلى التطوير لاحقاً ممكن"],
            },
            {
              en: ["Information systems, business", "Business analyst, product support", "You translate between users and developers"],
              ar: ["نظم المعلومات أو إدارة الأعمال", "محلل أعمال، دعم منتجات", "أنت المترجم بين المستخدمين والمطورين"],
            },
            {
              en: ["Networks, technical diploma", "IT support, network technician", "The usual first step toward cloud or security"],
              ar: ["الشبكات أو دبلوم تقني", "دعم فني، فني شبكات", "خطوة أولى معتادة نحو السحابة أو الأمن السيبراني"],
            },
            {
              en: ["Languages, media, design", "Arabic interface writing, design, content operations", "Arabic products need people who write Arabic well"],
              ar: ["اللغات أو الإعلام أو التصميم", "كتابة الواجهات العربية، التصميم، إدارة المحتوى", "المنتجات العربية تحتاج إلى من يتقن الكتابة بالعربية"],
            },
          ],
        },
        {
          type: "links",
          items: [
            {
              href: "/career-paths/software-engineer",
              label: { en: "Software engineer plan", ar: "خطة مهندس البرمجيات" },
            },
            {
              href: "/career-paths/data-analyst",
              label: { en: "Data analyst plan", ar: "خطة محلل البيانات" },
            },
            {
              href: "/career-paths/cybersecurity-specialist",
              label: { en: "Cybersecurity plan", ar: "خطة الأمن السيبراني" },
            },
          ],
        },
      ],
    },
    {
      id: "recruiters",
      heading: {
        en: "A technology CV that gets read",
        ar: "سيرة ذاتية تقنية تُقرأ",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Put the link to your work under your name. Group skills by how well you know them, and remove the percentage bars: nobody knows what 80% Java means. Invented examples:",
            ar: "ضع رابط أعمالك تحت اسمك. رتّب المهارات حسب درجة إتقانك لها، واحذف أشرطة النسب: لا أحد يعرف معنى 80% في Java. أمثلة افتراضية:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Skills: Java 80%, Python 70%, teamwork 95%.",
            ar: "المهارات: Java 80%، Python 70%، العمل الجماعي 95%.",
          },
          after: {
            en: "Used in finished projects: Java, SQL, Git. Studied in courses: Python, Docker.",
            ar: "استخدمتها في مشاريع مكتملة: Java وSQL وGit. درستها في دورات: Python وDocker.",
          },
        },
        {
          type: "compare",
          before: {
            en: "IT support intern. Helped users with problems.",
            ar: "متدرب دعم فني. ساعدت المستخدمين في حل المشكلات.",
          },
          after: {
            en: "IT support intern for 90 staff. Wrote a one-page guide for the most frequent VPN problem, which users then solved themselves.",
            ar: "متدرب دعم فني لـ90 موظفاً. كتبت دليلاً من صفحة واحدة لأكثر مشكلات VPN تكراراً، فأصبح المستخدمون يحلّونها بأنفسهم.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/tools/cv-analyzer",
              label: { en: "Check your CV", ar: "حلّل سيرتك الذاتية" },
            },
            {
              href: "/solutions/portfolio-github-review",
              label: { en: "GitHub and portfolio review", ar: "مراجعة GitHub ومعرض الأعمال" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Startup or large company for a first job?",
        ar: "شركة ناشئة أم شركة كبيرة لأول وظيفة؟",
      },
      answer: {
        en: "Ask one question in the interview: who will review my work? If there is a senior person with time for you, either can be excellent. If the answer is nobody, a large company is usually the better classroom.",
        ar: "اسأل سؤالاً واحداً في المقابلة: من سيراجع عملي؟ إن كان هناك شخص متمرّس لديه وقت لك فكلاهما ممتاز. وإن كان الجواب «لا أحد» فالشركة الكبيرة غالباً مدرسة أفضل.",
      },
    },
    {
      question: {
        en: "Is English required for technology jobs in Saudi Arabia?",
        ar: "هل الإنجليزية شرط للوظائف التقنية في السعودية؟",
      },
      answer: {
        en: "You need to read documentation and error messages in English from day one. Speaking requirements vary by team. Strong Arabic is an advantage in government work and in products for local users.",
        ar: "تحتاج من اليوم الأول إلى قراءة الوثائق ورسائل الأخطاء بالإنجليزية، أما التحدث فيختلف من فريق لآخر. وإتقان العربية ميزة في الأعمال الحكومية والمنتجات الموجهة للمستخدم المحلي.",
      },
    },
    {
      question: {
        en: "Will AI remove junior technology jobs?",
        ar: "هل سيلغي الذكاء الاصطناعي وظائف المبتدئين التقنية؟",
      },
      answer: {
        en: "Nobody can tell you with certainty. What has clearly changed is the task: producing code or text is quick now, so checking it, testing it and explaining it are worth more. Show those three in your projects.",
        ar: "لا أحد يستطيع الجزم. المؤكد أن المهمة تغيّرت: إنتاج الشفرة والنصوص صار سريعاً، فارتفعت قيمة التحقق منها واختبارها وشرحها. أظهر هذه الثلاثة في مشاريعك.",
      },
    },
    {
      question: {
        en: "I finished my degree two years ago and have not worked in tech. Is it too late?",
        ar: "تخرجت قبل سنتين ولم أعمل في التقنية. هل فات الأوان؟",
      },
      answer: {
        en: "No, but a gap needs a recent date next to it. Finish one project this season, write about what it taught you, and place it above your degree. Apply to support, testing and analyst roles as well as development.",
        ar: "لا، لكن الفجوة تحتاج إلى تاريخ حديث بجانبها. أنجز مشروعاً واحداً خلال الأشهر القادمة، واكتب ما تعلمته منه، وضعه فوق شهادتك. وتقدّم إلى وظائف الدعم والاختبار والتحليل إلى جانب التطوير.",
      },
    },
  ],
  sources: [
    {
      label: { en: "Communications, Space and Technology Commission: who we are", ar: "هيئة الاتصالات والفضاء والتقنية: من نحن" },
      url: "https://www.cst.gov.sa/en/about/who-we-are",
    },
    {
      label: { en: "Saudipedia: Digital Government Authority", ar: "سعوديبيديا: هيئة الحكومة الرقمية" },
      url: "https://saudipedia.com/en/digital-government-authority",
    },
    {
      label: { en: "Saudipedia: SDAIA", ar: "سعوديبيديا: سدايا" },
      url: "https://saudipedia.com/en/saudi-data-and-artificial-intelligence-authority-sdaia",
    },
    {
      label: { en: "Arab News: SDAIA and the Personal Data Protection Law", ar: "عرب نيوز: سدايا ونظام حماية البيانات الشخصية" },
      url: "https://www.arabnews.pk/saudi-arabia/ai-watchdog-building-a-national-framework-to-protect-personal-data-in-saudi-arabia-3009290",
    },
    {
      label: { en: "National Cybersecurity Authority: workforce framework 2026 (PDF)", ar: "الهيئة الوطنية للأمن السيبراني: إطار سيوف 2026 (PDF)" },
      url: "https://cdn.nca.gov.sa/api/files/public/upload/10e84574-a212-4056-b280-6fbca6e49455_SCyWF_main-En-.pdf",
    },
  ],
};
