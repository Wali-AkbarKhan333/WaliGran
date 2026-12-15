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

export const atsFriendlyCv = article({
  id: "resource-ats-guide",
  slug: "ats-friendly-cv",
  title: t("What Is an ATS and How to Format Your CV for It", "ما هو نظام ATS؟ وكيف تنسّق سيرتك له"),
  summary: t(
    "What applicant tracking systems really do, which layouts they misread, how to test your own file in two minutes, and how to use keywords without stuffing.",
    "ماذا تفعل أنظمة تتبع المتقدمين فعلاً، وأي تنسيقات تخطئ في قراءتها، وكيف تختبر ملفك في دقيقتين، وكيف تستخدم الكلمات المفتاحية دون حشو."
  ),
  introduction: t(
    "An ATS (applicant tracking system) is the software an employer uses to receive, store, search and sort applications. It copies the text of your CV into fields such as name, job title and education. To be read correctly, send a Word file or a text-based PDF with one column, standard headings, contact details in the body of the page, and the same terms the advert uses where they are true for you.",
    "نظام ATS أو نظام تتبع المتقدمين هو برنامج تستقبل به جهة العمل الطلبات وتحفظها وتبحث فيها وترتبها. وهو ينسخ نص سيرتك إلى خانات مثل الاسم والمسمى والتعليم. ولكي تُقرأ سيرتك بصورة صحيحة أرسل ملف Word أو PDF نصياً بعمود واحد وعناوين مألوفة، وضع بيانات التواصل في متن الصفحة، واستخدم مصطلحات الإعلان نفسها متى كانت صادقة في حقك."
  ),
  category: "cv-and-applications",
  format: "guide",
  guide: [
    section(
      "what-ats-does",
      "What an ATS does, and what it does not do",
      "ماذا يفعل نظام ATS؟ وماذا لا يفعل؟",
      p(
        "When you upload a CV to a careers page, the system usually does three jobs. It parses the file, meaning it pulls out the text and guesses which part is your name, your last employer and your degree. It stores the result so recruiters can search it. And it lets the employer filter applicants, often by the questions you answered in the form.",
        "عندما ترفع سيرتك في صفحة توظيف يقوم النظام عادة بثلاثة أعمال: يحلل الملف، أي يستخرج النص ويخمّن أي جزء هو اسمك وآخر جهة عملت فيها ومؤهلك. ثم يحفظ النتيجة ليبحث فيها مسؤولو التوظيف. ثم يتيح لجهة العمل تصفية المتقدمين، وكثيراً ما يكون ذلك بحسب إجاباتك عن أسئلة النموذج."
      ),
      p(
        "Automatic rejection exists, but it is usually a rule the employer wrote. In Greenhouse, a widely used system, auto-reject rules are tied to the answers of form questions, for example answering No to Do you hold a degree in accounting? So a careless click in the form can hurt you more than your font.",
        "الرفض التلقائي موجود، لكنه في الغالب قاعدة وضعتها جهة العمل. ففي نظام Greenhouse مثلاً ترتبط قواعد الرفض التلقائي بإجابات أسئلة النموذج، كأن تجيب بـ «لا» عن سؤال: هل تحمل درجة في المحاسبة؟ ولذلك قد تضرك نقرة متسرعة في النموذج أكثر مما يضرك نوع الخط."
      ),
      note(
        "You will see claims that robots reject 75% of CVs. We could not trace that figure to a primary source, so we do not repeat it as fact. Systems differ, and the employer decides how strictly each one is used.",
        "ستقرأ كثيراً أن «الروبوتات ترفض 75% من السير الذاتية». لم نتمكن من إرجاع هذا الرقم إلى مصدر أصلي، ولذلك لا نقدمه كحقيقة. فالأنظمة مختلفة، وجهة العمل هي التي تحدد مدى صرامة استخدامها."
      )
    ),
    section(
      "layout-problems",
      "Layouts that break, and what to use instead",
      "تنسيقات تسبب أخطاء وبدائلها",
      p(
        "The support pages of Greenhouse list the reasons a resume fails to parse. Most of them are layout choices that look attractive in a template gallery.",
        "تسرد صفحات الدعم في Greenhouse أسباب فشل قراءة السيرة آلياً، ومعظمها خيارات تصميم تبدو جذابة في معارض القوالب."
      ),
      table(
        t("CV layout problems for ATS and safer alternatives", "مشكلات التنسيق في أنظمة ATS وبدائلها"),
        [
          ["Avoid", "What can go wrong", "Use instead"],
          ["تجنّب", "ما الذي قد يحدث", "استخدم بدلاً منه"],
        ],
        [
          ["Two or three columns", "Lines from both sides are joined into one sentence", "One column, full width"],
          ["عمودان أو ثلاثة", "تختلط أسطر العمودين في جملة واحدة", "عمود واحد بعرض الصفحة"],
        ],
        [
          ["Name and phone in the page header or a text box", "They may be skipped, so you have no contact details on file", "Type them as the first lines of the page"],
          ["الاسم والجوال في ترويسة الصفحة أو مربع نص", "قد يتجاوزهما النظام فتُحفظ سيرتك بلا بيانات تواصل", "اكتبهما في أول أسطر الصفحة"],
        ],
        [
          ["Tables for skills or dates", "Cells are read in the wrong order", "A plain list separated by commas"],
          ["جداول للمهارات أو التواريخ", "تُقرأ الخلايا بترتيب خاطئ", "قائمة عادية تفصلها فواصل"],
        ],
        [
          ["Photos, icons, rating bars", "Pictures carry no text and make the file heavy", "Words: Excel, pivot tables and Power Query"],
          ["الصور والأيقونات وأشرطة التقييم", "الصورة لا تحمل نصاً وتزيد حجم الملف", "كلمات: إكسل، الجداول المحورية، Power Query"],
        ],
        [
          ["A scanned CV or a JPG", "There is no text at all to read", "Export to PDF from Word or Google Docs"],
          ["سيرة ممسوحة ضوئياً أو صورة JPG", "لا يوجد نص يمكن قراءته أصلاً", "تصدير PDF من Word أو مستندات جوجل"],
        ],
        [
          ["Spaced letters such as J O B", "Each letter is stored as a separate word", "Normal spacing, bold for emphasis"],
          ["تمديد الحروف في العناوين العربية أو المباعدة بين الحروف اللاتينية", "قد لا يتعرف البحث على الكلمة", "كتابة عادية مع خط عريض للتمييز"],
        ]
      )
    ),
    section(
      "test-your-file",
      "Test your own file in two minutes",
      "اختبر ملفك بنفسك في دقيقتين",
      steps(
        [
          "Open the PDF, select all the text and copy it.",
          "Paste it into Notepad or any plain text editor.",
          "Read it from the top. Are your name, phone and email the first lines?",
          "Check that each job still has its title, employer and dates together, in the right order.",
          "For an Arabic CV, check that words are joined correctly, not reversed, and that numbers kept their order.",
          "If anything is scrambled, fix the original document and export again.",
        ],
        [
          "افتح ملف PDF وحدد النص كله وانسخه.",
          "ألصقه في برنامج المفكرة أو أي محرر نصوص بسيط.",
          "اقرأه من البداية. هل الاسم والجوال والبريد في أول الأسطر؟",
          "تأكد من بقاء المسمى والجهة والتواريخ معاً وبالترتيب الصحيح في كل وظيفة.",
          "في السيرة العربية تأكد من اتصال الحروف وعدم انعكاس الكلمات، ومن سلامة ترتيب الأرقام.",
          "إذا ظهر خلط فأصلح الملف الأصلي ثم صدّره من جديد.",
        ]
      ),
      p(
        "This test is not a copy of any employer's system. It shows you whether the text in your file is clean, and that is the part you control.",
        "هذا الاختبار لا يحاكي نظام جهة بعينها، لكنه يكشف لك هل النص داخل ملفك سليم، وهذا هو الجزء الذي تتحكم فيه."
      ),
      links(
        ["/tools/ats-scanner", "Compare your CV with a job advert in our free checker", "قارن سيرتك بإعلان وظيفي في أداتنا المجانية"]
      )
    ),
    section(
      "keywords",
      "Keywords: how to choose them and where to put them",
      "الكلمات المفتاحية: كيف تختارها وأين تضعها؟",
      p(
        "A recruiter searching stored CVs types the words of the vacancy. Your job is to use the same words for the same things. Take the advert and collect four kinds of terms: the job title, tools and systems, certificates, and core tasks.",
        "مسؤول التوظيف الذي يبحث في السير المحفوظة يكتب كلمات الشاغر نفسها، ومهمتك أن تسمي الأشياء بالأسماء ذاتها. خذ الإعلان واجمع منه أربعة أنواع: المسمى الوظيفي، والأدوات والأنظمة، والشهادات، والمهام الأساسية."
      ),
      p(
        "Example advert: Procurement specialist, SAP Ariba, supplier evaluation, purchase orders, CIPS preferred. A candidate who wrote buying department employee who dealt with vendors has the right background and the wrong words.",
        "مثال لإعلان: أخصائي مشتريات، SAP Ariba، تقييم الموردين، أوامر الشراء، يفضل حامل CIPS. المتقدم الذي كتب «موظف بقسم الشراء وتعاملت مع التجار» يملك الخلفية المناسبة لكنه استخدم كلمات أخرى."
      ),
      compare(
        t("Worked in buying and dealt with vendors.", "عملت في الشراء وتعاملت مع التجار."),
        t(
          "Procurement specialist: issued about 40 purchase orders a month in SAP Ariba and ran the yearly supplier evaluation for 25 suppliers.",
          "أخصائي مشتريات: أصدرت نحو 40 أمر شراء شهرياً عبر SAP Ariba، وأجريت تقييم الموردين السنوي لـ 25 مورداً."
        )
      ),
      list(
        [
          "Put the exact job title in the summary if you have done the job or are applying for it at entry level.",
          "Write a term in full with its short form once: enterprise resource planning (ERP).",
          "In an Arabic CV keep tool names in Latin letters, since that is how recruiters search for them.",
          "Place each keyword inside a real bullet, not in a hidden or repeated list. A person reads the CV after the system does.",
        ],
        [
          "ضع المسمى الوظيفي المطلوب في الملخص إذا مارست العمل أو كنت تتقدم إليه كمبتدئ.",
          "اكتب المصطلح كاملاً مع اختصاره مرة واحدة: تخطيط موارد المؤسسات (ERP).",
          "أبقِ أسماء البرامج في السيرة العربية بالحروف اللاتينية، فهكذا يُبحث عنها غالباً.",
          "ضع كل كلمة داخل نقطة حقيقية، لا في قائمة مخفية أو مكررة. فبعد النظام يأتي إنسان يقرأ.",
        ]
      )
    ),
    section(
      "headings",
      "Headings, dates and file name",
      "العناوين والتواريخ واسم الملف",
      p(
        "Standard headings help the software sort your information: Work Experience, Education, Skills, Certifications, Languages. Creative titles such as My Journey give it nothing to match. In Arabic use الخبرات العملية، التعليم، المهارات، الشهادات، اللغات.",
        "العناوين المألوفة تساعد البرنامج على توزيع معلوماتك: الخبرات العملية، التعليم، المهارات، الشهادات، اللغات. أما العناوين المبتكرة مثل «رحلتي» فلا تطابق أي خانة. وفي النسخة الإنجليزية استخدم Work Experience وEducation وSkills وCertifications وLanguages."
      ),
      list(
        [
          "Write dates one way throughout: Mar 2023 to Jun 2025. Do not mix Hijri and Gregorian in the same CV.",
          "Write job titles in full. Sr. Acct Exec may not be recognised.",
          "Keep the file small. Greenhouse, for example, cannot parse resumes over 2.5 MB, and large photos are the usual cause.",
          "Name the file Firstname-Lastname-Job-Title.pdf.",
        ],
        [
          "اكتب التواريخ بصيغة واحدة: مارس 2023 إلى يونيو 2025، ولا تخلط الهجري بالميلادي في السيرة نفسها.",
          "اكتب المسميات كاملة، فالاختصارات قد لا يتعرف عليها النظام.",
          "اجعل الملف خفيفاً. فنظام Greenhouse مثلاً لا يقرأ ما يزيد على 2.5 ميجابايت، والسبب عادة صور كبيرة.",
          "سمِّ الملف بصيغة: الاسم-العائلة-المسمى-الوظيفي.pdf.",
        ]
      )
    ),
    section(
      "platforms",
      "ATS forms, Jadarat and email are not the same",
      "الفرق بين نموذج الشركة وجدارات والبريد الإلكتروني",
      p(
        "On a company careers page, the CV is parsed and the form repeats the same questions. Correct every field the system filled for you, because recruiters may filter on the form and never open the file. On Jadarat, you apply from a structured profile, so there is little to parse: the completeness of your education, experience and skills fields matters more than the design of any attachment. By email, no software may be involved at all, and a person opens the file first.",
        "في صفحات التوظيف التابعة للشركات تُقرأ السيرة آلياً ثم يعيد النموذج الأسئلة نفسها. صحّح كل خانة ملأها النظام عنك، فقد تتم التصفية من النموذج دون فتح الملف. أما في جدارات فتقدّم من ملف منظم داخل المنصة، ولذلك يهم اكتمال خانات التعليم والخبرات والمهارات أكثر من تصميم المرفق. وفي البريد الإلكتروني قد لا يوجد نظام أصلاً، ويكون إنسان أول من يفتح الملف."
      ),
      p(
        "One clean CV serves all three. You do not need an ugly ATS version and a beautiful human version. Clear headings, white space and good type suit both readers.",
        "وسيرة واحدة نظيفة تخدم الحالات الثلاث. لست بحاجة إلى نسخة قبيحة للنظام وأخرى جميلة للإنسان، فالعناوين الواضحة والمساحات البيضاء والخط المقروء تناسب القارئين معاً."
      ),
      links(
        ["/resources/apply-for-jobs-in-saudi-arabia", "Application channels compared", "مقارنة قنوات التقديم"],
        ["/resources/professional-cv-guide", "Write stronger CV bullets", "اكتب نقاطاً أقوى في سيرتك"]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "An ATS stores and searches. The employer sets the rules.",
      "One column, standard headings, real text, small file.",
      "Contact details go in the body, never in the header area.",
      "Paste your PDF into Notepad to see what a machine sees.",
      "Use the advert's words inside true sentences.",
    ],
    ar: [
      "نظام ATS يحفظ ويبحث، وجهة العمل هي التي تضع القواعد.",
      "عمود واحد، وعناوين مألوفة، ونص حقيقي، وملف خفيف.",
      "بيانات التواصل في متن الصفحة لا في منطقة الترويسة.",
      "ألصق ملفك في المفكرة لترى ما تراه الآلة.",
      "استخدم كلمات الإعلان داخل جمل صادقة.",
    ],
  },
  faqs: [
    faq(
      t("Is PDF or Word better for an ATS?", "أيهما أفضل لأنظمة ATS: ملف PDF أم Word؟"),
      t(
        "Both normally work when the text is real. Follow the advert if it names a format. If it does not, send a PDF exported from Word, and keep the Word file ready in case the upload form rejects the PDF.",
        "كلاهما يعمل عادة ما دام النص حقيقياً. التزم بالصيغة التي يحددها الإعلان، وإن لم يحدد فأرسل PDF مصدّراً من Word، وأبقِ ملف Word جاهزاً إن رفض النموذج الأول."
      )
    ),
    faq(
      t("Can an ATS read an Arabic CV?", "هل يقرأ نظام ATS السيرة الذاتية العربية؟"),
      t(
        "It depends on the product and its settings. Test the text as described above, and when an advert is in English on an international system, send the English version.",
        "يعتمد ذلك على النظام وإعداداته. اختبر سلامة النص بالطريقة المذكورة أعلاه، وإذا كان الإعلان بالإنجليزية في نظام عالمي فأرسل النسخة الإنجليزية."
      )
    ),
    faq(
      t("What is a good ATS score?", "ما درجة ATS الجيدة؟"),
      t(
        "There is no shared official score. Every checking tool, including ours, uses its own rules. Treat the number as a prompt: look at which terms are missing, add the ones that are true, and stop there.",
        "لا توجد درجة رسمية موحدة. فكل أداة فحص، ومنها أداتنا، تعتمد قواعدها الخاصة. استخدم الرقم كتنبيه فقط: انظر إلى الكلمات الناقصة، وأضف ما هو صادق منها، ثم توقف."
      )
    ),
    faq(
      t("Should I hide keywords in white text?", "هل أخفي كلمات مفتاحية بلون أبيض؟"),
      t(
        "No. The hidden words appear as soon as the text is extracted, and the recruiter sees that you tried to trick the system.",
        "لا. ستظهر الكلمات المخفية بمجرد استخراج النص، وسيرى مسؤول التوظيف أنك حاولت التحايل على النظام."
      )
    ),
  ],
  sources: [
    source("https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse", "Greenhouse Support: unsuccessful resume parse", "دعم Greenhouse: أسباب فشل قراءة السيرة الذاتية"),
    source("https://support.greenhouse.io/hc/en-us/articles/360000653472-Auto-reject", "Greenhouse Support: auto-reject rules", "دعم Greenhouse: قواعد الرفض التلقائي"),
    source("https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/", "HRDF: applying for jobs on Jadarat", "صندوق تنمية الموارد البشرية: التقديم عبر جدارات"),
  ],
  tags: {
    en: ["ATS", "ATS friendly CV", "CV format", "CV keywords", "applicant tracking system"],
    ar: ["نظام ATS", "سيرة ذاتية متوافقة مع ATS", "أنظمة تتبع المتقدمين", "تنسيق السيرة الذاتية", "الكلمات المفتاحية"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-cv-writing", "solution-job-application-support"],
  relatedResourceIds: ["resource-resume-guide", "resource-apply-jobs-saudi", "resource-linkedin-guide"],
  featured: false,
  displayOrder: 6,
  seo: {
    title: t("What Is an ATS? ATS-Friendly CV Guide | Wali Gran", "ما هو نظام ATS وكيف تكتب سيرة متوافقة معه | واليجران"),
    description: t(
      "What an ATS does with your CV, the layouts it misreads, a two-minute test for your own file, and how to pick keywords from a job advert honestly.",
      "ما هو نظام ATS؟ تعرّف على ما يفعله بسيرتك، والتنسيقات التي يخطئ في قراءتها، واختبار سريع لملفك في دقيقتين، وكيفية اختيار الكلمات المفتاحية من الإعلان."
    ),
    keywords: {
      en: ["what is ATS", "ATS friendly CV", "ATS CV format", "CV keywords"],
      ar: ["ما هو نظام ATS", "سيرة ذاتية ATS", "سيرة ذاتية متوافقة مع ATS", "نظام تتبع المتقدمين"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
