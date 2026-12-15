import { defineUniversity, list, t } from "@/content/universities/shared";

/**
 * Renamed Prince Musaid bin Abdulrahman University in September 2026. The slug
 * and id keep the old name, and so do titles, because people still search it.
 */
export const saudiElectronicUniversity = defineUniversity(
  {
    id: "university-saudi-electronic",
    slug: "saudi-electronic-university",
    name: t(
      "Prince Musaid bin Abdulrahman University (formerly Saudi Electronic University)",
      "جامعة الأمير مساعد بن عبدالرحمن (الجامعة السعودية الإلكترونية سابقًا)"
    ),
    shortName: t(
      "Prince Musaid University (formerly SEU)",
      "جامعة الأمير مساعد (الإلكترونية سابقًا)"
    ),
    summary: t(
      "Saudi Electronic University took a new name in September 2026: Prince Musaid bin Abdulrahman University. Many of its students study around a job, so this guide is about using blended study, work experience and on-site training together.",
      "أصبح اسم الجامعة السعودية الإلكترونية منذ سبتمبر 2026 جامعة الأمير مساعد بن عبدالرحمن. ولأن التعليم المدمج يناسب من يعمل أثناء الدراسة، يركز هذا الدليل على الجمع بين الدراسة والخبرة والتدريب الحضوري."
    ),
    description: t(
      "An independent guide to practical training, the university's new name and first jobs for students of the former Saudi Electronic University.",
      "دليل مستقل للتدريب العملي واسم الجامعة الجديد والمسار المهني لطلاب الجامعة السعودية الإلكترونية سابقًا."
    ),
    category: "digital-learning",
    categoryLabel: t("Blended learning university", "جامعة تعليم مدمج"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-riyadh",
    foundedYear: 2011,
    website: "https://seu.edu.sa",
    graduateOpportunities: list(
      [
        "IT support or systems specialist",
        "Data analyst or junior developer",
        "E-commerce or finance officer",
        "Health informatics specialist",
        "Public health coordinator",
        "Legal, translation or content officer",
      ],
      [
        "أخصائي دعم تقني أو أنظمة",
        "محلل بيانات أو مطور مبتدئ",
        "أخصائي تجارة إلكترونية أو مالية",
        "أخصائي معلوماتية صحية",
        "منسق صحة عامة",
        "أخصائي قانوني أو ترجمة أو محتوى",
      ]
    ),
    industryIds: ["industry-technology", "industry-finance"],
    companyIds: ["company-stc"],
    cityIds: ["city-riyadh"],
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
    relatedUniversityIds: ["university-princess-nourah", "university-imam-abdulrahman"],
    featured: true,
    displayOrder: 8,
    seo: {
      title: t(
        "Saudi Electronic University Training and Jobs | Wali Gran",
        "الجامعة السعودية الإلكترونية: التدريب والوظائف | واليجران"
      ),
      description: t(
        "Saudi Electronic University is now Prince Musaid bin Abdulrahman University: what to write on your CV, the 280-hour training rules, and career support.",
        "الجامعة السعودية الإلكترونية أصبحت جامعة الأمير مساعد بن عبدالرحمن: ماذا تكتب في سيرتك، وشروط تدريب 280 ساعة، وخدمات مكتب الخريجين."
      ),
    },
    guide: [
      {
        id: "seu-name",
        heading: t("Which university name goes on your CV?", "أي اسم للجامعة تكتب في سيرتك؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The royal directive to rename the university was announced on 18 September 2026. Recruiters, forms and LinkedIn may take time to catch up, so write both names until the new one is familiar:",
              "أُعلن التوجيه الكريم بإطلاق الاسم الجديد في 18 سبتمبر 2026. وقد تحتاج جهات التوظيف والنماذج ولينكدإن إلى وقت لاعتماده، فاكتب الاسمين معًا إلى أن يصبح الجديد مألوفًا:"
            ),
          },
          {
            type: "list",
            items: list(
              [
                "CV: \"Prince Musaid bin Abdulrahman University (formerly Saudi Electronic University)\".",
                "Application forms: choose the name printed on your certificate. If the list offers only the old name, use it and mention the change in the notes.",
                "LinkedIn: keep the page your classmates are linked to, so you still appear among its alumni.",
                "Interview: one sentence is enough. It is the same public university with a new name.",
              ],
              [
                "السيرة الذاتية: «جامعة الأمير مساعد بن عبدالرحمن (الجامعة السعودية الإلكترونية سابقًا)».",
                "نماذج التقديم: اختر الاسم المطبوع في وثيقتك. وإذا لم يظهر إلا الاسم القديم فاختره واذكر التغيير في الملاحظات.",
                "لينكدإن: أبقِ ارتباطك بالصفحة التي يرتبط بها زملاؤك لتظهر ضمن الخريجين.",
                "المقابلة: تكفي جملة واحدة: الجامعة الحكومية نفسها باسم جديد.",
              ]
            ),
          },
        ],
      },
      {
        id: "seu-training",
        heading: t("Computing: get the host approved first", "طلاب الحوسبة: اعتماد الجهة أولًا"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Computer science, data science and IT students complete at least 280 training hours across a full semester, in person and not remotely. Hours done before the college committee gives final approval do not count. Go through these steps in order:",
              "يكمل طلاب علوم الحاسب وعلوم البيانات وتقنية المعلومات 280 ساعة تدريب على الأقل خلال فصل كامل، حضوريًا لا عن بُعد. ولا تُحتسب أي ساعات قبل الموافقة النهائية من لجنة الكلية. اتبع الخطوات بالترتيب:"
            ),
          },
          {
            type: "steps",
            items: list(
              [
                "Finish the credit hours up to the end of level 6.",
                "Request the training letter from electronic services.",
                "Find a registered employer in your field with a qualified direct supervisor.",
                "Write at least five different technical tasks on the form and have the employer sign and stamp it.",
                "Upload everything in the announced window and wait for the decision.",
              ],
              [
                "أنهِ الساعات المطلوبة حتى نهاية المستوى السادس.",
                "اطلب خطاب التدريب من الخدمات الإلكترونية.",
                "ابحث عن جهة مسجلة في مجالك لديها مشرف مباشر مؤهل.",
                "اكتب في النموذج خمس مهام تقنية مختلفة على الأقل، ثم وقّعه واختمه من الجهة.",
                "ارفع المتطلبات في الفترة المعلنة وانتظر القرار.",
              ]
            ),
          },
          {
            type: "paragraph",
            text: t(
              "You may take up to three other courses at the same time. A business owned by a close relative is not accepted as a host.",
              "يمكنك تسجيل ثلاثة مقررات أخرى كحد أقصى مع التدريب. ولا تُقبل منشأة يملكها قريب من الدرجة الأولى أو الثانية."
            ),
          },
        ],
      },
      {
        id: "seu-working",
        heading: t("Already working? Connect the job to the degree", "تعمل الآن؟ اربط وظيفتك بتخصصك"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "If you study alongside a job, you have proof that a full-time student lacks: punctuality, customers, targets. The weak point is usually the link between that job and the career you are studying for. Find one task at work that uses your major and write about that. An invented example from a data science student in retail:",
              "إذا كنت تدرس وتعمل فلديك ما لا يملكه طالب متفرغ: الالتزام والتعامل مع العملاء وتحقيق المستهدفات. غالبًا ما يكون الضعف في الربط بين وظيفتك الحالية والمسار الذي تدرس من أجله. ابحث عن مهمة واحدة في عملك تستخدم تخصصك واكتب عنها. مثال افتراضي لطالب علوم بيانات يعمل في التجزئة:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Cashier, 2023 to present. Also studying data science online.",
              "كاشير، 2023 حتى الآن. أدرس علوم البيانات عن بُعد."
            ),
            after: t(
              "Cashier, 2023 to present. Recorded hourly queue length for 6 weeks, charted it in Python for a course project, and suggested moving one break. The branch tried the new schedule.",
              "كاشير، 2023 حتى الآن. سجّلت طول الطابور كل ساعة لمدة 6 أسابيع، ومثّلته بيانيًا بلغة Python ضمن مشروع مقرر، واقترحت تعديل موعد استراحة واحدة، وجرّب الفرع الجدول الجديد."
            ),
          },
          {
            type: "paragraph",
            text: t(
              "Describe the study mode plainly if asked. University rules ask for 25% to 33% of lectures in person, plus live virtual classes and exams, so \"blended learning\" is more accurate than \"online degree\".",
              "إذا سُئلت عن نمط الدراسة فأجب بوضوح. تشترط لوائح الجامعة حضور 25% إلى 33% من المحاضرات، مع فصول افتراضية مباشرة واختبارات، فوصف «تعليم مدمج» أدق من «شهادة عن بُعد»."
            ),
          },
        ],
      },
      {
        id: "seu-project",
        heading: t("Project teams spread across the Kingdom", "فرق مشاريع موزعة على مدن مختلفة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "With 17 branches, your project partner may live in another region. Turn that into evidence of remote teamwork: keep a shared task board, write decisions down, and rotate who presents. For health informatics or public health, use open data and never real patient files. Before you settle on a topic, check that each member can access the same tools from home.",
              "مع 17 فرعًا قد يسكن زميلك في المشروع في منطقة أخرى. حوّل ذلك إلى دليل على العمل عن بُعد: لوحة مهام مشتركة، وقرارات مكتوبة، وتناوب على العرض. وفي المعلوماتية الصحية أو الصحة العامة استخدموا بيانات مفتوحة لا ملفات مرضى حقيقية. وتأكدوا قبل اعتماد الموضوع أن كل عضو يستطيع الوصول إلى الأدوات نفسها من منزله."
            ),
          },
          {
            type: "note",
            text: t(
              "We can review the scope and slides with your team. Submitting work that someone else prepared breaks academic rules, and we do not offer it.",
              "نستطيع مراجعة نطاق المشروع وشرائح العرض مع فريقك. أما تسليم عمل أعدّه شخص آخر فمخالفة أكاديمية، ولا نقدم هذه الخدمة."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t(
          "Is Saudi Electronic University still open?",
          "هل أُغلقت الجامعة السعودية الإلكترونية؟"
        ),
        answer: t(
          "No. It was renamed, not closed. Its site is still seu.edu.sa, and it describes itself there as formerly Saudi Electronic University.",
          "لا، تغيّر اسمها فقط. ما زال موقعها seu.edu.sa، وتعرّف نفسها فيه بأنها الجامعة السعودية الإلكترونية سابقًا."
        ),
      },
      {
        question: t("What does the Alumni Office offer?", "ماذا يقدم مكتب الخريجين؟"),
        answer: t(
          "Its page lists career guidance sessions, live virtual courses, awareness meetings, career days and an Alumni Club. Because courses are virtual, graduates outside Riyadh can join too.",
          "تذكر صفحته جلسات إرشاد مهني ودورات افتراضية مباشرة ولقاءات توعوية وأيام مهنة وناديًا للخريجين. ولأن الدورات افتراضية يمكن للخريجين خارج الرياض المشاركة فيها."
        ),
      },
      {
        question: t("Can my current job count as co-op?", "هل تُحتسب وظيفتي الحالية تدريبًا؟"),
        answer: t(
          "The published computing rules do not promise it. Your employer would have to meet the same host conditions and the tasks would have to match your major. Write to your department's training email before you register.",
          "لا تنص شروط كلية الحوسبة المنشورة على ذلك. يجب أن تستوفي جهة عملك شروط الجهات نفسها وأن ترتبط المهام بتخصصك. راسل بريد التدريب في قسمك قبل التسجيل."
        ),
      },
    ],
    sources: [
      {
        label: t(
          "Umm Al-Qura: renaming of the university, September 2026",
          "جريدة أم القرى: إطلاق الاسم الجديد على الجامعة، سبتمبر 2026"
        ),
        url: "https://www.uqn.gov.sa/news/custodian-of-the-two-holy-mosques/4001884",
      },
      {
        label: t("The university: foundation and former name", "الجامعة: التأسيس والاسم السابق"),
        url: "https://seu.edu.sa/en/about/foundation/",
      },
      {
        label: t("College of Computing and Informatics: practical training", "كلية الحوسبة والمعلوماتية: التدريب التعاوني"),
        url: "https://seu.edu.sa/ar/colleges/computing-and-informatics-college/practical-training/",
      },
      {
        label: t("Alumni Office", "مكتب الخريجين"),
        url: "https://seu.edu.sa/en/offices/alumni-office/alumni-office/",
      },
      {
        label: t("Academic programmes", "البرامج الأكاديمية"),
        url: "https://seu.edu.sa/en/programs/",
      },
      {
        label: t("Attendance rules, Common First Year", "ضوابط الحضور، السنة الأولى المشتركة"),
        url: "https://seu.edu.sa/en/directorates/common-first-year-directorate/rules-and-regulations/",
      },
    ],
    publishedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  {
    headline: t(
      "Saudi Electronic University: new name, your next job",
      "الجامعة السعودية الإلكترونية: اسم جديد وخطوتك المهنية التالية"
    ),
    programAreas: [
      {
        id: "seu-computing",
        title: t("Computing and informatics", "الحوسبة والمعلوماتية"),
        description: t(
          "Bachelor's programmes in information technology, computer science and data science.",
          "بكالوريوس في تقنية المعلومات وعلوم الحاسب وعلوم البيانات."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "seu-business",
        title: t("Business and finance", "الأعمال والمالية"),
        description: t(
          "Management, accounting, finance and e-commerce, with minors and double majors listed.",
          "الإدارة والمحاسبة والمالية والتجارة الإلكترونية، مع خيارات للتخصص الفرعي والمزدوج."
        ),
        leadsTo: [1, 2],
      },
      {
        id: "seu-health",
        title: t("Health sciences", "العلوم الصحية"),
        description: t(
          "Health informatics and public health, not clinical nursing or medicine.",
          "المعلوماتية الصحية والصحة العامة، لا التمريض أو الطب السريري."
        ),
        leadsTo: [1, 3, 4],
      },
      {
        id: "seu-theoretical",
        title: t("Law, language and media", "القانون واللغة والإعلام"),
        description: t(
          "Law, English language and translation, and digital media.",
          "القانون واللغة الإنجليزية والترجمة والإعلام الرقمي."
        ),
        leadsTo: [5],
      },
    ],
    training: {
      heading: t("Training is arranged through your college", "التدريب من خلال كليتك"),
      unit: t("Practical training, Computing and Informatics", "التدريب التعاوني، كلية الحوسبة والمعلوماتية"),
      unitUrl:
        "https://seu.edu.sa/ar/colleges/computing-and-informatics-college/practical-training/",
      unitRole: t(
        "The college page holds the dates, the form and the host conditions. Business students have a similar page with separate programmes by department.",
        "تجد في صفحة الكلية المواعيد والنموذج وشروط الجهات. ولطلاب الأعمال صفحة مشابهة فيها برنامج لكل قسم."
      ),
      facts: [
        {
          label: t("Length in computing", "المدة في الحوسبة"),
          value: t("At least 280 hours over a full semester.", "280 ساعة على الأقل خلال فصل دراسي كامل."),
        },
        {
          label: t("Where", "المكان"),
          value: t("On the employer's premises, not from home.", "في مقر الجهة، لا من المنزل."),
        },
        {
          label: t("How you are assessed", "التقييم"),
          value: t(
            "Two supervisor reports, your own report and a final presentation.",
            "تقريران من المشرف وتقرير منك وعرض في النهاية."
          ),
        },
      ],
    },
    trainingSummary: t(
      "Computing: at least 280 on-site hours over one full semester",
      "الحوسبة: 280 ساعة حضورية على الأقل خلال فصل كامل"
    ),
    fields: {
      computing: t(
        "Information technology, computer science, data science",
        "تقنية المعلومات وعلوم الحاسب وعلوم البيانات"
      ),
      business: t(
        "Management, accounting, finance, e-commerce",
        "الإدارة والمحاسبة والمالية والتجارة الإلكترونية"
      ),
      health: t("Health informatics and public health", "المعلوماتية الصحية والصحة العامة"),
      law: t("Bachelor of Law", "بكالوريوس القانون"),
      languages: t("English language and translation", "اللغة الإنجليزية والترجمة"),
    },
    next: {
      heading: t("Study, work and search at once", "ادرس واعمل وابحث في الوقت نفسه"),
      items: [
        {
          href: "/solutions/job-application-support",
          title: t("Applications on your behalf", "التقديم نيابةً عنك"),
          description: t(
            "Short on evenings? Approve the jobs and we submit them.",
            "وقتك محدود؟ وافق على الوظائف ونحن نرسل الطلبات."
          ),
        },
        {
          href: "/solutions/career-roadmap",
          title: t("Career roadmap", "خارطة الطريق المهنية"),
          description: t(
            "Plan a move from your current job to your new field.",
            "خطط للانتقال من وظيفتك الحالية إلى مجالك الجديد."
          ),
        },
        {
          href: "/industries/technology",
          title: t("Technology sector", "قطاع التقنية"),
          description: t(
            "Entry points for IT and data science graduates.",
            "مداخل القطاع لخريجي تقنية المعلومات وعلوم البيانات."
          ),
        },
        {
          href: "/cities",
          title: t("Job market by city", "سوق العمل حسب المدينة"),
          description: t(
            "Start from your branch: Riyadh, Jeddah or the Eastern Province.",
            "ابدأ من فرعك: الرياض أو جدة أو المنطقة الشرقية."
          ),
        },
      ],
    },
    cta: {
      title: t("Studying after work?", "تدرس بعد الدوام؟"),
      description: t(
        "Whichever branch you belong to, tell us your current job and your major, and we will plan the move between them with you.",
        "أخبرنا بوظيفتك الحالية وتخصصك أينما كان فرعك، ونخطط معك للانتقال بينهما."
      ),
      whatsapp: t(
        "Hello, I study at Saudi Electronic University (now Prince Musaid bin Abdulrahman University) and I would like career help.",
        "السلام عليكم، أدرس في جامعة الأمير مساعد بن عبدالرحمن (الإلكترونية سابقًا) وأرغب في مساعدة مهنية."
      ),
    },
  }
);
