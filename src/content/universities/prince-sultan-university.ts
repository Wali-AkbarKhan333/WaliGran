import { defineUniversity, list, t } from "@/content/universities/shared";

export const princeSultanUniversity = defineUniversity(
  {
    id: "university-prince-sultan",
    slug: "prince-sultan-university",
    name: t("Prince Sultan University", "جامعة الأمير سلطان"),
    shortName: t("PSU", "جامعة الأمير سلطان"),
    summary: t(
      "Every PSU student takes either Co-op or an internship. The two differ in length, credits and timing, and the choice shapes your last year. This page compares them and shows how to use either one in a job search.",
      "كل طالب في جامعة الأمير سلطان يختار بين التدريب التعاوني (Co-op) والتدريب العملي (Internship). يختلف المساران في المدة والساعات والتوقيت، ويحدد اختيارك شكل سنتك الأخيرة. تقارن هذه الصفحة بينهما وتوضح كيف تستفيد منهما في البحث عن عمل."
    ),
    description: t(
      "An independent guide to Co-op, internships and first jobs for Prince Sultan University students in Riyadh.",
      "دليل مستقل للتدريب التعاوني والعملي وأول وظيفة لطلاب جامعة الأمير سلطان في الرياض."
    ),
    category: "technology-focused",
    categoryLabel: t("Private university", "جامعة أهلية"),
    ownership: "private",
    ownershipLabel: t("Private university", "جامعة أهلية"),
    cityId: "city-riyadh",
    foundedYear: 1999,
    website: "https://www.psu.edu.sa",
    graduateOpportunities: list(
      [
        "Junior software engineer",
        "Network or systems engineer",
        "Accountant or finance analyst",
        "Aviation or HR coordinator",
        "Legal trainee or compliance officer",
        "Architect or interior designer",
      ],
      [
        "مهندس برمجيات مبتدئ",
        "مهندس شبكات أو أنظمة",
        "محاسب أو محلل مالي",
        "منسق طيران أو موارد بشرية",
        "محامٍ متدرب أو أخصائي التزام",
        "معماري أو مصمم داخلي",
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
    relatedUniversityIds: ["university-king-saud", "university-princess-nourah"],
    featured: true,
    displayOrder: 3,
    seo: {
      title: t(
        "Prince Sultan University Co-op and Careers | Wali Gran",
        "التدريب التعاوني في جامعة الأمير سلطان والوظائف | واليجران"
      ),
      description: t(
        "PSU Co-op (28 weeks, 10 credits) against internship: who can take each, how placements work, and how to present them on your CV and LinkedIn.",
        "مقارنة بين Co-op (28 أسبوعًا و10 ساعات) والتدريب العملي في جامعة الأمير سلطان: الشروط وآلية الترشيح وكيف تعرض التجربة في سيرتك ولينكدإن."
      ),
    },
    guide: [
      {
        id: "psu-coop-or-internship",
        heading: t("Co-op or internship: which one suits you?", "تدريب تعاوني أم عملي؟"),
        blocks: [
          {
            type: "table",
            caption: t(
              "PSU Co-op compared with the Internship Program",
              "مقارنة بين التدريب التعاوني والتدريب العملي في جامعة الأمير سلطان"
            ),
            head: list(
              ["", "Co-op", "Internship"],
              ["", "التدريب التعاوني (Co-op)", "التدريب العملي (Internship)"]
            ),
            rows: [
              list(
                ["Length", "28 weeks, full time", "About 100 hours for each credit hour"],
                ["المدة", "28 أسبوعًا بدوام كامل", "نحو 100 ساعة عن كل ساعة معتمدة"]
              ),
              list(
                ["Credits", "10", "3 or 6"],
                ["الساعات المعتمدة", "10", "3 أو 6"]
              ),
              list(
                [
                  "When you can start",
                  "After every other requirement, with a GPA of 2.00 or more out of 4",
                  "After at least 90 credit hours and your department's requirements",
                ],
                [
                  "متى تبدأ",
                  "بعد إنهاء بقية المتطلبات، وبمعدل لا يقل عن 2.00 من 4",
                  "بعد 90 ساعة معتمدة على الأقل ومتطلبات قسمك",
                ]
              ),
              list(
                [
                  "Alongside classes",
                  "No, it is the last thing you do",
                  "Possible: a 3-credit internship is often about 20 hours a week",
                ],
                [
                  "مع الدراسة",
                  "لا، فهو آخر متطلب لديك",
                  "ممكن: تدريب 3 ساعات معتمدة يعادل غالبًا 20 ساعة أسبوعيًا",
                ]
              ),
            ],
          },
          {
            type: "paragraph",
            text: t(
              "Choose Co-op if you want a long stay with one employer and can delay graduation work to the end. Choose an internship if you want to test a role while you still have electives to change. Your department may limit the options, so confirm in writing with your adviser.",
              "اختر التدريب التعاوني إذا كنت تريد بقاءً أطول في جهة واحدة بعد أن تفرغ من المقررات. واختر التدريب العملي إذا كنت تريد تجربة وظيفة وما زال أمامك مواد اختيارية يمكنك تغييرها. قد يحصر قسمك الخيارات، فتأكد كتابيًا من مرشدك."
            ),
          },
        ],
      },
      {
        id: "psu-placement",
        heading: t(
          "Treat the placement like a job application",
          "تعامل مع الترشيح كأنه تقديم على وظيفة"
        ),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "The undergraduate bulletin describes real hiring steps: you meet your faculty adviser to prepare a CV, choose workplaces and sit for interviews. Go to that first meeting with something to correct, not an empty page.",
              "يصف دليل البكالوريوس خطوات توظيف حقيقية: تلتقي بالمشرف الأكاديمي لإعداد السيرة الذاتية واختيار جهات العمل وإجراء المقابلات. احضر اللقاء الأول ومعك مسودة قابلة للتعديل، لا صفحة فارغة."
            ),
          },
          {
            type: "steps",
            items: list(
              [
                "List eight companies and the exact team you want in each one.",
                "Write one CV per role family, for example networks or finance.",
                "Prepare two short stories: a course project that went wrong and a team conflict you settled.",
                "Ask each interviewer what a good trainee delivered last year.",
              ],
              [
                "اكتب قائمة بثماني شركات مع الفريق الذي تريده في كل منها.",
                "جهّز سيرة لكل مجموعة وظائف، مثل الشبكات أو المالية.",
                "حضّر قصتين قصيرتين: مشروع مقرر تعثّر، وخلاف في فريق عالجته.",
                "اسأل من يقابلك: ما الذي أنجزه متدرب متميز العام الماضي؟",
              ]
            ),
          },
        ],
      },
      {
        id: "psu-cv",
        heading: t("Put English-medium study to work", "استثمر الدراسة بالإنجليزية"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "Most PSU courses are taught in English, apart from Arabic, Islamic studies and some law courses. Do not just write \"fluent English\". Show it: a report you wrote, a presentation you gave, a tool you documented. If the job advert is in Arabic, send an Arabic CV as well. This networks entry is an invented example:",
              "تُدرّس معظم مقررات الجامعة بالإنجليزية، باستثناء اللغة العربية والدراسات الإسلامية وبعض مقررات القانون. لا تكتفِ بعبارة «إنجليزية بطلاقة»، بل أثبتها بتقرير كتبته أو عرض قدّمته أو أداة وثّقتها. وإذا كان إعلان الوظيفة بالعربية فأرسل سيرة عربية أيضًا. البند التالي من هندسة الشبكات مثال افتراضي:"
            ),
          },
          {
            type: "compare",
            before: t(
              "Co-op at an IT company. Worked on networks and improved my communication skills.",
              "تدريب تعاوني في شركة تقنية. عملت على الشبكات وطوّرت مهارات التواصل."
            ),
            after: t(
              "Co-op trainee, network operations, 28 weeks. Closed first-line tickets for 3 branch offices, wrote an English setup guide for new switches, and handed it over to the support team.",
              "متدرب تعاوني، تشغيل الشبكات، 28 أسبوعًا. عالجت بلاغات الدعم الأولي لثلاثة فروع، وكتبت دليل إعداد بالإنجليزية للمبدّلات الجديدة وسلّمته لفريق الدعم."
            ),
          },
        ],
      },
      {
        id: "psu-senior-project",
        heading: t("Senior project, then a shorter pitch", "مشروع التخرج ثم عرض أقصر منه"),
        blocks: [
          {
            type: "paragraph",
            text: t(
              "PSU counts the senior project as experiential learning next to Co-op. Pick a topic in the sector where you want to train, so that the two support each other: an airline route study before an aviation placement, or a secure campus network before a telecom one. Then cut the final talk to 90 seconds and practise it as your answer to \"tell me about a project\".",
              "تعدّ الجامعة مشروع التخرج جزءًا من التعلّم التجريبي إلى جانب التدريب. اختر موضوعًا في القطاع الذي تريد التدرب فيه ليدعم أحدهما الآخر: دراسة خط جوي قبل التدريب في الطيران، أو شبكة جامعية آمنة قبل التدريب في الاتصالات. ثم اختصر العرض النهائي إلى 90 ثانية وتدرّب عليه كإجابة عن سؤال «حدثنا عن مشروع عملت عليه»."
            ),
          },
          {
            type: "note",
            text: t(
              "We can question your idea, your plan and your slides. We do not produce project work for submission.",
              "نناقش معك الفكرة والخطة وشرائح العرض، ولا ننفذ أي جزء يُسلَّم للجامعة على أنه عملك."
            ),
          },
        ],
      },
    ],
    faqs: [
      {
        question: t("Is PSU Co-op paid?", "هل التدريب التعاوني في جامعة الأمير سلطان بمقابل؟"),
        answer: t(
          "The bulletin describes Co-op as paid full-time work. The amount and terms depend on the employer, so ask for the offer in writing.",
          "يصفه دليل الجامعة بأنه عمل بدوام كامل وبمقابل. أما المبلغ والشروط فتحددها جهة العمل، فاطلب العرض مكتوبًا."
        ),
      },
      {
        question: t(
          "Where have PSU engineering students trained?",
          "أين تدرّب طلاب الهندسة في الجامعة سابقًا؟"
        ),
        answer: t(
          "The Communications and Networks department publishes accounts from past trainees at Waseela, Dynamic Systems Solutions, Arabic Computer Systems and NourNet, dated 2019 to 2021. Treat them as ideas for your list, not as current openings.",
          "ينشر قسم هندسة الاتصالات والشبكات تجارب متدربين سابقين في شركات Waseela وDynamic Systems Solutions وArabic Computer Systems وNourNet بين عامي 2019 و2021. اعتبرها أفكارًا لقائمتك، لا فرصًا معلنة حاليًا."
        ),
      },
      {
        question: t(
          "Can I work part time while studying at PSU?",
          "هل توجد فرص عمل جزئي أثناء الدراسة؟"
        ),
        answer: t(
          "The Deanship of Student Affairs lists the Miras Part-Time Employment Program, which gives students practical work experience. Ask the Student Services Unit about places this semester.",
          "تعرض عمادة شؤون الطلاب برنامج «مراس» للعمل الجزئي، ويهدف إلى منح الطلاب خبرة عملية. اسأل وحدة الخدمات الطلابية عن المقاعد المتاحة هذا الفصل."
        ),
      },
    ],
    sources: [
      {
        label: t("PSU Undergraduate Bulletin, October 2025 (PDF)", "دليل البكالوريوس، أكتوبر 2025 (PDF)"),
        url: "https://psu.edu.sa/storage/media/2025/10/28/Qh87aXZFh8xFOIMzuhap3qomgCm4CfCV9xcH7jKE.pdf",
      },
      {
        label: t("PSU: colleges", "جامعة الأمير سلطان: الكليات"),
        url: "https://psu.edu.sa/en",
      },
      {
        label: t(
          "PSU Communications and Networks: Co-op",
          "قسم هندسة الاتصالات والشبكات: التدريب التعاوني"
        ),
        url: "https://psu.edu.sa/en/CE/CNE_coop",
      },
      {
        label: t("PSU Student Affairs: units and Miras", "عمادة شؤون الطلاب: الوحدات وبرنامج مراس"),
        url: "https://psu.edu.sa/en/Deanship-Centers-and-Units",
      },
    ],
    publishedAt: "2026-08-02T00:00:00.000Z",
    reviewedAt: "2026-08-02T00:00:00.000Z",
  },
  {
    headline: t(
      "Prince Sultan University: Co-op, internship, first job",
      "جامعة الأمير سلطان: من التدريب إلى أول وظيفة"
    ),
    programAreas: [
      {
        id: "psu-computing",
        title: t("Computing", "الحاسب"),
        description: t(
          "Computer science, software engineering and information systems.",
          "علوم الحاسب وهندسة البرمجيات ونظم المعلومات."
        ),
        leadsTo: [0, 1],
      },
      {
        id: "psu-engineering",
        title: t("Engineering and design", "الهندسة والتصميم"),
        description: t(
          "Communications and networks, electrical, civil and environmental, construction and production engineering, with architecture and interior design in a separate college.",
          "الاتصالات والشبكات والكهربائية والمدنية والبيئية والتشييد والإنتاج، وللعمارة والتصميم الداخلي كلية مستقلة."
        ),
        leadsTo: [1, 5],
      },
      {
        id: "psu-business",
        title: t("Business", "إدارة الأعمال"),
        description: t(
          "Accounting, finance, marketing, human resource management and aviation management.",
          "المحاسبة والمالية والتسويق وإدارة الموارد البشرية وإدارة الطيران."
        ),
        leadsTo: [2, 3],
      },
      {
        id: "psu-law",
        title: t("Law", "القانون"),
        description: t(
          "A Bachelor of Laws in the College of Law. Some of its courses are taught in Arabic.",
          "بكالوريوس القانون في كلية القانون، ويُدرّس بعض مقرراته بالعربية."
        ),
        leadsTo: [4],
      },
    ],
    training: {
      heading: t(
        "Start with your department's coordinator",
        "ابدأ بمنسق التدريب في قسمك"
      ),
      unit: t("Community link coordinators", "منسقو الربط المجتمعي في الأقسام"),
      unitUrl:
        "https://psu.edu.sa/storage/media/2025/10/28/Qh87aXZFh8xFOIMzuhap3qomgCm4CfCV9xcH7jKE.pdf",
      unitRole: t(
        "The bulletin gives each programme a coordinator who connects you, your Co-op adviser and your workplace supervisor.",
        "بحسب دليل الجامعة، يتولى المنسق التواصل بينك وبين المشرف الأكاديمي ومشرف جهة العمل."
      ),
      facts: [
        {
          label: t("Course code", "رمز المقرر"),
          value: t(
            "Your subject code plus 492 for Co-op, or 490 for an internship.",
            "رمز تخصصك مع الرقم 492 للتعاوني أو 490 للعملي."
          ),
        },
        {
          label: t("Follow-up", "المتابعة"),
          value: t(
            "Advisers visit your workplace when distance allows.",
            "يزور المشرفون مقر عملك متى سمحت المسافة."
          ),
        },
        {
          label: t("Grade", "الدرجة"),
          value: t(
            "Based on your report, your presentation and the workplace evaluation.",
            "تُبنى على تقريرك وعرضك وتقييم جهة العمل."
          ),
        },
      ],
    },
    trainingSummary: t(
      "28-week Co-op for 10 credits, or an internship of about 100 hours per credit",
      "تعاوني 28 أسبوعًا بعشر ساعات معتمدة، أو تدريب عملي بنحو 100 ساعة لكل ساعة معتمدة"
    ),
    fields: {
      computing: t(
        "Computer science, software engineering, information systems",
        "علوم الحاسب وهندسة البرمجيات ونظم المعلومات"
      ),
      engineering: t(
        "Communications and networks, electrical, civil, construction, production",
        "الاتصالات والشبكات والكهربائية والمدنية والتشييد والإنتاج"
      ),
      business: t(
        "Accounting, finance, marketing, HR, aviation management",
        "المحاسبة والمالية والتسويق والموارد البشرية وإدارة الطيران"
      ),
      law: t("Bachelor of Laws", "بكالوريوس القانون"),
      design: t("Architecture and interior design", "العمارة والتصميم الداخلي"),
      languages: t(
        "Translation, applied linguistics, language and media",
        "الترجمة واللغويات التطبيقية واللغة والإعلام"
      ),
    },
    next: {
      heading: t("Useful before your Co-op interviews", "مفيد قبل مقابلات التدريب"),
      items: [
        {
          href: "/resources/job-interview-preparation-guide",
          title: t("Interview preparation guide", "دليل الاستعداد للمقابلة"),
          description: t(
            "Questions, answers and what to ask the employer.",
            "الأسئلة والإجابات وما تسأله لجهة العمل."
          ),
        },
        {
          href: "/industries/finance",
          title: t("Finance careers", "وظائف القطاع المالي"),
          description: t(
            "For accounting and finance majors comparing banks and firms.",
            "لطلاب المحاسبة والمالية ممن يقارنون بين البنوك والشركات."
          ),
        },
        {
          href: "/cities/riyadh",
          title: t("Riyadh job market", "سوق العمل في الرياض"),
          description: t(
            "Where technology, finance and government employers are.",
            "أين تتركز جهات التقنية والمالية والجهات الحكومية."
          ),
        },
        {
          href: "/solutions/linkedin-profile-optimization",
          title: t("LinkedIn optimisation", "تحسين ملف لينكدإن"),
          description: t(
            "Get found by recruiters before your last semester.",
            "ليصل إليك مسؤولو التوظيف قبل فصلك الأخير."
          ),
        },
      ],
    },
    cta: {
      title: t("Choosing between Co-op and internship?", "محتار بين التعاوني والعملي؟"),
      description: t(
        "Share your degree plan and the sector you want. We will talk through both routes and prepare your CV for the one you choose.",
        "شاركنا خطتك الدراسية والقطاع الذي تريده، ونناقش المسارين معك ونجهّز سيرتك لما تختاره."
      ),
      whatsapp: t(
        "Hello, I study at Prince Sultan University and I have a question about Co-op or internships.",
        "السلام عليكم، أدرس في جامعة الأمير سلطان ولدي سؤال عن التدريب التعاوني أو العملي."
      ),
    },
  }
);
