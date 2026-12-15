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

export const applyForJobsInSaudiArabia = article({
  id: "resource-apply-jobs-saudi",
  slug: "apply-for-jobs-in-saudi-arabia",
  title: t(
    "How to Apply for Jobs in Saudi Arabia",
    "كيفية التقديم على الوظائف في السعودية"
  ),
  summary: t(
    "Where to apply, what to prepare first, how Jadarat works, how to spot a fake advert, and what happens between sending your CV and signing a contract.",
    "أين تقدّم، وماذا تجهّز قبل التقديم، وكيف تعمل منصة جدارات، وكيف تكشف الإعلان الوهمي، وما الذي يحدث بعد إرسال السيرة حتى توقيع العقد."
  ),
  introduction: t(
    "Saudi citizens should open a Jadarat account first, because it is the national platform for government and private jobs. Then apply directly on employers' own careers pages and through LinkedIn. Residents apply through the last two. In every channel the order is the same: read the advert, adjust the CV to it, apply, record the application, and follow up once.",
    "إذا كنت سعودياً فابدأ بإنشاء ملفك في منصة جدارات، فهي المنصة الوطنية الموحدة لوظائف القطاعين العام والخاص، ثم قدّم مباشرة عبر صفحات التوظيف في مواقع الشركات وعبر لينكدإن. أما المقيم فيعتمد على القناتين الأخيرتين. والترتيب واحد في كل القنوات: اقرأ الإعلان، عدّل سيرتك وفقه، قدّم، سجّل الطلب، ثم تابع مرة واحدة."
  ),
  category: "job-search",
  format: "guide",
  guide: [
    section(
      "prepare",
      "What to prepare before you apply",
      "ماذا تجهّز قبل التقديم؟",
      p(
        "Most rushed applications fail on small things: a missing certificate, a file called CV-final-3, a phone number that no longer works. Put these in one folder before you open any platform.",
        "كثير من الطلبات المستعجلة تتعثر في تفاصيل صغيرة: شهادة ناقصة، أو ملف اسمه «سيرة نهائي 3»، أو رقم جوال لم يعد يعمل. اجمع ما يلي في مجلد واحد قبل أن تفتح أي منصة."
      ),
      list(
        [
          "A one or two page CV in Arabic and another in English, saved as Firstname-Lastname-CV.pdf, plus a Word copy for sites that ask for it.",
          "Your graduation document and transcript as clear scans. If you studied abroad, add the equivalency decision.",
          "Professional certificates, training certificates and any licence your field requires.",
          "A working email address built from your name, and a mobile number you answer.",
          "A short list of two or three job titles you are really targeting. Ten unrelated titles will pull your CV in ten directions.",
        ],
        [
          "سيرة ذاتية من صفحة أو صفحتين بالعربية وأخرى بالإنجليزية، محفوظة باسم واضح مثل «الاسم-العائلة-CV.pdf»، مع نسخة Word للمواقع التي تطلبها.",
          "وثيقة التخرج والسجل الأكاديمي بمسح واضح، وقرار المعادلة إن كانت شهادتك من خارج المملكة.",
          "الشهادات المهنية وشهادات الدورات وأي رخصة يشترطها تخصصك.",
          "بريد إلكتروني يحمل اسمك، ورقم جوال ترد عليه.",
          "قائمة بمسمّيين أو ثلاثة تستهدفها فعلاً. عشرة مسميات متباعدة ستشتت سيرتك في عشرة اتجاهات.",
        ]
      ),
      links(
        ["/resources/professional-cv-guide", "How to write the CV", "كيف تكتب السيرة الذاتية"],
        ["/resources/fresh-graduate-cv-no-experience", "CV with no experience", "سيرة ذاتية بدون خبرة"]
      )
    ),
    section(
      "where-to-apply",
      "Where to apply: the channels compared",
      "أين تقدّم؟ مقارنة بين قنوات التوظيف",
      table(
        t("Job application channels in Saudi Arabia", "قنوات التقديم على الوظائف في السعودية"),
        [
          ["Channel", "Who it suits", "What to know"],
          ["القناة", "تناسب من؟", "ما يجب أن تعرفه"],
        ],
        [
          ["Jadarat", "Saudi citizens, for public and private jobs", "Free. You sign in through Nafath and apply from a profile, so the profile matters more than a file."],
          ["جدارات", "السعوديين الباحثين عن وظيفة حكومية أو خاصة", "مجانية، والدخول إليها عبر النفاذ الوطني، وتقدّم من ملفك داخل المنصة، لذلك اكتمال الملف أهم من شكل المرفق."],
        ],
        [
          ["Employer careers pages", "Everyone with named target employers", "Usually an online form plus a CV. Adverts may appear here and nowhere else."],
          ["صفحات التوظيف في مواقع الشركات", "كل من لديه جهات محددة يستهدفها", "غالباً نموذج إلكتروني مع رفع السيرة، وقد ينشر الإعلان هنا فقط."],
        ],
        [
          ["LinkedIn", "Private sector, specialists, residents", "Recruiters check the profile even when you apply elsewhere."],
          ["لينكدإن", "القطاع الخاص والمتخصصين والمقيمين", "يراجع مسؤول التوظيف ملفك فيه حتى لو قدّمت من مكان آخر."],
        ],
        [
          ["Your university's career or alumni office", "Final-year students and new graduates", "Career days and employer lists that are not always advertised publicly."],
          ["مكتب الخريجين أو الإرشاد المهني في جامعتك", "طلاب السنة الأخيرة والخريجين الجدد", "أيام المهنة وقوائم جهات لا تُعلن دائماً للعامة."],
        ],
        [
          ["Tamheer training", "Saudi graduates with little experience", "On-the-job training, not a job contract. It has its own conditions."],
          ["برنامج تمهير", "الخريجين السعوديين قليلي الخبرة", "تدريب على رأس العمل وليس عقد وظيفة، وله شروطه الخاصة."],
        ]
      ),
      p(
        "Use two channels seriously rather than six casually. A good pair for a new graduate is Jadarat plus ten named employers whose careers pages you check every week.",
        "ركّز على قناتين بجدية بدلاً من ست قنوات على عجل. والخيار المناسب لخريج جديد هو جدارات مع عشر جهات تحددها بالاسم وتراجع صفحات توظيفها كل أسبوع."
      )
    ),
    section(
      "jadarat",
      "How to apply through Jadarat",
      "خطوات التقديم في منصة جدارات",
      p(
        "Jadarat is the unified national employment platform. The official service page describes it as free and for Saudi nationals. The steps it lists are short, and most of your time goes into the second one.",
        "جدارات هي المنصة الوطنية الموحدة للتوظيف. وتوضح صفحة الخدمة الرسمية أنها مجانية ومخصصة للسعوديين. الخطوات قليلة، ومعظم وقتك سيذهب إلى الخطوة الثانية."
      ),
      steps(
        [
          "Sign in with the National Single Sign-On (Nafath). If you have no Nafath account, create it first and come back.",
          "Build your professional profile: education, experience, skills, certificates and preferred cities. Check that your qualification appears correctly, because public-sector adverts are matched to it.",
          "Search for jobs and open the full advert. Read the qualification, city and closing date before anything else.",
          "Apply. Where the platform lets you order several applications by priority, put the one you would accept first at the top, then confirm.",
          "Go back to your applications list every few days, since status changes and requests appear there.",
        ],
        [
          "سجّل الدخول عبر النفاذ الوطني الموحد. وإن لم يكن لديك حساب فيه فأنشئه أولاً ثم عد إلى المنصة.",
          "أكمل ملفك المهني: التعليم والخبرات والمهارات والشهادات والمدن المفضلة. وتأكد من ظهور مؤهلك بصورة صحيحة، لأن إعلانات القطاع العام تُطابَق معه.",
          "ابحث عن الوظائف وافتح الإعلان كاملاً، واقرأ المؤهل والمدينة وتاريخ الإغلاق قبل أي شيء آخر.",
          "قدّم على الوظيفة. وإذا أتاحت لك المنصة ترتيب الطلبات حسب الأولوية فضع الوظيفة التي ستقبلها أولاً في الأعلى، ثم أكّد التقديم.",
          "ارجع إلى قائمة طلباتك كل بضعة أيام، فتغيّر الحالة والطلبات الإضافية يظهران هناك.",
        ]
      ),
      note(
        "Already working in the private sector? The official pages say you can still apply for government jobs whose conditions you meet. Screens and conditions change, so treat the platform itself as the final word.",
        "تعمل حالياً في القطاع الخاص؟ تذكر الصفحات الرسمية أن بإمكانك التقديم على الوظائف الحكومية التي تنطبق عليك شروطها. وقد تتغير الشاشات والشروط، فاجعل المنصة نفسها مرجعك الأخير."
      )
    ),
    section(
      "read-the-advert",
      "Read the advert before you send anything",
      "اقرأ الإعلان قبل أن ترسل أي شيء",
      p(
        "Split the advert into three lists: what is required, what is preferred, and the words that repeat. Required items decide whether to apply at all. Repeated words tell you what to move to the top of your CV.",
        "قسّم الإعلان إلى ثلاث قوائم: الشروط الإلزامية، والمزايا المفضلة، والكلمات المتكررة. الشروط الإلزامية تحدد هل تقدّم أصلاً، والكلمات المتكررة تخبرك بما يجب أن يتصدر سيرتك."
      ),
      p(
        "Example: an advert for a junior accountant asks for an accounting degree, Excel and one ERP system, mentions VAT twice and says training is provided. A graduate with the degree, strong Excel and no ERP should apply, put the VAT coursework near the top, and write honestly that ERP exposure was in a university lab.",
        "مثال: إعلان محاسب مبتدئ يطلب بكالوريوس محاسبة وإكسل ونظام ERP واحداً، ويذكر ضريبة القيمة المضافة مرتين، ويشير إلى توفر التدريب. الخريج الذي يملك الشهادة وإكسل قوياً دون خبرة في ERP ينبغي أن يقدّم، وأن يضع ما درسه في الضريبة قرب أعلى السيرة، وأن يكتب بصدق أن تعامله مع ERP كان في معمل الجامعة."
      ),
      p(
        "A useful rule: apply when you meet every condition that cannot be learned in a month, such as the degree, a licence or the city. Do not rule yourself out over a preferred tool.",
        "قاعدة مفيدة: قدّم إذا استوفيت كل شرط لا يمكن تعلمه خلال شهر، مثل الشهادة أو الرخصة أو المدينة، ولا تستبعد نفسك بسبب برنامج «يُفضّل» إتقانه."
      )
    ),
    section(
      "track",
      "Track applications and follow up",
      "سجّل طلباتك وتابعها",
      p(
        "After the fifteenth application you will not remember which CV you sent where, and the call may come weeks later. A simple table fixes that. The rows below are an example.",
        "بعد الطلب الخامس عشر لن تتذكر أي نسخة أرسلت إلى أي جهة، وقد يأتي الاتصال بعد أسابيع. جدول بسيط يحل المشكلة، والصفوف التالية مثال توضيحي."
      ),
      table(
        t("Example application tracker", "مثال على جدول متابعة الطلبات"),
        [
          ["Employer and role", "Date and channel", "CV version", "Next step"],
          ["الجهة والوظيفة", "التاريخ والقناة", "نسخة السيرة", "الخطوة التالية"],
        ],
        [
          ["Company A, junior accountant", "3 May, careers page", "Accounting EN", "Follow up on 17 May"],
          ["الشركة أ، محاسب مبتدئ", "3 مايو، موقع الشركة", "محاسبة، إنجليزي", "متابعة في 17 مايو"],
        ],
        [
          ["Entity B, financial auditor", "5 May, Jadarat", "Profile updated", "Check status on Sunday"],
          ["الجهة ب، مدقق مالي", "5 مايو، جدارات", "الملف محدّث", "مراجعة الحالة يوم الأحد"],
        ],
        [
          ["Company C, accounts payable", "6 May, LinkedIn", "Accounting EN", "Closed, no reply"],
          ["الشركة ج، حسابات دائنة", "6 مايو، لينكدإن", "محاسبة، إنجليزي", "أُغلق دون رد"],
        ]
      ),
      p(
        "Follow up once, about two weeks after applying or after the closing date, with a three-line message that names the role and date. If twenty careful applications bring no calls, stop and change the CV or the target titles. Sending another fifty of the same will not tell you anything new.",
        "تابع مرة واحدة بعد نحو أسبوعين من التقديم أو بعد تاريخ الإغلاق، برسالة من ثلاثة أسطر تذكر اسم الوظيفة وتاريخ التقديم. وإذا لم تصلك مكالمة بعد عشرين طلباً مدروساً، فتوقف وغيّر السيرة أو المسميات المستهدفة، لأن إرسال خمسين طلباً آخر بالطريقة نفسها لن يضيف لك معلومة جديدة."
      )
    ),
    section(
      "fake-adverts",
      "How to spot a fake or weak advert",
      "كيف تكشف الإعلان الوهمي؟",
      p(
        "The Ministry of Human Resources sets rules for how private employers advertise jobs. A proper advert names the establishment and its activity, describes the role, minimum qualification, experience, location and working hours, gives a period for applying, and takes applications electronically. An advert that hides all of that deserves suspicion.",
        "وضعت وزارة الموارد البشرية ضوابط لإعلانات التوظيف في القطاع الخاص. فالإعلان السليم يذكر اسم المنشأة ونشاطها، ويصف المهام والحد الأدنى للمؤهل والخبرة وموقع العمل وساعاته، ويحدد مدة التقديم، ويستقبل الطلبات إلكترونياً. والإعلان الذي يخفي ذلك كله يستحق الشك."
      ),
      list(
        [
          "The advertiser asks you for money: a registration, training, medical or file opening fee.",
          "It asks for a Nafath or bank code, your card details, or a photo of your ID before any interview.",
          "The sender uses a free email address while claiming to be a large company.",
          "It offers the job with no interview, or presses you to decide today.",
          "The same job does not appear on the company's official site or accounts.",
        ],
        [
          "صاحب الإعلان يطلب منك مالاً: رسوم تسجيل أو تدريب أو فحص أو فتح ملف.",
          "يطلب رمز النفاذ الوطني أو رمز البنك أو بيانات بطاقتك أو صورة هويتك قبل أي مقابلة.",
          "يراسلك من بريد مجاني وهو يدّعي أنه شركة كبرى.",
          "يعرض الوظيفة دون مقابلة، أو يضغط عليك لتقرر اليوم.",
          "لا تجد الوظيفة نفسها في موقع الشركة أو حساباتها الرسمية.",
        ]
      )
    ),
    section(
      "after-applying",
      "From interview to contract: what to expect",
      "من المقابلة إلى العقد: ماذا تتوقع؟",
      p(
        "Under the same ministry rules, private employers should send the interview invitation at least three working days ahead, stating whether it is in person, remote or by phone, and should tell you the result within 30 days of the interview. If you hear nothing after that, you are entitled to ask.",
        "تنص الضوابط نفسها على أن ترسل منشأة القطاع الخاص دعوة المقابلة قبل موعدها بثلاثة أيام عمل على الأقل، وأن توضح هل هي حضورية أم عن بعد أم هاتفية، وأن تبلغك بالنتيجة خلال 30 يوماً من تاريخ المقابلة. فإذا انقضت المدة دون رد فمن حقك أن تسأل."
      ),
      p(
        "When you are offered a private-sector job, the employer creates the contract on the Qiwa platform and you approve it, reject it or ask for a change from your own Qiwa account. Compare the job title, salary, allowances, city and working hours with what you agreed before you approve.",
        "وعند حصولك على عرض في القطاع الخاص، تنشئ المنشأة عقد العمل في منصة قوى، ثم توافق عليه أو ترفضه أو تطلب تعديله من حسابك في المنصة. قارن المسمى والراتب والبدلات والمدينة وساعات العمل بما اتفقتم عليه قبل أن توافق."
      ),
      links(
        ["/resources/job-interview-preparation-guide", "Prepare for the interview", "استعد للمقابلة"],
        ["/resources/job-application-email-cover-letter", "Email and cover letter templates", "نماذج رسائل التقديم"]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Saudis start with Jadarat, then employer careers pages and LinkedIn.",
      "Apply when you meet the conditions that cannot be learned quickly.",
      "Keep a tracker with the CV version you sent.",
      "Never pay an employer or recruiter for a job, and never share a Nafath code.",
      "Read the Qiwa contract line by line before approving it.",
    ],
    ar: [
      "السعودي يبدأ بجدارات، ثم مواقع الشركات ولينكدإن.",
      "قدّم إذا استوفيت الشروط التي لا يمكن تعلمها بسرعة.",
      "احتفظ بجدول يبيّن نسخة السيرة التي أرسلتها لكل جهة.",
      "لا تدفع لصاحب العمل أو لمن يدّعي تمثيله مقابل الوظيفة، ولا تشارك رمز النفاذ الوطني مع أحد.",
      "اقرأ عقد قوى بنداً بنداً قبل الموافقة عليه.",
    ],
  },
  faqs: [
    faq(
      t("Can non-Saudis register in Jadarat?", "هل يمكن لغير السعوديين التسجيل في جدارات؟"),
      t(
        "The official service pages list Saudi nationality as a condition. Residents normally apply on employers' careers pages or LinkedIn, and a change of employer is completed by the new employer through Qiwa.",
        "تذكر صفحات الخدمة الرسمية أن الجنسية السعودية شرط. لذلك يقدّم المقيم عادة عبر مواقع الشركات ولينكدإن، ويُستكمل انتقاله إلى جهة جديدة من خلال صاحب العمل الجديد في منصة قوى."
      )
    ),
    faq(
      t("How many jobs should I apply for each week?", "كم وظيفة أقدّم عليها في الأسبوع؟"),
      t(
        "As many as you can tailor properly. For most people working alone that is five to ten a week. Beyond that, the CV stops matching the advert and the extra applications add little.",
        "بقدر ما تستطيع تخصيصه فعلاً، وهو لدى معظم من يعملون وحدهم بين خمس وعشر وظائف أسبوعياً. وما زاد على ذلك تكون سيرته غالباً غير مطابقة للإعلان وفائدته قليلة."
      )
    ),
    faq(
      t("Should I apply in Arabic or English?", "هل أقدّم بالعربية أم بالإنجليزية؟"),
      t(
        "Follow the language of the advert. If it is bilingual, send the language you would be interviewed in most comfortably, and keep the other version ready.",
        "اتبع لغة الإعلان. وإذا كان باللغتين فأرسل النسخة التي ترتاح لإجراء المقابلة بلغتها، وأبقِ الأخرى جاهزة."
      )
    ),
    faq(
      t("Can someone apply on my behalf?", "هل يمكن لأحد أن يقدّم نيابة عني؟"),
      t(
        "Yes, for the search, the CV tailoring and the submission on employer sites, as long as you approve each job and the details are true. Keep Nafath codes and passwords to yourself in all cases. This is how our application service works: nothing is sent until you approve the job.",
        "نعم، في البحث وتخصيص السيرة وإرسال الطلب عبر مواقع الشركات، بشرط أن توافق على كل وظيفة وأن تكون البيانات صحيحة. واحتفظ برموز النفاذ وكلمات المرور لنفسك في جميع الأحوال. وبهذه الطريقة تعمل خدمة التقديم لدينا: لا يُرسل أي طلب قبل موافقتك على الوظيفة."
      )
    ),
  ],
  sources: [
    source("https://my.gov.sa/ar/services/19019", "my.gov.sa: applying for jobs on Jadarat", "المنصة الوطنية: التقديم على الوظائف في منصة جدارات"),
    source("https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/", "HRDF: Jadarat for individuals", "صندوق تنمية الموارد البشرية: جدارات للأفراد"),
    source("https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/regulation-and-procedures/%D8%B6%D9%88%D8%A7%D8%A8%D8%B7-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86-%D8%B9%D9%86-%D8%A7%D9%84%D8%B4%D9%88%D8%A7%D8%BA%D8%B1-%D8%A7%D9%84%D9%88%D8%B8%D9%8A%D9%81%D9%8A%D8%A9-%D9%88%D8%A5%D8%AC%D8%B1%D8%A7%D8%A1-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A7%D8%AA", "HRSD: rules for job adverts and interviews (2025)", "وزارة الموارد البشرية: ضوابط الإعلان عن الشواغر وإجراء المقابلات (2025)"),
    source("https://ajel.sa/local/79h4vg7r18", "Ajel: summary of the advert and interview rules", "صحيفة عاجل: ملخص ضوابط الإعلان والمقابلات"),
    source("https://www.hrsd.gov.sa/en/ministry-services/services/%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D9%82%D9%88%D8%AF", "HRSD: contract management on Qiwa", "وزارة الموارد البشرية: إدارة العقود في قوى"),
  ],
  tags: {
    en: ["apply for jobs in Saudi Arabia", "Jadarat", "job search", "fake job adverts", "Qiwa contract"],
    ar: ["التقديم على الوظائف", "منصة جدارات", "البحث عن وظيفة", "الوظائف الوهمية", "عقد قوى"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-job-application-support", "solution-job-internship-search", "solution-cv-writing"],
  relatedResourceIds: ["resource-cover-letter-email", "resource-ats-guide", "resource-interview-guide"],
  featured: true,
  displayOrder: 4,
  seo: {
    title: t("Apply for Jobs in Saudi Arabia: Steps | Wali Gran", "التقديم على الوظائف في السعودية خطوة بخطوة | واليجران"),
    description: t(
      "How to apply for jobs in Saudi Arabia: what to prepare, Jadarat steps, employer sites, spotting fake adverts, tracking applications and Qiwa contracts.",
      "خطوات التقديم على الوظائف في السعودية: ما تجهزه أولاً، والتقديم في جدارات ومواقع الشركات، وكشف الإعلانات الوهمية، ومتابعة الطلبات حتى توقيع عقد قوى."
    ),
    keywords: {
      en: ["apply for jobs in Saudi Arabia", "Jadarat registration", "jobs in Saudi Arabia how to apply"],
      ar: ["التقديم على الوظائف في السعودية", "كيفية التقديم على وظيفة", "التسجيل في جدارات"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
