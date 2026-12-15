import type { CompanyRoute } from "@/content/companies/company-route";
import type { GuideContent } from "@/types/common";

export const stcRoute: CompanyRoute = {
  title: {
    en: "How to apply to stc: TIP, co-op and jobs",
    ar: "التقديم على stc: احتضان المواهب والتدريب التعاوني والوظائف",
  },
  intro: {
    en: "stc publishes the steps of its student and graduate programmes, so you can prepare for each one. Students start with co-op training, new graduates with the Talent Incubation Program, and everyone else with an open job.",
    ar: "تنشر stc خطوات برامجها للطلاب والخريجين، فيمكنك الاستعداد لكل خطوة. يبدأ الطلاب بالتدريب التعاوني، والخريجون الجدد ببرنامج احتضان المواهب، وغيرهم بالوظائف المعلنة.",
  },
  portal: { url: "https://careers.stc.com.sa/", display: "careers.stc.com.sa" },
  doorsTitle: { en: "Pick your starting point", ar: "اختر نقطة البداية" },
  doors: [
    {
      who: { en: "Student who needs co-op", ar: "طالب يحتاج إلى تدريب تعاوني" },
      route: {
        en: "Cooperative Training Program, in Riyadh",
        ar: "برنامج التدريب التعاوني في الرياض",
      },
    },
    {
      who: { en: "Graduate, under 1 year’s work", ar: "خريج بخبرة أقل من سنة" },
      route: {
        en: "Talent Incubation Program (TIP)",
        ar: "برنامج احتضان المواهب (TIP)",
      },
    },
    {
      who: { en: "Experienced", ar: "صاحب خبرة" },
      route: { en: "Open jobs on the portal", ar: "الوظائف المعلنة في البوابة" },
    },
  ],
  independence: {
    en: "Wali Gran is independent and not affiliated with stc or its subsidiaries. We cannot see its applications or move yours forward. Apply on stc’s own careers site and never pay stc, or anyone claiming to represent it, for a place in TIP or co-op. What you pay us covers our help with your CV and application, and does not affect stc’s decision.",
    ar: "واليجران جهة مستقلة غير تابعة لـ stc أو شركاتها. لا نطّلع على الطلبات لديها ولا نستطيع تقديم طلبك على غيره. قدّم عبر موقع التوظيف الرسمي لـ stc، ولا تدفع لـ stc أو لمن يدّعي تمثيلها مقابل مقعد في احتضان المواهب أو التدريب التعاوني. وما تدفعه لنا هو مقابل مساعدتك في السيرة والتقديم، ولا يؤثر في قرار stc.",
  },
  stagesTitle: {
    en: "The stc hiring journey, stop by stop",
    ar: "رحلة التوظيف في stc خطوة بخطوة",
  },
  stagesIntro: {
    en: "The two programmes share four of their five steps. The difference is the second one, so that is where your preparation differs.",
    ar: "يشترك البرنامجان في 4 خطوات من 5، والاختلاف في الخطوة الثانية، وهي ما يجب أن يختلف فيه استعدادك.",
  },
  lines: [
    {
      name: {
        en: "Talent Incubation Program",
        ar: "برنامج احتضان المواهب",
      },
      stops: {
        en: [
          "Create your profile",
          "Ability, personality and video assessments",
          "Interview",
          "Selection",
          "Joining and onboarding",
        ],
        ar: [
          "إنشاء الملف الشخصي",
          "تقييم القدرات والشخصية والتقييم عبر الفيديو",
          "المقابلة الشخصية",
          "الاختيار",
          "الانضمام للبرنامج",
        ],
      },
    },
    {
      name: {
        en: "Cooperative Training Program",
        ar: "برنامج التدريب التعاوني",
      },
      stops: {
        en: [
          "Create your profile",
          "Phone screening",
          "Interview",
          "Selection",
          "Joining and onboarding",
        ],
        ar: [
          "إنشاء الملف الشخصي",
          "مقابلة هاتفية أولية",
          "المقابلة الشخصية",
          "الاختيار",
          "الانضمام والتهيئة",
        ],
      },
    },
  ],
  stagesNote: {
    en: "stc adds one line that explains the silence many applicants worry about: you will be contacted when recruitment starts for the next batch. A profile made today may be used weeks later, so keep it up to date.",
    ar: "تضيف stc عبارة تفسّر الصمت الذي يقلق كثيراً من المتقدمين: سيتم التواصل معكم عند بدء التوظيف للدفعة القادمة. فقد يُستخدم ملفك بعد أسابيع من إنشائه، لذلك أبقه محدّثاً.",
  },
  relatedTitle: {
    en: "Build the skills stc roles ask for",
    ar: "ابنِ المهارات التي تطلبها وظائف stc",
  },
  related: [
    {
      href: "/career-paths/cybersecurity-specialist",
      title: {
        en: "Cybersecurity specialist",
        ar: "أخصائي الأمن السيبراني",
      },
      description: {
        en: "Skills, certificates and the first job.",
        ar: "المهارات والشهادات وأول وظيفة.",
      },
    },
    {
      href: "/career-paths/data-analyst",
      title: { en: "Data analyst", ar: "محلل البيانات" },
      description: {
        en: "What to learn, and the projects that prove it.",
        ar: "ماذا تتعلم، والمشاريع التي تثبته.",
      },
    },
    {
      href: "/solutions/portfolio-github-review",
      title: {
        en: "Portfolio and GitHub review",
        ar: "مراجعة ملف الأعمال وGitHub",
      },
      description: {
        en: "Make your projects easy to open and judge.",
        ar: "اجعل مشاريعك سهلة الفتح والتقييم.",
      },
    },
    {
      href: "/industries/technology",
      title: { en: "Technology sector", ar: "قطاع التقنية" },
      description: {
        en: "Other employers for the same degree.",
        ar: "جهات أخرى للتخصص نفسه.",
      },
    },
    {
      href: "/cities/riyadh",
      title: { en: "Working in Riyadh", ar: "العمل في الرياض" },
      description: {
        en: "Work areas, metro and who hires graduates.",
        ar: "مناطق العمل والمترو ومن يوظف الخريجين.",
      },
    },
  ],
  cta: {
    title: {
      en: "Have your profile and answers ready before the next batch",
      ar: "جهّز ملفك وإجاباتك قبل الدفعة القادمة",
    },
    description: {
      en: "Recent graduates can practise with a mock interview. Students can get help with their CV and choosing a co-op target. You then apply on stc’s site.",
      ar: "يمكن لحديثي التخرج التدرب في مقابلة تجريبية، وللطلاب الحصول على مساعدة في السيرة الذاتية واختيار جهة التدريب. ثم يكون التقديم عبر موقع stc.",
    },
  },
  whatsappMessage: {
    en: "Hello, I want to apply to stc and would like help preparing.",
    ar: "السلام عليكم، أريد التقديم على stc وأرغب في المساعدة على الاستعداد.",
  },
  compare: {
    field: {
      en: "Computing, networks, cybersecurity, data, business",
      ar: "الحاسب والشبكات والأمن السيبراني والبيانات والأعمال",
    },
    student: {
      en: "Cooperative Training Program",
      ar: "برنامج التدريب التعاوني",
    },
    graduate: {
      en: "Talent Incubation Program: under 1 year’s experience",
      ar: "برنامج احتضان المواهب: خبرة أقل من سنة",
    },
    grades: {
      en: "3.2 of 4 or 4.0 of 5 for both programmes",
      ar: "3.2 من 4 أو 4 من 5 للبرنامجين",
    },
    places: {
      en: "Riyadh for co-op and head office",
      ar: "الرياض للتدريب التعاوني والمقر الرئيس",
    },
  },
};

export const stcGuide: Required<GuideContent> = {
  guide: [
    {
      id: "programmes",
      heading: {
        en: "TIP or co-op: which one can you apply for?",
        ar: "احتضان المواهب أم التدريب التعاوني: أيهما لك؟",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "stc Talent Incubation Program compared with co-op",
            ar: "مقارنة برنامج احتضان المواهب والتدريب التعاوني في stc",
          },
          head: {
            en: ["Condition", "Talent Incubation Program", "Cooperative Training"],
            ar: ["الشرط", "برنامج احتضان المواهب", "التدريب التعاوني"],
          },
          rows: [
            {
              en: [
                "Who",
                "Saudi graduates, bachelor’s or master’s, under one year of experience",
                "Saudi students at universities in the Kingdom whose plan requires co-op",
              ],
              ar: [
                "الفئة",
                "خريجون سعوديون، بكالوريوس أو ماجستير، بخبرة أقل من سنة",
                "طلاب سعوديون في جامعات المملكة يتطلب تخصصهم تدريباً تعاونياً",
              ],
            },
            {
              en: ["Minimum GPA", "3.2 of 4 or 4.0 of 5", "3.2 of 4 or 4.0 of 5"],
              ar: ["الحد الأدنى للمعدل", "3.2 من 4 أو 4 من 5", "3.2 من 4 أو 4 من 5"],
            },
            {
              en: [
                "English",
                "Test score required: IELTS 5, or the TOEFL or STEP score listed on the page",
                "Proficiency required, no score published",
              ],
              ar: [
                "الإنجليزية",
                "درجة اختبار مطلوبة: آيلتس 5 أو ما يقابلها في توفل أو STEP كما في الصفحة",
                "إجادة اللغة مطلوبة دون درجة معلنة",
              ],
            },
            {
              en: [
                "Contract",
                "Two years with a full-time job contract, with rotations of three to six months",
                "Training for your degree, with an incentive and a mentor",
              ],
              ar: [
                "نوع الارتباط",
                "سنتان بعقد عمل بدوام كامل مع تناوب وظيفي من 3 إلى 6 أشهر",
                "تدريب ضمن متطلبات التخرج مع مكافأة ومرشد",
              ],
            },
            {
              en: ["Place", "Not stated on the page", "You must be able to train in Riyadh"],
              ar: ["المكان", "غير مذكور في الصفحة", "يشترط القدرة على التدريب في الرياض"],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "Both pages list engineering, administrative and technology majors, plus “others”. Conditions were read on 15 December 2026. stc describes co-op as a source of people for TIP, so a good co-op is worth more than the credit hours.",
            ar: "تذكر الصفحتان التخصصات الهندسية والإدارية والتقنية وغيرها. اطلعنا على الشروط في 15 ديسمبر 2026. وتصف stc التدريب التعاوني بأنه رافد لبرنامج احتضان المواهب، لذلك فقيمة التدريب الجيد أكبر من ساعاته المعتمدة.",
          },
        },
      ],
    },
    {
      id: "profile",
      heading: {
        en: "Create a profile that survives the first filter",
        ar: "أنشئ ملفاً يتجاوز الفرز الأول",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Go to careers.stc.com.sa and choose Trainee, Fresh graduate or Experienced under “Join us”.",
              "Fill in every field. Enter the GPA with its scale, because 3.4 of 4 and 3.4 of 5 are very different results.",
              "Upload the English test result before you need it. A TIP application without a score misses a published condition.",
              "Subscribe to job alerts for your category. When we looked in December 2026 the co-op and early career lists were empty, so an alert saves you checking by hand.",
              "Check the company name on each job. The group includes other firms, such as solutions by stc, center3, sirar and STC Bank, and each may recruit in its own way.",
            ],
            ar: [
              "ادخل إلى careers.stc.com.sa واختر من قائمة «انضم إلينا» متدرب أو حديث تخرج أو ذو خبرة.",
              "املأ جميع الحقول، واكتب المعدل مع مقياسه، فالفرق كبير بين 3.4 من 4 و3.4 من 5.",
              "ارفع نتيجة اختبار الإنجليزية قبل أن تحتاج إليها. فطلب احتضان المواهب دون درجة يخالف شرطاً معلناً.",
              "اشترك في تنبيهات الوظائف لفئتك. عند اطلاعنا في ديسمبر 2026 كانت قائمتا التدريب التعاوني وبداية المسار فارغتين، فالتنبيه يغنيك عن المراجعة اليومية.",
              "انتبه إلى اسم الشركة في كل وظيفة. تضم المجموعة شركات أخرى مثل solutions by stc وcenter3 وسرار وبنك STC، وقد يكون لكل منها طريقته في التوظيف.",
            ],
          },
        },
      ],
    },
    {
      id: "assessments",
      heading: {
        en: "Prepare for the assessments, call and interview",
        ar: "استعد للتقييمات والمكالمة والمقابلة",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Ability test: practise timed number, word and logic questions for a week. Speed is the part you can train.",
              "Personality test: answer as you are. Trying to look perfect produces answers that contradict each other.",
              "Video assessment: record yourself answering “Why stc?” in 60 seconds. Face a window, look at the camera, and stop reading from notes.",
              "Phone screening for co-op: know your training dates, how many weeks you need, and that you can be in Riyadh.",
              "Interview: choose one stc service you use. Say what works, what you would improve and how you would measure it.",
            ],
            ar: [
              "اختبار القدرات: تدرّب أسبوعاً على أسئلة عددية ولفظية ومنطقية بوقت محدد. السرعة هي ما يتحسن بالتدريب.",
              "اختبار الشخصية: أجب كما أنت. فمحاولة الظهور بصورة مثالية تنتج إجابات متناقضة.",
              "التقييم عبر الفيديو: سجّل نفسك وأنت تجيب عن «لماذا stc؟» في 60 ثانية. اجلس مقابل نافذة وانظر إلى الكاميرا ولا تقرأ من ورقة.",
              "المكالمة الأولية للتدريب: اعرف تواريخ تدريبك وعدد الأسابيع المطلوبة، وأكد قدرتك على الوجود في الرياض.",
              "المقابلة: اختر خدمة من stc تستخدمها. اذكر ما ينجح فيها وما تحسّنه وكيف تقيس ذلك.",
            ],
          },
        },
      ],
    },
    {
      id: "cv",
      heading: {
        en: "A CV for a telecom and technology group",
        ar: "سيرة ذاتية لمجموعة اتصالات وتقنية",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Put projects above coursework and give a link where you can. Business majors should show numbers from sales, service or a student club. An invented example:",
            ar: "ضع المشاريع قبل المواد الدراسية مع رابط كلما أمكن. وعلى خريجي الأعمال إبراز أرقام من المبيعات أو الخدمة أو نادٍ طلابي. مثال توضيحي:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Interested in networks and cybersecurity. Fast learner.",
            ar: "مهتم بالشبكات والأمن السيبراني وسريع التعلم.",
          },
          after: {
            en: "Built a home lab with 3 virtual machines, a firewall and Wazuh. Wrote 5 alert rules and documented each test on GitHub.",
            ar: "أنشأت مختبراً منزلياً من 3 أجهزة افتراضية وجدار حماية ومنصة Wazuh، وكتبت 5 قواعد تنبيه ووثقت كل اختبار على GitHub.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Do not apply to TIP with more than a year of experience. Look at open jobs.",
              "Do not hide a GPA below the limit. Check the open jobs and other technology employers.",
              "Do not list Cloud, AI and Cybersecurity together with no project for any of them.",
            ],
            ar: [
              "لا تقدّم على احتضان المواهب بخبرة تزيد على سنة، بل ابحث في الوظائف المعلنة.",
              "لا تُخفِ معدلاً أقل من الحد المطلوب. راجع الوظائف المعلنة وشركات التقنية الأخرى.",
              "لا تجمع الحوسبة السحابية والذكاء الاصطناعي والأمن السيبراني في قائمة واحدة دون مشروع في أي منها.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/tools/cv-analyzer",
              label: { en: "Check your CV", ar: "افحص سيرتك الذاتية" },
            },
            {
              href: "/resources/linkedin-profile-guide",
              label: { en: "LinkedIn guide", ar: "دليل لينكدإن" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Is TIP a job or a training course?",
        ar: "هل برنامج احتضان المواهب وظيفة أم تدريب؟",
      },
      answer: {
        en: "stc describes it as a two-year development programme with a full-time job contract, a salary with allowances and family medical insurance. Read your own contract for what happens after the two years.",
        ar: "تصفه stc بأنه برنامج تطوير لمدة عامين بعقد عمل بدوام كامل ورواتب تشمل بدلات وتأمين طبي عائلي. اقرأ عقدك لمعرفة ما بعد العامين.",
      },
    },
    {
      question: {
        en: "Can I do stc co-op training in Jeddah or Dammam?",
        ar: "هل يمكن التدريب التعاوني في stc في جدة أو الدمام؟",
      },
      answer: {
        en: "The published condition is the ability to complete the training in Riyadh. If you study elsewhere, plan housing for the training period before you accept.",
        ar: "الشرط المعلن هو القدرة على إتمام التدريب في الرياض. إن كنت تدرس في مدينة أخرى فخطط للسكن خلال فترة التدريب قبل القبول.",
      },
    },
    {
      question: {
        en: "How long does stc take to reply?",
        ar: "كم يستغرق الرد من stc؟",
      },
      answer: {
        en: "stc does not publish a reply time. Its programme pages say applicants are contacted when recruitment for the next batch begins. Keep applying elsewhere meanwhile.",
        ar: "لا تعلن stc مدة محددة للرد، وتذكر صفحات البرامج أن التواصل يكون عند بدء التوظيف للدفعة القادمة. واصل التقديم على جهات أخرى في هذه الأثناء.",
      },
    },
    {
      question: {
        en: "My major is not technical. Can I work at stc?",
        ar: "تخصصي ليس تقنياً، هل يمكنني العمل في stc؟",
      },
      answer: {
        en: "Yes. Administrative majors are named in both programmes. Aim at finance, marketing, HR, sales or customer experience, and show that you can read basic data and explain a digital product.",
        ar: "نعم، فالتخصصات الإدارية مذكورة في البرنامجين. استهدف المالية أو التسويق أو الموارد البشرية أو المبيعات أو تجربة العملاء، وأثبت أنك تقرأ البيانات الأساسية وتشرح منتجاً رقمياً.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "stc careers: Talent Incubation Program",
        ar: "وظائف stc: برنامج احتضان المواهب",
      },
      url: "https://careers.stc.com.sa/content/Talent-Incubation-Program/?locale=en_US",
    },
    {
      label: {
        en: "stc careers: Cooperative Training Program",
        ar: "وظائف stc: برنامج التدريب التعاوني",
      },
      url: "https://careers.stc.com.sa/content/COOP/?locale=en_US",
    },
    {
      label: {
        en: "stc careers: development programs",
        ar: "وظائف stc: برامج التطوير",
      },
      url: "https://careers.stc.com.sa/content/Development-Programs/?locale=en_US",
    },
    {
      label: { en: "stc careers: job search", ar: "وظائف stc: البحث عن وظيفة" },
      url: "https://careers.stc.com.sa/",
    },
    {
      label: {
        en: "stc: subsidiaries and investments, annual report 2025 (PDF)",
        ar: "stc: الشركات التابعة والاستثمارات، التقرير السنوي 2025 (PDF)",
      },
      url: "https://www.stc.com/content/dam/stc/stc-annual-report-2025/pdfs/Subsidiaries-and-Investments.pdf",
    },
  ],
};
