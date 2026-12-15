import { defineUniversity, list, t } from "@/content/universities/shared";

export const imamAbdulrahmanUniversity = defineUniversity(
  {
    id: "university-imam-abdulrahman",
    slug: "imam-abdulrahman-bin-faisal-university",
    name: t(
      "Imam Abdulrahman Bin Faisal University",
      "جامعة الإمام عبدالرحمن بن فيصل"
    ),
    shortName: t("IAU", "جامعة الإمام عبدالرحمن بن فيصل"),
    summary: t(
      "IAU trains people for hospitals, labs, design studios and computing teams in the Eastern Province. This guide shows how its career centre and college training units work, and how to describe clinical, engineering and digital work to employers.",
      "تخرّج جامعة الإمام عبدالرحمن بن فيصل كوادر للمستشفيات والمختبرات ومكاتب التصميم وفرق التقنية في المنطقة الشرقية. يوضح هذا الدليل عمل مركز التطوير المهني ووحدات التدريب، وكيف تصف خبرتك السريرية أو الهندسية أو الرقمية لجهات العمل."
    ),
    description: t(
      "An independent guide to co-op, clinical training and first jobs for Imam Abdulrahman Bin Faisal University students in Dammam and Jubail.",
      "دليل مستقل للتدريب التعاوني والسريري وأول وظيفة لطلاب جامعة الإمام عبدالرحمن بن فيصل في الدمام والجبيل."
    ),
    category: "comprehensive",
    categoryLabel: t("Comprehensive university", "جامعة شاملة"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-dammam",
    foundedYear: 1975,
    website: "https://www.iau.edu.sa",
    graduateOpportunities: list(
      [
        "Nurse, pharmacist or resident",
        "Respiratory or anaesthesia technologist",
        "Biomedical equipment engineer",
        "Construction, energy or environmental engineer",
        "AI, security or systems analyst",
        "Accountant, risk or MIS analyst",
      ],
      [
        "ممرض أو صيدلاني أو طبيب مقيم",
        "أخصائي رعاية تنفسية أو تخدير",
        "مهندس أجهزة طبية",
        "مهندس تشييد أو طاقة أو بيئة",
        "محلل ذكاء اصطناعي أو أمن أو نظم",
        "محاسب أو محلل مخاطر أو نظم إدارية",
      ]
    ),
    industryIds: ["industry-energy", "industry-technology"],
    companyIds: ["company-aramco", "company-sabic"],
    cityIds: ["city-dammam"],
    careerPathIds: [
      "career-data-analyst",
      "career-cybersecurity-specialist",
      "career-software-engineer",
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
    relatedUniversityIds: ["university-kfupm", "university-saudi-electronic"],
    featured: true,
    displayOrder: 6,
    seo: {
      title: t(
        "IAU Dammam: Co-op, Training and Careers | Wali Gran",
        "جامعة الإمام عبدالرحمن بن فيصل: التدريب والوظائف | واليجران"
      ),
      description: t(
        "For IAU students in Dammam and Jubail: the Alumni and Career Development Center, co-op by college, graduation projects, and health and tech CV tips.",
        "لطلاب جامعة الإمام عبدالرحمن بن فيصل في الدمام والجبيل: مركز الخريجين والتطوير المهني، والتدريب حسب الكلية، ومشاريع التخرج، ونصائح للسيرة."
      ),
    },
    guide: [
      {
        id: "iau-clinical-cv",
        heading: t("A clinical CV is not a general CV", "السيرة السريرية تختلف عن السيرة العامة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Hospital reviewers need to see quickly where you trained, for how long, and what you may do. Put these above any summary about passion or teamwork:",
              "يحتاج من يراجع السير في المستشفى إلى معرفة مكان تدريبك ومدته وما يُسمح لك بأدائه بسرعة. ضع هذه المعلومات قبل أي حديث عن الشغف أو العمل الجماعي:"
            ),
          },
          {
            type: "list",
            items: list(
              [
                "Licence status: professional classification, registration number or the exam date you have booked.",
                "Life support certificates, with expiry dates.",
                "Each rotation: hospital, unit, number of weeks, type of patients.",
                "Procedures, split into \"performed under supervision\" and \"observed\".",
                "Systems you used for patient records.",
              ],
              [
                "حالة الترخيص: التصنيف المهني أو رقم التسجيل أو موعد الاختبار المحجوز.",
                "شهادات الإنعاش مع تاريخ انتهائها.",
                "كل دورة تدريبية: المستشفى والقسم وعدد الأسابيع ونوع المرضى.",
                "الإجراءات مقسمة إلى «نفذتها تحت الإشراف» و«شاهدتها».",
                "الأنظمة التي استخدمتها للسجلات الطبية.",
              ]
            ),
          },
          {
            type: "paragraph",
            text: t(
              "Here is an invented respiratory care example. Never include a patient's name, file number or photo.",
              "إليك مثالًا افتراضيًا من تخصص الرعاية التنفسية. لا تذكر أبدًا اسم مريض أو رقم ملفه أو صورته."
            ),
          },
          {
            type: "compare",
            before: t(
              "Trained in the ICU and gained experience with ventilators.",
              "تدربت في العناية المركزة واكتسبت خبرة في أجهزة التنفس."
            ),
            after: t(
              "Respiratory care trainee, adult ICU, 8 weeks. Ran ventilator checks every shift under supervision, recorded readings in the hospital system, and presented one weaning case to the unit.",
              "متدربة رعاية تنفسية، العناية المركزة للكبار، 8 أسابيع. أجريت فحص أجهزة التنفس في كل مناوبة تحت الإشراف، وسجّلت القراءات في نظام المستشفى، وقدّمت حالة فطام عن الجهاز أمام القسم."
            ),
          },
        ],
      },
      {
        id: "iau-coop",
        heading: t("Computing and engineering train differently", "تدريب الحاسب غير تدريب الهندسة"),
        blocks: [
          {
            type: "table",
            caption: t(
              "Training and final projects in two IAU colleges",
              "التدريب ومشاريع التخرج في كليتين بجامعة الإمام عبدالرحمن بن فيصل"
            ),
            head: list(
              ["College", "Training", "Final project"],
              ["الكلية", "التدريب", "مشروع التخرج"]
            ),
            rows: [
              list(
                [
                  "Computer Science and IT",
                  "Summer co-op, part of the graduation requirements, with two supervisors",
                  "A proposal course, then an implementation course",
                ],
                [
                  "علوم الحاسب وتقنية المعلومات",
                  "تدريب تعاوني صيفي ضمن متطلبات التخرج بإشراف مزدوج",
                  "مقرر لمقترح المشروع ثم مقرر للتنفيذ",
                ]
              ),
              list(
                [
                  "Engineering (five years)",
                  "Summer training in the fourth year; environmental engineering also trains in the third",
                  "Senior Design I and II in the fifth year",
                ],
                [
                  "الهندسة (خمس سنوات)",
                  "تدريب صيفي في السنة الرابعة، وتتدرب هندسة البيئة في الثالثة أيضًا",
                  "مشروع التصميم 1 و2 في السنة الخامسة",
                ]
              ),
            ],
          },
          {
            type: "note",
            text: t(
              "The computing co-op length is not the same everywhere on the university site: one handbook says 8 weeks, the course page says 12. Ask the college training unit which one applies to your intake.",
              "مدة تدريب الحاسب مختلفة بين صفحات الجامعة: أحد الأدلة يذكر 8 أسابيع وصفحة المقرر تذكر 12 أسبوعًا. اسأل وحدة التدريب في كليتك عن المدة المعتمدة لدفعتك."
            ),
          },
        ],
      },
      {
        id: "iau-projects",
        heading: t("Projects that cross colleges", "أفكار تجمع بين كليتين"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The computing college runs a Graduation Projects and Entrepreneurship Unit and publishes a showcase; past work includes intrusion detection for industrial control systems, which suits the region. IAU's other advantage is having health and design faculties nearby. A nurse who explains a real shift problem is worth more to a software team than a generic idea from the internet. Agree early on who owns the data and who approves its use.",
              "لدى كلية علوم الحاسب وحدة لمشاريع التخرج وريادة الأعمال تنشر أعمال الطلاب، ومنها نظام لكشف الاختراق في أنظمة التحكم الصناعي، وهو موضوع يناسب المنطقة. وميزتك الأخرى وجود كليات صحية وكلية تصميم في الجامعة نفسها. ممرضة تشرح مشكلة حقيقية في المناوبة أنفع لفريق البرمجة من فكرة عامة منقولة. اتفقوا مبكرًا على ملكية البيانات والموافقة على استخدامها."
            ),
          },
          {
            type: "paragraph",
            text: t(
              "Our role is to ask hard questions and help you plan the demo. We do not write code, collect data or draft chapters for students.",
              "دورنا أن نطرح عليك الأسئلة الصعبة ونساعدك على ترتيب العرض. لا نكتب الكود ولا نجمع البيانات ولا نحرر فصول التقرير عن الطلاب."
            ),
          },
        ],
      },
      {
        id: "iau-east",
        heading: t("Dammam, Khobar or Jubail?", "الدمام أم الخبر أم الجبيل؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Health graduates can start from King Fahd Hospital of the University in Al Khobar, which IAU runs, then widen to private hospitals. Jubail has two points in its favour: a female applied medical sciences college with anaesthesia technology, neuroscience technology and respiratory care, and an industrial city full of petrochemical plants, which need environmental, safety and energy engineers. Say in your application which cities you can commute to or relocate to. It is one of the first things a regional employer checks.",
              "يمكن لخريجي التخصصات الصحية البدء بمستشفى الملك فهد الجامعي في الخبر، التابع للجامعة، ثم التوسع إلى المستشفيات الخاصة. وللجبيل ميزتان: كلية علوم طبية تطبيقية للطالبات تضم تقنية التخدير وتقنية علوم الأعصاب والرعاية التنفسية، ومدينة صناعية تضم مصانع بتروكيماويات كثيرة، وفيها مجال لمهندسي البيئة والسلامة والطاقة. اذكر في طلبك المدن التي تستطيع العمل فيها أو الانتقال إليها، فهذا سؤال مبكر لدى جهات المنطقة."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t("How do I book career counselling at IAU?", "كيف أحجز إرشادًا مهنيًا في الجامعة؟"),
        answer: t(
          "The Alumni and Career Development Center takes appointments by email at alumni.career@iau.edu.sa. Its services include choosing a direction, aptitude tests, CV writing and interview practice.",
          "يستقبل مركز الخريجين والتطوير المهني طلبات المواعيد عبر alumni.career@iau.edu.sa، وتشمل خدماته اختيار المسار ومقاييس الميول وكتابة السيرة والاستعداد للمقابلة."
        ),
      },
      {
        question: t(
          "Is the IAU artificial intelligence degree accredited?",
          "هل برنامج الذكاء الاصطناعي في الجامعة معتمد؟"
        ),
        answer: t(
          "The university's programme page says it is accredited by the Computing Accreditation Commission of ABET. You can state that on your CV next to the degree.",
          "تذكر صفحة البرنامج أنه معتمد من لجنة الحوسبة في ABET. يمكنك كتابة ذلك بجانب الدرجة في سيرتك الذاتية."
        ),
      },
      {
        question: t(
          "I have a community college diploma from IAU. What now?",
          "لدي دبلوم من كلية المجتمع في الجامعة. ما الخطوة التالية؟"
        ),
        answer: t(
          "The admission portal says these diplomas in Dammam and Qatif do not continue to a bachelor's degree there. Aim for technician and coordinator roles, and collect one professional certificate in the same field.",
          "تذكر بوابة القبول أن دبلومات كليتي الدمام والقطيف لا تستكمل إلى البكالوريوس. استهدف وظائف الفنيين والمنسقين، وأضف شهادة مهنية واحدة في المجال نفسه."
        ),
      },
    ],
    sources: [
      {
        label: t("IAU: Alumni and Career Development Center", "مركز الخريجين والتطوير المهني"),
        url: "https://www.iau.edu.sa/en/administration/centers/alumni-and-career-development-center",
      },
      {
        label: t("IAU: career mentorship services", "خدمات الإرشاد المهني في المركز"),
        url: "https://www.iau.edu.sa/en/administration/centers/alumni-and-career-development-center/career-mentorship",
      },
      {
        label: t("IAU: cooperative training forum, January 2026", "ملتقى التدريب التعاوني، يناير 2026"),
        url: "https://www.iau.edu.sa/en/news/cooperative-training-forum-to-enhance-students-readiness-second-edition",
      },
      {
        label: t("IAU Computing: co-op handbook (PDF)", "كلية علوم الحاسب: دليل التدريب التعاوني (PDF)"),
        url: "https://www.iau.edu.sa/sites/default/files/resources/comprehensive_handbook_for_cooperative_training_program.pdf",
      },
      {
        label: t("IAU: Cooperative Field Training course", "مقرر التدريب الميداني التعاوني"),
        url: "https://www.iau.edu.sa/en/courses/cooperative-field-training-coop",
      },
      {
        label: t("IAU: BSc Artificial Intelligence", "بكالوريوس الذكاء الاصطناعي"),
        url: "https://www.iau.edu.sa/en/colleges/college-of-computer-science-and-information-technology/programs/bachelor-of-science-in-artificial-intelligence-0",
      },
      {
        label: t("IAU Computing: graduation projects showcase (PDF)", "معرض مشاريع التخرج في كلية الحاسب (PDF)"),
        url: "https://www.iau.edu.sa/sites/default/files/resources/ccsit_-_graduation_projects_showcase.pdf",
      },
      {
        label: t("IAU: environmental engineering self-study report (PDF)", "تقرير الدراسة الذاتية لهندسة البيئة (PDF)"),
        url: "https://www.iau.edu.sa/sites/default/files/resources/abet_enveng_ssr_iau.pdf",
      },
      {
        label: t("IAU: biomedical engineering degree", "بكالوريوس الهندسة الطبية الحيوية"),
        url: "https://www.iau.edu.sa/en/colleges/college-of-engineering/programs/bachelor-of-science-in-biomedical-engineering",
      },
      {
        label: t("IAU Engineering: programmes", "كلية الهندسة: البرامج"),
        url: "https://www.iau.edu.sa/en/colleges/college-of-engineering/programs",
      },
      {
        label: t("IAU: admission portal, colleges", "بوابة القبول: الكليات"),
        url: "https://admitportal.iau.edu.sa/Web/en/Article/Index/32",
      },
      {
        label: t("King Fahd Hospital of the University", "مستشفى الملك فهد الجامعي"),
        url: "https://iau.edu.sa/en/university-hospitals/king-fahd-hospital-of-the-university/about",
      },
      {
        label: t("Saudipedia: Jubail Industrial City", "سعوديبيديا: مدينة الجبيل الصناعية"),
        url: "https://saudipedia.com/en/al-jubayl-industrial-city",
      },
    ],
    publishedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  {
    headline: t(
      "IAU students: from training to Eastern Province jobs",
      "من جامعة الإمام عبدالرحمن بن فيصل إلى سوق الشرقية"
    ),
    programAreas: [
      {
        id: "iau-health",
        title: t("Health", "التخصصات الصحية"),
        description: t(
          "Medicine, dentistry, clinical pharmacy, nursing, public health and applied medical sciences.",
          "الطب وطب الأسنان والصيدلة الإكلينيكية والتمريض والصحة العامة والعلوم الطبية التطبيقية."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "iau-engineering",
        title: t("Engineering", "الهندسة"),
        description: t(
          "Biomedical, construction, energy, environmental, and transportation and traffic engineering.",
          "الهندسة الطبية الحيوية وهندسة التشييد والطاقة والبيئة والنقل والمرور."
        ),
        leadsTo: [2, 3],
      },
      {
        id: "iau-computing",
        title: t("Computing", "الحاسب وتقنية المعلومات"),
        description: t(
          "Computer science, computer information systems, AI, and cybersecurity with digital forensics.",
          "علوم الحاسب ونظم المعلومات الحاسوبية والذكاء الاصطناعي والأمن السيبراني والأدلة الرقمية."
        ),
        leadsTo: [4],
      },
      {
        id: "iau-business",
        title: t("Business", "إدارة الأعمال"),
        description: t(
          "Accounting, banking and finance, management information systems and risk management.",
          "المحاسبة والمصارف والمالية ونظم المعلومات الإدارية وإدارة المخاطر."
        ),
        leadsTo: [4, 5],
      },
    ],
    training: {
      heading: t("One centre, with a unit in your college", "مركز واحد ووحدة في كليتك"),
      unit: t(
        "Alumni and Career Development Center",
        "مركز الخريجين والتطوير المهني"
      ),
      unitUrl:
        "https://www.iau.edu.sa/en/administration/centers/alumni-and-career-development-center",
      unitRole: t(
        "It prepares graduates for working life, helps them look for openings and oversees the alumni units in the colleges.",
        "يهيئ الخريجين للحياة العملية ويساعدهم في البحث عن الفرص، وترتبط به وحدات الخريجين في الكليات."
      ),
      facts: [
        {
          label: t("Recruitment contact", "بريد التوظيف"),
          value: t("Jobs.Alumni@iau.edu.sa", "Jobs.Alumni@iau.edu.sa"),
        },
        {
          label: t("Co-op questions", "أسئلة التدريب التعاوني"),
          value: t(
            "Go to your college's cooperative training unit first, then the central one.",
            "ابدأ بوحدة التدريب التعاوني في كليتك ثم الوحدة المركزية."
          ),
        },
        {
          label: t("In computing co-op", "في تدريب الحاسب"),
          value: t(
            "You have one supervisor at work and one from the college. Agree on tasks with both.",
            "لك مشرف في جهة العمل وآخر من الكلية، فاتفق على المهام معهما."
          ),
        },
      ],
    },
    trainingSummary: t(
      "Computing: summer co-op, length set by your intake. Engineering: summer training, mainly in year four",
      "الحاسب: تعاوني صيفي تختلف مدته حسب الدفعة. الهندسة: تدريب صيفي معظمه في السنة الرابعة"
    ),
    fields: {
      computing: t(
        "Computer science, AI, cybersecurity and digital forensics",
        "علوم الحاسب والذكاء الاصطناعي والأمن السيبراني والأدلة الرقمية"
      ),
      engineering: t(
        "Biomedical, construction, energy, environmental, transportation",
        "الطبية الحيوية والتشييد والطاقة والبيئة والنقل"
      ),
      business: t(
        "Accounting, banking and finance, MIS, risk management",
        "المحاسبة والمالية ونظم المعلومات الإدارية وإدارة المخاطر"
      ),
      health: t(
        "Medicine to public health, plus allied health in Jubail",
        "من الطب إلى الصحة العامة، والعلوم الطبية التطبيقية في الجبيل"
      ),
      law: t("College of Sharia and Law", "كلية الشريعة والقانون"),
      design: t("College of Design, and Architecture and Planning", "كلية التصاميم وكلية العمارة والتخطيط"),
    },
    next: {
      heading: t("Next steps in the Eastern Province", "خطوات تالية في المنطقة الشرقية"),
      items: [
        {
          href: "/cities/dammam",
          title: t("Dammam and Eastern Province jobs", "وظائف الدمام والمنطقة الشرقية"),
          description: t(
            "How the three cities differ for a new graduate.",
            "كيف تختلف مدن المنطقة بالنسبة لخريج جديد."
          ),
        },
        {
          href: "/career-paths/cybersecurity-specialist",
          title: t("Cybersecurity path", "مسار الأمن السيبراني"),
          description: t(
            "For digital forensics students aiming at industrial security.",
            "لطلاب الأدلة الرقمية المهتمين بأمن المنشآت الصناعية."
          ),
        },
        {
          href: "/resources/professional-cv-guide",
          title: t("Professional CV guide", "دليل السيرة الذاتية الاحترافية"),
          description: t(
            "Layout and wording before you send a hospital or company CV.",
            "الترتيب والصياغة قبل إرسال سيرتك لمستشفى أو شركة."
          ),
        },
        {
          href: "/companies/sabic",
          title: t("Applying to SABIC", "التقديم على سابك"),
          description: t(
            "Relevant to engineering and business graduates near Jubail.",
            "يهم خريجي الهندسة والأعمال القريبين من الجبيل."
          ),
        },
      ],
    },
    cta: {
      title: t("Want a second pair of eyes on your CV?", "تريد مراجعة سيرتك قبل إرسالها؟"),
      description: t(
        "Send your rotations, co-op or project notes. We will shape them into a CV a hospital, studio or tech team can read in a minute.",
        "أرسل ملاحظاتك عن الدورات السريرية أو التدريب أو المشروع، ونحوّلها إلى سيرة يفهمها المستشفى أو المكتب أو الفريق التقني بسرعة."
      ),
      whatsapp: t(
        "Hello, I study at Imam Abdulrahman Bin Faisal University and I would like help with my CV.",
        "السلام عليكم، أدرس في جامعة الإمام عبدالرحمن بن فيصل وأرغب في المساعدة في سيرتي الذاتية."
      ),
    },
  }
);
