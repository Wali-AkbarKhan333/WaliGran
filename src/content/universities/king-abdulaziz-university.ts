import { defineUniversity, list, t } from "@/content/universities/shared";

export const kingAbdulazizUniversity = defineUniversity(
  {
    id: "university-king-abdulaziz",
    slug: "king-abdulaziz-university",
    name: t("King Abdulaziz University", "جامعة الملك عبدالعزيز"),
    shortName: t("KAU", "جامعة الملك عبدالعزيز"),
    summary: t(
      "KAU covers more than the usual majors: ships, ports, marine science, tourism and nuclear engineering sit beside computing, business and medicine. This guide links those degrees to first jobs in Jeddah and explains the engineering training choice.",
      "تضم جامعة الملك عبدالعزيز تخصصات يصعب إيجادها مجتمعة: الملاحة والموانئ وعلوم البحار والسياحة والهندسة النووية، إلى جانب الحاسب والأعمال والطب. يربط هذا الدليل هذه التخصصات بأول وظيفة في جدة، ويشرح خيارات التدريب في كلية الهندسة."
    ),
    description: t(
      "An independent guide to training, maritime and tourism careers, and first jobs for King Abdulaziz University students in Jeddah.",
      "دليل مستقل للتدريب والمسارات البحرية والسياحية وأول وظيفة لطلاب جامعة الملك عبدالعزيز في جدة."
    ),
    category: "comprehensive",
    categoryLabel: t("Comprehensive university", "جامعة شاملة"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-jeddah",
    foundedYear: 1967,
    website: "https://www.kau.edu.sa",
    graduateOpportunities: list(
      [
        "Marine officer or port operations officer",
        "Supply chain coordinator",
        "Project, process or site engineer",
        "Software, network or security analyst",
        "Hotel, travel or events coordinator",
        "Clinical or laboratory specialist",
      ],
      [
        "ضابط بحري أو مشغّل موانئ",
        "منسق سلاسل إمداد",
        "مهندس مشاريع أو عمليات أو موقع",
        "محلل برمجيات أو شبكات أو أمن سيبراني",
        "منسق فنادق أو سفر أو فعاليات",
        "أخصائي سريري أو مختبرات",
      ]
    ),
    industryIds: ["industry-technology", "industry-finance"],
    companyIds: ["company-stc"],
    cityIds: ["city-jeddah"],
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
    relatedUniversityIds: ["university-jeddah", "university-king-saud"],
    featured: true,
    displayOrder: 4,
    seo: {
      title: t(
        "King Abdulaziz University Training and Jobs | Wali Gran",
        "التدريب والوظائف لطلاب جامعة الملك عبدالعزيز | واليجران"
      ),
      description: t(
        "KAU training and career guide: summer or 26-week co-op in engineering, maritime and tourism degrees, the readiness centre, and jobs in Jeddah.",
        "دليل التدريب والوظائف في جامعة الملك عبدالعزيز: الصيفي أو التعاوني في الهندسة، والتخصصات البحرية والسياحية، ومركز الجاهزية المهنية، وسوق جدة."
      ),
    },
    guide: [
      {
        id: "kau-390-400",
        heading: t("Engineering: course 390 or course 400?", "طلاب الهندسة: مقرر 390 أم 400؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The Faculty of Engineering lists two ways to train. Summer training is compulsory for everyone, and the longer co-op can replace it together with two electives.",
              "تعرض كلية الهندسة طريقين للتدريب. التدريب الصيفي إلزامي للجميع، ويمكن أن يحل التعاوني الأطول محله مع مقررين اختياريين."
            ),
          },
          {
            type: "table",
            caption: t(
              "Training options in the KAU Faculty of Engineering",
              "خيارات التدريب في كلية الهندسة بجامعة الملك عبدالعزيز"
            ),
            head: list(
              ["", "Summer training (390)", "Co-op (400)"],
              ["", "التدريب الصيفي (390)", "التدريب التعاوني (400)"]
            ),
            rows: [
              list(
                ["Length", "8 to 12 weeks, 400 hours", "26 weeks, 1,040 hours"],
                ["المدة", "8 إلى 12 أسبوعًا، 400 ساعة", "26 أسبوعًا، 1,040 ساعة"]
              ),
              list(
                ["Credits", "2, pass or fail, outside the GPA", "8, counted in the GPA"],
                ["الساعات المعتمدة", "2، ناجح أو راسب ولا تدخل في المعدل", "8 وتدخل في المعدل"]
              ),
              list(
                [
                  "Completed hours needed",
                  "110, or 115 in industrial engineering",
                  "120, with a GPA of 3.00 or more out of 5",
                ],
                [
                  "الساعات المجتازة المطلوبة",
                  "110، أو 115 في الهندسة الصناعية",
                  "120 مع معدل لا يقل عن 3.00 من 5",
                ]
              ),
              list(
                ["Employer's share of the grade", "25 marks of 100", "25 marks of 100"],
                ["نصيب جهة التدريب من الدرجة", "25 من 100", "25 من 100"]
              ),
            ],
          },
          {
            type: "paragraph",
            text: t(
              "Both are full time and cannot be combined with other courses. Pick co-op if you can commit for half a year and want a reference from a manager who has seen you finish something.",
              "كلاهما بدوام كامل ولا يُجمع مع مقررات أخرى. اختر التعاوني إذا كان نصف عام مناسبًا لك وتريد توصية من مدير رآك تنجز عملًا كاملًا."
            ),
          },
        ],
      },
      {
        id: "kau-sea",
        heading: t("Degrees that point to the sea", "تخصصات طريقها البحر"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The Faculty of Maritime Studies teaches nautical science, marine engineering, hydrographic surveying, and supply chains with maritime business. Nautical science takes five years in English and prepares graduates for the national certificate of competence under the international STCW rules. The supply chain degree leads ashore instead: port operations, container terminals, shipping agencies and marine insurance.",
              "تدرّس كلية الدراسات البحرية الملاحة البحرية والهندسة البحرية والمساحة البحرية وسلاسل الإمداد والأعمال البحرية. تمتد الملاحة البحرية خمس سنوات بالإنجليزية وتؤهل للشهادة الوطنية للكفاءة وفق اتفاقية STCW الدولية. أما سلاسل الإمداد فتقود إلى العمل على البر: تشغيل الموانئ ومحطات الحاويات ووكالات الملاحة والتأمين البحري."
            ),
          },
          {
            type: "paragraph",
            text: t(
              "Jeddah Islamic Port is the obvious first search. Shipping groups including DP World have announced logistics parks there with the Saudi Ports Authority, so search by terminal operator, freight forwarder and customs broker, not only by \"port jobs\".",
              "ميناء جدة الإسلامي هو نقطة البداية الطبيعية. أعلنت مجموعات شحن، منها موانئ دبي العالمية، عن مناطق لوجستية فيه بالتعاون مع الهيئة العامة للموانئ. ابحث إذن باسم مشغّل المحطة وشركة الشحن والمخلّص الجمركي، لا بعبارة «وظائف الميناء» وحدها."
            ),
          },
        ],
      },
      {
        id: "kau-cv",
        heading: t("One CV line for each kind of proof", "سطر في السيرة لكل نوع من الإثبات"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Match the proof to the sector. Maritime employers look for certificates, sea time and simulator hours. Hotels and event companies look for guest-facing shifts and languages. Engineering and IT managers look for projects. The line below is an invented example from a supply chain student:",
              "اختر الإثبات المناسب للقطاع. تبحث الجهات البحرية عن الشهادات وساعات الإبحار والمحاكاة، وتبحث الفنادق وشركات الفعاليات عن خبرة خدمة الضيوف واللغات، أما مدراء الهندسة والتقنية فيبحثون عن المشاريع. السطر التالي مثال افتراضي لطالب سلاسل إمداد:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Trainee in a shipping company. Learned about import and export.",
              "متدرب في شركة شحن. تعلّمت عن الاستيراد والتصدير."
            ),
            after: t(
              "Operations trainee, freight forwarder in Jeddah. Checked documents for about 15 import shipments a week, tracked delays in a shared sheet, and reported the three most common missing papers.",
              "متدرب عمليات، شركة شحن في جدة. راجعت مستندات نحو 15 شحنة واردة أسبوعيًا، وتابعت التأخير في ملف مشترك، ورفعت تقريرًا بأكثر ثلاثة مستندات تتأخر."
            ),
          },
        ],
      },
      {
        id: "kau-projects",
        heading: t("Choose a graduation project with a Jeddah user", "اختر مشروع تخرج له مستخدم في جدة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "A project is easier to explain when a real person needs it. A few starting points by faculty:",
              "يسهل شرح المشروع عندما يحتاج إليه شخص حقيقي. هذه نقاط بداية بحسب الكلية:"
            ),
          },
          {
            type: "list",
            items: list(
              [
                "Computing: a queue or booking tool for one small business, tested on site.",
                "Engineering: an energy or water measurement of one building, with a costed fix.",
                "Tourism: a visitor survey in one district and a half-day route based on the answers.",
                "Marine sciences: a clean public dataset with a short note on how it was collected.",
              ],
              [
                "الحاسبات: أداة حجز أو تنظيم طوابير لمنشأة صغيرة واحدة، تُختبر في موقعها.",
                "الهندسة: قياس استهلاك الطاقة أو الماء في مبنى واحد مع حل محدد التكلفة.",
                "السياحة: استبانة زوار في حي واحد ومسار لنصف يوم مبني على الإجابات.",
                "علوم البحار: مجموعة بيانات مرتبة قابلة للنشر مع شرح قصير لطريقة جمعها.",
              ]
            ),
          },
          {
            type: "note",
            text: t(
              "Bring us an idea and we will help you narrow it and plan the weeks. Fieldwork, code and text are yours to do.",
              "أحضر فكرتك ونساعدك على تضييقها وتقسيمها على الأسابيع. أما العمل الميداني والبرمجة والكتابة فمسؤوليتك."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t(
          "What does KAU's Professional Readiness Center do?",
          "ما دور مركز الجاهزية المهنية في جامعة الملك عبدالعزيز؟"
        ),
        answer: t(
          "Its page describes work on the university side: matching programmes to the labour market and building links with companies. For personal help, ask the graduate affairs office in your own faculty as well.",
          "تصف صفحته دورًا على مستوى الجامعة: مواءمة البرامج مع سوق العمل وبناء الصلات مع الشركات. وللمساعدة الشخصية اسأل أيضًا وحدة شؤون الخريجين في كليتك."
        ),
      },
      {
        question: t("Does KAU have a jobs portal?", "هل لدى الجامعة بوابة توظيف؟"),
        answer: t(
          "There is a recruitment portal at jobs.kau.edu.sa. Read each notice carefully to see which jobs it covers, and keep applying outside the university at the same time.",
          "نعم، توجد بوابة توظيف على jobs.kau.edu.sa. اقرأ كل إعلان لتعرف الوظائف التي يشملها، واستمر في التقديم خارج الجامعة في الوقت نفسه."
        ),
      },
      {
        question: t(
          "Is a KAU tourism degree recognised internationally?",
          "هل لكلية السياحة في الجامعة اعتماد دولي؟"
        ),
        answer: t(
          "In December 2026 the university announced full institutional accreditation for the Faculty of Tourism, plus four accredited programmes, from THE-ICE in Australia for five years. Check whether yours is one of the four before you write it on a CV.",
          "أعلنت الجامعة في ديسمبر 2026 حصول كلية السياحة على اعتماد مؤسسي كامل واعتماد أربعة من برامجها لخمس سنوات من مركز THE-ICE في أستراليا. تأكد أن برنامجك من الأربعة قبل ذكره في سيرتك."
        ),
      },
    ],
    sources: [
      {
        label: t("KAU: Professional Readiness Center", "جامعة الملك عبدالعزيز: مركز الجاهزية المهنية"),
        url: "https://kau.edu.sa/ar/page/%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D8%B2%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%D8%A9",
      },
      {
        label: t("KAU Engineering: training programmes", "كلية الهندسة: برنامجا التدريب الصيفي والتعاوني"),
        url: "https://kau.edu.sa/faculty/ar/engineering/page-legacy/training-programs",
      },
      {
        label: t("KAU Engineering: academic departments", "كلية الهندسة: الأقسام الأكاديمية"),
        url: "https://engineering.kau.edu.sa/Pages-Academic-Departments-E.aspx",
      },
      {
        label: t("KAU: Nautical Science", "بكالوريوس الملاحة البحرية"),
        url: "https://kau.edu.sa/en/programs/bachelor-of-nautical-science",
      },
      {
        label: t("KAU: Supply Chains and Maritime Business", "بكالوريوس سلاسل الإمداد والأعمال البحرية"),
        url: "https://kau.edu.sa/en/programs/bachelor-of-supply-chains-maritime-business",
      },
      {
        label: t("KAU: Faculty of Computing and Information Technology", "كلية الحاسبات وتقنية المعلومات"),
        url: "https://kau.edu.sa/faculty/en/cis",
      },
      {
        label: t("KAU: Faculty of Tourism", "كلية السياحة"),
        url: "https://kau.edu.sa/faculty/ar/tourism",
      },
      {
        label: t("KAU: recruitment portal", "بوابة التوظيف في الجامعة"),
        url: "https://jobs.kau.edu.sa/ar",
      },
      {
        label: t("DP World: Jeddah Islamic Port logistics park, 2024", "موانئ دبي العالمية: المنطقة اللوجستية في ميناء جدة، 2024"),
        url: "https://www.dpworld.com/en/news/dp-world-and-mawani-break-ground-on-sar900-million-logistics-park-at-jeddah-islamic-port",
      },
    ],
    publishedAt: "2026-08-18T00:00:00.000Z",
    reviewedAt: "2026-08-18T00:00:00.000Z",
  },
  {
    headline: t(
      "King Abdulaziz University degrees and Jeddah jobs",
      "تخصصات جامعة الملك عبدالعزيز ووظائف جدة"
    ),
    programAreas: [
      {
        id: "kau-maritime",
        title: t("Maritime and marine science", "الدراسات البحرية وعلوم البحار"),
        description: t(
          "Two separate faculties: Maritime Studies for ships and trade, Marine Sciences for oceans and fisheries.",
          "كليتان منفصلتان: الدراسات البحرية للسفن والتجارة، وعلوم البحار للمحيطات والمصايد."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "kau-engineering",
        title: t("Engineering", "الهندسة"),
        description: t(
          "Aerospace, chemical, civil, electrical, industrial, mechanical, mining and nuclear engineering.",
          "الطيران والفضاء والكيميائية والمدنية والكهربائية والصناعية والميكانيكية والتعدين والنووية."
        ),
        leadsTo: [1, 2],
      },
      {
        id: "kau-computing",
        title: t("Computing", "الحاسبات"),
        description: t(
          "Four departments: computer science, information systems, information technology and cybersecurity.",
          "أربعة أقسام: علوم الحاسبات ونظم المعلومات وتقنية المعلومات والأمن السيبراني."
        ),
        leadsTo: [3],
      },
      {
        id: "kau-services",
        title: t("Tourism and health", "السياحة والصحة"),
        description: t(
          "Hospitality, travel and heritage programmes in one faculty, and clinical programmes in medicine, nursing and pharmacy.",
          "الضيافة والسفر والتراث في كلية السياحة، والبرامج السريرية في الطب والتمريض والصيدلة."
        ),
        leadsTo: [4, 5],
      },
    ],
    training: {
      heading: t("Ask the centre and your faculty", "اسأل المركز وكليتك معًا"),
      unit: t("Professional Readiness Center", "مركز الجاهزية المهنية"),
      unitUrl:
        "https://kau.edu.sa/ar/page/%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D8%B2%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%D8%A9",
      unitRole: t(
        "The university-level office that connects academic programmes with employers and labour market needs.",
        "الجهة التي تربط البرامج الأكاديمية على مستوى الجامعة بجهات العمل واحتياجات السوق."
      ),
      facts: [
        {
          label: t("Faculty level", "على مستوى الكلية"),
          value: t(
            "Science and nursing, among others, have their own graduate affairs pages.",
            "لكليات مثل العلوم والتمريض صفحات خاصة بشؤون الخريجين."
          ),
        },
        {
          label: t("Engineering reports", "تقارير الهندسة"),
          value: t(
            "Weekly in summer training. In co-op, one every six weeks plus a monthly log.",
            "أسبوعية في الصيفي، وفي التعاوني تقرير كل ستة أسابيع وسجل شهري."
          ),
        },
        {
          label: t("Minimum from the employer", "الحد الأدنى من جهة التدريب"),
          value: t(
            "You need 15 of the employer's 25 marks to pass, so attendance matters.",
            "تحتاج إلى 15 من 25 درجة لتنجح، فانضباطك في الحضور مهم."
          ),
        },
      ],
    },
    trainingSummary: t(
      "Engineering: 400-hour summer training for all, or a 26-week co-op with a GPA of 3.00 out of 5",
      "الهندسة: تدريب صيفي 400 ساعة للجميع، أو تعاوني 26 أسبوعًا بمعدل 3.00 من 5"
    ),
    fields: {
      computing: t(
        "Computer science, information systems, IT, cybersecurity",
        "علوم الحاسبات ونظم المعلومات وتقنية المعلومات والأمن السيبراني"
      ),
      engineering: t(
        "Includes aerospace, nuclear, mining and marine engineering",
        "تشمل الطيران والنووية والتعدين والهندسة البحرية"
      ),
      business: t("Faculty of Economics and Administration", "كلية الاقتصاد والإدارة"),
      health: t("Medicine, nursing, pharmacy, applied medical sciences", "الطب والتمريض والصيدلة والعلوم الطبية التطبيقية"),
      maritime: t(
        "Nautical science, hydrographic surveying, maritime supply chains",
        "الملاحة البحرية والمساحة البحرية وسلاسل الإمداد البحرية"
      ),
      tourism: t("Hospitality, travel and event management", "إدارة الضيافة والسفر والفعاليات"),
    },
    next: {
      heading: t("Build on your KAU degree", "ابنِ على شهادتك"),
      items: [
        {
          href: "/cities/jeddah",
          title: t("Jobs in Jeddah", "العمل في جدة"),
          description: t(
            "Trade, tourism, health and technology employers in the city.",
            "جهات التجارة والسياحة والصحة والتقنية في المدينة."
          ),
        },
        {
          href: "/career-paths/cybersecurity-specialist",
          title: t("Cybersecurity specialist path", "مسار أخصائي الأمن السيبراني"),
          description: t(
            "For computing students who want a security role.",
            "لطلاب الحاسبات الراغبين في العمل في الأمن السيبراني."
          ),
        },
        {
          href: "/solutions/job-internship-search",
          title: t("Job and training search plan", "خطة البحث عن وظيفة أو تدريب"),
          description: t(
            "Useful for maritime and tourism majors, where job titles vary.",
            "تفيد طلاب البحرية والسياحة لأن مسميات الوظائف متنوعة."
          ),
        },
        {
          href: "/universities/university-of-jeddah",
          title: t("University of Jeddah guide", "دليل جامعة جدة"),
          description: t(
            "The other public university in the city, with its own training platform.",
            "الجامعة الحكومية الأخرى في المدينة، ولها منصة تدريب خاصة."
          ),
        },
      ],
    },
    cta: {
      title: t("A less common major needs a clearer plan", "تخصصك غير شائع؟ خطتك يجب أن تكون أوضح"),
      description: t(
        "Tell us your faculty and whether you want to work at sea, on site or in an office. We will map the job titles to search for.",
        "أخبرنا بكليتك وهل تفضل العمل في البحر أو الميدان أو المكتب، ونحدد معك المسميات الوظيفية التي تبحث بها."
      ),
      whatsapp: t(
        "Hello, I study at King Abdulaziz University and I would like help choosing job titles and training.",
        "السلام عليكم، أدرس في جامعة الملك عبدالعزيز وأرغب في المساعدة في تحديد الوظائف والتدريب المناسب."
      ),
    },
  }
);
