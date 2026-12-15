import {
  article,
  compare,
  faq,
  links,
  list,
  note,
  p,
  section,
  source,
  steps,
  t,
  table,
} from "@/content/resources/content-builders";

export const freshGraduateCv = article({
  id: "resource-fresh-graduate-cv",
  slug: "fresh-graduate-cv-no-experience",
  title: t("Fresh Graduate CV With No Experience", "سيرة ذاتية لخريج جديد بدون خبرة"),
  summary: t(
    "How to fill one honest page when you have never had a job: what counts as evidence, how to write up your graduation project, and a full example to adapt.",
    "كيف تملأ صفحة واحدة صادقة وأنت لم تعمل من قبل: ما الذي يُعد دليلاً، وكيف تكتب مشروع التخرج، ونموذج كامل تعدّله على بياناتك."
  ),
  introduction: t(
    "Do not write no experience. Replace the experience section with proof of work: your graduation project, cooperative training, course projects, volunteering and any paid or family work. Keep it to one page, in this order: contact details, a three-line summary, education, projects and training, skills, then certificates and languages.",
    "لا تكتب «لا توجد خبرة». استبدل قسم الخبرات بما يثبت أنك أنجزت عملاً: مشروع التخرج، والتدريب التعاوني، ومشاريع المقررات، والتطوع، وأي عمل مدفوع أو عائلي. اكتف بصفحة واحدة بهذا الترتيب: بيانات التواصل، ملخص من ثلاثة أسطر، التعليم، المشاريع والتدريب، المهارات، ثم الشهادات واللغات."
  ),
  category: "cv-and-applications",
  format: "guide",
  guide: [
    section(
      "evidence",
      "What counts as experience when you have none",
      "ما الذي يُحسب خبرة وأنت بلا وظيفة سابقة؟",
      p(
        "An employer hiring a graduate does not expect a job history. They want signs that you finish things, work with others and can learn their tools. Go through this table and write down one fact for each row that applies to you.",
        "جهة العمل التي توظف خريجاً لا تنتظر سجلاً وظيفياً، بل تبحث عن إشارات إلى أنك تنهي ما تبدؤه وتعمل مع غيرك وتستطيع تعلم أدواتها. مرّ على الجدول واكتب حقيقة واحدة لكل صف ينطبق عليك."
      ),
      table(
        t("Sources of evidence for a graduate CV", "مصادر الأدلة في سيرة الخريج"),
        [
          ["Source", "What it proves", "What to write down"],
          ["المصدر", "ماذا يثبت", "ماذا تسجل"],
        ],
        [
          ["Graduation project", "Technical ability and finishing", "Problem, your part, tools, result"],
          ["مشروع التخرج", "القدرة الفنية وإكمال العمل", "المشكلة ودورك والأدوات والنتيجة"],
        ],
        [
          ["Cooperative or summer training", "You know how a workplace runs", "Entity, department, weeks, one task you owned"],
          ["التدريب التعاوني أو الصيفي", "معرفتك ببيئة العمل", "الجهة والقسم وعدد الأسابيع ومهمة توليتها بنفسك"],
        ],
        [
          ["Course project", "A specific tool or method", "Course, tool, what you produced"],
          ["مشروع مقرر دراسي", "إتقان أداة أو أسلوب محدد", "المقرر والأداة وما أنتجته"],
        ],
        [
          ["Student club or volunteering", "Organising and dealing with people", "Role, number of people, event or hours"],
          ["نادٍ طلابي أو تطوع", "التنظيم والتعامل مع الناس", "الدور وعدد الأشخاص والفعالية أو الساعات"],
        ],
        [
          ["Part-time, seasonal or family work", "Punctuality, money, customers", "What you handled and how often"],
          ["عمل جزئي أو موسمي أو عائلي", "الالتزام والتعامل مع المال والعملاء", "ما كنت مسؤولاً عنه وتكراره"],
        ]
      )
    ),
    section(
      "graduate-summary",
      "The three-line summary for a new graduate",
      "الملخص المهني لخريج جديد في ثلاثة أسطر",
      p(
        "Use this pattern: degree and field, then one piece of proof, then the role you want. Drop the old career objective about growing inside a distinguished company. Example:",
        "استخدم هذا النمط: الدرجة والتخصص، ثم دليل واحد، ثم الوظيفة المستهدفة. واستغنِ عن «الهدف الوظيفي» القديم الذي يتحدث عن التطور في شركة متميزة. مثال:"
      ),
      compare(
        t(
          "Fresh graduate with no experience, looking for any suitable opportunity to develop myself.",
          "خريج جديد بدون خبرة، أبحث عن أي فرصة مناسبة لتطوير نفسي."
        ),
        t(
          "Information systems graduate, class of 2026. Built an appointment system for a small clinic as a graduation project and tested it with 12 users. Looking for a junior systems or business analyst role in Riyadh.",
          "خريج نظم معلومات، دفعة 2026. طوّرت نظام مواعيد لعيادة صغيرة ضمن مشروع التخرج واختبرته مع 12 مستخدماً. أستهدف وظيفة محلل نظم أو محلل أعمال مبتدئ في الرياض."
        )
      ),
      p(
        "The word any is what weakens the first version. An employer cannot match any opportunity to a vacancy, but junior analyst in Riyadh fits into a search.",
        "كلمة «أي» هي ما يضعف النسخة الأولى. فلا يمكن لجهة العمل أن تطابق «أي فرصة» مع شاغر محدد، بينما «محلل مبتدئ في الرياض» عبارة تصلح للبحث."
      )
    ),
    section(
      "graduation-project",
      "How to write up your graduation project",
      "كيف تكتب مشروع التخرج في السيرة؟",
      p(
        "Give it the space a job would get: a title line and three bullets. Answer four questions in order.",
        "أعطه المساحة التي تأخذها وظيفة: سطر للعنوان وثلاث نقاط، وأجب عن أربعة أسئلة بالترتيب."
      ),
      steps(
        [
          "What was the problem, in words a non-specialist understands?",
          "What exactly did you do, separate from what the team did?",
          "Which tools, methods or standards did you use?",
          "How did it end: a grade, a test, a number of users, a prototype, a recommendation?",
        ],
        [
          "ما المشكلة بكلمات يفهمها غير المتخصص؟",
          "ماذا فعلت أنت تحديداً، بمعزل عن عمل الفريق؟",
          "ما الأدوات أو الأساليب أو المعايير التي استخدمتها؟",
          "كيف انتهى: درجة، أو اختبار، أو عدد مستخدمين، أو نموذج أولي، أو توصية؟",
        ]
      ),
      p("Example for an industrial engineer:", "مثال لخريج هندسة صناعية:"),
      compare(
        t(
          "Graduation project: warehouse management. Worked with a team.",
          "مشروع التخرج: إدارة المستودعات. عملت ضمن فريق."
        ),
        t(
          "Graduation project (team of 4). Studied picking routes in a spare-parts warehouse. My part: timed 80 orders and analysed them in Excel. Our proposed shelf layout cut the average walking distance by a fifth in the simulation.",
          "مشروع التخرج (فريق من 4). درسنا مسارات تجهيز الطلبات في مستودع قطع غيار. دوري: قياس زمن 80 طلباً وتحليلها في إكسل. خفض ترتيب الرفوف المقترح متوسط مسافة المشي بمقدار الخمس في المحاكاة."
        )
      ),
      links(
        ["/solutions/final-year-project-guidance", "Guidance for graduation projects", "إرشاد مشاريع التخرج"],
        ["/resources/coop-training-guide", "Finding a cooperative training place", "الحصول على جهة تدريب تعاوني"]
      )
    ),
    section(
      "full-example",
      "A complete one-page example",
      "نموذج كامل من صفحة واحدة",
      p(
        "This is an invented person, shown so you can see the proportions. Replace every line with your own facts.",
        "هذه شخصية افتراضية لتوضيح المساحات والترتيب فقط. استبدل كل سطر بمعلوماتك الحقيقية."
      ),
      table(
        t("Example CV for a marketing graduate", "نموذج سيرة ذاتية لخريجة تسويق"),
        [
          ["Section", "Text"],
          ["القسم", "النص"],
        ],
        [
          ["Header", "Sara Example. Dammam. 05X XXX XXXX. sara@example.com. LinkedIn link"],
          ["الترويسة", "سارة (اسم افتراضي)، الدمام، رقم الجوال، البريد الإلكتروني، رابط لينكدإن"],
        ],
        [
          ["Summary", "Marketing graduate, 2026. Ran the social accounts of a student club for a year and wrote two customer surveys. Looking for a junior digital marketing role."],
          ["الملخص", "خريجة تسويق 2026. أدرت حسابات نادٍ طلابي لمدة عام وصممت استبيانين للعملاء. أستهدف وظيفة تسويق رقمي للمبتدئين."],
        ],
        [
          ["Education", "BSc in Marketing, 2022 to 2026. GPA 4.3 out of 5. Relevant courses: consumer behaviour, market research, statistics."],
          ["التعليم", "بكالوريوس تسويق، 2022 إلى 2026. المعدل 4.3 من 5. مقررات ذات صلة: سلوك المستهلك، بحوث التسويق، الإحصاء."],
        ],
        [
          ["Training", "Cooperative trainee, marketing department, retail company, 16 weeks. Prepared the weekly competitor price sheet for 40 products. Wrote 25 product descriptions in Arabic and English."],
          ["التدريب", "متدربة تعاوني، قسم التسويق، شركة تجزئة، 16 أسبوعاً. أعددت جدول أسعار المنافسين أسبوعياً لـ 40 منتجاً. كتبت 25 وصفاً لمنتجات بالعربية والإنجليزية."],
        ],
        [
          ["Project", "Survey of 150 students on food delivery habits. Cleaned the answers, built the charts and presented the findings to a panel."],
          ["المشروع", "استبيان شمل 150 طالباً عن عادات طلب الطعام. نظّفت البيانات وأعددت الرسوم وعرضت النتائج أمام لجنة."],
        ],
        [
          ["Volunteering", "Organiser at a university career day: registration desk, about 300 visitors."],
          ["التطوع", "منظمة في يوم المهنة بالجامعة: استقبال وتسجيل نحو 300 زائر."],
        ],
        [
          ["Skills and languages", "Excel, Canva, Google Analytics basics, survey design. Arabic native, English upper intermediate."],
          ["المهارات واللغات", "إكسل، كانفا، أساسيات تحليلات جوجل، تصميم الاستبيانات. العربية اللغة الأم، والإنجليزية فوق المتوسط."],
        ]
      )
    ),
    section(
      "by-field",
      "What to put first, by field",
      "بماذا تبدأ حسب تخصصك؟",
      list(
        [
          "Computing: projects before education, with a link to code the employer can open.",
          "Engineering: the graduation project, software you can use, and any site or plant training.",
          "Business and accounting: cooperative training, Excel work with real volumes, and any professional exam you have started.",
          "Health: clinical rotations with hours and departments, then your licence or classification status.",
          "Humanities and languages: writing, translation or teaching samples, and volunteer work with the public.",
        ],
        [
          "الحاسب: المشاريع قبل التعليم، مع رابط للكود يمكن لجهة العمل فتحه.",
          "الهندسة: مشروع التخرج والبرامج التي تتقنها وأي تدريب في موقع أو مصنع.",
          "الأعمال والمحاسبة: التدريب التعاوني، والعمل على إكسل بأحجام حقيقية، وأي اختبار مهني بدأت فيه.",
          "التخصصات الصحية: التدريب السريري بالساعات والأقسام، ثم حالة الرخصة أو التصنيف المهني.",
          "العلوم الإنسانية واللغات: نماذج كتابة أو ترجمة أو تدريس، والتطوع في خدمة الجمهور.",
        ]
      )
    ),
    section(
      "graduate-mistakes",
      "Mistakes that make a graduate CV look empty",
      "أخطاء تجعل سيرة الخريج تبدو فارغة",
      list(
        [
          "Listing twelve soft skills. Teamwork and leadership mean something only next to the event where you used them.",
          "Filling a second page with school certificates and every short course attended.",
          "Calling yourself an expert in a tool you used for one assignment.",
          "Sending the same file for a sales job and a data job.",
        ],
        [
          "سرد اثنتي عشرة مهارة شخصية. العمل الجماعي والقيادة لا معنى لهما إلا بجانب الموقف الذي ظهرتا فيه.",
          "ملء صفحة ثانية بشهادات المرحلة الثانوية وكل دورة قصيرة حضرتها.",
          "وصف نفسك بالخبير في برنامج استخدمته في واجب واحد.",
          "إرسال الملف نفسه لوظيفة مبيعات ووظيفة تحليل بيانات.",
        ]
      ),
      note(
        "Still thin after all this? Build the missing evidence. Two weekends on a small project you can show, or a month of organised volunteering, will help more than another template.",
        "ما زالت السيرة خفيفة بعد كل هذا؟ اصنع الدليل الناقص. عطلتان تنجز فيهما مشروعاً صغيراً يمكن عرضه، أو شهر من التطوع المنظم، أنفع لك من قالب جديد."
      )
    ),
    section(
      "where-to-send",
      "Where a graduate should send it",
      "أين يرسل الخريج سيرته؟",
      p(
        "Look for adverts that say fresh graduate, trainee or zero to two years. Saudi graduates can also look at Tamheer, which is on-the-job training supported by the Human Resources Development Fund for people with little or no work experience. It has age and eligibility conditions, which our separate guide explains.",
        "ابحث عن الإعلانات التي تذكر «حديث التخرج» أو «متدرب» أو «من صفر إلى سنتين». ويمكن للخريج السعودي أيضاً النظر في برنامج تمهير، وهو تدريب على رأس العمل يدعمه صندوق تنمية الموارد البشرية لمن لا يملك خبرة أو يملك القليل منها، وله شروط في العمر والأهلية نشرحها في دليل مستقل."
      ),
      links(
        ["/resources/tamheer-program-guide", "Tamheer programme conditions", "شروط برنامج تمهير"],
        ["/resources/apply-for-jobs-in-saudi-arabia", "Where and how to apply", "أين وكيف تقدّم على الوظائف"]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Never write no experience. Write what you made, ran or finished.",
      "Give the graduation project as much room as a job.",
      "Name the role and city you want.",
      "One page is enough for a new graduate.",
      "If evidence is missing, build some before you redesign the page.",
    ],
    ar: [
      "لا تكتب «بدون خبرة»، بل اكتب ما صنعته أو أدرته أو أنهيته.",
      "امنح مشروع التخرج مساحة وظيفة كاملة.",
      "سمِّ الوظيفة والمدينة اللتين تريدهما.",
      "صفحة واحدة تكفي الخريج الجديد.",
      "إن كان الدليل ناقصاً فاصنعه قبل أن تعيد تصميم الصفحة.",
    ],
  },
  faqs: [
    faq(
      t("Should I mention my GPA?", "هل أذكر معدلي الجامعي؟"),
      t(
        "Mention it when it is strong or when the advert sets a minimum, and write it with its scale, such as 4.3 out of 5 or 3.4 out of 4. Leave a low GPA out unless it is required, and answer honestly if you are asked.",
        "اذكره إذا كان مرتفعاً أو إذا حدد الإعلان حداً أدنى، واكتبه مع مقياسه، مثل 4.3 من 5 أو 3.4 من 4. أما المعدل المنخفض فاتركه ما لم يُشترط، وأجب بصدق إن سُئلت عنه."
      )
    ),
    faq(
      t("Does cooperative training count as experience?", "هل يُحسب التدريب التعاوني خبرة؟"),
      t(
        "It is real workplace evidence and belongs near the top of the page. Label it as cooperative training, not as a job, since employers may ask for the certificate. Whether it counts toward required years is up to each employer.",
        "هو دليل حقيقي على العمل في بيئة مهنية ومكانه قرب أعلى الصفحة. سمّه تدريباً تعاونياً لا وظيفة، فقد تطلب الجهة شهادته. أما احتسابه ضمن سنوات الخبرة المطلوبة فيعود إلى كل جهة."
      )
    ),
    faq(
      t("What if I graduated more than a year ago and have not worked?", "ماذا لو مضى على تخرجي أكثر من سنة ولم أعمل؟"),
      t(
        "Add one line for the period: a course, freelance tasks, family duties or exam preparation. An explained year reads better than a blank one, and it prepares your answer for the interview.",
        "أضف سطراً عن تلك الفترة: دورة، أو أعمال حرة، أو ظروف أسرية، أو تحضير لاختبار مهني. السنة الموضّحة أفضل من سنة فارغة، وهي أيضاً تجهز إجابتك في المقابلة."
      )
    ),
    faq(
      t("Can I apply for jobs that ask for one year of experience?", "هل أقدّم على وظيفة تطلب سنة خبرة؟"),
      t(
        "Yes, if you meet everything else and your training or projects cover the main tasks. If the advert asks for three years or more, your time is better spent on entry-level roles.",
        "نعم، إذا استوفيت بقية الشروط وكان تدريبك أو مشاريعك يغطيان المهام الأساسية. أما الإعلان الذي يطلب ثلاث سنوات أو أكثر فالأفضل أن تصرف وقتك في وظائف المبتدئين."
      )
    ),
  ],
  sources: [
    source("https://nationalcareers.service.gov.uk/careers-advice/cv-sections", "UK National Careers Service: how to write a CV", "خدمة المهن الوطنية البريطانية: كتابة السيرة الذاتية"),
    source("https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/", "HRDF: Graduate Development (Tamheer)", "صندوق تنمية الموارد البشرية: تطوير الخريجين (تمهير)"),
  ],
  tags: {
    en: ["fresh graduate CV", "CV with no experience", "graduation project", "first job"],
    ar: ["سيرة ذاتية لخريج جديد", "سيرة ذاتية بدون خبرة", "مشروع التخرج", "أول وظيفة", "حديثو التخرج"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-cv-writing", "solution-career-consultation", "solution-final-year-project-guidance"],
  relatedResourceIds: ["resource-interview-questions", "resource-tamheer", "resource-resume-guide"],
  featured: false,
  displayOrder: 5,
  seo: {
    title: t("Fresh Graduate CV With No Experience | Wali Gran", "سيرة ذاتية لخريج جديد بدون خبرة مع نموذج | واليجران"),
    description: t(
      "Write a fresh graduate CV with no experience: what counts as evidence, how to describe your graduation project, and a one-page example you can adapt.",
      "اكتب سيرة ذاتية لخريج جديد بدون خبرة: ما الذي يُحسب خبرة، وكيف تصف مشروع التخرج والتدريب التعاوني، مع نموذج كامل من صفحة واحدة وأمثلة قبل وبعد."
    ),
    keywords: {
      en: ["fresh graduate CV", "CV with no experience", "graduate CV example Saudi Arabia"],
      ar: ["سيرة ذاتية لحديثي التخرج", "سيرة ذاتية بدون خبرة", "نموذج سيرة ذاتية لخريج جديد"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
