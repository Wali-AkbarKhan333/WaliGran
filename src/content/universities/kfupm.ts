import { defineUniversity, list, t } from "@/content/universities/shared";

export const kfupm = defineUniversity(
  {
    id: "university-kfupm",
    slug: "king-fahd-university-petroleum-minerals",
    name: t(
      "King Fahd University of Petroleum and Minerals",
      "جامعة الملك فهد للبترول والمعادن"
    ),
    shortName: t("KFUPM", "جامعة الملك فهد للبترول والمعادن"),
    summary: t(
      "Co-op for 28 weeks, an internship for 16, or summer training for 8: the route you take at KFUPM decides what you can prove on your CV. Here is how to choose it and use it.",
      "تدريب تعاوني لمدة 28 أسبوعًا، أو تدريب لفصل كامل 16 أسبوعًا، أو تدريب صيفي 8 أسابيع. المسار الذي تسلكه في جامعة الملك فهد يحدد ما تستطيع إثباته في سيرتك الذاتية، وهنا نوضح كيف تختاره وتستفيد منه."
    ),
    description: t(
      "An independent guide to co-op, internship, summer training and first jobs for KFUPM students in Dhahran.",
      "دليل مستقل للتدريب التعاوني والصيفي وأول وظيفة لطلاب جامعة الملك فهد للبترول والمعادن في الظهران."
    ),
    category: "science-and-engineering",
    categoryLabel: t("Science and engineering university", "جامعة علوم وهندسة"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-dammam",
    foundedYear: 1963,
    website: "https://www.kfupm.edu.sa",
    graduateOpportunities: list(
      [
        "Process or petroleum engineer",
        "Field or reliability engineer",
        "Project or planning engineer",
        "Software or control systems engineer",
        "Data analyst",
        "Financial or operations analyst",
      ],
      [
        "مهندس عمليات أو بترول",
        "مهندس ميداني أو موثوقية",
        "مهندس مشاريع أو تخطيط",
        "مهندس برمجيات أو أنظمة تحكم",
        "محلل بيانات",
        "محلل مالي أو عمليات",
      ]
    ),
    industryIds: ["industry-energy", "industry-technology"],
    companyIds: ["company-aramco", "company-sabic"],
    cityIds: ["city-dammam"],
    careerPathIds: ["career-software-engineer", "career-data-analyst"],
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
    relatedUniversityIds: ["university-imam-abdulrahman", "university-king-saud"],
    featured: true,
    displayOrder: 2,
    seo: {
      title: t(
        "KFUPM Co-op, Summer Training and Jobs | Wali Gran",
        "التدريب التعاوني والصيفي في جامعة الملك فهد | واليجران"
      ),
      description: t(
        "KFUPM co-op, internship and summer training compared, how Tadreeb works, what to show from your senior design project, and who is near Dhahran.",
        "مقارنة بين التدريب التعاوني والصيفي في جامعة الملك فهد للبترول والمعادن، ومنصة تدريب، وطريقة عرض مشروع التخرج، وجهات العمل قرب الظهران."
      ),
    },
    guide: [
      {
        id: "kfupm-route",
        heading: t(
          "Co-op, internship or summer training?",
          "أي مسار تدريب يناسبك؟"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "KFUPM describes three formats to employers. Your department decides which ones count in your degree plan, so check the bulletin for your major before you promise a company your dates.",
              "تعرض الجامعة على جهات العمل ثلاثة أنواع من التدريب، ويحدد قسمك ما يُحتسب منها في خطتك. راجع نشرة تخصصك قبل أن تتفق مع شركة على المواعيد."
            ),
          },
          {
            type: "table",
            caption: t("Training formats at KFUPM", "أنواع التدريب في جامعة الملك فهد"),
            head: list(
              ["Format", "Length", "Best use"],
              ["النوع", "المدة", "متى يفيدك أكثر"]
            ),
            rows: [
              list(
                [
                  "Co-op",
                  "28 weeks",
                  "Following one problem from start to finish at a single employer",
                ],
                [
                  "التدريب التعاوني (Co-op)",
                  "28 أسبوعًا",
                  "متابعة مشكلة واحدة من البداية إلى النهاية في جهة واحدة",
                ]
              ),
              list(
                [
                  "Internship",
                  "16 weeks",
                  "A full semester in industry. In chemical engineering you find the place yourself",
                ],
                [
                  "تدريب الفصل الكامل (Internship)",
                  "16 أسبوعًا",
                  "فصل كامل في الصناعة. في الهندسة الكيميائية تبحث عن الجهة بنفسك",
                ]
              ),
              list(
                [
                  "Summer training",
                  "8 weeks",
                  "Testing a sector. Set one small goal you can finish",
                ],
                [
                  "التدريب الصيفي",
                  "8 أسابيع",
                  "تجربة قطاع معين. حدد هدفًا صغيرًا يمكنك إنجازه",
                ]
              ),
            ],
          },
        ],
      },
      {
        id: "kfupm-numbers",
        heading: t("Write engineering work in numbers", "اكتب عملك الهندسي بالأرقام"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "An engineer reading your CV looks for the system, the method and the scale. \"Assisted the maintenance team\" gives none of them. Name the equipment, the standard or software you used, and what changed. Leave out anything your host treats as confidential. Here is an invented mechanical engineering example:",
              "المهندس الذي يقرأ سيرتك يبحث عن النظام والطريقة والحجم، وعبارة «ساعدت فريق الصيانة» لا تذكر أيًا منها. سمِّ المعدة والمعيار أو البرنامج المستخدم وما الذي تغيّر، واستبعد ما تعدّه الجهة سريًا. إليك مثالًا افتراضيًا من الهندسة الميكانيكية:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Co-op trainee. Helped engineers with pumps and attended site visits.",
              "متدرب تعاوني. ساعدت المهندسين في أعمال المضخات وحضرت زيارات ميدانية."
            ),
            after: t(
              "Co-op trainee, rotating equipment. Logged vibration readings for 18 pumps over 10 weeks, grouped the repeat faults in Excel, and presented a list of 3 units to inspect first.",
              "متدرب تعاوني، المعدات الدوّارة. سجّلت قراءات الاهتزاز لـ 18 مضخة خلال 10 أسابيع، وصنّفت الأعطال المتكررة في Excel، وقدّمت قائمة بثلاث وحدات تُفحص أولًا."
            ),
          },
        ],
      },
      {
        id: "kfupm-expo",
        heading: t(
          "Make your senior design project readable",
          "اجعل مشروع التخرج مفهومًا لغير المختص"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "KFUPM holds a yearly graduation project exhibition. The December 2026 edition showed 50 projects by teams from mixed majors, and the teams spoke to relevant companies to check that the problem was real. That habit is worth copying even if you do not exhibit.",
              "تقيم الجامعة معرضًا سنويًا لمشاريع التخرج. عرضت نسخة ديسمبر 2026 خمسين مشروعًا لفرق من تخصصات مختلفة، وتواصلت الفرق مع شركات ذات صلة للتحقق من المشكلة التي تعالجها. هذه عادة تستحق التطبيق حتى لو لم تشارك في المعرض."
            ),
          },
          {
            type: "list",
            items: list(
              [
                "Write the problem in one sentence that a recruiter with no engineering background can follow.",
                "State your own part. In a mixed team, nobody can guess who did the modelling and who built the prototype.",
                "Prepare a one-page PDF with a drawing or photo, the test you ran and its result.",
                "Add it to the Featured section of your LinkedIn profile.",
              ],
              [
                "اكتب المشكلة في جملة واحدة يفهمها مسؤول توظيف غير مهندس.",
                "حدد دورك بوضوح، فلا أحد يستطيع تخمين من أعدّ النموذج الحسابي ومن بنى النموذج الأولي.",
                "جهّز صفحة PDF واحدة فيها رسم أو صورة والاختبار الذي أجريتموه ونتيجته.",
                "أضفها إلى قسم «المميّز» في ملفك على لينكدإن.",
              ]
            ),
          },
          {
            type: "note",
            text: t(
              "Our project guidance covers the idea, the plan and the presentation. Calculations, models and writing must be your team's own.",
              "يشمل إرشادنا الفكرة والخطة والعرض. أما الحسابات والنماذج والكتابة فيجب أن تكون من عمل فريقك."
            ),
          },
        ],
      },
      {
        id: "kfupm-employers",
        heading: t("Employers close to campus", "جهات عمل قريبة من الجامعة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Dhahran Techno Valley, linked to the university, lists SLB, Baker Hughes, Halliburton, Honeywell, Yokogawa and Schneider Electric among its organisations. Saudi Aramco's headquarters is also in Dhahran. Do not stop at the names everyone knows: contractors, inspection firms and equipment suppliers in Dammam and Jubail are worth a place on your list too.",
              "يذكر وادي الظهران للتقنية، المرتبط بالجامعة، من بين الجهات العاملة معه: إس إل بي وبيكر هيوز وهاليبرتون وهانيويل ويوكوجاوا وشنايدر إلكتريك. ويقع المقر الرئيسي لأرامكو السعودية في الظهران أيضًا. لا تكتفِ بالأسماء المشهورة، وأضف إلى قائمتك شركات المقاولات والفحص وتوريد المعدات في الدمام والجبيل."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t("What is Tadreeb at KFUPM?", "ما منصة «تدريب» في جامعة الملك فهد؟"),
        answer: t(
          "It is the university's training website. Companies register there and post co-op, internship and summer openings, and students follow it for opportunities.",
          "هي موقع التدريب الخاص بالجامعة. تسجل فيه الشركات وتعلن فرصها التدريبية بأنواعها، ويتابعه الطلاب لمعرفة الجديد."
        ),
      },
      {
        question: t(
          "Can summer training be my last semester?",
          "هل يصلح التدريب الصيفي أن يكون آخر فصل لي؟"
        ),
        answer: t(
          "Not in mechanical engineering. The department says you need at least one semester after it, 65 earned credit hours, and a cumulative GPA above 2. Other departments set their own rules.",
          "لا في الهندسة الميكانيكية. يشترط القسم أن يبقى لك فصل واحد على الأقل بعده، مع 65 ساعة مكتسبة ومعدل تراكمي أعلى من 2. وللأقسام الأخرى شروطها."
        ),
      },
      {
        question: t("Does KFUPM have a career fair?", "هل تقيم جامعة الملك فهد يومًا للمهنة؟"),
        answer: t(
          "Yes. The September 2025 fair brought together 100 organisations, with two of its three days reserved for students and alumni. Check the university's events page for the next date.",
          "نعم. جمع معرض سبتمبر 2025 مئة جهة، وخُصص يومان من أيامه الثلاثة للطلاب والخريجين. راجع صفحة فعاليات الجامعة لمعرفة الموعد القادم."
        ),
      },
      {
        question: t(
          "I study business at KFUPM. Is co-op different?",
          "أدرس في كلية الأعمال. هل يختلف التدريب التعاوني؟"
        ),
        answer: t(
          "The length is the same, 28 continuous weeks over one regular semester and one summer. The Business School counts it as 6 credit hours and expects you to study a business problem and recommend practical solutions.",
          "المدة نفسها: 28 أسبوعًا متصلة تشمل فصلًا اعتياديًا وصيفًا. وتحتسبه كلية الأعمال 6 ساعات معتمدة، وتتوقع منك دراسة مشكلة عمل واقتراح حلول عملية."
        ),
      },
    ],
    sources: [
      {
        label: t("KFUPM: colleges and departments", "جامعة الملك فهد: الكليات والأقسام"),
        url: "https://www.kfupm.edu.sa/study/colleges",
      },
      {
        label: t(
          "KFUPM Tadreeb: invitation to employers (PDF)",
          "منصة تدريب: دعوة جهات العمل (PDF)"
        ),
        url: "https://tadreeb.kfupm.edu.sa/media/documents/Training_Invitation-233_5vSGnmL.pdf",
      },
      {
        label: t("KFUPM Business School: cooperative work", "كلية الأعمال: العمل التعاوني"),
        url: "https://kbs.kfupm.edu.sa/academics/coop/",
      },
      {
        label: t(
          "KFUPM Mechanical Engineering: summer training",
          "قسم الهندسة الميكانيكية: التدريب الصيفي"
        ),
        url: "https://me.kfupm.edu.sa/prospective-students/training-program-(summer-training)",
      },
      {
        label: t(
          "KFUPM Chemical Engineering: training",
          "قسم الهندسة الكيميائية: التدريب"
        ),
        url: "https://che.kfupm.edu.sa/prospective-students/summer-training",
      },
      {
        label: t(
          "KFUPM News: Design Expo, December 2026",
          "أخبار الجامعة: معرض المشاريع، ديسمبر 2026"
        ),
        url: "https://news.kfupm.edu.sa/news/50-innovative-projects-on-display-at-the-design-expo/382/",
      },
      {
        label: t("KFUPM News: Career Fair 2025", "أخبار الجامعة: يوم المهنة 2025"),
        url: "https://news.kfupm.edu.sa/news/career-fair-2025-opens-with-new-opportunities/189/",
      },
      {
        label: t("Dhahran Techno Valley", "وادي الظهران للتقنية"),
        url: "https://dtv.sa/",
      },
      {
        label: t("Aramco: offices and facilities", "أرامكو: المكاتب والمرافق"),
        url: "https://www.aramco.com/en/about-us/our-offices-and-facilities",
      },
    ],
    publishedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
  {
    headline: t(
      "KFUPM training, projects and first jobs",
      "التدريب وأول وظيفة لطلاب جامعة الملك فهد"
    ),
    campus: t("Dhahran", "الظهران"),
    programAreas: [
      {
        id: "kfupm-energy",
        title: t("Petroleum and geosciences", "البترول وعلوم الأرض"),
        description: t(
          "Petroleum engineering and geosciences share one college with a petroleum research centre.",
          "تجمع كلية واحدة هندسة البترول وعلوم الأرض ومركزًا لأبحاث البترول."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "kfupm-engineering",
        title: t("Engineering and chemicals", "الهندسة والكيمياء"),
        description: t(
          "Aerospace, electrical, mechanical, control, chemical, materials and bioengineering, plus civil and architectural engineering.",
          "هندسة الطيران والكهرباء والميكانيكا والتحكم والكيمياء والمواد والهندسة الحيوية، إضافة إلى المدنية والمعمارية."
        ),
        leadsTo: [0, 1, 2, 3],
      },
      {
        id: "kfupm-computing",
        title: t("Computing and mathematics", "الحوسبة والرياضيات"),
        description: t(
          "Computer science, computer engineering and mathematics, in the same college as industrial and systems engineering.",
          "علوم الحاسب وهندسته والرياضيات، ومعها في الكلية نفسها الهندسة الصناعية والنظم."
        ),
        leadsTo: [2, 3, 4],
      },
      {
        id: "kfupm-business",
        title: t("Business", "الأعمال"),
        description: t(
          "Accounting and finance, management and marketing, and information systems and operations management.",
          "المحاسبة والمالية، والإدارة والتسويق، ونظم المعلومات وإدارة العمليات."
        ),
        leadsTo: [4, 5],
      },
    ],
    training: {
      heading: t("Tadreeb is where training starts", "يبدأ تدريبك من منصة «تدريب»"),
      unit: t("Tadreeb, the KFUPM training portal", "منصة «تدريب» في جامعة الملك فهد"),
      unitUrl: "https://tadreeb.kfupm.edu.sa",
      unitRole: t(
        "Employers post openings there. Your company supervisor and your academic adviser both evaluate your performance.",
        "تعلن فيها جهات العمل فرصها، ويقيّم أداءك مشرف الشركة والمشرف الأكاديمي معًا."
      ),
      facts: [
        {
          label: t("Who finds the place", "من يبحث عن الجهة؟"),
          value: t(
            "For summer training in mechanical engineering, you do. Start early.",
            "في التدريب الصيفي بقسم الميكانيكا أنت المسؤول، فابدأ مبكرًا."
          ),
        },
        {
          label: t("Reports", "التقارير"),
          value: t(
            "Chemical engineering interns submit them in weeks 5, 9 and 13.",
            "يسلّمها متدربو الهندسة الكيميائية في الأسابيع 5 و9 و13."
          ),
        },
        {
          label: t("Company evaluation", "تقييم الشركة"),
          value: t(
            "In that internship it counts towards the course grade, so ask for feedback early.",
            "يدخل في درجة المقرر لديهم، فاطلب ملاحظات مشرفك مبكرًا."
          ),
        },
      ],
    },
    trainingSummary: t(
      "28-week co-op, 16-week internship or 8-week summer training, depending on your plan",
      "تعاوني 28 أسبوعًا أو فصل كامل 16 أسبوعًا أو صيفي 8 أسابيع، حسب الخطة"
    ),
    fields: {
      computing: t("Computer science and computer engineering", "علوم الحاسب وهندسة الحاسب"),
      engineering: t(
        "Petroleum, mechanical, electrical, aerospace, chemical, civil",
        "البترول والميكانيكا والكهرباء والطيران والكيمياء والمدنية"
      ),
      business: t("KFUPM Business School", "كلية الأعمال في الجامعة"),
      design: t(
        "Architecture, city design and integrated design",
        "العمارة وتصميم المدن والتصميم المتكامل"
      ),
    },
    next: {
      heading: t("Continue from Dhahran", "أكمل من الظهران"),
      items: [
        {
          href: "/industries/energy",
          title: t("Energy sector careers", "وظائف قطاع الطاقة"),
          description: t(
            "Roles beyond drilling: operations, safety, data and supply.",
            "أدوار تتجاوز الحفر: التشغيل والسلامة والبيانات والإمداد."
          ),
        },
        {
          href: "/companies/saudi-aramco",
          title: t("Applying to Saudi Aramco", "التقديم على أرامكو السعودية"),
          description: t(
            "How graduates can prepare for the region's best-known employer.",
            "كيف يستعد الخريج لأشهر جهة عمل في المنطقة."
          ),
        },
        {
          href: "/cities/dammam",
          title: t("Jobs in Dammam and the Eastern Province", "العمل في الدمام والمنطقة الشرقية"),
          description: t(
            "Industrial, logistics and service employers nearby.",
            "جهات صناعية ولوجستية وخدمية قريبة."
          ),
        },
        {
          href: "/solutions/job-application-support",
          title: t("We apply on your behalf", "نقدّم على الوظائف نيابةً عنك"),
          description: t(
            "You approve each engineering role, then we tailor your CV and submit.",
            "توافق على كل وظيفة هندسية، ثم نخصّص السيرة ونرسل الطلب."
          ),
        },
      ],
    },
    cta: {
      title: t("Turn your co-op report into a CV", "حوّل تقرير التدريب إلى سيرة ذاتية"),
      description: t(
        "Bring your training report or senior design summary. We will help you pick the results that matter to an engineering recruiter.",
        "أحضر تقرير تدريبك أو ملخص مشروعك، ونساعدك على اختيار النتائج التي تهم مسؤول التوظيف الهندسي."
      ),
      whatsapp: t(
        "Hello, I study at KFUPM and I would like help with training or job applications.",
        "السلام عليكم، أدرس في جامعة الملك فهد للبترول والمعادن وأرغب في المساعدة في التدريب أو التقديم على الوظائف."
      ),
    },
  }
);
