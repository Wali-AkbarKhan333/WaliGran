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

export const coopTrainingGuide = article({
  id: "resource-coop-training",
  slug: "coop-training-guide",
  title: t("COOP Training: How to Find a Place and Apply", "التدريب التعاوني: كيف تجد جهة تدريب وتتقدم لها"),
  summary: t(
    "A timeline for students, where places are announced, a request email you can send today, how to choose between offers, and what the official rules give you.",
    "جدول زمني للطلاب، وأين تُعلن الفرص، ورسالة طلب ترسلها اليوم، وكيف تختار بين عرضين، وما تكفله لك الضوابط الرسمية."
  ),
  introduction: t(
    "Start four to six months before the training term. Ask your college's training unit for the conditions, the request letter and the list of entities that took students before. Then send a short request with your CV to 15 to 20 entities in your field, follow up by phone after a week, and accept an offer only after your college approves the entity. Never start training before that approval.",
    "ابدأ قبل فصل التدريب بأربعة إلى ستة أشهر. اطلب من وحدة التدريب في كليتك الشروط وخطاب طلب التدريب وقائمة الجهات التي استقبلت طلاباً من قبل. ثم أرسل طلباً قصيراً مع سيرتك إلى 15 أو 20 جهة في تخصصك، وتابع هاتفياً بعد أسبوع، ولا تعتمد العرض إلا بعد موافقة الكلية على الجهة. ولا تبدأ التدريب قبل هذه الموافقة."
  ),
  category: "career-planning",
  format: "guide",
  guide: [
    section(
      "what-is-coop",
      "What cooperative training is",
      "ما هو التدريب التعاوني؟",
      p(
        "Cooperative training is a course in your study plan. You work in a real organisation for a set period, under two supervisors: one from the college and one at the workplace. It is graded, and you normally need a minimum number of credit hours before you can register. The number of weeks and hours differs between universities and even between colleges, so your own training unit is the reference.",
        "التدريب التعاوني مقرر ضمن خطتك الدراسية، تعمل فيه داخل جهة حقيقية لمدة محددة بإشراف شخصين: مشرف من الكلية ومشرف في جهة التدريب. وله درجة، ويشترط عادة إتمام عدد من الساعات المعتمدة قبل التسجيل فيه. وتختلف الأسابيع والساعات بين الجامعات بل بين الكليات، ولذلك فوحدة التدريب لديك هي المرجع."
      ),
      table(
        t("Cooperative training, summer training and Tamheer compared", "مقارنة بين التدريب التعاوني والصيفي وتمهير"),
        [
          ["", "Cooperative training", "Summer training", "Tamheer"],
          ["المقارنة", "التدريب التعاوني", "التدريب الصيفي", "تمهير"],
        ],
        [
          ["For", "Students, as part of the degree", "Students, required or optional", "Graduates"],
          ["لمن؟", "الطلاب ضمن متطلبات الدرجة", "الطلاب، إلزامي أو اختياري", "الخريجون"],
        ],
        [
          ["Counts toward the degree", "Yes", "Depends on the plan", "No"],
          ["يُحتسب في الدرجة", "نعم", "حسب الخطة", "لا"],
        ],
        [
          ["Who approves", "Your college", "Your college if it is required", "Human Resources Development Fund conditions"],
          ["من يعتمده؟", "الكلية", "الكلية إن كان إلزامياً", "شروط صندوق تنمية الموارد البشرية"],
        ],
        [
          ["Stipend", "Only if the employer offers one", "Only if the employer offers one", "Paid by the Fund under its rules"],
          ["المكافأة", "إن قدمتها الجهة فقط", "إن قدمتها الجهة فقط", "يصرفها الصندوق وفق ضوابطه"],
        ]
      )
    ),
    section(
      "timeline",
      "A timeline that avoids the last-minute rush",
      "جدول زمني يجنّبك زحمة اللحظة الأخيرة",
      steps(
        [
          "Five to six months before: check that you meet the credit-hour condition, then ask for the official request letter and deadlines.",
          "Four months before: prepare a one-page CV and list 20 entities. Mix five large names, ten medium companies and five government or non-profit bodies.",
          "Three months before: apply on open training pages and email the rest. Large companies often close applications early.",
          "Two months before: phone those who did not reply, attend interviews and compare offers.",
          "One month before: upload the entity's acceptance to your college system and wait for approval in writing.",
          "First week: confirm the training plan, your supervisor's name and the report dates.",
        ],
        [
          "قبل خمسة إلى ستة أشهر: تأكد من استيفاء شرط الساعات، واطلب خطاب التدريب الرسمي والمواعيد.",
          "قبل أربعة أشهر: جهّز سيرة من صفحة واحدة وقائمة من 20 جهة: خمس جهات كبرى، وعشر شركات متوسطة، وخمس جهات حكومية أو غير ربحية.",
          "قبل ثلاثة أشهر: قدّم في صفحات التدريب المفتوحة وراسل البقية. فالشركات الكبرى كثيراً ما تغلق التقديم مبكراً.",
          "قبل شهرين: اتصل بمن لم يرد، واحضر المقابلات، وقارن العروض.",
          "قبل شهر: ارفع قبول الجهة في نظام الكلية وانتظر الموافقة مكتوبة.",
          "في الأسبوع الأول: تأكد من خطة التدريب واسم المشرف ومواعيد التقارير.",
        ]
      )
    ),
    section(
      "where-to-find",
      "Where to find cooperative training places",
      "أين تجد جهات التدريب التعاوني؟",
      list(
        [
          "Your college's training unit and last year's students. Ask them where they trained and who their supervisor was.",
          "Employers' careers pages. Search the company name with the words cooperative training or COOP.",
          "The cooperative training service of the Human Resources Development Fund, where entities publish opportunities. Conditions on the official page include Saudi nationality, registration with the Fund, studying for a diploma or bachelor's degree, and not being an active beneficiary of another of its on-the-job programmes. Your institution also needs to be registered.",
          "Career days. Bring printed CVs and ask one question: who is responsible for training in your department?",
          "Medium-sized companies that never advertise. Many have never been asked, and you may get wider tasks there.",
        ],
        [
          "وحدة التدريب في كليتك وطلاب العام الماضي. اسألهم أين تدربوا ومن كان مشرفهم.",
          "صفحات التوظيف في مواقع الشركات. ابحث باسم الشركة مع عبارة «التدريب التعاوني» أو COOP.",
          "خدمة التدريب التعاوني في صندوق تنمية الموارد البشرية حيث تنشر الجهات فرصها. وتشمل الشروط في الصفحة الرسمية الجنسية السعودية، والتسجيل في الصندوق، والدراسة في مرحلة الدبلوم أو البكالوريوس، وألا تكون مستفيداً نشطاً من برنامج آخر للتدريب على رأس العمل لديه. كما يلزم أن تكون جهتك التعليمية مسجلة.",
          "أيام المهنة. أحضر سيراً مطبوعة واسأل سؤالاً واحداً: من المسؤول عن التدريب في قسمكم؟",
          "الشركات المتوسطة التي لا تعلن. كثير منها لم يتلق طلباً من قبل، وقد تحصل فيها على مهام أوسع.",
        ]
      ),
      links(
        ["/universities", "Career pages by university", "صفحات الجامعات"],
        ["/resources/fresh-graduate-cv-no-experience", "Prepare a one-page CV", "جهّز سيرة من صفحة واحدة"]
      )
    ),
    section(
      "request-email",
      "The request email, with a template",
      "نموذج رسالة طلب تدريب تعاوني",
      p(
        "Employers need three facts to say yes: the exact dates, whether it costs them anything, and what you can actually do. Most student emails leave out all three. Example:",
        "تحتاج الجهة إلى ثلاث معلومات لتوافق: التواريخ الدقيقة، وهل يترتب عليها أي تكلفة، وماذا تستطيع أن تعمل فعلاً. ومعظم رسائل الطلاب تغفل الثلاث. مثال:"
      ),
      compare(
        t(
          "Hello, I am a student and I need a training place urgently. Please accept me in any department.",
          "السلام عليكم، أنا طالب وأحتاج جهة تدريب ضروري، أرجو قبولي في أي قسم."
        ),
        t(
          "Subject: COOP request, information systems, 19 January to 8 May. I am a final-year information systems student at [university]. My college requires [16] weeks of full-time training. I can help with data entry checks, Excel reports and testing screens, and I built a small booking system this year. The college provides the official letter and an academic supervisor. Is there a place in your IT or operations team? CV attached. [Name, mobile]",
          "العنوان: طلب تدريب تعاوني، نظم معلومات، من 19 يناير إلى 8 مايو. أنا طالب في السنة الأخيرة بتخصص نظم المعلومات في [الجامعة]. تشترط الكلية [16] أسبوعاً من التدريب بدوام كامل. يمكنني المساعدة في مراجعة البيانات وتقارير إكسل واختبار الشاشات، وقد طورت هذا العام نظام حجوزات صغيراً. توفر الكلية الخطاب الرسمي ومشرفاً أكاديمياً. هل لديكم مكان في فريق التقنية أو العمليات؟ أرفقت سيرتي. [الاسم، الجوال]"
        )
      ),
      p(
        "Call a week later and ask for the person responsible for training. Say: I sent a request on Sunday for a trainee place in IT. Has it reached the right department? One polite call often does more than three emails.",
        "اتصل بعد أسبوع واطلب المسؤول عن التدريب وقل: «أرسلت يوم الأحد طلب تدريب في قسم التقنية، هل وصل إلى القسم المناسب؟» اتصال واحد مهذب كثيراً ما يفيد أكثر من ثلاث رسائل."
      )
    ),
    section(
      "your-rights",
      "What the official rules say",
      "ماذا تقول الضوابط الرسمية؟",
      p(
        "Since January 2024, a decision of the Ministry of Human Resources and Social Development (no. 84806) requires private establishments with 50 or more workers to train Saudi students equal to at least 2% of their workforce, in line with the student's study plan. The ministry's procedural guide adds these points:",
        "منذ يناير 2024 يُلزم قرار وزارة الموارد البشرية والتنمية الاجتماعية رقم 84806 منشآت القطاع الخاص التي تضم 50 عاملاً فأكثر بتدريب طلاب سعوديين بما لا يقل عن 2% من إجمالي العاملين، ووفق الخطة الدراسية للطالب. ويوضح الدليل الإجرائي للوزارة النقاط التالية:"
      ),
      list(
        [
          "There must be a written training contract that states the skill or occupation, the period and the stages.",
          "The employer may not charge you any cost of the training, even if you stop early.",
          "Training should match your major or study track, and you should be given real tasks.",
          "Rules on maximum working hours, rest, official holidays and workplace safety apply to trainees.",
          "A stipend is optional. It is binding only if it is written in the contract.",
          "At the end you receive a certificate with the occupation, skills, dates and evaluation.",
          "You are not obliged to work for the employer afterwards.",
        ],
        [
          "وجود عقد تدريب مكتوب يحدد المهنة أو المهارة والمدة والمراحل.",
          "لا يجوز تحميلك أي تكلفة للتدريب، حتى إذا توقفت قبل إكماله.",
          "يكون التدريب في تخصصك أو مسارك الدراسي، وتُسند إليك مهام فعلية.",
          "تسري على المتدرب أحكام الحد الأقصى لساعات العمل والراحة والعطلات الرسمية والسلامة المهنية.",
          "المكافأة اختيارية، ولا تكون ملزمة إلا إذا كُتبت في العقد.",
          "تحصل في النهاية على شهادة تذكر المهنة والمهارات والتاريخ والتقييم.",
          "لست ملزماً بالعمل لدى الجهة بعد انتهاء التدريب.",
        ]
      ),
      note(
        "The quota applies to the employer, not to you personally: it does not give any one student a right to a place. Rules are updated, so check the ministry's page and your college before you rely on a detail.",
        "النسبة التزام على المنشأة ولا تمنح طالباً بعينه حق القبول. والضوابط قابلة للتحديث، فراجع صفحة الوزارة وكليتك قبل الاعتماد على أي تفصيل."
      )
    ),
    section(
      "choose-offer",
      "Choosing between two offers",
      "كيف تختار بين عرضين؟",
      p(
        "A famous name helps your CV, but the tasks help your interview. Ask each entity what the previous trainee did in the fourth week. If the answer is filing and photocopying, the smaller company with real tasks is the better choice. Example: a trainee who prepared monthly stock reports in a 60-person factory has more to say in an interview than one who sat in a large tower with no system access.",
        "الاسم الكبير يفيد سيرتك، لكن المهام تفيد مقابلتك. اسأل كل جهة: ماذا كان يعمل المتدرب السابق في الأسبوع الرابع؟ فإن كانت الإجابة الأرشفة والتصوير فالشركة الأصغر ذات المهام الفعلية أفضل. مثال: متدرب أعد تقارير المخزون الشهرية في مصنع من 60 موظفاً لديه ما يقوله في المقابلة أكثر من متدرب جلس في برج كبير بلا صلاحية دخول إلى الأنظمة."
      )
    ),
    section(
      "during-training",
      "Turn the training into a job reference",
      "حوّل التدريب إلى رصيد لوظيفتك الأولى",
      steps(
        [
          "Keep a daily note: task, tool, quantity. This becomes your report and your CV bullets.",
          "In week two, ask for one task that you own from start to finish.",
          "Every month, ask your supervisor: what should I do differently?",
          "Before the last week, show what you finished in a five-minute presentation.",
          "Collect the certificate and ask whether your supervisor agrees to be a reference. Keep confidential files out of your portfolio.",
        ],
        [
          "دوّن يومياً: المهمة والأداة والكمية. سيصبح ذلك تقريرك ونقاط سيرتك.",
          "في الأسبوع الثاني اطلب مهمة تتولاها من البداية إلى النهاية.",
          "اسأل مشرفك كل شهر: ما الذي ينبغي أن أغيّره؟",
          "قبل الأسبوع الأخير اعرض ما أنجزته في خمس دقائق.",
          "استلم الشهادة واسأل مشرفك هل يوافق أن يكون معرّفاً لك، ولا تضع ملفات سرية في معرض أعمالك.",
        ]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Start four to six months early and contact 15 to 20 entities.",
      "State dates, study requirement and useful skills in the first email.",
      "Get college approval in writing before day one.",
      "You should not pay anything, and there should be a contract.",
      "Choose real tasks over a famous name.",
    ],
    ar: [
      "ابدأ قبل أربعة إلى ستة أشهر وراسل 15 إلى 20 جهة.",
      "اذكر التواريخ ومتطلب الكلية ومهاراتك المفيدة في أول رسالة.",
      "احصل على موافقة الكلية مكتوبة قبل اليوم الأول.",
      "لا تدفع أي مبلغ، وتأكد من وجود عقد تدريب.",
      "فضّل المهام الفعلية على الاسم المشهور.",
    ],
  },
  faqs: [
    faq(
      t("Is cooperative training paid?", "هل التدريب التعاوني بمكافأة؟"),
      t(
        "It is not guaranteed. Some employers pay a monthly amount and others offer transport or nothing. The official page of the Human Resources Development Fund says the Fund itself does not pay a reward for its cooperative training service. Ask before you sign.",
        "ليس ذلك مضموناً. بعض الجهات تدفع مبلغاً شهرياً وبعضها يوفر النقل فقط أو لا يقدم شيئاً. وتذكر الصفحة الرسمية لصندوق تنمية الموارد البشرية أن الصندوق لا يصرف مكافأة في خدمة التدريب التعاوني. اسأل قبل التوقيع."
      )
    ),
    faq(
      t("What if I cannot find a place before the term starts?", "ماذا لو لم أجد جهة قبل بداية الفصل؟"),
      t(
        "Tell the training unit early. Many colleges have places through agreements or can let you move the course to another term. Widen the search to related departments, such as operations for information systems students, before you give up the term.",
        "أخبر وحدة التدريب مبكراً، فلدى كثير من الكليات فرص عبر اتفاقيات، أو قد تسمح بتأجيل المقرر إلى فصل آخر. ووسّع بحثك إلى أقسام قريبة من تخصصك، مثل العمليات لطلاب نظم المعلومات، قبل أن تؤجل."
      )
    ),
    faq(
      t("Can I change the entity after I start?", "هل يمكنني تغيير جهة التدريب بعد البدء؟"),
      t(
        "Only with the agreement of both the entity and your college, according to the ministry's guide. Speak to your academic supervisor first and describe the problem with facts, such as no tasks for two weeks.",
        "لا يكون ذلك إلا بموافقة الجهة والكلية معاً وفق دليل الوزارة. تحدث أولاً مع مشرفك الأكاديمي واعرض المشكلة بحقائق، مثل عدم إسناد أي مهمة خلال أسبوعين."
      )
    ),
    faq(
      t("Is remote cooperative training accepted?", "هل يُقبل التدريب التعاوني عن بعد؟"),
      t(
        "That is your college's decision and many require attendance. Get a written answer before you accept a remote place.",
        "القرار لكليتك، وكثير من الكليات تشترط الحضور. احصل على إجابة مكتوبة قبل قبول فرصة عن بعد."
      )
    ),
  ],
  sources: [
    source("https://www.hrsd.gov.sa/en/media-center/news/060120241", "HRSD: decision on cooperative training for students (2024)", "وزارة الموارد البشرية: قرار التدريب التعاوني للطلاب (2024)"),
    source("https://www.hrsd.gov.sa/sites/default/files/2024-01/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A5%D8%AC%D8%B1%D8%A7%D8%A6%D9%8A%20%D9%84%D9%82%D8%B1%D8%A7%D8%B1%20%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D8%A8%20(%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D8%AA%D8%B9%D8%A7%D9%88%D9%86%D9%8A)_0.pdf", "HRSD: procedural guide for student training (PDF)", "وزارة الموارد البشرية: الدليل الإجرائي لقرار تدريب الطلاب (PDF)"),
    source("https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/", "HRDF: cooperative training for individuals", "صندوق تنمية الموارد البشرية: التدريب التعاوني للأفراد"),
  ],
  tags: {
    en: ["COOP training", "cooperative training", "student training", "training request email"],
    ar: ["التدريب التعاوني", "جهات تدريب تعاوني", "طلب تدريب تعاوني", "تدريب الطلاب", "كوب"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-job-internship-search", "solution-career-consultation", "solution-course-selection-career-alignment"],
  relatedResourceIds: ["resource-fresh-graduate-cv", "resource-tamheer", "resource-cover-letter-email"],
  featured: false,
  displayOrder: 9,
  seo: {
    title: t("COOP Training in Saudi Arabia: Find a Place | Wali Gran", "التدريب التعاوني: كيف تحصل على جهة تدريب | واليجران"),
    description: t(
      "Find a COOP training place in Saudi Arabia: when to start, where places are posted, a request email template, and what the ministry rules give trainees.",
      "كيف تحصل على جهة تدريب تعاوني في السعودية: متى تبدأ، وأين تُعلن الفرص، ونموذج رسالة طلب تدريب، وحقوق المتدرب وفق ضوابط وزارة الموارد البشرية."
    ),
    keywords: {
      en: ["COOP training Saudi Arabia", "cooperative training", "COOP request email"],
      ar: ["التدريب التعاوني", "جهات التدريب التعاوني", "نموذج طلب تدريب تعاوني", "رسالة طلب تدريب تعاوني"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
