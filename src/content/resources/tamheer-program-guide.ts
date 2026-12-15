import {
  article,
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

export const tamheerGuide = article({
  id: "resource-tamheer",
  slug: "tamheer-program-guide",
  title: t("Tamheer Programme: Conditions and How to Apply", "برنامج تمهير: الشروط وطريقة التسجيل"),
  summary: t(
    "Who can join, how long it lasts, what is paid, the steps in the portal, why applications are refused, and how to choose a place that leads somewhere.",
    "من يحق له التسجيل، وكم المدة والمكافأة، وخطوات التقديم في البوابة، ولماذا تُرفض الطلبات، وكيف تختار فرصة تفيدك بعدها."
  ),
  introduction: t(
    "Tamheer is on-the-job training for Saudi graduates, run by the Human Resources Development Fund (Hadaf) under the name Graduate Development. You train full time at an organisation for three to six months and the Fund pays a monthly reward. According to the Fund's pages in 2026, you must be 30 or younger, not employed, with no more than one year of work experience, and you apply through the Fund's website using Nafath. It is training, not a job contract.",
    "تمهير برنامج تدريب على رأس العمل للخريجين السعوديين، يقدمه صندوق تنمية الموارد البشرية «هدف» باسم تطوير الخريجين. تتدرب بدوام كامل لدى جهة من ثلاثة إلى ستة أشهر ويصرف الصندوق لك مكافأة شهرية. ووفق صفحات الصندوق في عام 2026 يُشترط ألا يتجاوز عمرك 30 سنة، وألا تكون موظفاً، وألا تزيد خبرتك على سنة واحدة، ويكون التقديم عبر موقع الصندوق بالنفاذ الوطني. وهو تدريب وليس عقد عمل."
  ),
  category: "career-planning",
  format: "guide",
  guide: [
    section(
      "conditions",
      "Tamheer conditions: check yourself first",
      "شروط تمهير: تحقق من نفسك أولاً",
      p(
        "These are the Fund's conditions for individuals as published on its website and in its August 2026 programme guide. Confirm them on the official page on the day you apply, because they have changed before.",
        "هذه شروط الصندوق للأفراد كما وردت في موقعه وفي دليل برامجه لشهر أغسطس 2026. تأكد منها في الصفحة الرسمية يوم التقديم، فقد تغيرت من قبل."
      ),
      table(
        t("Tamheer eligibility conditions", "شروط الأهلية في برنامج تمهير"),
        [
          ["Condition", "What it means in practice"],
          ["الشرط", "ماذا يعني عملياً"],
        ],
        [
          ["Saudi national, registered on the Fund's website", "You sign in with Nafath"],
          ["سعودي الجنسية ومسجل في موقع الصندوق", "يكون الدخول عبر النفاذ الوطني"],
        ],
        [
          ["Diploma or bachelor's degree and above", "The diploma must be at least one academic year, in a technical, health or administrative field. A foreign degree needs an equivalency decision."],
          ["دبلوم أو بكالوريوس فأعلى", "لا تقل مدة الدبلوم عن سنة دراسية في مجال تقني أو صحي أو إداري، وتحتاج الشهادة الأجنبية إلى قرار معادلة."],
        ],
        [
          ["Age no more than 30", "Counted in Gregorian years"],
          ["العمر لا يتجاوز 30 سنة", "يُحسب بالسنوات الميلادية"],
        ],
        [
          ["Not currently employed", "In either the public or the private sector"],
          ["ألا يكون موظفاً حالياً", "في القطاع العام أو الخاص"],
        ],
        [
          ["Previous experience of one year or less", "Some short work history does not exclude you"],
          ["خبرة سابقة لا تتجاوز سنة ميلادية", "العمل لفترة قصيرة من قبل لا يمنعك"],
        ],
        [
          ["Training balance not used up", "At most two opportunities, six months in total"],
          ["عدم استنفاد رصيد التدريب", "فرصتان كحد أقصى بمجموع ستة أشهر"],
        ],
        [
          ["Not excluded from the programme", "See the reasons for exclusion below"],
          ["ألا يكون مستبعداً من البرنامج", "راجع أسباب الاستبعاد أدناه"],
        ]
      ),
      p(
        "The Fund does not limit the programme to certain majors, and you can apply straight after graduating once you have the graduation document.",
        "لا يحصر الصندوق البرنامج في تخصصات معينة، ويمكنك التقديم بعد التخرج مباشرة متى حصلت على وثيقة التخرج."
      )
    ),
    section(
      "host-conditions",
      "Programme conditions are not the host's conditions",
      "شروط البرنامج غير شروط الجهة",
      p(
        "This is where many applicants get confused. Meeting the Fund's conditions lets you apply. Being accepted is the decision of the organisation offering the place, and it can add its own requirements. The Ministry of Environment, Water and Agriculture, for example, lists on its Tamheer page a bachelor's degree, graduation within the last three years, a GPA of at least 4 out of 5 or 3 out of 4, and a personal interview.",
        "هنا يلتبس الأمر على كثير من المتقدمين. استيفاء شروط الصندوق يتيح لك التقديم، أما القبول فقرار الجهة التي تعرض الفرصة، ولها أن تضيف شروطها. فوزارة البيئة والمياه والزراعة مثلاً تشترط في صفحة تمهير لديها درجة البكالوريوس، وألا يزيد التخرج على ثلاث سنوات، ومعدل 4 من 5 أو 3 من 4، واجتياز مقابلة شخصية."
      ),
      p(
        "So if one host refuses you, it does not mean that Tamheer refused you. Read the advert's own conditions and apply to hosts whose requirements you meet.",
        "فإذا اعتذرت جهة عن قبولك فهذا لا يعني أن تمهير رفضك. اقرأ شروط الإعلان نفسه وقدّم إلى الجهات التي تستوفي متطلباتها."
      )
    ),
    section(
      "how-to-apply",
      "How to apply for Tamheer, step by step",
      "خطوات التقديم على تمهير",
      steps(
        [
          "Update your education and personal data in your Jadarat profile. An active Jadarat account and the graduation document are on the Fund's list of requirements.",
          "Open the Fund's website, hrdf.org.sa, go to electronic services and choose sign in for individuals.",
          "Sign in through Nafath, open the graduate development product, read the terms and register.",
          "Browse training opportunities. Filter by city, then open the description before the name of the organisation distracts you.",
          "Apply, attach what is asked for and keep your phone on. The host contacts you for an interview.",
          "When you are accepted, read the training plan and dates before you approve them in the portal.",
          "Add a bank account number (IBAN) in your own name, since payment can stop without it.",
        ],
        [
          "حدّث بياناتك التعليمية والشخصية في ملفك بمنصة جدارات، فالحساب النشط فيها ووثيقة التخرج من متطلبات الصندوق.",
          "افتح موقع الصندوق hrdf.org.sa وادخل إلى الخدمات الإلكترونية ثم اختر تسجيل دخول الأفراد.",
          "سجّل الدخول عبر النفاذ الوطني، وافتح منتج تطوير الخريجين، واقرأ الشروط والأحكام ثم سجّل.",
          "تصفّح الفرص التدريبية، وابدأ بالمدينة، ثم اقرأ الوصف قبل أن يشغلك اسم الجهة.",
          "قدّم وأرفق المطلوب وأبقِ جوالك متاحاً، فستتواصل الجهة معك للمقابلة.",
          "عند القبول اقرأ خطة التدريب وتواريخها قبل الموافقة عليها في البوابة.",
          "أضف رقم حساب بنكي (آيبان) باسمك، فقد يتوقف الصرف بدونه.",
        ]
      ),
      note(
        "Older articles send you to the Taqat portal. The Fund's current pages describe applying through its own website with a Jadarat account. If a link asks for your Nafath code outside these official sites, close it.",
        "ستجد مقالات قديمة توجهك إلى بوابة طاقات. أما صفحات الصندوق الحالية فتشرح التقديم عبر موقعه مع حساب في جدارات. وإذا طلب منك رابط رمز النفاذ خارج هذه المواقع الرسمية فأغلقه."
      )
    ),
    section(
      "money-hours",
      "Duration, reward and working hours",
      "المدة والمكافأة وساعات التدريب",
      list(
        [
          "Duration: three to six months. The organisation sets it when it publishes the place.",
          "Reward: SAR 3,000 a month according to the Fund's August 2026 guide, calculated on the days you actually attend in each financial cycle.",
          "Attendance: full time and on site, up to 8 hours a day or 48 a week. Remote training is not allowed.",
          "Leave: official holidays and bereavement leave for close relatives do not count against you. Approved sick leave is accepted within a limit of 10% a month. There is no other leave.",
          "Insurance record: trainees are not registered in social insurance as employees during the training, so it does not appear there as a job.",
          "Certificate: you issue a training certificate from your dashboard on the Fund's website when you finish.",
        ],
        [
          "المدة: من ثلاثة إلى ستة أشهر تحددها الجهة عند طرح الفرصة.",
          "المكافأة: 3000 ريال شهرياً وفق دليل الصندوق لشهر أغسطس 2026، وتُحسب على أيام الحضور الفعلية في كل دورة مالية.",
          "الحضور: دوام كامل في مقر الجهة بحد أقصى 8 ساعات يومياً أو 48 ساعة أسبوعياً، ولا يُسمح بالتدريب عن بعد.",
          "الإجازات: لا تؤثر العطل الرسمية وإجازة وفاة أحد أفراد الأسرة المباشرين في حضورك، وتُقبل الإجازة المرضية المعتمدة بما لا يتجاوز 10% شهرياً، ولا توجد إجازات أخرى.",
          "التأمينات: لا يُسجل المتدرب في التأمينات الاجتماعية كموظف خلال التدريب، ولذلك لا يظهر فيها كوظيفة.",
          "الشهادة: تصدر شهادة التدريب من لوحة بياناتك في موقع الصندوق عند الانتهاء.",
        ]
      )
    ),
    section(
      "exclusion",
      "What gets trainees excluded",
      "أسباب الاستبعاد من البرنامج",
      p(
        "The Fund publishes a long list. These are the ones that catch people who meant no harm:",
        "ينشر الصندوق قائمة طويلة، وهذه أكثر الأسباب التي قد يقع فيها المتدرب دون قصد:"
      ),
      list(
        [
          "Absence above 10% in two months, whether consecutive or not.",
          "Being registered in social insurance during any day of the training, for example by a relative's establishment.",
          "Starting a government or private job without withdrawing first.",
          "Withdrawing twice.",
          "Training remotely by private agreement with the supervisor.",
          "Entering incorrect information in the application.",
        ],
        [
          "تجاوز الغياب نسبة 10% في شهرين متتاليين أو متفرقين.",
          "التسجيل في التأمينات الاجتماعية في أي يوم خلال التدريب، كأن تسجلك منشأة أحد الأقارب.",
          "الالتحاق بوظيفة حكومية أو خاصة دون الانسحاب أولاً.",
          "الانسحاب مرتين.",
          "التدريب عن بعد باتفاق شخصي مع المشرف.",
          "إدخال بيانات غير صحيحة في الطلب.",
        ]
      ),
      p(
        "If you receive a job offer during training, use the withdrawal service on the Fund's website and keep the confirmation before your first working day. Timing matters: the Fund's page says withdrawing in the first 14 days takes nothing from your balance, while leaving later deducts the time you trained plus one extra month.",
        "إذا حصلت على عرض وظيفي أثناء التدريب فاستخدم خدمة الانسحاب في موقع الصندوق واحتفظ بالتأكيد قبل يوم المباشرة. وللتوقيت أهمية: تذكر صفحة الصندوق أن الانسحاب خلال أول 14 يوماً لا يُخصم من رصيدك، أما بعدها فتُخصم المدة التي تدربتها مع شهر إضافي."
      )
    ),
    section(
      "choose-place",
      "How to choose a place that is worth your balance",
      "كيف تختار فرصة تستحق رصيدك؟",
      p(
        "You have only two opportunities and six months in total, so treat the first as carefully as a job offer. Ask three questions in the interview: What will I be able to do alone by the third month? Who supervises me each day? What happened to the last trainees? No organisation is obliged to hire you afterwards, and a vague answer to the third question is useful information.",
        "رصيدك فرصتان وستة أشهر فقط، فتعامل مع الأولى بعناية العرض الوظيفي. اطرح ثلاثة أسئلة في المقابلة: ماذا سأستطيع إنجازه وحدي بحلول الشهر الثالث؟ ومن سيشرف علي يومياً؟ وماذا حدث للمتدربين السابقين؟ الجهة غير ملزمة بتوظيفك بعد التدريب، والإجابة الغامضة عن السؤال الثالث معلومة مفيدة بحد ذاتها."
      ),
      p(
        "Example: Place A is a well-known bank's reception for six months. Place B is the accounts team of a logistics company for four months. For an accounting graduate, B gives four months of relevant tasks and leaves two months of balance.",
        "مثال: الفرصة الأولى ستة أشهر في استقبال بنك معروف، والثانية أربعة أشهر في قسم حسابات شركة لوجستية. بالنسبة لخريج محاسبة تمنحه الثانية أربعة أشهر من المهام المرتبطة بتخصصه وتُبقي له شهرين من الرصيد."
      ),
      links(
        ["/resources/fresh-graduate-interview-questions", "Prepare for the host's interview", "استعد لمقابلة الجهة"],
        ["/resources/fresh-graduate-cv-no-experience", "Write a CV for the application", "اكتب سيرتك للتقديم"]
      )
    ),
    section(
      "after-tamheer",
      "After Tamheer: use it while it is fresh",
      "بعد تمهير: استثمره وهو حديث",
      p(
        "Begin applying for jobs a month before the end. On the CV, write it as Graduate trainee (Tamheer), then the organisation, dates and three results, exactly as you would describe a job. In interviews, say clearly that it was training and then explain what you were trusted with.",
        "ابدأ التقديم على الوظائف قبل نهاية التدريب بشهر. واكتبه في سيرتك بصيغة «متدرب، برنامج تمهير» ثم الجهة والتواريخ وثلاث نتائج كما تصف أي وظيفة. وفي المقابلة قل بوضوح إنه كان تدريباً ثم اشرح المهام التي أُسندت إليك."
      ),
      links(
        ["/resources/apply-for-jobs-in-saudi-arabia", "Apply for your first job", "التقديم على وظيفتك الأولى"],
        ["/resources/coop-training-guide", "Still a student? See cooperative training", "ما زلت طالباً؟ اطلع على التدريب التعاوني"]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "For Saudi graduates aged 30 or under who are not employed.",
      "Three to six months, full time and on site.",
      "Hosts can add their own GPA and graduation-date conditions.",
      "Two opportunities and six months in total, so choose carefully.",
      "Confirm every condition on hrdf.org.sa before you apply.",
    ],
    ar: [
      "للخريجين السعوديين حتى سن 30 ممن لا يعملون حالياً.",
      "من ثلاثة إلى ستة أشهر بدوام كامل في مقر الجهة.",
      "قد تضيف الجهة شروطها في المعدل وتاريخ التخرج.",
      "فرصتان وستة أشهر إجمالاً، فاختر بعناية.",
      "تأكد من كل شرط في موقع hrdf.org.sa قبل التقديم.",
    ],
  },
  faqs: [
    faq(
      t("Does Tamheer lead to a job?", "هل ينتهي تمهير بالتوظيف؟"),
      t(
        "It can, but it is not promised. Some organisations use it to try out future staff, others take trainees every cycle without hiring. Ask directly, and keep applying elsewhere.",
        "قد يحدث ذلك لكنه غير مضمون. بعض الجهات تستخدمه لتجربة موظفيها القادمين، وبعضها يستقبل متدربين كل دورة دون توظيف. اسأل بوضوح واستمر في التقديم على جهات أخرى."
      )
    ),
    faq(
      t("Can I join Tamheer while I am still studying?", "هل يمكنني التسجيل في تمهير وأنا طالب؟"),
      t(
        "No. You need the graduation document. Students should look at cooperative or summer training instead.",
        "لا، فوثيقة التخرج مطلوبة. والخيار المناسب للطالب هو التدريب التعاوني أو الصيفي."
      )
    ),
    faq(
      t("Is Tamheer counted as work experience?", "هل يُحسب تمهير خبرة عملية؟"),
      t(
        "It is documented practical experience and you receive a certificate, but it is classed as training. Each employer decides whether to count it toward required years, and government adverts state their own rules.",
        "هو خبرة عملية موثقة بشهادة، لكنه مصنف تدريباً. وتقرر كل جهة هل تحتسبه ضمن السنوات المطلوبة، وتحدد الإعلانات الحكومية قواعدها الخاصة."
      )
    ),
    faq(
      t("Does Wali Gran register people in Tamheer?", "هل يسجّل واليجران المتقدمين في تمهير؟"),
      t(
        "No. We are not affiliated with the Fund, and registration is done by you through your own Nafath account. We can help with the CV you submit and with preparing for the host's interview.",
        "لا. ليست لنا أي علاقة بالصندوق، والتسجيل يتم بحسابك الشخصي في النفاذ الوطني. يمكننا مساعدتك في السيرة التي تقدمها وفي الاستعداد لمقابلة الجهة."
      )
    ),
  ],
  sources: [
    source("https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/", "HRDF: Graduate Development (Tamheer), conditions and FAQ", "صندوق تنمية الموارد البشرية: تطوير الخريجين (تمهير)، الشروط والأسئلة"),
    source("https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/", "HRDF: how to apply for Tamheer", "صندوق تنمية الموارد البشرية: التقديم على تمهير"),
    source("https://www.hrdf.org.sa/media/nl4lhf5g/hrdf-programs-and-services-en.pdf", "HRDF programmes guide, August 2026 (PDF)", "دليل برامج الصندوق، أغسطس 2026 (PDF بالإنجليزية)"),
    source("https://www.mewa.gov.sa/ar/Ministry/AboutMinistry/Employment/Tamheer/Pages/default.aspx", "Ministry of Environment, Water and Agriculture: its own Tamheer conditions", "وزارة البيئة والمياه والزراعة: شروط تمهير لديها"),
  ],
  tags: {
    en: ["Tamheer", "Tamheer programme", "HRDF", "graduate training", "on-the-job training"],
    ar: ["برنامج تمهير", "شروط تمهير", "التسجيل في تمهير", "صندوق تنمية الموارد البشرية", "هدف", "تدريب الخريجين"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-cv-writing", "solution-interview-preparation"],
  relatedResourceIds: ["resource-fresh-graduate-cv", "resource-interview-questions", "resource-coop-training"],
  featured: false,
  displayOrder: 10,
  seo: {
    title: t("Tamheer Programme: Conditions and Steps | Wali Gran", "برنامج تمهير: الشروط والمكافأة والتسجيل | واليجران"),
    description: t(
      "Tamheer explained from official sources: conditions, duration and reward, how to apply through HRDF, reasons for exclusion, and how to choose a placement.",
      "شرح برنامج تمهير من المصادر الرسمية: شروط التسجيل، والمدة والمكافأة، وخطوات التقديم عبر موقع هدف، وأسباب الاستبعاد، وكيف تختار جهة التدريب المناسبة."
    ),
    keywords: {
      en: ["Tamheer", "Tamheer programme conditions", "how to apply for Tamheer"],
      ar: ["برنامج تمهير", "شروط تمهير", "التسجيل في تمهير", "مكافأة تمهير", "تمهير هدف"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
