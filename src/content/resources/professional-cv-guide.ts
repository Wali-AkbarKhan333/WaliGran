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

export const professionalCvGuide = article({
  id: "resource-resume-guide",
  slug: "professional-cv-guide",
  title: t("How to Write a Professional CV", "كيفية كتابة سيرة ذاتية احترافية"),
  summary: t(
    "What goes in each section, how to turn duties into results, what to leave out, and a 20-minute method for fitting one CV to each advert.",
    "ماذا تكتب في كل قسم، وكيف تحوّل المهام إلى نتائج، وما الذي تحذفه، وطريقة لتخصيص السيرة لكل إعلان خلال 20 دقيقة."
  ),
  introduction: t(
    "A professional CV is one or two pages that answer one question: can this person do this job? Put your contact details and a three-line summary at the top, then experience with results, then education, skills and languages. Use one column, plain headings and real numbers. Then change the summary, the skills and the order of the bullets for each job.",
    "السيرة الذاتية الاحترافية صفحة أو صفحتان تجيبان عن سؤال واحد: هل يستطيع هذا الشخص أداء هذه الوظيفة؟ ابدأ ببيانات التواصل وملخص من ثلاثة أسطر، ثم الخبرات مع نتائجها، ثم التعليم والمهارات واللغات. استخدم عموداً واحداً وعناوين مألوفة وأرقاماً حقيقية، ثم عدّل الملخص والمهارات وترتيب النقاط لكل وظيفة."
  ),
  category: "cv-and-applications",
  format: "guide",
  guide: [
    section(
      "cv-sections",
      "CV sections in order, and what each one is for",
      "أقسام السيرة الذاتية بالترتيب ووظيفة كل قسم",
      table(
        t("CV sections, content and length", "أقسام السيرة الذاتية ومحتواها وطولها"),
        [
          ["Section", "What to write", "Length"],
          ["القسم", "ماذا تكتب", "الطول"],
        ],
        [
          ["Contact details", "Full name, mobile, email, city, LinkedIn link", "2 lines"],
          ["بيانات التواصل", "الاسم الكامل والجوال والبريد والمدينة ورابط لينكدإن", "سطران"],
        ],
        [
          ["Summary", "Your title, your field or years, your strongest proof, the role you want", "3 lines"],
          ["الملخص المهني", "مسماك، ومجالك أو سنوات خبرتك، وأقوى دليل لديك، والوظيفة المستهدفة", "3 أسطر"],
        ],
        [
          ["Experience", "Newest first: title, employer, city, dates, then bullets", "3 to 5 bullets for recent jobs, 1 or 2 for old ones"],
          ["الخبرات", "من الأحدث إلى الأقدم: المسمى والجهة والمدينة والتواريخ ثم النقاط", "3 إلى 5 نقاط للوظائف الحديثة، ونقطة أو نقطتان للقديمة"],
        ],
        [
          ["Education", "Degree, university, year, and GPA if it helps you", "1 or 2 lines each"],
          ["التعليم", "الدرجة والجامعة والسنة، والمعدل إن كان في صالحك", "سطر أو سطران لكل مؤهل"],
        ],
        [
          ["Skills", "Tools and methods you could be tested on", "8 to 12 items"],
          ["المهارات", "الأدوات والأساليب التي تقبل أن تُختبر فيها", "8 إلى 12 مهارة"],
        ],
        [
          ["Certificates and languages", "Name, issuer, year. Language with an honest level", "2 to 6 lines"],
          ["الشهادات واللغات", "الاسم والجهة المانحة والسنة، واللغة مع مستواها الحقيقي", "2 إلى 6 أسطر"],
        ]
      ),
      p(
        "If you have under two years of experience, move education above experience. If you have ten, education is two lines near the end.",
        "إذا كانت خبرتك أقل من سنتين فقدّم التعليم على الخبرات. أما إذا كانت عشر سنوات فيكفي التعليم سطران قرب النهاية."
      )
    ),
    section(
      "cv-summary",
      "Write the summary last",
      "اكتب الملخص المهني في النهاية",
      p(
        "The summary is hard to write first because you do not yet know your strongest evidence. Finish the experience section, pick the best line from it, and build the summary around that line. Example for an HR specialist:",
        "يصعب البدء بالملخص لأنك لم تحدد بعد أقوى دليل لديك. أنهِ قسم الخبرات، واختر أفضل سطر فيه، ثم ابنِ الملخص حوله. مثال لأخصائية موارد بشرية:"
      ),
      compare(
        t(
          "Ambitious and hard-working professional seeking a challenging position in a reputable company where I can grow.",
          "شخصية طموحة ومجتهدة أبحث عن وظيفة مليئة بالتحديات في شركة مرموقة أطوّر فيها مهاراتي."
        ),
        t(
          "HR specialist with 4 years in retail, covering recruitment and onboarding for 6 branches in Jeddah. Cut the average hiring time from 45 to 30 days by scheduling interviews weekly. Looking for a talent acquisition role.",
          "أخصائية موارد بشرية بخبرة 4 سنوات في قطاع التجزئة، أدرت التوظيف وتهيئة الموظفين الجدد لـ 6 فروع في جدة، وخفضت متوسط مدة التوظيف من 45 إلى 30 يوماً بتثبيت جدول أسبوعي للمقابلات. أستهدف وظيفة في استقطاب المواهب."
        )
      ),
      p(
        "The second version works because a reader can check it. Words such as ambitious, distinguished or works under pressure cannot be checked, so they carry no weight.",
        "نجحت النسخة الثانية لأن القارئ يستطيع التحقق منها. أما كلمات مثل «طموح» و«متميز» و«أعمل تحت الضغط» فلا يمكن التحقق منها، ولذلك لا وزن لها."
      )
    ),
    section(
      "cv-results",
      "Turn duties into results",
      "حوّل المهام إلى نتائج",
      p(
        "Use one pattern for every bullet: verb, what you did, how much or how often, and what changed because of it. These are illustrative examples from three fields.",
        "استخدم نمطاً واحداً في كل نقطة: فعل، ثم ما أنجزته، ثم الكمية أو التكرار، ثم ما تغيّر بسببه. وهذه أمثلة توضيحية من ثلاثة مجالات."
      ),
      compare(
        t("Customer service: responsible for answering customers.", "خدمة العملاء: مسؤول عن الرد على العملاء."),
        t(
          "Handled about 60 customer calls a day and wrote a one-page answer sheet for the ten most common questions, now used by the whole shift.",
          "تعاملت مع نحو 60 مكالمة يومياً، وأعددت ورقة إجابات لأكثر عشرة أسئلة تكراراً أصبحت الوردية كلها تستخدمها."
        )
      ),
      compare(
        t("Engineering: supervised site works.", "الهندسة: الإشراف على أعمال الموقع."),
        t(
          "Supervised concrete works for a 4-storey building, checked 35 pours against the drawings and closed all inspection remarks before handover.",
          "أشرفت على أعمال الخرسانة في مبنى من 4 أدوار، وراجعت 35 عملية صب وفق المخططات، وأغلقت جميع ملاحظات الفحص قبل التسليم."
        )
      ),
      compare(
        t("Administration: preparing reports.", "الإدارة: إعداد التقارير."),
        t(
          "Prepared the weekly attendance report for 120 employees and rebuilt it in Excel so it took one hour instead of half a day.",
          "أعددت تقرير الحضور الأسبوعي لـ 120 موظفاً، وأعدت بناءه في إكسل فأصبح يستغرق ساعة بدلاً من نصف يوم."
        )
      ),
      p(
        "No numbers at work? Use size, frequency or scope: how many branches, how many files, weekly or daily, the first time or the hardest case. Never invent a figure. Interviewers ask how you calculated it.",
        "لا تملك أرقاماً؟ استخدم الحجم أو التكرار أو النطاق: كم فرعاً، كم ملفاً، يومياً أم أسبوعياً، أول مرة أم أصعب حالة. ولا تخترع رقماً أبداً، فقد يسألك من يقابلك كيف حسبته."
      )
    ),
    section(
      "cv-tailoring",
      "Tailor one CV to each job in 20 minutes",
      "خصّص السيرة لكل وظيفة في 20 دقيقة",
      steps(
        [
          "Keep one long master CV with everything you have done. You never send this one.",
          "Underline the five skills or tasks the advert repeats or lists first.",
          "Copy the master and delete bullets that support none of the five.",
          "Move the best matching bullet to the top of each job.",
          "Use the advert's own term where it is true for you. If it says bank reconciliation and you wrote matching accounts, change it.",
          "Rewrite the last line of the summary to name this role, then save the file with the role in its name.",
        ],
        [
          "احتفظ بسيرة رئيسية طويلة تضم كل ما أنجزته، وهذه النسخة لا ترسلها لأحد.",
          "ضع خطاً تحت خمس مهارات أو مهام يكررها الإعلان أو يبدأ بها.",
          "انسخ السيرة الرئيسية واحذف النقاط التي لا تدعم أياً من الخمس.",
          "انقل أنسب نقطة إلى أعلى كل وظيفة.",
          "استخدم مصطلح الإعلان نفسه متى كان صادقاً في حقك. فإن كتب «التسويات البنكية» وكتبت أنت «مطابقة الحسابات» فعدّلها.",
          "أعد كتابة السطر الأخير من الملخص ليذكر هذه الوظيفة، ثم احفظ الملف باسم يوضحها.",
        ]
      ),
      links(
        ["/tools/cv-analyzer", "Check your CV structure with the free tool", "افحص بنية سيرتك بالأداة المجانية"],
        ["/resources/ats-friendly-cv", "How to format a CV for ATS", "تنسيق السيرة لأنظمة ATS"]
      )
    ),
    section(
      "cv-leave-out",
      "What to leave out, and what is different in Saudi Arabia",
      "ما الذي تحذفه؟ وما الذي يختلف في السوق السعودي؟",
      p(
        "International guidance, including the UK National Careers Service, tells you to leave out age, marital status and nationality. Saudi practice is less uniform, so use judgement on the items below.",
        "توصي أدلة دولية، منها خدمة المهن الوطنية البريطانية، بعدم ذكر العمر والحالة الاجتماعية والجنسية. أما الممارسة في السعودية فأقل ثباتاً، لذلك قدّر كل بند مما يلي."
      ),
      table(
        t("What to include or remove in a Saudi CV", "ما يُذكر وما يُحذف في السيرة الموجهة للسوق السعودي"),
        [
          ["Item", "Keep or remove", "Why"],
          ["البند", "يُذكر أم يُحذف", "السبب"],
        ],
        [
          ["Nationality or residency status", "One short line if the advert asks", "It affects hiring procedures, and some platforms are for Saudis only"],
          ["الجنسية أو حالة الإقامة", "سطر قصير إذا طلبها الإعلان", "تؤثر في إجراءات التوظيف، وبعض المنصات مخصصة للسعوديين"],
        ],
        [
          ["Photo", "Only if requested", "It takes space and can confuse automated reading"],
          ["الصورة الشخصية", "عند الطلب فقط", "تأخذ مساحة وقد تربك القراءة الآلية"],
        ],
        [
          ["National ID, date of birth, marital status, religion", "Remove", "Private, and not evidence that you can do the job"],
          ["رقم الهوية وتاريخ الميلاد والحالة الاجتماعية والديانة", "يُحذف", "معلومات خاصة ولا تثبت قدرتك على أداء العمل"],
        ],
        [
          ["Expected salary", "Remove unless asked", "Discuss it once you know the scope of the role"],
          ["الراتب المتوقع", "يُحذف ما لم يُطلب", "يُناقش بعد أن تعرف نطاق الوظيفة"],
        ],
        [
          ["References and school certificates", "Remove", "Employers ask for them later if they need them"],
          ["المعرّفون وشهادات ما قبل الجامعة", "يُحذف", "تطلبها الجهة لاحقاً عند الحاجة"],
        ]
      ),
      note(
        "Arabic and English versions are two documents, not one mixed page. Write each from the same facts, and make sure dates and job titles match in both.",
        "النسختان العربية والإنجليزية وثيقتان منفصلتان وليستا صفحة واحدة مختلطة. اكتب كل نسخة من الحقائق نفسها، وتأكد من تطابق التواريخ والمسميات فيهما."
      )
    ),
    section(
      "cv-gaps",
      "Handling gaps, short jobs and career changes",
      "كيف تتعامل مع الفجوات والوظائف القصيرة وتغيير المجال؟",
      p(
        "A gap with a short honest line raises fewer questions than a gap the reader has to find. Write what happened and what you did with the time, in one line. Example: January to August 2025, family care, completed an online course in financial analysis.",
        "الفجوة التي يوضحها سطر صادق تثير أسئلة أقل من فجوة يكتشفها القارئ بنفسه. اكتب ما حدث وكيف استفدت من الوقت في سطر واحد. مثال: من يناير إلى أغسطس 2025، رعاية أسرية، مع إكمال دورة عن بعد في التحليل المالي."
      ),
      p(
        "For several jobs of a few months, group similar ones under a single heading such as Temporary sales roles, 2023 to 2024, and list the employers on one line. For a career change, put a section called Relevant experience first, with only the projects and tasks that belong to the new field, and leave the full history below it.",
        "وإذا كانت لديك عدة وظائف لأشهر قليلة فاجمع المتشابه منها تحت عنوان واحد مثل «وظائف مبيعات مؤقتة، 2023 إلى 2024» واذكر الجهات في سطر. وإذا كنت تغيّر مجالك فابدأ بقسم عنوانه «خبرات ذات صلة» يضم المشاريع والمهام المرتبطة بالمجال الجديد فقط، ثم ضع بقية تاريخك المهني أسفله."
      )
    ),
    section(
      "cv-final-check",
      "Final check before you send it",
      "مراجعة أخيرة قبل الإرسال",
      list(
        [
          "Read only the first third of page one. Is the job you want obvious from it?",
          "Call the mobile number and send a message to the email address written on the CV.",
          "Check every date, especially months that overlap between two jobs.",
          "Open the PDF on a phone. If you have to zoom sideways, simplify the layout.",
          "Ask someone outside your field to tell you what you do after one minute of reading.",
        ],
        [
          "اقرأ الثلث الأول فقط من الصفحة الأولى. هل الوظيفة التي تريدها واضحة منه؟",
          "اتصل برقم الجوال المكتوب في السيرة وأرسل رسالة إلى البريد المذكور فيها.",
          "راجع كل تاريخ، وخصوصاً الأشهر المتداخلة بين وظيفتين.",
          "افتح ملف PDF من الجوال. إذا احتجت إلى التكبير والتحريك الجانبي فبسّط التصميم.",
          "اطلب من شخص خارج تخصصك أن يخبرك ماذا تعمل بعد دقيقة من القراءة.",
        ]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "One or two pages, one column, newest experience first.",
      "Write the summary last and build it on your best evidence.",
      "Every bullet: verb, task, quantity, effect.",
      "Keep a master CV and cut it down for each advert.",
      "Remove private details unless the employer asks.",
    ],
    ar: [
      "صفحة أو صفحتان بعمود واحد، والخبرة الأحدث أولاً.",
      "اكتب الملخص في النهاية وابنه على أقوى دليل لديك.",
      "كل نقطة: فعل، مهمة، كمية، أثر.",
      "احتفظ بسيرة رئيسية واختصرها لكل إعلان.",
      "احذف المعلومات الخاصة ما لم تطلبها الجهة.",
    ],
  },
  faqs: [
    faq(
      t("Should my CV be one page or two?", "هل تكون السيرة الذاتية صفحة أم صفحتين؟"),
      t(
        "One page up to about five years of experience, two pages after that. Academic and medical CVs are an exception, because publications and licences need the room.",
        "صفحة واحدة حتى نحو خمس سنوات من الخبرة، وصفحتان بعد ذلك. ويُستثنى من هذا السير الأكاديمية والطبية لأن الأبحاث والرخص تحتاج إلى مساحة."
      )
    ),
    faq(
      t("What is the difference between a CV and a resume?", "ما الفرق بين CV وResume؟"),
      t(
        "In Saudi job adverts the two words are normally used for the same short document. When a university or research body asks for a CV, it may mean a long academic record, so check the instructions.",
        "في إعلانات الوظائف السعودية تُستخدم الكلمتان عادة للدلالة على الوثيقة القصيرة نفسها. أما الجامعة أو مركز الأبحاث فقد يقصد بكلمة CV السجل الأكاديمي الطويل، فراجع التعليمات."
      )
    ),
    faq(
      t("Can I use a ready-made or Canva template?", "هل أستخدم قالباً جاهزاً أو من كانفا؟"),
      t(
        "A template is fine if it has one column and selectable text. Avoid skill bars, icons in place of words and side panels. A bar showing 80% in Excel tells the employer nothing they can use.",
        "لا بأس بالقالب إذا كان بعمود واحد ونصه قابل للتحديد. وتجنب أشرطة قياس المهارات والأيقونات البديلة عن الكلمات والأعمدة الجانبية، فشريط يقول إن مستواك في إكسل 80% لا يفيد جهة العمل بشيء."
      )
    ),
    faq(
      t("Should I include a job I left after two months?", "هل أذكر وظيفة تركتها بعد شهرين؟"),
      t(
        "You may leave it out of a CV if it adds nothing relevant. Do not hide it in an application form that asks for your complete employment history, because it can be verified.",
        "يمكنك تركها في السيرة إذا لم تضف شيئاً ذا صلة. لكن لا تخفها في نموذج تقديم يطلب سجلك الوظيفي كاملاً، لأن التحقق منها ممكن."
      )
    ),
  ],
  sources: [
    source("https://nationalcareers.service.gov.uk/careers-advice/cv-sections", "UK National Careers Service: how to write a CV", "خدمة المهن الوطنية البريطانية: كتابة السيرة الذاتية"),
    source("https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse", "Greenhouse: why a resume fails to parse", "Greenhouse: أسباب تعذر قراءة السيرة آلياً"),
  ],
  tags: {
    en: ["CV writing", "professional CV", "resume", "CV summary", "CV examples"],
    ar: ["كتابة السيرة الذاتية", "سيرة ذاتية احترافية", "الملخص المهني", "أمثلة سيرة ذاتية", "طلبات التوظيف"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-cv-writing", "solution-career-consultation"],
  relatedResourceIds: ["resource-ats-guide", "resource-fresh-graduate-cv", "resource-cover-letter-email"],
  featured: true,
  displayOrder: 1,
  seo: {
    title: t("How to Write a Professional CV: Examples | Wali Gran", "كيفية كتابة سيرة ذاتية احترافية مع أمثلة | واليجران"),
    description: t(
      "Write a professional CV for jobs in Saudi Arabia: sections in order, before and after examples, what to leave out, and a 20-minute tailoring method.",
      "تعلّم كتابة سيرة ذاتية احترافية للسوق السعودي: ترتيب الأقسام، وأمثلة قبل وبعد، وما يجب حذفه، وطريقة عملية لتخصيص السيرة لكل وظيفة في 20 دقيقة."
    ),
    keywords: {
      en: ["how to write a professional CV", "CV writing guide", "CV examples", "CV Saudi Arabia"],
      ar: ["كيفية كتابة سيرة ذاتية", "سيرة ذاتية احترافية", "نموذج سيرة ذاتية", "كتابة السي في"],
    },
  },
  publishedAt: "2026-08-01T00:00:00.000Z",
  updatedAt: "2026-12-15",
  reviewedAt: "2026-08-01T00:00:00.000Z",
});
