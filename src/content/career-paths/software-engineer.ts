import type { CareerPathDetails } from "@/content/career-paths/career-path-details";

export const softwareEngineerDetails: CareerPathDetails = {
  heading: {
    en: "How to become a software engineer in Saudi Arabia",
    ar: "كيف تصبح مهندس برمجيات في السعودية؟",
  },
  intro: {
    en: "Pick one language, then grow one real application from a script into something people can open at a public link. That single project teaches most of what a junior job asks for, and gives you something to talk about in an interview.",
    ar: "اختر لغة برمجة واحدة، ثم طوّر تطبيقاً حقيقياً واحداً من برنامج بسيط إلى رابط يفتحه الناس. هذا المشروع وحده يعلّمك معظم ما تطلبه وظيفة المبتدئ، ويمنحك ما تتحدث عنه في المقابلة.",
  },
  workdayTitle: {
    en: "What a software engineer does in a day",
    ar: "كيف يبدو يوم مهندس البرمجيات؟",
  },
  workdayNote: {
    en: "An example day in a team of six. Juniors read far more code than they write.",
    ar: "يوم افتراضي في فريق من ستة أشخاص. المبتدئ يقرأ من الشفرة أكثر بكثير مما يكتب.",
  },
  workday: [
    {
      time: { en: "9:30", ar: "9:30" },
      task: {
        en: "Short team call. You are stuck on a date bug, so you say it instead of hiding it.",
        ar: "اجتماع قصير للفريق. أنت عالق في خطأ يتعلق بالتاريخ، فتذكره ولا تخفيه.",
      },
    },
    {
      time: { en: "10:00", ar: "10:00" },
      task: {
        en: "You reproduce the bug: Hijri dates break the form. You write a failing test, then a fix.",
        ar: "تعيد إظهار الخطأ: التاريخ الهجري يعطّل النموذج. تكتب اختباراً يفشل، ثم تصلح المشكلة.",
      },
    },
    {
      time: { en: "13:30", ar: "13:30" },
      task: {
        en: "A colleague reviews your change and asks for a clearer function name. You also review theirs.",
        ar: "يراجع زميلك تعديلك ويطلب اسماً أوضح لإحدى الدوال، وتراجع أنت تعديله.",
      },
    },
    {
      time: { en: "15:00", ar: "15:00" },
      task: {
        en: "The fix goes live. You watch the error log for twenty minutes and update the ticket.",
        ar: "يُنشر الإصلاح. تراقب سجل الأخطاء عشرين دقيقة ثم تحدّث التذكرة.",
      },
    },
  ],
  planTitle: {
    en: "One application, four versions",
    ar: "تطبيق واحد بأربعة إصدارات",
  },
  planNote: {
    en: "Use any idea with bookings, orders or records. The example here is a clinic booking app. Keep every version in the same Git repository so the history shows how you work.",
    ar: "اختر أي فكرة فيها حجوزات أو طلبات أو سجلات. المثال هنا تطبيق حجز مواعيد لعيادة. احتفظ بكل الإصدارات في مستودع Git واحد ليظهر تاريخه طريقة عملك.",
  },
  stages: [
    {
      title: { en: "Version 0.1: it runs on your laptop", ar: "الإصدار 0.1: يعمل على جهازك" },
      learn: {
        en: "One language (Python, JavaScript, Java or C#), functions, lists, errors, Git.",
        ar: "لغة واحدة (Python أو JavaScript أو Java أو C#\u200e)، والدوال والقوائم ومعالجة الأخطاء، وGit.",
      },
      build: {
        en: "A terminal program that books, lists and cancels an appointment.",
        ar: "برنامج في الطرفية يحجز موعداً ويعرض المواعيد ويلغيها.",
      },
      ready: {
        en: "It refuses two patients in the same slot, and you wrote that rule without copying it.",
        ar: "يرفض حجز مريضين في الوقت نفسه، وقد كتبت هذه القاعدة بنفسك دون نسخ.",
      },
    },
    {
      title: { en: "Version 0.2: it remembers", ar: "الإصدار 0.2: يحفظ البيانات" },
      learn: {
        en: "SQL tables and relations, then a simple API with one framework.",
        ar: "جداول SQL والعلاقات بينها، ثم واجهة برمجية (API) بسيطة بإطار عمل واحد.",
      },
      build: {
        en: "Doctors, patients and appointments in a database, reachable over HTTP.",
        ar: "أطباء ومرضى ومواعيد في قاعدة بيانات يمكن الوصول إليها عبر HTTP.",
      },
      ready: {
        en: "You can draw your tables on paper and explain each relation.",
        ar: "تستطيع رسم الجداول على ورقة وشرح كل علاقة بينها.",
      },
    },
    {
      title: { en: "Version 0.3: other people can use it", ar: "الإصدار 0.3: يستخدمه الآخرون" },
      learn: {
        en: "HTML, CSS, one front-end library, login, and who is allowed to see what.",
        ar: "HTML وCSS ومكتبة واجهات واحدة، وتسجيل الدخول، وصلاحيات الاطلاع.",
      },
      build: {
        en: "A booking page in Arabic and English that works right-to-left on a phone.",
        ar: "صفحة حجز بالعربية والإنجليزية تعمل من اليمين إلى اليسار على الجوال.",
      },
      ready: {
        en: "A relative books an appointment without asking you anything.",
        ar: "يحجز أحد أقاربك موعداً دون أن يسألك شيئاً.",
      },
    },
    {
      title: { en: "Version 1.0: it survives change", ar: "الإصدار 1.0: يتحمّل التغيير" },
      learn: {
        en: "Automated tests, a build that runs on every push, deployment, reading logs.",
        ar: "الاختبارات الآلية، وبناء يعمل مع كل تحديث، والنشر، وقراءة السجلات.",
      },
      build: {
        en: "A public link, a README with setup steps, and tests for the booking rules.",
        ar: "رابط عام، وملف README بخطوات التشغيل، واختبارات لقواعد الحجز.",
      },
      ready: {
        en: "You break a rule on purpose and the tests catch it.",
        ar: "تكسر إحدى القواعد عمداً فتكتشفها الاختبارات.",
      },
    },
  ],
  guide: [
    {
      id: "entry-routes",
      heading: {
        en: "Entry routes: degree, bootcamp or self-taught",
        ar: "طرق الدخول: الجامعة أو المعسكر أو التعلّم الذاتي",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "Entry routes into software engineering",
            ar: "طرق الدخول إلى هندسة البرمجيات",
          },
          head: {
            en: ["Route", "Its advantage", "Its gap, and how to close it"],
            ar: ["الطريق", "ميزته", "ما ينقصه وكيف تعالجه"],
          },
          rows: [
            {
              en: [
                "Computer science or software engineering degree",
                "Passes the degree filter in adverts",
                "Little practice with team tools. Use your graduation project to show Git, tests and deployment",
              ],
              ar: [
                "درجة في علوم الحاسب أو هندسة البرمجيات",
                "تجتاز شرط الشهادة في الإعلانات",
                "ممارسة محدودة لأدوات الفرق. استخدم مشروع التخرج لإظهار Git والاختبارات والنشر",
              ],
            },
            {
              en: [
                "Bootcamp",
                "Structure and deadlines",
                "Thin fundamentals. Add data structures and SQL. Tuwaiq Academy publishes camps of different lengths on its site",
              ],
              ar: [
                "معسكر تدريبي",
                "تنظيم ومواعيد تسليم",
                "أساسيات محدودة. أضف هياكل البيانات وSQL. وتنشر أكاديمية طويق معسكرات بمدد مختلفة في موقعها",
              ],
            },
            {
              en: [
                "Self-taught, from another field",
                "You know a real problem, such as a hospital's or a warehouse's",
                "No technical evidence. Build the tool your old team needed",
              ],
              ar: [
                "تعلّم ذاتي من مجال آخر",
                "تعرف مشكلة حقيقية في مستشفى أو مستودع مثلاً",
                "لا دليل تقنياً بعد. ابنِ الأداة التي كان فريقك السابق يحتاجها",
              ],
            },
          ],
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/final-year-project-guidance",
              label: {
                en: "Guidance on your graduation project",
                ar: "إرشاد في مشروع التخرج",
              },
            },
          ],
        },
      ],
    },
    {
      id: "skills-level",
      heading: {
        en: "What a junior is expected to know",
        ar: "ما المتوقع أن يعرفه المبتدئ؟",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "Junior software engineer skills",
            ar: "مهارات مهندس البرمجيات المبتدئ",
          },
          head: {
            en: ["Skill", "Junior level", "Not expected yet"],
            ar: ["المهارة", "مستوى المبتدئ", "غير مطلوب بعد"],
          },
          rows: [
            {
              en: ["Programming", "Solve a medium problem in one language and explain it aloud", "Knowing four languages"],
              ar: ["البرمجة", "حل مسألة متوسطة بلغة واحدة وشرحها بصوت مسموع", "إتقان أربع لغات"],
            },
            {
              en: ["Databases", "Design five related tables", "Scaling to millions of rows"],
              ar: ["قواعد البيانات", "تصميم خمسة جداول مترابطة", "التعامل مع ملايين السجلات"],
            },
            {
              en: ["Git", "Branches, pull requests, fixing a conflict", "Release strategy"],
              ar: ["Git", "الفروع وطلبات الدمج وحل التعارض", "استراتيجية الإصدارات"],
            },
            {
              en: ["Debugging", "Read an error and narrow it down before asking", "Performance tuning"],
              ar: ["تتبّع الأخطاء", "قراءة رسالة الخطأ وحصر سببها قبل السؤال", "تحسين الأداء"],
            },
            {
              en: ["System design", "Explain your own app from click to database", "Distributed systems"],
              ar: ["تصميم الأنظمة", "شرح تطبيقك من النقرة إلى قاعدة البيانات", "الأنظمة الموزعة"],
            },
          ],
        },
      ],
    },
    {
      id: "evidence",
      heading: {
        en: "What your GitHub should show",
        ar: "ماذا يجب أن يُظهر حسابك في GitHub؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "One pinned, finished project before five unfinished ones",
              "A README that says what it does, how to run it, and one decision you would change",
              "Commits with real messages, spread over time",
              "Tests for the rules that matter, not for everything",
              "No passwords, keys or employer code. Check the history as well as the latest files",
              "For team projects, a line stating exactly which part was yours",
            ],
            ar: [
              "مشروع واحد مكتمل ومثبّت قبل خمسة مشاريع ناقصة",
              "ملف README يوضح وظيفة المشروع وطريقة تشغيله وقراراً واحداً كنت ستغيّره",
              "تعديلات (commits) برسائل واضحة وموزعة على فترة زمنية",
              "اختبارات للقواعد المهمة، لا لكل شيء",
              "لا كلمات مرور ولا مفاتيح ولا شفرة من جهة عملك، وافحص السجل القديم أيضاً",
              "في المشاريع الجماعية، سطر يحدد الجزء الذي أنجزته أنت",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "Then move it to the CV. Invented example:",
            ar: "ثم انقله إلى سيرتك الذاتية. مثال افتراضي:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Developed a website using React and Node.js.",
            ar: "طوّرت موقعاً باستخدام React وNode.js.",
          },
          after: {
            en: "Built a bilingual clinic booking app (React, Node.js, PostgreSQL) that blocks double bookings, with 24 automated tests and a live link.",
            ar: "بنيت تطبيقاً ثنائي اللغة لحجز مواعيد العيادات (React وNode.js وPostgreSQL) يمنع الحجز المزدوج، مع 24 اختباراً آلياً ورابط مباشر.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/portfolio-github-review",
              label: { en: "GitHub and portfolio review", ar: "مراجعة GitHub ومعرض الأعمال" },
            },
            {
              href: "/solutions/cv-writing",
              label: { en: "CV writing", ar: "كتابة السيرة الذاتية" },
            },
          ],
        },
      ],
    },
    {
      id: "apply",
      heading: {
        en: "Applying for developer jobs in Saudi Arabia",
        ar: "التقديم على وظائف البرمجة في السعودية",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Search by title in both languages, because employers use them loosely:",
            ar: "ابحث بالمسمى باللغتين، فجهات العمل تستخدم المسميات بمرونة:",
          },
        },
        {
          type: "table",
          caption: { en: "Job titles to search for", ar: "مسميات وظيفية للبحث" },
          head: {
            en: ["English title", "Arabic title", "Usually means"],
            ar: ["المسمى بالإنجليزية", "المسمى بالعربية", "المقصود غالباً"],
          },
          rows: [
            {
              en: ["Software Engineer", "مهندس برمجيات", "Broad role, often product teams"],
              ar: ["Software Engineer", "مهندس برمجيات", "دور واسع، غالباً في فرق المنتجات"],
            },
            {
              en: ["Full Stack Developer", "مطور ويب متكامل", "Front end and back end together"],
              ar: ["Full Stack Developer", "مطور ويب متكامل", "الواجهة والخلفية معاً"],
            },
            {
              en: ["Application Developer", "مطور تطبيقات", "Internal systems in banks, government, industry"],
              ar: ["Application Developer", "مطور تطبيقات", "أنظمة داخلية في البنوك والجهات الحكومية والصناعة"],
            },
            {
              en: ["QA / Test Engineer", "مهندس اختبار برمجيات", "Testing, a common first door"],
              ar: ["QA / Test Engineer", "مهندس اختبار برمجيات", "الاختبار، وهو باب أول شائع"],
            },
          ],
        },
        {
          type: "list",
          items: {
            en: [
              "Prepare for two things: a coding exercise, and ten minutes of questions on your own project.",
              "Saudi nationals can also use Jadarat, the national employment platform.",
              "Engineer titles can involve the Saudi Council of Engineers. Those practising an engineering profession must register, and the Council lists software engineering among its specialties. Aramco, for example, asks graduate engineers to register. Ask whether the role needs it before you accept.",
            ],
            ar: [
              "استعد لأمرين: تمرين برمجي، وعشر دقائق من الأسئلة عن مشروعك.",
              "يستطيع السعوديون أيضاً استخدام جدارات، المنصة الوطنية الموحدة للتوظيف.",
              "قد يرتبط مسمى «مهندس» بالهيئة السعودية للمهندسين. التسجيل فيها مطلوب لممارسة المهن الهندسية، وهي تذكر هندسة البرمجيات ضمن تخصصاتها. وأرامكو مثلاً تطلب من المهندسين الخريجين التسجيل. اسأل إن كانت الوظيفة تتطلب ذلك قبل قبول العرض.",
            ],
          },
        },
      ],
    },
    {
      id: "certifications",
      heading: { en: "Certificates: an honest view", ar: "الشهادات: رأي صريح" },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Code beats certificates for junior developers. Cloud certificates make sense once you have deployed something.",
            ar: "الشفرة أقوى من الشهادات للمطور المبتدئ. وتصبح شهادات السحابة مفيدة بعد أن تنشر شيئاً بنفسك.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "AWS Certified Cloud Practitioner (Amazon Web Services): aimed at people new to the cloud, with no experience required.",
              "AWS Certified Developer - Associate: Amazon recommends one or more years of hands-on experience. Leave it for later.",
              "Azure Developer Associate (exam AZ-204): Microsoft marks it as retired. Do not pay for a course that still sells it.",
            ],
            ar: [
              "AWS Certified Cloud Practitioner من أمازون ويب سيرفيسز: موجهة لمن هو جديد على السحابة ولا تشترط خبرة.",
              "AWS Certified Developer - Associate: توصي أمازون بخبرة عملية لسنة أو أكثر. أجّلها.",
              "Azure Developer Associate (اختبار AZ-204): تعلن مايكروسوفت أنها أُوقفت. لا تدفع مقابل دورة ما زالت تروّج لها.",
            ],
          },
        },
      ],
    },
    {
      id: "mistakes",
      heading: { en: "Common mistakes", ar: "أخطاء شائعة" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Switching language every month because of a video",
              "Copying a tutorial project and leaving its original name",
              "Pasting generated code you cannot explain. Interviewers ask about exactly that part",
              "Waiting until you feel ready. Version 1.0 is enough to apply",
            ],
            ar: [
              "تغيير لغة البرمجة كل شهر بسبب مقطع فيديو",
              "نسخ مشروع من درس تعليمي وترك اسمه الأصلي",
              "لصق شفرة مولّدة لا تستطيع شرحها، وهو الجزء الذي ستُسأل عنه",
              "انتظار الشعور بالجاهزية. الإصدار 1.0 يكفي لتبدأ التقديم",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Which programming language should I learn first?",
        ar: "ما أفضل لغة برمجة أبدأ بها؟",
      },
      answer: {
        en: "Open ten local adverts you would accept and count. Java and C# are common choices for large internal systems, JavaScript for web, Python for data and automation. The first one matters less than staying with it until version 1.0.",
        ar: "افتح عشرة إعلانات محلية تناسبك واحسب أكثر اللغات تكراراً. تُستخدم Java وC#\u200e كثيراً في الأنظمة الداخلية الكبيرة، وJavaScript للويب، وPython للبيانات والأتمتة. والأهم من اختيارك الأول أن تستمر فيه حتى الإصدار 1.0.",
      },
    },
    {
      question: {
        en: "Can I get hired without a computer science degree?",
        ar: "هل يمكن التوظف دون شهادة في علوم الحاسب؟",
      },
      answer: {
        en: "It happens, more often in private companies and startups that test your code. Government and large corporate adverts tend to be stricter about the major. Apply to both, but put more of your time into the first group.",
        ar: "يحدث ذلك، وغالباً في الشركات الخاصة والناشئة التي تختبر مهارتك عملياً. أما إعلانات الجهات الحكومية والشركات الكبرى فتميل إلى التشدد في التخصص. تقدّم إلى الفئتين، لكن خصص وقتاً أكبر للأولى.",
      },
    },
    {
      question: {
        en: "What is the difference between a programmer and a software engineer?",
        ar: "ما الفرق بين المبرمج ومهندس البرمجيات؟",
      },
      answer: {
        en: "A programmer writes code for a defined task. A software engineer also decides how the parts fit, how they are tested, and how they can change safely later. In adverts the titles overlap, so read the tasks and not the title.",
        ar: "المبرمج يكتب الشفرة لمهمة محددة، أما مهندس البرمجيات فيقرر أيضاً كيف تترابط الأجزاء وكيف تُختبر وكيف تتغير لاحقاً بأمان. في الإعلانات تتداخل المسميات، فاقرأ المهام لا المسمى.",
      },
    },
    {
      question: {
        en: "Do interviews happen in Arabic or English?",
        ar: "هل تكون المقابلات بالعربية أم بالإنجليزية؟",
      },
      answer: {
        en: "Prepare for a mix. Technical terms are usually in English, while the conversation may be in Arabic. Practise explaining your project once in each language.",
        ar: "استعد لمزيج من اللغتين. المصطلحات التقنية بالإنجليزية غالباً، وقد يكون الحديث بالعربية. تدرّب على شرح مشروعك مرة بكل لغة.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "Microsoft Learn: Azure Developer Associate (retired)",
        ar: "Microsoft Learn: شهادة Azure Developer Associate (موقوفة)",
      },
      url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/",
    },
    {
      label: { en: "AWS Certified Cloud Practitioner", ar: "شهادة AWS Certified Cloud Practitioner" },
      url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
    },
    {
      label: { en: "AWS Certified Developer - Associate", ar: "شهادة AWS Certified Developer - Associate" },
      url: "https://aws.amazon.com/certification/certified-developer-associate/",
    },
    {
      label: {
        en: "Saudi Council of Engineers: professional accreditation",
        ar: "الهيئة السعودية للمهندسين: الاعتماد المهني",
      },
      url: "https://www.saudieng.sa/English/Eservices/Accreditation/Pages/default.aspx",
    },
    {
      label: { en: "Aramco: graduate applicants", ar: "أرامكو: المتقدمون الخريجون" },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/career-opportunities/graduate-applicant-opportunities",
    },
    {
      label: { en: "Tuwaiq Academy: bootcamps", ar: "أكاديمية طويق: المعسكرات" },
      url: "https://tuwaiq.edu.sa/bootcamps",
    },
    {
      label: {
        en: "Human Resources Development Fund: Jadarat",
        ar: "صندوق تنمية الموارد البشرية: جدارات",
      },
      url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/",
    },
  ],
  related: [
    {
      href: "/industries/technology",
      title: { en: "The technology sector", ar: "قطاع التقنية" },
      description: {
        en: "Product companies, integrators, government platforms: how the employers differ.",
        ar: "شركات المنتجات وشركات التنفيذ والمنصات الحكومية: كيف تختلف جهات العمل؟",
      },
    },
    {
      href: "/career-paths/cybersecurity-specialist",
      title: { en: "Cybersecurity specialist", ar: "أخصائي أمن سيبراني" },
      description: {
        en: "For people who enjoy finding how a system breaks more than adding features to it.",
        ar: "لمن يستمتع باكتشاف كيف يتعطل النظام أكثر من إضافة مزايا إليه.",
      },
    },
    {
      href: "/solutions/interview-preparation",
      title: { en: "Mock interviews for recent graduates", ar: "مقابلات تجريبية للخريجين الجدد" },
      description: {
        en: "Practise the project questions with a software engineer and get feedback.",
        ar: "تدرّب على أسئلة المشروع مع مهندس برمجيات واحصل على ملاحظات.",
      },
    },
  ],
  ctaTitle: {
    en: "Keep coding. We can handle the applications.",
    ar: "واصل البرمجة، ونحن نتولى التقديم.",
  },
  ctaDescription: {
    en: "We tailor your CV, find developer roles that fit, and apply on your behalf once you approve each one. A GitHub review is available too.",
    ar: "نخصّص سيرتك الذاتية ونبحث عن وظائف البرمجة المناسبة ونتقدم نيابةً عنك بعد موافقتك على كل وظيفة. ويمكننا أيضاً مراجعة حسابك في GitHub.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I am looking for a software engineering job and would like help.",
    ar: "السلام عليكم، أبحث عن وظيفة في هندسة البرمجيات وأحتاج إلى مساعدتكم.",
  },
};
