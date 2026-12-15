import { defineUniversity, list, t } from "@/content/universities/shared";

export const kingSaudUniversity = defineUniversity(
  {
    id: "university-king-saud",
    slug: "king-saud-university",
    name: t("King Saud University", "جامعة الملك سعود"),
    shortName: t("KSU", "جامعة الملك سعود"),
    summary: t(
      "At KSU the training rules change from one college to the next. This guide covers what engineering, business and IT students are asked to complete, and how to turn it into a first job in Riyadh.",
      "تختلف شروط التدريب في جامعة الملك سعود من كلية إلى أخرى. يوضح هذا الدليل المطلوب من طلاب الهندسة وإدارة الأعمال وتقنية المعلومات، وكيف تبني على تدريبك لتصل إلى أول وظيفة في الرياض."
    ),
    description: t(
      "An independent guide to co-op training, graduation projects and first jobs for King Saud University students in Riyadh.",
      "دليل مستقل للتدريب التعاوني ومشاريع التخرج وأول وظيفة لطلاب جامعة الملك سعود في الرياض."
    ),
    category: "comprehensive",
    categoryLabel: t("Comprehensive university", "جامعة شاملة"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-riyadh",
    foundedYear: 1957,
    website: "https://ksu.edu.sa",
    graduateOpportunities: list(
      [
        "Software or IT support engineer",
        "Data analyst",
        "Site or maintenance engineer",
        "Accountant or financial analyst",
        "Legal or policy officer",
        "Clinical or laboratory specialist",
      ],
      [
        "مهندس برمجيات أو دعم تقني",
        "محلل بيانات",
        "مهندس موقع أو صيانة",
        "محاسب أو محلل مالي",
        "باحث قانوني أو أخصائي سياسات",
        "أخصائي سريري أو مختبرات",
      ]
    ),
    industryIds: ["industry-technology", "industry-finance", "industry-energy"],
    companyIds: ["company-stc", "company-aramco", "company-sabic"],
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
    relatedUniversityIds: ["university-princess-nourah", "university-prince-sultan"],
    featured: true,
    displayOrder: 1,
    seo: {
      title: t(
        "King Saud University Co-op and Careers | Wali Gran",
        "التدريب التعاوني ووظائف خريجي جامعة الملك سعود | واليجران"
      ),
      description: t(
        "KSU co-op and practical training by college, the official training platform, graduation projects, and how to present them on a CV in Riyadh.",
        "شروط التدريب التعاوني والعملي في كليات جامعة الملك سعود، ومنصة التدريب الرسمية، وكيف تعرض مشروع التخرج والتدريب في سيرتك الذاتية."
      ),
    },
    guide: [
      {
        id: "ksu-plan",
        heading: t(
          "Plan backwards from the hour count",
          "خطّط لتدريبك بدءًا من عدد الساعات"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Training in these colleges opens by completed credit hours, not by year. Find the number in your plan, then count back two semesters. That is when your CV should be ready, so you can contact employers before the placement season.",
              "يُتاح التدريب في هذه الكليات بعدد الساعات المجتازة، لا بالسنة الدراسية. اعرف الرقم المطلوب في خطتك ثم ارجع فصلين إلى الوراء: عندها يجب أن تكون سيرتك الذاتية جاهزة لتراسل الجهات قبل موسم التدريب."
            ),
          },
          {
            type: "table",
            caption: t(
              "Training requirements in three KSU colleges",
              "متطلبات التدريب في ثلاث كليات بجامعة الملك سعود"
            ),
            head: list(
              ["Where you study", "What is required", "Watch out for"],
              ["كليتك أو برنامجك", "المطلوب", "انتبه إلى"]
            ),
            rows: [
              list(
                [
                  "College of Engineering",
                  "Summer practical training opens after 110 completed hours",
                  "No other course may be registered at the same time",
                ],
                [
                  "كلية الهندسة",
                  "يبدأ التدريب العملي الصيفي بعد إنهاء 110 ساعات",
                  "لا يُسمح بتسجيل أي مقرر آخر أثناء التدريب",
                ]
              ),
              list(
                [
                  "College of Business Administration",
                  "320 or 500 training hours depending on your plan, counted as 6 credit hours",
                  "Changing your host needs approval",
                ],
                [
                  "كلية إدارة الأعمال",
                  "320 أو 500 ساعة تدريب حسب خطتك، وتُحتسب 6 ساعات معتمدة",
                  "تغيير جهة التدريب يحتاج إلى موافقة",
                ]
              ),
              list(
                [
                  "BSc in Information Technology",
                  "Field training of at least 8 full-time weeks in the last summer, after 90 credit hours",
                  "The graduation project is separate and runs over two courses",
                ],
                [
                  "بكالوريوس تقنية المعلومات",
                  "تدريب ميداني لا يقل عن 8 أسابيع بدوام كامل في الصيف الأخير، بعد 90 ساعة معتمدة",
                  "مشروع التخرج منفصل ويمتد على مقررين",
                ]
              ),
            ],
          },
        ],
      },
      {
        id: "ksu-cv",
        heading: t(
          "Show the work, not only the KSU name",
          "أبرز ما أنجزته، لا اسم الجامعة فقط"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Two graduates of one department have the same degree line. What separates them is what each one built, measured or fixed. Give your project its own CV entry with a title, your part in it, the tools, and a result someone can check. The example below is invented to show the format.",
              "يتشابه خريجا القسم الواحد في سطر الدرجة العلمية، وما يميّز أحدهما عن الآخر هو ما بناه أو قاسه أو أصلحه. خصّص لمشروعك بندًا مستقلًا في السيرة: العنوان، ودورك، والأدوات، ونتيجة يمكن التحقق منها. المثال التالي افتراضي لتوضيح الصياغة."
            ),
          },
          {
            type: "compare",
            before: t(
              "Graduation project about a booking system. Worked with a team and learned many skills.",
              "مشروع تخرج عن نظام حجز. عملت ضمن فريق واكتسبت مهارات كثيرة."
            ),
            after: t(
              "Clinic booking system, graduation project, team of 4. Designed the database and built the appointment API in Node.js. Tested it with 12 students and removed double bookings in the final version.",
              "نظام حجز مواعيد لعيادة، مشروع تخرج بفريق من 4 طلاب. صمّمت قاعدة البيانات وبرمجت واجهة المواعيد باستخدام Node.js، واختبرناه مع 12 طالبًا وعالجنا تكرار الحجز في النسخة النهائية."
            ),
          },
          {
            type: "paragraph",
            text: t(
              "On LinkedIn, choose King Saud University from the suggested list so you appear among its alumni. Then filter that alumni page by the job you want and see which skills people in it list.",
              "في لينكدإن، اختر جامعة الملك سعود من القائمة المقترحة لتظهر ضمن خريجيها، ثم رشّح صفحة الخريجين بالوظيفة التي تريدها ولاحظ المهارات التي يذكرها العاملون فيها."
            ),
          },
        ],
      },
      {
        id: "ksu-project",
        heading: t(
          "Use the gap between project parts 1 and 2",
          "استفد من الفترة بين جزأي مشروع التخرج"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "In the IT plan, the first project course covers analysis and design and the second completes development. Use the time between them well:",
              "في خطة تقنية المعلومات يغطي مقرر المشروع الأول التحليل والتصميم، ويُستكمل التطوير في الثاني. استغل الفترة بينهما:"
            ),
          },
          {
            type: "steps",
            items: list(
              [
                "Show your design to one person who works in the field and ask what they would cut.",
                "Reduce the scope to the part you can finish and demonstrate.",
                "Publish your own code with a short README, if your supervisor allows it.",
                "Save two screenshots and one measured result for your CV.",
              ],
              [
                "اعرض التصميم على شخص يعمل في المجال واسأله عمّا يمكن حذفه.",
                "قلّص النطاق إلى الجزء الذي تستطيع إنهاءه وعرضه.",
                "انشر الكود الذي كتبته مع ملف README مختصر، إذا سمح مشرفك.",
                "احتفظ بلقطتين للشاشة ونتيجة واحدة مقيسة لسيرتك الذاتية.",
              ]
            ),
          },
          {
            type: "note",
            text: t(
              "We help you choose, scope and explain a project. The research, code and report stay yours; we never write them for you.",
              "نساعدك على اختيار فكرة المشروع وتحديد نطاقه وشرحه. أما البحث والكود والتقرير فمن عملك أنت، ولا نكتبها نيابةً عنك."
            ),
          },
        ],
      },
      {
        id: "ksu-employers",
        heading: t(
          "Where KSU degrees fit in Riyadh",
          "أين تبحث في الرياض حسب تخصصك؟"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Split your search by sector. Computing, business and engineering graduates can look at large companies such as stc and SABIC, both headquartered in the city, then at ministries and authorities, banks, consultancies and contractors. Law graduates should add corporate legal and compliance teams to law firms. Health graduates need a separate hospital list, because clinical jobs also depend on professional classification and registration.",
              "وزّع بحثك حسب القطاع. يبدأ خريجو الحاسب والأعمال والهندسة بالشركات الكبرى مثل stc وسابك، ومقراهما الرئيسيان في المدينة، ثم الوزارات والهيئات والبنوك وشركات الاستشارات والمقاولات. ويضيف خريجو القانون إدارات الالتزام والشؤون القانونية في الشركات إلى مكاتب المحاماة. أما خريجو التخصصات الصحية فيحتاجون إلى قائمة مستقلة بالمستشفيات، لأن الوظائف السريرية مرتبطة أيضًا بالتصنيف والتسجيل المهني."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t(
          "Can I find my own training place at KSU?",
          "هل يمكنني إيجاد جهة التدريب بنفسي في جامعة الملك سعود؟"
        ),
        answer: t(
          "Yes, in the two colleges we checked. Engineering gives you a request form to send to a company you choose, and Business lets you propose a host. The department must approve the place before you start.",
          "نعم في الكليتين اللتين راجعناهما. توفر كلية الهندسة نموذج طلب ترسله إلى الجهة التي تختارها، وتسمح كلية إدارة الأعمال باقتراح جهة. ويلزم اعتماد القسم قبل أن تبدأ."
        ),
      },
      {
        question: t(
          "Can KSU business students do co-op abroad?",
          "هل يُسمح لطلاب إدارة الأعمال بالتدريب خارج السعودية؟"
        ),
        answer: t(
          "The college rules allow training inside or outside Saudi Arabia if the department and the college approve the host.",
          "تسمح ضوابط الكلية بالتدريب داخل المملكة أو خارجها بشرط موافقة القسم والكلية على الجهة."
        ),
      },
      {
        question: t(
          "Should I put my GPA on my CV?",
          "هل أكتب المعدل التراكمي في السيرة الذاتية؟"
        ),
        answer: t(
          "Write it when the employer asks for it or when it helps you, and always state the scale, for example 4.3 out of 5. If it is low, lead with training and projects and answer honestly when asked.",
          "اكتبه إذا طلبته الجهة أو كان في صالحك، واذكر المقياس دائمًا، مثل 4.3 من 5. وإن كان منخفضًا فابدأ بالتدريب والمشاريع، وأجب بصدق إذا سُئلت عنه."
        ),
      },
    ],
    sources: [
      {
        label: t(
          "KSU: Cooperative Training Platform",
          "جامعة الملك سعود: منصة التدريب التعاوني"
        ),
        url: "https://alumni.ksu.edu.sa/en/node/2918",
      },
      {
        label: t("KSU: science colleges", "جامعة الملك سعود: الكليات العلمية"),
        url: "https://ksu.edu.sa/en/science-colleges",
      },
      {
        label: t("KSU: health colleges", "جامعة الملك سعود: الكليات الصحية"),
        url: "https://ksu.edu.sa/en/health-colleges",
      },
      {
        label: t("KSU: humanities colleges", "جامعة الملك سعود: الكليات الإنسانية"),
        url: "https://ksu.edu.sa/en/humanities-colleges",
      },
      {
        label: t("KSU: bachelor's admission and programmes", "جامعة الملك سعود: القبول وبرامج البكالوريوس"),
        url: "https://dar.ksu.edu.sa/en/ksu-admission",
      },
      {
        label: t("KSU Engineering: training procedure", "كلية الهندسة: آلية التدريب"),
        url: "https://engineering.ksu.edu.sa/ar/node/5551",
      },
      {
        label: t(
          "KSU Business: co-op regulations",
          "كلية إدارة الأعمال: ضوابط التدريب التعاوني"
        ),
        url: "https://cba.ksu.edu.sa/en/node/8434",
      },
      {
        label: t(
          "KSU Information Technology plan 2026 (PDF)",
          "خطة برنامج تقنية المعلومات 2026 (PDF)"
        ),
        url: "https://ccis.ksu.edu.sa/sites/ccis.ksu.edu.sa/files/users/user410/BSIT-Plan-Arabic%202026.pdf",
      },
      {
        label: t("SABIC: headquarters", "سابك: المقر الرئيسي"),
        url: "https://www.sabic.com/en/locations/5604-saudi-arabia-saudi-basic-industries-corporation-hq",
      },
      {
        label: t("stc: about the company", "stc: عن الشركة"),
        url: "https://www.stc.com/en/investors.html",
      },
    ],
    publishedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
  {
    headline: t(
      "From King Saud University to your first job",
      "من جامعة الملك سعود إلى أول وظيفة"
    ),
    programAreas: [
      {
        id: "ksu-computing",
        title: t("Computing", "الحاسب والمعلومات"),
        description: t(
          "Computer science, software engineering, computer engineering, information systems and IT in one college.",
          "علوم الحاسب وهندسة البرمجيات وهندسة الحاسب ونظم المعلومات وتقنية المعلومات في كلية واحدة."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "ksu-engineering",
        title: t("Engineering", "الهندسة"),
        description: t(
          "Civil, electrical, mechanical, chemical, petroleum and industrial engineering.",
          "الهندسة المدنية والكهربائية والميكانيكية والكيميائية والبترول والصناعية."
        ),
        leadsTo: [1, 2],
      },
      {
        id: "ksu-business",
        title: t("Business and law", "الأعمال والقانون"),
        description: t(
          "The College of Business Administration runs its own co-op unit. Law sits in the College of Law and Political Sciences.",
          "لكلية إدارة الأعمال وحدة تدريب تعاوني خاصة بها، ويُدرّس القانون في كلية الحقوق والعلوم السياسية."
        ),
        leadsTo: [1, 3, 4],
      },
      {
        id: "ksu-health",
        title: t("Health", "التخصصات الصحية"),
        description: t(
          "Medicine, dentistry, pharmacy, nursing, applied medical sciences and emergency medical services.",
          "الطب وطب الأسنان والصيدلة والتمريض والعلوم الطبية التطبيقية والخدمات الطبية الطارئة."
        ),
        leadsTo: [5],
      },
    ],
    training: {
      heading: t(
        "Start with KSU's own training platform",
        "ابدأ بمنصة التدريب في الجامعة"
      ),
      unit: t(
        "Cooperative Training Unit, Alumni Center",
        "وحدة التدريب التعاوني، مركز الخريجين"
      ),
      unitUrl: "https://alumni.ksu.edu.sa/en/node/2918",
      unitRole: t(
        "It runs an online platform where you search and apply for openings posted by public and private employers.",
        "تدير منصة إلكترونية تبحث فيها عن الفرص التي تعلنها الجهات الحكومية والخاصة وتتقدم إليها."
      ),
      facts: [
        {
          label: t("Before you start", "قبل البدء"),
          value: t(
            "Engineering issues an official start letter after your department approves the training programme.",
            "تصدر كلية الهندسة خطاب مباشرة رسميًا بعد أن يعتمد قسمك البرنامج التدريبي."
          ),
        },
        {
          label: t("During training", "أثناء التدريب"),
          value: t(
            "Engineering asks for weekly reports, so note your tasks every day.",
            "تطلب كلية الهندسة تقارير أسبوعية، فدوّن مهامك يوميًا."
          ),
        },
        {
          label: t("At the end", "في الختام"),
          value: t(
            "A final report and a presentation. Both are raw material for your CV.",
            "تقرير نهائي وعرض، وكلاهما مادة جاهزة لسيرتك الذاتية."
          ),
        },
      ],
    },
    trainingSummary: t(
      "Set by college: engineering opens after 110 hours; business asks for 320 or 500 training hours",
      "حسب الكلية: الهندسة بعد 110 ساعات مجتازة، وإدارة الأعمال 320 أو 500 ساعة تدريب"
    ),
    fields: {
      computing: t(
        "Computer science, software engineering, IT and information systems",
        "علوم الحاسب وهندسة البرمجيات وتقنية ونظم المعلومات"
      ),
      engineering: t(
        "Civil, electrical, mechanical, chemical, petroleum, industrial",
        "مدنية وكهربائية وميكانيكية وكيميائية وبترول وصناعية"
      ),
      business: t("College of Business Administration", "كلية إدارة الأعمال"),
      health: t(
        "Medicine, dentistry, pharmacy, nursing, applied medical sciences",
        "الطب والأسنان والصيدلة والتمريض والعلوم الطبية التطبيقية"
      ),
      law: t("College of Law and Political Sciences", "كلية الحقوق والعلوم السياسية"),
      design: t("College of Architecture and Planning", "كلية العمارة والتخطيط"),
      languages: t("College of Language Sciences", "كلية علوم اللغات"),
      tourism: t("College of Tourism and Archeology", "كلية السياحة والآثار"),
    },
    next: {
      heading: t("Next steps for KSU students", "خطوتك التالية كطالب في جامعة الملك سعود"),
      items: [
        {
          href: "/cities/riyadh",
          title: t("Jobs in Riyadh", "العمل في الرياض"),
          description: t(
            "Sectors and employers in the city around your campus.",
            "القطاعات وجهات العمل في المدينة المحيطة بجامعتك."
          ),
        },
        {
          href: "/career-paths/software-engineer",
          title: t("Software engineer path", "مسار مهندس البرمجيات"),
          description: t(
            "For computing students: skills, projects and entry roles.",
            "لطلاب الحاسب: المهارات والمشاريع ووظائف البداية."
          ),
        },
        {
          href: "/solutions/cv-writing",
          title: t("CV writing", "كتابة السيرة الذاتية"),
          description: t(
            "We turn your training and project into clear CV entries.",
            "نحوّل تدريبك ومشروعك إلى بنود واضحة في السيرة."
          ),
        },
        {
          href: "/solutions/final-year-project-guidance",
          title: t("Graduation project guidance", "إرشاد مشروع التخرج"),
          description: t(
            "Scope, plan and presentation, with the work staying yours.",
            "النطاق والخطة والعرض، ويبقى التنفيذ من عملك."
          ),
        },
      ],
    },
    cta: {
      title: t(
        "Not sure where your KSU degree fits?",
        "لا تعرف أين يناسبك تخصصك؟"
      ),
      description: t(
        "Tell us your college, your completed hours and the job you have in mind. We will help you plan training, projects and applications.",
        "أخبرنا بكليتك وعدد ساعاتك المجتازة والوظيفة التي تفكر فيها، ونساعدك على ترتيب التدريب والمشاريع والتقديم."
      ),
      whatsapp: t(
        "Hello, I study at King Saud University and I would like career guidance.",
        "السلام عليكم، أدرس في جامعة الملك سعود وأرغب في إرشاد مهني."
      ),
    },
  }
);
