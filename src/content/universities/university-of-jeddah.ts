import { defineUniversity, list, t } from "@/content/universities/shared";

export const universityOfJeddah = defineUniversity(
  {
    id: "university-jeddah",
    slug: "university-of-jeddah",
    name: t("University of Jeddah", "جامعة جدة"),
    shortName: t("UJ", "جامعة جدة"),
    summary: t(
      "At the University of Jeddah, co-op is a graduation requirement for everyone: about 200 hours over at least two months. The university lists opportunities on its Forsi platform. Here is how to use it, and how to turn 200 hours into proof you can show an employer.",
      "التدريب التعاوني في جامعة جدة متطلب تخرج للجميع: نحو 200 ساعة خلال شهرين على الأقل. وتعرض الجامعة الفرص عبر منصة «فرصي». نوضح هنا كيف تستفيد منها، وكيف تخرج من 200 ساعة بإثبات تعرضه على جهة العمل."
    ),
    description: t(
      "An independent guide to the Forsi platform, co-op and first jobs for University of Jeddah students.",
      "دليل مستقل لمنصة فرصي والتدريب التعاوني وأول وظيفة لطلاب جامعة جدة."
    ),
    category: "comprehensive",
    categoryLabel: t("Comprehensive university", "جامعة شاملة"),
    ownership: "public",
    ownershipLabel: t("Public university", "جامعة حكومية"),
    cityId: "city-jeddah",
    foundedYear: 2014,
    website: "https://www.uj.edu.sa",
    graduateOpportunities: list(
      [
        "AI or data analyst",
        "Security or software engineer",
        "Supply chain or procurement officer",
        "Marketing or digital media specialist",
        "Interior, fashion or graphic designer",
        "Fitness or sports programme coordinator",
      ],
      [
        "محلل بيانات أو ذكاء اصطناعي",
        "مهندس أمن سيبراني أو برمجيات",
        "أخصائي سلاسل إمداد أو مشتريات",
        "أخصائي تسويق أو إعلام رقمي",
        "مصمم داخلي أو أزياء أو جرافيك",
        "منسق برامج لياقة أو رياضة",
      ]
    ),
    industryIds: ["industry-technology", "industry-finance"],
    companyIds: ["company-stc"],
    cityIds: ["city-jeddah"],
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
    relatedUniversityIds: ["university-king-abdulaziz", "university-prince-sultan"],
    featured: true,
    displayOrder: 7,
    seo: {
      title: t(
        "University of Jeddah Co-op, Forsi and Jobs | Wali Gran",
        "جامعة جدة: منصة فرصي والتدريب التعاوني والوظائف | واليجران"
      ),
      description: t(
        "University of Jeddah co-op explained: the 200-hour requirement, the Forsi platform, AI and supply chain projects, and portfolio tips for designers.",
        "شرح التدريب التعاوني في جامعة جدة: متطلب 200 ساعة، ومنصة فرصي، ومشاريع الذكاء الاصطناعي وسلاسل الإمداد، ونصائح ملف الأعمال للمصممين."
      ),
    },
    guide: [
      {
        id: "uj-200-hours",
        heading: t("Make 200 hours count", "كيف تستثمر 200 ساعة؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Two hundred hours is about 25 full working days. That is too short for a large project and long enough to finish one useful thing. Agree on it in the first week.",
              "مئتا ساعة تعادل نحو 25 يوم عمل كاملًا. لا تكفي لمشروع كبير، لكنها تكفي لإنجاز شيء واحد مفيد. اتفق عليه في الأسبوع الأول."
            ),
          },
          {
            type: "table",
            caption: t(
              "One finished output by major",
              "ناتج واحد مكتمل حسب التخصص"
            ),
            head: list(
              ["Your major", "A realistic output", "What you can show later"],
              ["تخصصك", "ناتج واقعي", "ما ستعرضه لاحقًا"]
            ),
            rows: [
              list(
                [
                  "AI and data science",
                  "Clean one messy dataset and document the steps",
                  "A before and after sample with invented values",
                ],
                [
                  "الذكاء الاصطناعي وعلوم البيانات",
                  "تنظيف ملف بيانات واحد وتوثيق الخطوات",
                  "عينة قبل وبعد بقيم افتراضية",
                ]
              ),
              list(
                [
                  "Supply chain management",
                  "Map one purchase order from request to delivery",
                  "A one-page flow with the two slowest steps marked",
                ],
                [
                  "إدارة سلسلة الإمداد",
                  "رسم مسار أمر شراء من الطلب إلى التسليم",
                  "مخطط من صفحة واحدة يوضح أبطأ خطوتين",
                ]
              ),
              list(
                [
                  "Graphic or interior design",
                  "Finish one small brief and its revisions",
                  "First draft, client notes, final version",
                ],
                [
                  "التصميم الجرافيكي أو الداخلي",
                  "إنهاء طلب تصميم صغير بتعديلاته",
                  "المسودة الأولى والملاحظات والنسخة النهائية",
                ]
              ),
              list(
                [
                  "Sports sciences",
                  "Plan and run one beginner session each week",
                  "The plan, attendance and what you changed",
                ],
                [
                  "علوم الرياضة",
                  "إعداد حصة أسبوعية للمبتدئين وتنفيذها",
                  "الخطة والحضور وما عدّلته",
                ]
              ),
            ],
          },
        ],
      },
      {
        id: "uj-forsi",
        heading: t("Getting more from Forsi", "استفد من «فرصي» أكثر"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Committees choose co-op students by academic average and personal skills, so grades alone are not enough. Before you apply:",
              "تختار لجان متخصصة طلاب التدريب بحسب المعدل والمهارات الشخصية، فالمعدل وحده لا يكفي. قبل التقديم:"
            ),
          },
          {
            type: "steps",
            items: list(
              [
                "Look through the openings in your field and note three you would accept today.",
                "Underline the verbs in each posting and find your own proof for two of them.",
                "Prepare a one-page CV and name the file with your full name and major.",
                "Apply early in the window, then follow up once, politely, after a week.",
              ],
              [
                "راجع الفرص في مجالك ودوّن ثلاثًا تقبل بها اليوم.",
                "حدد الأفعال في كل إعلان وابحث عن إثبات لديك لاثنين منها.",
                "جهّز سيرة من صفحة واحدة، وسمِّ الملف باسمك الكامل وتخصصك.",
                "قدّم في بداية الفترة، ثم تابع مرة واحدة بلباقة بعد أسبوع.",
              ]
            ),
          },
          {
            type: "paragraph",
            text: t(
              "The university also counts volunteering and research projects as professional practice. They suit you if you still need a first story to tell in an interview.",
              "تعدّ الجامعة التطوع والمشاريع البحثية أيضًا من الممارسة المهنية. وهما مناسبان إذا كنت ما زلت تبحث عن تجربة أولى تتحدث عنها في المقابلة."
            ),
          },
        ],
      },
      {
        id: "uj-project-startup",
        heading: t("Could your graduation project become a product?", "هل يصلح مشروعك ليكون منتجًا؟"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The College of Computer Science and Engineering says it wants to help graduation projects become business models and start-ups. Test your idea before you build: speak to five possible users in Jeddah, write down what they do now, and ask what they would stop paying for. If nobody describes the problem in their own words, change the topic while it is still cheap to change.",
              "تذكر كلية علوم وهندسة الحاسب أنها تسعى إلى تحويل مشاريع التخرج إلى نماذج أعمال وشركات ناشئة. اختبر فكرتك قبل البناء: تحدث مع خمسة مستخدمين محتملين في جدة، ودوّن ما يفعلونه الآن، واسألهم عما سيستغنون عن الدفع له. إذا لم يصف أحد المشكلة بكلماته فغيّر الموضوع ما دام التغيير سهلًا."
            ),
          },
          {
            type: "note",
            text: t(
              "We can help you plan those conversations and present the result. You run the project and write everything you submit.",
              "نساعدك على التخطيط لهذه المحادثات وعرض نتائجها. وأنت من ينفذ المشروع ويكتب كل ما تسلّمه."
            ),
          },
        ],
      },
      {
        id: "uj-cv",
        heading: t("Short training, precise wording", "تدريب قصير وصياغة دقيقة"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Write the hours. \"Co-op, 200 hours\" is honest and clear, while \"two years of experience\" for part-time study projects is not. An invented supply chain example:",
              "اكتب عدد الساعات. عبارة «تدريب تعاوني، 200 ساعة» صادقة وواضحة، أما «خبرة سنتين» لوصف مشاريع دراسية فليست كذلك. مثال افتراضي من سلاسل الإمداد:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Cooperative training in a retail company, purchasing department.",
              "تدريب تعاوني في شركة تجزئة، قسم المشتريات."
            ),
            after: t(
              "Co-op, purchasing, 200 hours. Compared quotes from 6 packaging suppliers on price and delivery time, and built the Excel sheet the buyer used to choose between the last two.",
              "تدريب تعاوني، المشتريات، 200 ساعة. قارنت عروض 6 موردين لمواد التغليف من حيث السعر ومدة التسليم، وأعددت ملف Excel استخدمه مسؤول الشراء للاختيار بين آخر عرضين."
            ),
          },
          {
            type: "paragraph",
            text: t(
              "Where to apply depends on the major. Supply chain graduates should look at the logistics parks around Jeddah Islamic Port and at retail distribution centres. Designers do better with studios, exhibitions and events, where a portfolio opens the door before a CV does.",
              "تختلف وجهة التقديم حسب التخصص. على خريجي سلاسل الإمداد النظر إلى المناطق اللوجستية حول ميناء جدة الإسلامي ومراكز توزيع التجزئة. أما المصممون ففرصتهم أقرب في الاستوديوهات والمعارض والفعاليات، حيث يسبق ملف الأعمال السيرة الذاتية."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t("Do I get paid or certified for UJ co-op?", "هل أحصل على مكافأة أو شهادة من التدريب؟"),
        answer: t(
          "You receive an accredited training certificate from the university when you finish. Payment is possible but it is up to the host.",
          "تحصل على شهادة تدريب معتمدة من الجامعة عند الانتهاء. أما المقابل المالي فممكن ويعود إلى جهة التدريب."
        ),
      },
      {
        question: t(
          "Who can help me choose a direction in first year?",
          "من يساعدني على اختيار مساري من السنة الأولى؟"
        ),
        answer: t(
          "The university's career guidance department (acdr.uj.edu.sa) describes career path planning from the first year, along with skills development.",
          "تذكر إدارة التوجيه والتأهيل المهني في الجامعة (acdr.uj.edu.sa) أنها تقدم تخطيط المسار من السنة الأولى مع تطوير المهارات."
        ),
      },
      {
        question: t(
          "Is there a job fair for University of Jeddah graduates?",
          "هل يوجد ملتقى توظيف لخريجي جامعة جدة؟"
        ),
        answer: t(
          "The 2026 graduate employment forum was scheduled for 18 to 20 November at the Jeddah Superdome. Watch Forsi and the university site for the next one.",
          "كان ملتقى توظيف الخريجين 2026 مقررًا من 18 إلى 20 نوفمبر في جدة سوبردوم. تابع منصة فرصي وموقع الجامعة لمعرفة الملتقى القادم."
        ),
      },
      {
        question: t("Does UJ have branches outside Jeddah?", "هل لجامعة جدة فروع خارج المدينة؟"),
        answer: t(
          "Yes. Its colleges list includes business, computing and applied colleges in Khulais and Al Kamil. If you study there, tell employers early whether you can commute to Jeddah.",
          "نعم. تضم قائمة الكليات كليات أعمال وحاسبات وكليات تطبيقية في خليص والكامل. إذا كنت تدرس هناك فوضّح لجهات العمل مبكرًا إمكانية تنقلك إلى جدة."
        ),
      },
    ],
    sources: [
      {
        label: t("University of Jeddah: Forsi platform", "جامعة جدة: منصة فرصي"),
        url: "https://careersfair.uj.edu.sa/index.php",
      },
      {
        label: t("University of Jeddah: professional practice", "جامعة جدة: الممارسة المهنية"),
        url: "https://careersfair.uj.edu.sa/professional-practice.html",
      },
      {
        label: t("University of Jeddah: career readiness", "جامعة جدة: الجاهزية المهنية"),
        url: "https://www.uj.edu.sa/en/career-readiness",
      },
      {
        label: t("University of Jeddah: bachelor's programmes", "جامعة جدة: برامج البكالوريوس"),
        url: "https://www.uj.edu.sa/ar/%D8%A8%D8%B1%D8%A7%D9%85%D8%AC-%D8%A7%D9%84%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D9%88%D8%B3",
      },
      {
        label: t("University of Jeddah: colleges", "جامعة جدة: الكليات"),
        url: "https://www.uj.edu.sa/en/colleges",
      },
      {
        label: t(
          "College of Computer Science and Engineering: research and innovation",
          "كلية علوم وهندسة الحاسب: وكالة البحث والابتكار"
        ),
        url: "https://cs.uj.edu.sa/en/node/1407",
      },
      {
        label: t("Graduate employment forum 2026", "ملتقى توظيف خريجي جامعة جدة 2026"),
        url: "https://conferences.uj.edu.sa/ujgef2026/index.html",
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
      "University of Jeddah: make co-op your first experience",
      "جامعة جدة: اجعل تدريبك أول خبرة لك"
    ),
    programAreas: [
      {
        id: "uj-computing-ai",
        title: t("Computing and AI", "الحاسب والذكاء الاصطناعي"),
        description: t(
          "AI, data science, cybersecurity, software engineering, computer science, and computer and network engineering.",
          "الذكاء الاصطناعي وعلوم البيانات والأمن السيبراني وهندسة البرمجيات وعلوم الحاسب وهندسة الحاسب والشبكات."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "uj-business",
        title: t("Business", "الأعمال"),
        description: t(
          "Supply chain management, marketing, accounting, finance and economics, and information systems management.",
          "إدارة سلسلة الإمداد والتسويق والمحاسبة والمالية والاقتصاد وإدارة نظم المعلومات."
        ),
        leadsTo: [0, 2, 3],
      },
      {
        id: "uj-design",
        title: t("Design and media", "التصميم والإعلام"),
        description: t(
          "Interior, fashion and graphic design in one college, digital media in another.",
          "التصميم الداخلي والأزياء والجرافيك في كلية، والإعلام الرقمي في كلية أخرى."
        ),
        leadsTo: [3, 4],
      },
      {
        id: "uj-sports",
        title: t("Sports sciences", "علوم الرياضة"),
        description: t(
          "A college of its own, with a programme in movement and health sciences.",
          "كلية مستقلة تضم برنامج علوم الحركة والصحة."
        ),
        leadsTo: [5],
      },
    ],
    training: {
      heading: t("Forsi is the front door", "منصة «فرصي» هي البداية"),
      unit: t("Forsi platform", "منصة «فرصي»"),
      unitUrl: "https://careersfair.uj.edu.sa/index.php",
      unitRole: t(
        "The university lists jobs, training, volunteering and workshops here for students and graduates.",
        "تعرض فيها الجامعة الوظائف والتدريب والتطوع وورش العمل للطلاب والخريجين."
      ),
      facts: [
        {
          label: t("Required for", "مطلوب من"),
          value: t("All male and female students, to graduate.", "جميع الطلاب والطالبات للتخرج."),
        },
        {
          label: t("Length", "المدة"),
          value: t("About 200 hours, over no less than two months.", "نحو 200 ساعة خلال ما لا يقل عن شهرين."),
        },
        {
          label: t("Selection", "الاختيار"),
          value: t("By committee, on average and personal skills.", "عبر لجان تنظر إلى المعدل والمهارات الشخصية."),
        },
      ],
    },
    trainingSummary: t(
      "About 200 hours over at least two months, required of every student",
      "نحو 200 ساعة خلال شهرين على الأقل، إلزامي لجميع الطلاب"
    ),
    fields: {
      computing: t(
        "AI, data science, cybersecurity, software engineering",
        "الذكاء الاصطناعي وعلوم البيانات والأمن السيبراني وهندسة البرمجيات"
      ),
      engineering: t(
        "Industrial, electrical, chemical, civil, mechanical and materials",
        "الصناعية والكهربائية والكيميائية والمدنية والميكانيكية والمواد"
      ),
      business: t(
        "Supply chain, marketing, accounting, finance and economics",
        "سلاسل الإمداد والتسويق والمحاسبة والمالية والاقتصاد"
      ),
      health: t("Medicine, nursing, optometry, applied radiology", "الطب والتمريض والبصريات وتقنية الأشعة"),
      law: t("College of Sharia and Law", "كلية الشريعة والقانون"),
      design: t("Interior, fashion and graphic design", "التصميم الداخلي والأزياء والجرافيك"),
      languages: t("College of Languages and Translation", "كلية اللغات والترجمة"),
      tourism: t("Archaeology and tourism", "الآثار والسياحة"),
    },
    next: {
      heading: t("After Forsi, look wider", "بعد «فرصي» وسّع البحث"),
      items: [
        {
          href: "/cities/jeddah",
          title: t("Jeddah job market", "سوق العمل في جدة"),
          description: t(
            "Trade, tourism and creative work in one city.",
            "التجارة والسياحة والأعمال الإبداعية في مدينة واحدة."
          ),
        },
        {
          href: "/solutions/portfolio-github-review",
          title: t("Portfolio and GitHub review", "مراجعة ملف الأعمال وGitHub"),
          description: t(
            "For designers, developers and data students.",
            "للمصممين والمطورين وطلاب البيانات."
          ),
        },
        {
          href: "/tools/skills-gap",
          title: t("Skills gap tool", "أداة فجوة المهارات"),
          description: t(
            "Compare what you know with the role you want.",
            "قارن مهاراتك الحالية بمتطلبات الوظيفة التي تريدها."
          ),
        },
        {
          href: "/career-paths/data-analyst",
          title: t("Data analyst path", "مسار محلل البيانات"),
          description: t(
            "A shared first job for AI and business graduates.",
            "وظيفة أولى مشتركة لخريجي الذكاء الاصطناعي والأعمال."
          ),
        },
      ],
    },
    cta: {
      title: t("Finished your 200 hours? Use them.", "أنهيت 200 ساعة؟ استفد منها"),
      description: t(
        "Tell us what you did in co-op. We will help you phrase it, build a portfolio around it and plan where to apply.",
        "أخبرنا بما أنجزته في التدريب، ونساعدك على صياغته وبناء ملف أعمال حوله واختيار جهات التقديم."
      ),
      whatsapp: t(
        "Hello, I study at the University of Jeddah and I would like help after my co-op training.",
        "السلام عليكم، أدرس في جامعة جدة وأرغب في المساعدة بعد التدريب التعاوني."
      ),
    },
  }
);
