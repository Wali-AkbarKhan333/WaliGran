import { defineUniversity, list, t } from "@/content/universities/shared";

const cooperativeTrainingGuide =
  "https://pnu.edu.sa/ar/Agencies/AcademicAffairs/Lists/Guidelines/Attachments/57/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%88%D9%86%D9%8A%20%D9%86%D9%87%D8%A7%D9%8A%D9%94%D9%8A%20%D8%B9%D8%B1%D8%A8%D9%8A%20%D8%A7%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A%20(3).pdf";

export const princessNourahUniversity = defineUniversity(
  {
    id: "university-princess-nourah",
    slug: "princess-nourah-bint-abdulrahman-university",
    name: t(
      "Princess Nourah bint Abdulrahman University",
      "جامعة الأميرة نورة بنت عبدالرحمن"
    ),
    shortName: t("PNU", "جامعة الأميرة نورة"),
    summary: t(
      "PNU students in computing finish their capstone and co-op in the same final stretch, and the university has its own career advisers and alumnae portal. This guide helps you use all of them before you graduate.",
      "تنهي طالبات الحاسب في جامعة الأميرة نورة مشروع التخرج والتدريب التعاوني في المرحلة الأخيرة نفسها، وللجامعة مرشدات مهنيات وبوابة خاصة بالخريجات. يساعدك هذا الدليل على الاستفادة منها كلها قبل التخرج."
    ),
    description: t(
      "An independent guide to co-op, capstone projects and first jobs for Princess Nourah University students and alumnae in Riyadh.",
      "دليل مستقل للتدريب التعاوني ومشروع التخرج وأول وظيفة لطالبات جامعة الأميرة نورة وخريجاتها في الرياض."
    ),
    category: "comprehensive",
    categoryLabel: t("Comprehensive university for women", "جامعة شاملة للطالبات"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-riyadh",
    foundedYear: 2006,
    website: "https://pnu.edu.sa",
    graduateOpportunities: list(
      [
        "Software or AI developer",
        "Cybersecurity or IT analyst",
        "Biomedical, systems or communications engineer",
        "Supply chain, fintech or HR analyst",
        "Nurse, pharmacist or rehabilitation specialist",
      ],
      [
        "مطورة برمجيات أو ذكاء اصطناعي",
        "محللة أمن سيبراني أو تقنية",
        "مهندسة طبية أو نظم أو اتصالات",
        "محللة سلاسل إمداد أو تقنية مالية أو موارد بشرية",
        "ممرضة أو صيدلانية أو أخصائية تأهيل",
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
    relatedUniversityIds: ["university-king-saud", "university-saudi-electronic"],
    featured: true,
    displayOrder: 5,
    seo: {
      title: t(
        "Princess Nourah University Co-op and Careers | Wali Gran",
        "التدريب التعاوني في جامعة الأميرة نورة والوظائف | واليجران"
      ),
      description: t(
        "For PNU students and alumnae: how co-op approval works, capstone timing, the Alumnae Gate, career guidance sessions and CV examples for Riyadh.",
        "لطالبات جامعة الأميرة نورة وخريجاتها: آلية اعتماد جهة التدريب، وتوقيت مشروع التخرج، وبوابة الخريجات، وجلسات الإرشاد المهني، ومثال للسيرة."
      ),
    },
    guide: [
      {
        id: "pnu-timeline",
        heading: t("Computing: levels 6, 7 and 8", "طالبات الحاسب: المستويات 6 و7 و8"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "In the computer science, information systems, IT, software engineering and AI plans, Capstone 1 falls in level 7, with Capstone 2 and a 6-credit co-op after it. That leaves little room for a job search at the end, so spread it out:",
              "في خطط علوم الحاسب ونظم المعلومات وتقنية المعلومات وهندسة البرمجيات والذكاء الاصطناعي، يأتي مشروع التخرج 1 في المستوى السابع، ثم المشروع 2 والتدريب التعاوني بست ساعات معتمدة. لا يترك ذلك وقتًا كافيًا للبحث عن وظيفة في النهاية، فوزّعي المهام:"
            ),
          },
          {
            type: "table",
            caption: t(
              "A three-level plan for PNU computing students",
              "خطة ثلاثة مستويات لطالبات الحاسب في جامعة الأميرة نورة"
            ),
            head: list(
              ["Level", "In your study plan", "For your career"],
              ["المستوى", "في خطتك الدراسية", "لمسارك المهني"]
            ),
            rows: [
              list(
                [
                  "6",
                  "Core courses that co-op depends on",
                  "First CV draft and one career guidance session",
                ],
                [
                  "السادس",
                  "المقررات الأساسية التي يعتمد عليها التدريب",
                  "مسودة أولى للسيرة وجلسة إرشاد مهني واحدة",
                ]
              ),
              list(
                [
                  "7",
                  "Capstone 1: problem, design, team roles",
                  "Contact co-op hosts and propose one to your department",
                ],
                [
                  "السابع",
                  "مشروع التخرج 1: المشكلة والتصميم وتوزيع الأدوار",
                  "راسلي جهات التدريب واقترحي إحداها على قسمك",
                ]
              ),
              list(
                [
                  "8",
                  "Capstone 2 and co-op",
                  "Update LinkedIn monthly and register in the Alumnae Gate",
                ],
                [
                  "الثامن",
                  "مشروع التخرج 2 والتدريب التعاوني",
                  "حدّثي لينكدإن كل شهر وسجّلي في بوابة الخريجات",
                ]
              ),
            ],
          },
          {
            type: "paragraph",
            text: t(
              "Prerequisites differ by programme, so check your own plan. Engineering works on another calendar: its co-op is for level 10 students.",
              "تختلف المتطلبات السابقة من برنامج إلى آخر، فراجعي خطتك. وللهندسة توقيت مختلف، إذ يخصص التدريب التعاوني لطالبات المستوى العاشر."
            ),
          },
        ],
      },
      {
        id: "pnu-host",
        heading: t("How to propose your own co-op host", "كيف تقترحين جهة التدريب بنفسك؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The university's co-op guide says the college or department normally names the hosts, inside or outside the Kingdom. You may suggest one, but it must be approved before you begin. Make approval easy by sending four things together:",
              "بحسب دليل التدريب التعاوني، تحدد الكلية أو القسم جهات التدريب داخل المملكة أو خارجها. ويمكنك اقتراح جهة بشرط اعتمادها قبل أن تبدئي. سهّلي القرار بإرسال أربعة أشياء معًا:"
            ),
          },
          {
            type: "steps",
            items: list(
              [
                "The host's name, location and what it does.",
                "The name and job title of the person who will supervise you.",
                "Three or four tasks that match courses you have passed.",
                "The dates and working hours the host has agreed to.",
              ],
              [
                "اسم الجهة وموقعها ونشاطها.",
                "اسم المشرفة أو المشرف عليك ومسماه الوظيفي.",
                "ثلاث أو أربع مهام ترتبط بمقررات اجتزتِها.",
                "تاريخ البداية والنهاية وساعات الدوام المتفق عليها.",
              ]
            ),
          },
        ],
      },
      {
        id: "pnu-cv",
        heading: t("Capstone and co-op are two entries", "مشروع التخرج والتدريب بندان منفصلان"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Because they overlap, many students merge them into one vague line. Keep them apart: the capstone shows how you design, co-op shows how you work with others. An invented software engineering example:",
              "لأنهما متزامنان، قد تدمجينهما في سطر واحد غامض. افصلي بينهما: مشروع التخرج يبيّن كيف تصممين، والتدريب يبيّن كيف تعملين مع الآخرين. مثال افتراضي لطالبة هندسة برمجيات:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Final year: completed graduation project and cooperative training successfully.",
              "السنة الأخيرة: أنهيت مشروع التخرج والتدريب التعاوني بنجاح."
            ),
            after: t(
              "Capstone: Arabic reading app for children, led testing with 9 families and rewrote two screens after their notes. Co-op: QA trainee, wrote 40 test cases for a customer portal and logged defects in Jira.",
              "مشروع التخرج: تطبيق قراءة عربي للأطفال، قدت اختباره مع 9 أسر وأعدت تصميم شاشتين بناءً على ملاحظاتهم. التدريب: متدربة جودة، كتبت 40 حالة اختبار لبوابة عملاء وسجّلت الأخطاء في Jira."
            ),
          },
          {
            type: "note",
            text: t(
              "Graduation project guidance at Wali Gran means feedback on your idea, schedule and presentation. Design, code and report remain your team's work.",
              "إرشاد مشروع التخرج لدينا يعني ملاحظات على فكرتك وجدولك وعرضك. أما التصميم والبرمجة والتقرير فتبقى من عمل فريقك."
            ),
          },
        ],
      },
      {
        id: "pnu-health",
        heading: t("Health students have a hospital on campus", "للتخصصات الصحية مستشفى داخل الجامعة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "King Abdullah bin Abdulaziz University Hospital stands on the PNU campus, and training the university's students is part of its purpose. On a CV, list each rotation with the ward, the number of weeks and the procedures you did under supervision. The internship year follows its own rules, not the co-op guide. Outside the hospital, look at clinics, pharmacies, insurers and health technology firms across Riyadh.",
              "يقع مستشفى الملك عبدالله بن عبدالعزيز الجامعي داخل المدينة الجامعية، وتدريب طالبات الجامعة جزء من رسالته. اذكري في سيرتك كل دورة تدريبية مع القسم وعدد الأسابيع والإجراءات التي نفذتِها تحت الإشراف. أما سنة الامتياز فلها ضوابط مستقلة عن دليل التدريب التعاوني. وخارج المستشفى ابحثي في العيادات والصيدليات وشركات التأمين والتقنية الصحية في الرياض."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t("What can I do in the PNU Alumnae Gate?", "ما خدمات بوابة خريجات جامعة الأميرة نورة؟"),
        answer: t(
          "The university says you can upload and update your CV, browse jobs and apply, register for events and courses, and request academic references.",
          "تذكر الجامعة أن بإمكانك رفع سيرتك وتحديثها، وتصفح الوظائف والتقديم عليها، والتسجيل في الفعاليات والدورات، وطلب التوصيات العلمية."
        ),
      },
      {
        question: t("Does PNU offer career guidance sessions?", "هل تقدم الجامعة جلسات إرشاد مهني؟"),
        answer: t(
          "The Student and Career Support Center offers individual and group guidance for students and alumnae, covering CVs, interviews and choosing a direction. Announcements for individual sessions were still open in June 2026.",
          "يقدم مركز الدعم الطلابي والمهني جلسات فردية وجماعية للطالبات والخريجات تشمل السيرة الذاتية والمقابلات وتحديد المسار. وقد أُعلن عن التسجيل في الجلسات الفردية في يونيو 2026."
        ),
      },
      {
        question: t("What do I submit at the end of co-op?", "ما المطلوب بعد انتهاء التدريب التعاوني؟"),
        answer: t(
          "The guide asks for a final report, a presentation and a form where you evaluate the training. Save a version of the report without confidential data for interviews.",
          "يطلب الدليل تقريرًا نهائيًا وعرضًا تقديميًا واستمارة تقيّمين فيها تجربة التدريب. احتفظي بنسخة من التقرير خالية من البيانات السرية لعرضها في المقابلات."
        ),
      },
    ],
    sources: [
      {
        label: t(
          "PNU Cooperative Training Guide, 1446H (PDF)",
          "دليل التدريب التعاوني بجامعة الأميرة نورة، 1446هـ (PDF)"
        ),
        url: cooperativeTrainingGuide,
      },
      {
        label: t("PNU: BSc Computer Science plan", "خطة بكالوريوس علوم الحاسب"),
        url: "https://pnu.edu.sa/en/Faculties/Pages/ProgramDetails.aspx?ProgramCode=IT-BS-COSC",
      },
      {
        label: t("PNU: BSc Software Engineering plan", "خطة بكالوريوس هندسة البرمجيات"),
        url: "https://pnu.edu.sa/en/Faculties/IT/Pages/ProgramDetails.aspx?ProgramCode=IT-BS-SOEN",
      },
      {
        label: t("PNU Engineering: co-op", "كلية الهندسة: التدريب التعاوني"),
        url: "https://pnu.edu.sa/ar/Faculties/EN/Pages/CTraining.aspx",
      },
      {
        label: t("PNU Business: programmes", "كلية إدارة الأعمال: البرامج"),
        url: "https://pnu.edu.sa/en/Faculties/BU/Pages/CollegePrograms.aspx",
      },
      {
        label: t("PNU: launch of the Alumnae Gate", "إطلاق بوابة خريجات جامعة الأميرة نورة"),
        url: "https://pnu.edu.sa/ar/NewsActivities/Pages/news3079.aspx",
      },
      {
        label: t("PNU: career guidance sessions", "جلسات الإرشاد المهني للطالبات والخريجات"),
        url: "https://pnu.edu.sa/ar/NewsActivities/Pages/news2973.aspx",
      },
      {
        label: t("PNU: university hospital", "المستشفى الجامعي"),
        url: "https://pnu.edu.sa/en/centers/kaauh/pages/brief.aspx",
      },
    ],
    publishedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  {
    headline: t(
      "Careers for Princess Nourah University students",
      "المسار المهني لطالبات جامعة الأميرة نورة"
    ),
    programAreas: [
      {
        id: "pnu-computing",
        title: t("Computer sciences", "علوم الحاسب والمعلومات"),
        description: t(
          "Computer science, AI, software engineering, information systems, IT and cybersecurity.",
          "علوم الحاسب والذكاء الاصطناعي وهندسة البرمجيات ونظم المعلومات وتقنية المعلومات والأمن السيبراني."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "pnu-engineering",
        title: t("Engineering", "الهندسة"),
        description: t(
          "Industrial and systems, electrical (communications or electronics) and biomedical engineering.",
          "الهندسة الصناعية والنظم، والكهربائية بمساري الاتصالات والإلكترونيات، والطبية الحيوية."
        ),
        leadsTo: [1, 2],
      },
      {
        id: "pnu-business",
        title: t("Business", "إدارة الأعمال"),
        description: t(
          "Accounting, marketing, human resources, supply chain management, economics and financial technology.",
          "المحاسبة والتسويق والموارد البشرية وإدارة سلاسل الإمداد والاقتصاد والتقنية المالية."
        ),
        leadsTo: [3],
      },
      {
        id: "pnu-health",
        title: t("Health", "التخصصات الصحية"),
        description: t(
          "Medicine, dentistry, pharmacy, nursing, and health and rehabilitation sciences.",
          "الطب وطب الأسنان والصيدلة والتمريض وعلوم الصحة والتأهيل."
        ),
        leadsTo: [4],
      },
    ],
    training: {
      heading: t("Two offices worth knowing early", "جهتان يفيدك التعرف إليهما مبكرًا"),
      unit: t("Student and Career Support Center", "مركز الدعم الطلابي والمهني"),
      unitUrl:
        "https://pnu.edu.sa/ar/Centers/StudentAndCareerSupportCenter/Pages/77.aspx",
      unitRole: t(
        "It houses the career guidance and alumnae departments, so one contact page covers both.",
        "يضم إدارتي الإرشاد المهني والخريجات، وتجدين بيانات التواصل معهما في صفحة واحدة."
      ),
      facts: [
        {
          label: t("Co-op", "التدريب التعاوني"),
          value: t(
            "A separate unit under Academic Affairs, working through your college.",
            "وحدة مستقلة تتبع الشؤون الأكاديمية وتعمل من خلال كليتك."
          ),
        },
        {
          label: t("Before you register", "قبل التسجيل"),
          value: t(
            "Finish the credit units your plan requires and attend the college briefing.",
            "أنهي الوحدات المطلوبة في خطتك واحضري اللقاء التحضيري في الكلية."
          ),
        },
        {
          label: t("After graduation", "بعد التخرج"),
          value: t(
            "Use the Alumnae Gate at graduates.pnu.edu.sa.",
            "استخدمي بوابة الخريجات graduates.pnu.edu.sa."
          ),
        },
      ],
    },
    trainingSummary: t(
      "Computing: a 6-credit co-op in the last levels. Engineering: level 10",
      "الحاسب: تدريب تعاوني بست ساعات معتمدة في المستويات الأخيرة. الهندسة: المستوى العاشر"
    ),
    fields: {
      computing: t(
        "Computer science, AI, software engineering, cybersecurity, IT",
        "علوم الحاسب والذكاء الاصطناعي وهندسة البرمجيات والأمن السيبراني"
      ),
      engineering: t(
        "Industrial and systems, electrical, biomedical",
        "الصناعية والنظم والكهربائية والطبية الحيوية"
      ),
      business: t(
        "Accounting, marketing, HR, supply chain, fintech",
        "المحاسبة والتسويق والموارد البشرية وسلاسل الإمداد والتقنية المالية"
      ),
      health: t(
        "Medicine, dentistry, pharmacy, nursing, rehabilitation",
        "الطب والأسنان والصيدلة والتمريض والتأهيل"
      ),
      law: t("College of Law with its own co-op guide", "كلية القانون ولها دليل تدريب خاص"),
      languages: t("College of Languages", "كلية اللغات"),
    },
    next: {
      heading: t("Where to go from here", "إلى أين بعد ذلك؟"),
      items: [
        {
          href: "/career-paths/data-analyst",
          title: t("Data analyst path", "مسار محلل البيانات"),
          description: t(
            "Open to computing, business and engineering graduates.",
            "مناسب لخريجات الحاسب والأعمال والهندسة."
          ),
        },
        {
          href: "/resources/linkedin-profile-guide",
          title: t("LinkedIn profile guide", "دليل ملف لينكدإن"),
          description: t(
            "Set up your profile while you are still in level 7.",
            "جهّزي ملفك وأنتِ في المستوى السابع."
          ),
        },
        {
          href: "/cities/riyadh",
          title: t("Working in Riyadh", "العمل في الرياض"),
          description: t(
            "What the capital's employers look for by sector.",
            "ما تبحث عنه جهات العمل في العاصمة حسب القطاع."
          ),
        },
        {
          href: "/solutions/interview-preparation",
          title: t("Mock interviews for recent graduates", "مقابلات تجريبية للخريجات"),
          description: t(
            "Practise in Arabic or English with direct feedback.",
            "تدريب بالعربية أو الإنجليزية مع ملاحظات مباشرة."
          ),
        },
      ],
    },
    cta: {
      title: t("Close to level 7 without a co-op host?", "اقترب المستوى السابع ولم تجدي جهة تدريب؟"),
      description: t(
        "Send us your major and two sectors you like. We will help you shortlist hosts and prepare the CV you send them.",
        "أرسلي لنا تخصصك وقطاعين يهمانك، ونساعدك على اختيار جهات مناسبة وتجهيز السيرة التي ترسلينها."
      ),
      whatsapp: t(
        "Hello, I am a student at Princess Nourah University and I would like help with co-op and my CV.",
        "السلام عليكم، أنا طالبة في جامعة الأميرة نورة وأرغب في المساعدة في التدريب التعاوني والسيرة الذاتية."
      ),
    },
  }
);
