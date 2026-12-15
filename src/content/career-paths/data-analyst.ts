import type { CareerPathDetails } from "@/content/career-paths/career-path-details";

export const dataAnalystDetails: CareerPathDetails = {
  heading: {
    en: "How to become a data analyst in Saudi Arabia",
    ar: "كيف أصبح محلل بيانات في السعودية؟",
  },
  intro: {
    en: "Learn spreadsheets, then SQL, then one dashboard tool, and finish three small projects that each answer a business question. You do not need a data degree, but you do need to show your work.",
    ar: "ابدأ بالجداول، ثم SQL، ثم أداة واحدة للوحات المعلومات، وأنجز ثلاثة مشاريع صغيرة يجيب كل منها عن سؤال عمل حقيقي. لا يُشترط تخصص في البيانات، لكن يجب أن تُظهر ما أنجزته.",
  },
  workdayTitle: {
    en: "What a data analyst does in a day",
    ar: "ماذا يفعل محلل البيانات في يومه؟",
  },
  workdayNote: {
    en: "An example day in a retail company. Most of it is checking and explaining, not building charts.",
    ar: "يوم افتراضي في شركة تجزئة. معظمه تحقّق وشرح، وليس رسماً بيانياً.",
  },
  workday: [
    {
      time: { en: "Morning", ar: "الصباح" },
      task: {
        en: "Yesterday's sales report shows zero for one branch. You trace it to a renamed column and fix the query.",
        ar: "تقرير مبيعات الأمس يُظهر صفراً لأحد الفروع. تتتبّع السبب فتجد عموداً تغيّر اسمه، وتصلح الاستعلام.",
      },
    },
    {
      time: { en: "Before lunch", ar: "قبل الظهر" },
      task: {
        en: "A manager asks why March was weak. You ask back: weaker than what, and in which branches?",
        ar: "يسألك مدير: لماذا كان مارس ضعيفاً؟ فتسأله: مقارنةً بماذا؟ وفي أي الفروع؟",
      },
    },
    {
      time: { en: "Afternoon", ar: "بعد الظهر" },
      task: {
        en: "You pull the orders, match your total with finance, and find two branches closed for renovation.",
        ar: "تستخرج الطلبات وتطابق الإجمالي مع المالية، فتكتشف أن فرعين كانا مغلقين للصيانة.",
      },
    },
    {
      time: { en: "End of day", ar: "نهاية اليوم" },
      task: {
        en: "You send one chart and three lines: what happened, how sure you are, and what to check next.",
        ar: "ترسل رسماً واحداً وثلاثة أسطر: ما حدث، ومدى ثقتك بالنتيجة، وما الذي يستحق الفحص بعدها.",
      },
    },
  ],
  planTitle: {
    en: "A learning plan in four finished pieces",
    ar: "خطة تعلّم من أربعة أعمال مكتملة",
  },
  planNote: {
    en: "Move on when the piece is finished, not when the course is. Free material for your projects is on the Saudi Open Data Platform, where ministries and government entities publish datasets.",
    ar: "انتقل إلى المرحلة التالية عندما يكتمل العمل، لا عندما تنتهي الدورة. وتجد بيانات مجانية لمشاريعك في منصة البيانات المفتوحة السعودية التي تنشر فيها الوزارات والجهات الحكومية بياناتها.",
  },
  stages: [
    {
      title: { en: "Spreadsheets and questions", ar: "الجداول وصياغة السؤال" },
      learn: {
        en: "Cleaning, pivot tables, lookups, percentages and averages.",
        ar: "تنظيف البيانات، والجداول المحورية، ودوال البحث، والنسب والمتوسطات.",
      },
      build: {
        en: "Take one open dataset and answer a single question on one page.",
        ar: "خذ مجموعة بيانات مفتوحة واحدة وأجب عن سؤال واحد في صفحة واحدة.",
      },
      ready: {
        en: "Someone else can open your file and reach the same number.",
        ar: "يستطيع شخص آخر أن يفتح ملفك ويصل إلى الرقم نفسه.",
      },
    },
    {
      title: { en: "SQL", ar: "لغة SQL" },
      learn: {
        en: "SELECT, JOIN, GROUP BY, dates, then window functions.",
        ar: "SELECT وJOIN وGROUP BY والتعامل مع التواريخ، ثم دوال النوافذ.",
      },
      build: {
        en: "Load a sample shop database. Write ten queries: best month, returning customers, products that stopped selling.",
        ar: "حمّل قاعدة بيانات متجر تجريبي واكتب عشرة استعلامات: أفضل شهر، والعملاء العائدون، والمنتجات التي توقف بيعها.",
      },
      ready: {
        en: "You can explain why a JOIN doubled your total, and fix it.",
        ar: "تستطيع أن تشرح لماذا ضاعف JOIN الإجمالي، وأن تصلحه.",
      },
    },
    {
      title: { en: "One dashboard tool", ar: "أداة واحدة للوحات المعلومات" },
      learn: {
        en: "Power BI or Tableau, a simple data model, and choosing the right chart.",
        ar: "Power BI أو Tableau، ونموذج بيانات بسيط، واختيار الرسم المناسب.",
      },
      build: {
        en: "A one-page dashboard for a branch manager, with a filter for city and month.",
        ar: "لوحة من صفحة واحدة لمدير فرع، مع تصفية حسب المدينة والشهر.",
      },
      ready: {
        en: "A friend finds the main point in ten seconds without your help.",
        ar: "يجد صديقك الفكرة الرئيسية في عشر ثوانٍ دون مساعدتك.",
      },
    },
    {
      title: { en: "A full case, with Python if you can", ar: "حالة كاملة، ومع بايثون إن أمكن" },
      learn: {
        en: "Basic pandas, distributions, correlation and its limits.",
        ar: "أساسيات pandas، والتوزيعات، والارتباط وحدود الاستدلال به.",
      },
      build: {
        en: "Question, data, cleaning notes, analysis, recommendation. Publish it with a short README.",
        ar: "سؤال، وبيانات، وملاحظات تنظيف، وتحليل، وتوصية. انشرها مع ملف README قصير.",
      },
      ready: {
        en: "You can present it in five minutes and defend one weak point in it.",
        ar: "تستطيع عرضها في خمس دقائق والدفاع عن نقطة ضعف فيها.",
      },
    },
  ],
  guide: [
    {
      id: "entry-routes",
      heading: {
        en: "Where to start, depending on your background",
        ar: "من أين تبدأ حسب خلفيتك؟",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Entry routes into data analysis", ar: "طرق الدخول إلى تحليل البيانات" },
          head: {
            en: ["Your background", "What already helps", "What to add first"],
            ar: ["خلفيتك", "ما يفيدك الآن", "ما تضيفه أولاً"],
          },
          rows: [
            {
              en: ["Computer science or IT", "SQL, programming, databases", "Business questions, charts, writing findings"],
              ar: ["علوم الحاسب أو تقنية المعلومات", "SQL والبرمجة وقواعد البيانات", "أسئلة الأعمال والرسوم وكتابة النتائج"],
            },
            {
              en: ["Statistics, maths, engineering", "Method and comfort with numbers", "SQL and one dashboard tool"],
              ar: ["الإحصاء أو الرياضيات أو الهندسة", "المنهجية والارتياح مع الأرقام", "SQL وأداة لوحات معلومات واحدة"],
            },
            {
              en: ["Business, accounting, marketing", "You know what managers ask for", "Advanced spreadsheets, then SQL"],
              ar: ["إدارة أعمال أو محاسبة أو تسويق", "تعرف ما يسأل عنه المديرون", "الجداول المتقدمة ثم SQL"],
            },
            {
              en: ["Already working in another job", "Knowledge of a sector: health, retail, logistics", "Analyse a problem from your own sector"],
              ar: ["تعمل حالياً في مجال آخر", "معرفة بقطاع مثل الصحة أو التجزئة أو اللوجستيات", "حلّل مشكلة من قطاعك نفسه"],
            },
          ],
        },
      ],
    },
    {
      id: "skills-level",
      heading: {
        en: "Skills, and how good you need to be as a junior",
        ar: "المهارات والمستوى المتوقع من المبتدئ",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Junior data analyst skills", ar: "مهارات محلل البيانات المبتدئ" },
          head: {
            en: ["Skill", "Enough for a first job", "Can wait"],
            ar: ["المهارة", "يكفي لأول وظيفة", "يمكن تأجيله"],
          },
          rows: [
            {
              en: ["SQL", "Join three tables and check the result", "Query tuning"],
              ar: ["SQL", "ربط ثلاثة جداول والتحقق من النتيجة", "تحسين أداء الاستعلامات"],
            },
            {
              en: ["Excel", "Pivot tables and lookups without searching", "VBA"],
              ar: ["Excel", "الجداول المحورية ودوال البحث دون الرجوع إلى الشرح", "VBA"],
            },
            {
              en: ["Power BI or Tableau", "One clear page that refreshes", "Complex DAX"],
              ar: ["Power BI أو Tableau", "صفحة واحدة واضحة تتحدّث بياناتها", "معادلات DAX المعقدة"],
            },
            {
              en: ["Statistics", "Averages, spread, sample size, outliers", "Machine learning"],
              ar: ["الإحصاء", "المتوسط والتشتت وحجم العينة والقيم الشاذة", "تعلّم الآلة"],
            },
            {
              en: ["Communication", "A finding in two sentences, in Arabic and English", "Board presentations"],
              ar: ["التواصل", "نتيجة في جملتين بالعربية والإنجليزية", "عروض مجالس الإدارة"],
            },
          ],
        },
        {
          type: "links",
          items: [
            { href: "/tools/skills-gap", label: { en: "Compare your skills with a target role", ar: "قارن مهاراتك بالوظيفة المستهدفة" } },
          ],
        },
      ],
    },
    {
      id: "portfolio",
      heading: { en: "Portfolio checklist", ar: "قائمة فحص معرض الأعمال" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Three projects at most, each titled with a question: \"Which clinics have the longest waits?\"",
              "The data source, its date, and what you removed while cleaning",
              "Your SQL in a readable file, not a screenshot",
              "A dashboard link or a short screen recording",
              "One line on what the data cannot tell you",
              "No data from your employer, even with the names deleted",
            ],
            ar: [
              "ثلاثة مشاريع كحد أقصى، وعنوان كل منها سؤال: «أي العيادات أطول انتظاراً؟»",
              "مصدر البيانات وتاريخها وما حذفته أثناء التنظيف",
              "استعلامات SQL في ملف مقروء، لا في صورة",
              "رابط للوحة أو تسجيل قصير للشاشة",
              "سطر واحد عمّا لا تستطيع البيانات أن تخبرك به",
              "لا تستخدم بيانات جهة عملك حتى بعد حذف الأسماء",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "The same project becomes a line on your CV. Both lines below are invented examples.",
            ar: "يتحول المشروع نفسه إلى سطر في سيرتك الذاتية. السطران التاليان مثالان افتراضيان.",
          },
        },
        {
          type: "compare",
          before: {
            en: "Strong knowledge of data analysis and Power BI.",
            ar: "معرفة قوية بتحليل البيانات وPower BI.",
          },
          after: {
            en: "Analysed 12 months of open traffic data in SQL and built a Power BI page showing the five junctions with the most accidents.",
            ar: "حللت بيانات مرورية مفتوحة لمدة 12 شهراً باستخدام SQL، وبنيت صفحة Power BI توضّح أكثر خمسة تقاطعات تسجيلاً للحوادث.",
          },
        },
        {
          type: "links",
          items: [
            { href: "/solutions/portfolio-github-review", label: { en: "Have your portfolio reviewed", ar: "اطلب مراجعة معرض أعمالك" } },
          ],
        },
      ],
    },
    {
      id: "certifications",
      heading: { en: "Which certificates are worth it?", ar: "ما الشهادات التي تستحق وقتك؟" },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "A certificate helps a recruiter who does not know you. It does not replace a project. One is enough to begin with.",
            ar: "تفيد الشهادة عندما لا يعرفك مسؤول التوظيف، لكنها لا تحل محل المشروع. شهادة واحدة تكفي في البداية.",
          },
        },
        {
          type: "table",
          caption: { en: "Data analyst certificates", ar: "شهادات تحليل البيانات" },
          head: {
            en: ["Certificate", "Issuer", "Good to know"],
            ar: ["الشهادة", "الجهة المانحة", "ما يهمك معرفته"],
          },
          rows: [
            {
              en: ["Google Data Analytics Certificate", "Google, on Coursera", "No experience needed. Use it as a first structured course."],
              ar: ["Google Data Analytics Certificate", "جوجل عبر Coursera", "لا تتطلب خبرة. استخدمها كأول مسار منظم."],
            },
            {
              en: ["Power BI Data Analyst Associate (exam PL-300)", "Microsoft", "A proctored exam. Arabic is not on the language list, and it must be renewed every 12 months, free online."],
              ar: ["Power BI Data Analyst Associate (اختبار PL-300)", "مايكروسوفت", "اختبار مراقَب لا تظهر العربية ضمن لغاته، ويُجدَّد كل 12 شهراً مجاناً عبر الإنترنت."],
            },
          ],
        },
      ],
    },
    {
      id: "apply",
      heading: {
        en: "How to apply in Saudi Arabia",
        ar: "كيف تتقدم على وظائف تحليل البيانات في السعودية؟",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Search wider than one title. The same work is advertised as Data Analyst (محلل بيانات), BI Analyst (محلل ذكاء أعمال), Reporting Analyst (محلل تقارير), and MIS Officer (أخصائي نظم معلومات إدارية).",
              "Saudi nationals: create a profile on Jadarat, the national employment platform run by the Human Resources Development Fund, alongside LinkedIn and employer career pages.",
              "Saudi graduates without work: check Tamheer. The Fund describes on-site training of 3 to 6 months with a monthly stipend, for people who are not employed. Read the current age and experience limits before you plan around it.",
              "Mirror the tool names in the advert. If it says Power BI and you used Tableau, say so honestly and link a project.",
              "Expect a small task. Practise a 60-minute one: clean a file, make two charts, write one recommendation.",
            ],
            ar: [
              "وسّع البحث خارج مسمى واحد. يُعلن عن العمل نفسه بمسميات مثل محلل بيانات (Data Analyst)، ومحلل ذكاء أعمال (BI Analyst)، ومحلل تقارير (Reporting Analyst)، وأخصائي نظم معلومات إدارية (MIS Officer).",
              "للسعوديين: أنشئ ملفك في منصة جدارات، وهي المنصة الوطنية الموحدة للتوظيف التي يديرها صندوق تنمية الموارد البشرية، إلى جانب لينكدإن وصفحات التوظيف لدى الشركات.",
              "للخريجين السعوديين غير الموظفين: اطّلع على برنامج تمهير. يصفه الصندوق بأنه تدريب حضوري من 3 إلى 6 أشهر بمكافأة شهرية لغير العاملين. راجع حدود العمر والخبرة الحالية قبل أن تبني خطتك عليه.",
              "استخدم أسماء الأدوات كما وردت في الإعلان. إن طلب Power BI وكنت تستخدم Tableau فاذكر ذلك بصدق وأرفق مشروعاً.",
              "توقّع مهمة عملية قصيرة. تدرّب على مهمة من 60 دقيقة: نظّف ملفاً، وارسم رسمين، واكتب توصية واحدة.",
            ],
          },
        },
      ],
    },
    {
      id: "mistakes",
      heading: { en: "Mistakes that slow people down", ar: "أخطاء تؤخرك" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Starting with machine learning before being able to write a GROUP BY",
              "Publishing the Titanic dataset that thousands of others have published",
              "Filling a page with charts and no answer",
              "Learning Power BI and Tableau together instead of finishing one project",
            ],
            ar: [
              "البدء بتعلّم الآلة قبل إتقان GROUP BY",
              "نشر تحليل بيانات تايتانيك الذي نشره آلاف غيرك",
              "ملء الصفحة بالرسوم دون إجابة",
              "تعلّم Power BI وTableau معاً بدلاً من إنهاء مشروع واحد",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: { en: "Can I become a data analyst without a degree in the field?", ar: "هل أستطيع العمل محلل بيانات دون تخصص في المجال؟" },
      answer: {
        en: "Yes, people enter from business, engineering and science. Many adverts still ask for a bachelor's degree in some field, so read that line before applying. If yours is unrelated, let the projects carry the top half of the CV.",
        ar: "نعم، يدخل المجال خريجو الأعمال والهندسة والعلوم. لكن إعلانات كثيرة تشترط درجة بكالوريوس في أي تخصص ذي صلة، فاقرأ هذا الشرط قبل التقديم. وإن كان تخصصك بعيداً فاجعل المشاريع في النصف الأول من سيرتك الذاتية.",
      },
    },
    {
      question: { en: "How long does it take to learn?", ar: "كم يستغرق تعلّم تحليل البيانات؟" },
      answer: {
        en: "It depends on your starting point and weekly hours. Plan in finished pieces instead of months: if you can give ten hours a week, review after each stage whether the piece is good enough to show a stranger.",
        ar: "يعتمد ذلك على نقطة بدايتك وساعاتك الأسبوعية. خطّط بالأعمال المكتملة لا بالأشهر: إن كنت تخصص عشر ساعات أسبوعياً فاسأل نفسك بعد كل مرحلة: هل هذا العمل جاهز لأعرضه على شخص لا يعرفني؟",
      },
    },
    {
      question: { en: "Data analyst or data scientist: which first?", ar: "محلل بيانات أم عالم بيانات: بأيهما أبدأ؟" },
      answer: {
        en: "Analyst, in most cases. Analysts explain what happened and why. Data scientists build models that predict, which needs stronger maths and programming. SQL and cleaning skills carry over.",
        ar: "ابدأ محلل بيانات في أغلب الحالات. المحلل يشرح ما حدث وسببه، أما عالم البيانات فيبني نماذج تنبؤية تتطلب رياضيات وبرمجة أقوى. ومهارات SQL والتنظيف تنتقل معك.",
      },
    },
    {
      question: { en: "Do I need Python for a first job?", ar: "هل أحتاج إلى بايثون لأول وظيفة؟" },
      answer: {
        en: "Often not. SQL, Excel and a dashboard tool cover a lot of junior reporting work. Add Python when the adverts you want mention it, or when your files become too large for a spreadsheet.",
        ar: "ليس دائماً. تغطي SQL وExcel وأداة لوحات المعلومات كثيراً من أعمال التقارير للمبتدئين. أضف بايثون عندما تذكرها الإعلانات التي تستهدفها، أو عندما تكبر ملفاتك عن قدرة الجداول.",
      },
    },
  ],
  sources: [
    { label: { en: "Microsoft Learn: Power BI Data Analyst Associate", ar: "Microsoft Learn: شهادة محلل بيانات Power BI" }, url: "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/" },
    { label: { en: "Google Data Analytics Certificate", ar: "شهادة Google لتحليل البيانات" }, url: "https://grow.google/certificates/data-analytics/" },
    { label: { en: "SDAIA: Open Data Platform user guide", ar: "سدايا: دليل استخدام منصة البيانات المفتوحة" }, url: "https://sdaia.gov.sa/en/Services/ServicesGuidelines/UserGuide.pdf" },
    { label: { en: "Human Resources Development Fund: Jadarat", ar: "صندوق تنمية الموارد البشرية: جدارات" }, url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/" },
    { label: { en: "Human Resources Development Fund: Tamheer", ar: "صندوق تنمية الموارد البشرية: تمهير" }, url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/" },
  ],
  related: [
    {
      href: "/industries/finance",
      title: { en: "Data work in finance", ar: "البيانات في القطاع المالي" },
      description: { en: "Where reporting, risk and fraud teams sit inside Saudi banks.", ar: "أين تقع فرق التقارير والمخاطر والاحتيال داخل البنوك السعودية." },
    },
    {
      href: "/career-paths/software-engineer",
      title: { en: "Software engineer", ar: "مهندس برمجيات" },
      description: { en: "Choose this instead if you would rather build the system than explain its numbers.", ar: "اختر هذا المسار إن كنت تفضّل بناء النظام على شرح أرقامه." },
    },
    {
      href: "/solutions/career-roadmap",
      title: { en: "A roadmap written for you", ar: "خارطة طريق مكتوبة لك" },
      description: { en: "For students and recent graduates who want this plan fitted to their courses and time.", ar: "للطلاب والخريجين الجدد الذين يريدون هذه الخطة مفصّلة على موادهم ووقتهم." },
    },
  ],
  ctaTitle: { en: "Have a project, but no replies yet?", ar: "لديك مشروع ولم تصلك ردود بعد؟" },
  ctaDescription: {
    en: "We rewrite the CV around your analysis work, find matching data roles, and apply for you after you approve each one.",
    ar: "نعيد كتابة سيرتك الذاتية حول أعمالك التحليلية، ونبحث عن وظائف البيانات المناسبة، ونتقدم نيابةً عنك بعد موافقتك على كل وظيفة.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I want to work as a data analyst and would like help.",
    ar: "السلام عليكم، أرغب في العمل محلل بيانات وأحتاج إلى مساعدتكم.",
  },
};
