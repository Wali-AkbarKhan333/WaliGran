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

export const linkedinProfileGuide = article({
  id: "resource-linkedin-guide",
  slug: "linkedin-profile-guide",
  title: t("How to Improve Your LinkedIn Profile", "كيفية تحسين ملفك على لينكدإن"),
  summary: t(
    "Headline formulas, an About section you can adapt, Arabic and English profiles, Open to Work settings, and a weekly routine that takes under an hour.",
    "صيغ للعنوان المهني، ونموذج لقسم النبذة، وإعداد الملف بالعربية والإنجليزية، وضبط ميزة البحث عن عمل، وروتين أسبوعي يستغرق أقل من ساعة."
  ),
  introduction: t(
    "Start with the headline: write the job you do or want, your field and one specific strength, instead of student or looking for work. Then write a short About section with proof, complete your experience with results, add skills that match your target job, set a clean profile URL and turn on Open to Work for recruiters. After that, a little regular activity is enough.",
    "ابدأ بالعنوان المهني: اكتب الوظيفة التي تعمل فيها أو تريدها، ومجالك، ونقطة قوة محددة، بدلاً من «طالب» أو «أبحث عن عمل». ثم اكتب نبذة قصيرة فيها دليل، وأكمل خبراتك بنتائج، وأضف مهارات تطابق الوظيفة المستهدفة، وخصّص رابط ملفك، وفعّل إشعار مسؤولي التوظيف بأنك متاح. بعد ذلك يكفي نشاط قليل ومنتظم."
  ),
  category: "professional-branding",
  format: "guide",
  guide: [
    section(
      "headline",
      "Write a headline recruiters can find",
      "اكتب عنواناً مهنياً يصل إليه مسؤولو التوظيف",
      p(
        "Your headline follows your name everywhere: in search results, comments and connection requests. Often it is the only line a recruiter reads before deciding to open the profile. Put the job title first, because the end may be cut off on a phone.",
        "يرافق العنوان اسمك في كل مكان: في نتائج البحث والتعليقات وطلبات التواصل، وكثيراً ما يكون السطر الوحيد الذي يقرؤه مسؤول التوظيف قبل أن يقرر فتح ملفك. ضع المسمى في البداية لأن نهاية السطر قد تختفي على شاشة الجوال."
      ),
      table(
        t("Example LinkedIn headlines by situation", "أمثلة على العنوان المهني حسب وضعك"),
        [
          ["Situation", "Pattern", "Example"],
          ["وضعك", "الصيغة", "مثال"],
        ],
        [
          ["Final-year student", "Target role + degree + one tool or project", "Aspiring data analyst, statistics student at a Saudi university, SQL and Power BI"],
          ["طالب في السنة الأخيرة", "الوظيفة المستهدفة + التخصص + أداة أو مشروع", "أستهدف تحليل البيانات، طالب إحصاء، أستخدم SQL وPower BI"],
        ],
        [
          ["New graduate", "Entry-level title + field + proof", "Junior civil engineer, site trainee on a school project, Revit and AutoCAD"],
          ["خريج جديد", "مسمى مبتدئ + المجال + دليل", "مهندس مدني مبتدئ، تدربت في موقع مشروع مدرسي، Revit وAutoCAD"],
        ],
        [
          ["Employed", "Title + sector + what you are known for", "Payroll specialist in healthcare, monthly payroll for 800 staff"],
          ["موظف", "المسمى + القطاع + ما تُعرف به", "أخصائي رواتب في القطاع الصحي، مسيّر شهري لـ 800 موظف"],
        ],
        [
          ["Changing field", "New role + bridge from the old one", "Moving into project management after 5 years running retail branches"],
          ["تغيّر مجالك", "الوظيفة الجديدة + صلة بخبرتك السابقة", "أنتقل إلى إدارة المشاريع بعد 5 سنوات في إدارة فروع التجزئة"],
        ]
      ),
      p(
        "The people in these examples are invented. Use the shape, not the numbers.",
        "الأشخاص في هذه الأمثلة افتراضيون. خذ الصيغة لا الأرقام."
      )
    ),
    section(
      "about",
      "Build the About section in four short parts",
      "اكتب قسم النبذة في أربعة أجزاء قصيرة",
      steps(
        [
          "Who you are and what you work on, in one sentence.",
          "Two or three things you have done, with a number or a name for each.",
          "The tools and subjects you want to be found for, in one line.",
          "What you are looking for and how to contact you.",
        ],
        [
          "من أنت وفي أي مجال تعمل، في جملة واحدة.",
          "شيئان أو ثلاثة أنجزتها، مع رقم أو اسم لكل واحد.",
          "الأدوات والموضوعات التي تريد أن تُعرف بها، في سطر واحد.",
          "ما الذي تبحث عنه وكيف يتواصل معك الآخرون.",
        ]
      ),
      p("Example for a supply chain graduate:", "مثال لخريج سلاسل إمداد:"),
      compare(
        t(
          "I am a passionate and motivated person who loves challenges and believes in teamwork and continuous learning.",
          "أنا شخص شغوف ومتحمس أحب التحديات وأؤمن بالعمل الجماعي والتعلم المستمر."
        ),
        t(
          "I graduated in supply chain management and I like the part most people skip: the stock count. During cooperative training at a food distributor I recounted 300 items with two colleagues and found the labelling error behind most of the differences. I work with Excel, basic SAP and Arabic and English reporting. I am looking for a junior inventory or logistics role in Jeddah. The message button is open.",
          "تخرجت في إدارة سلاسل الإمداد، وأحب الجزء الذي يتهرب منه كثيرون: جرد المخزون. خلال تدريبي التعاوني لدى موزع أغذية أعدت مع زميلين جرد 300 صنف ووجدنا خطأ الملصقات الذي تسبب في معظم الفروقات. أعمل على إكسل وأساسيات SAP وأكتب التقارير بالعربية والإنجليزية. أبحث عن وظيفة مبتدئة في المخزون أو الخدمات اللوجستية في جدة، ويسعدني التواصل عبر الرسائل."
        )
      ),
      p(
        "Write it in the first person. The opening two lines show before the reader expands the text, so put a fact there, not a greeting.",
        "اكتب بصيغة المتكلم. وأول سطرين يظهران قبل أن يوسّع القارئ النص، فضع فيهما معلومة لا تحية."
      )
    ),
    section(
      "experience-skills",
      "Experience and skills: match the CV, then go further",
      "الخبرات والمهارات: طابق السيرة ثم أضف إليها",
      p(
        "Dates, titles and employers must match your CV exactly. A recruiter who sees two different end dates will ask about it. After that, LinkedIn gives you room the CV does not: add the project photos, the presentation, the certificate or a link to the published work.",
        "يجب أن تتطابق التواريخ والمسميات والجهات مع سيرتك تماماً، فاختلاف تاريخ نهاية وظيفة بين الملفين يثير السؤال. وبعد المطابقة يمنحك لينكدإن مساحة لا توفرها السيرة: أضف صور المشروع أو العرض التقديمي أو الشهادة أو رابط العمل المنشور."
      ),
      list(
        [
          "LinkedIn lets you list up to 100 skills. Use far fewer: the 15 to 25 that appear in adverts for your target job.",
          "Order them so the three most relevant come first.",
          "Attach skills to the job or project where you used them, so each one has a context.",
          "Ask one supervisor and one colleague for a short recommendation about a specific piece of work. Offer to remind them of the details.",
        ],
        [
          "يسمح لينكدإن بإضافة ما يصل إلى 100 مهارة. اكتف بعدد أقل بكثير: من 15 إلى 25 مهارة تظهر في إعلانات وظيفتك المستهدفة.",
          "رتّبها بحيث تأتي أهم ثلاث مهارات أولاً.",
          "اربط المهارة بالوظيفة أو المشروع الذي استخدمتها فيه ليكون لها سياق.",
          "اطلب من مشرف وزميل توصية قصيرة عن عمل محدد، واعرض أن تذكّرهما بتفاصيله.",
        ]
      ),
      links(
        ["/tools/skills-gap", "Compare your skills with a target job", "قارن مهاراتك بالوظيفة المستهدفة"],
        ["/resources/professional-cv-guide", "Write results, not duties", "اكتب نتائج لا مهاماً"]
      )
    ),
    section(
      "two-languages",
      "Arabic or English? You can have both",
      "العربية أم الإنجليزية؟ يمكنك الجمع بينهما",
      p(
        "LinkedIn lets one account carry the profile in more than one language. Visitors see the version that matches the language they use on LinkedIn, and your primary version if there is no match. Nothing is translated for you, so you write the second version yourself.",
        "يتيح لينكدإن للحساب الواحد عرض الملف بأكثر من لغة. ويرى الزائر النسخة المطابقة للغة التي يستخدم بها الموقع، أو نسختك الأساسية إن لم توجد نسخة مطابقة. ولا يترجم لينكدإن المحتوى عنك، بل تكتب النسخة الثانية بنفسك."
      ),
      steps(
        [
          "Open LinkedIn on a computer. This setting is not in the mobile app.",
          "Go to your profile and click the edit icon next to Profile language.",
          "Choose Add language, pick the language, then translate your headline.",
          "Create the profile, then complete the About and experience sections in that language.",
        ],
        [
          "افتح لينكدإن من جهاز كمبيوتر، فهذا الإعداد غير متاح في تطبيق الجوال.",
          "ادخل إلى ملفك واضغط أيقونة التعديل بجانب لغة الملف.",
          "اختر إضافة لغة وحدد اللغة ثم ترجم عنوانك المهني.",
          "أنشئ النسخة ثم أكمل النبذة والخبرات بتلك اللغة.",
        ]
      ),
      p(
        "If you only have time for one, choose the language of the adverts you are applying to. For multinationals, technology, energy and consulting, that is usually English. If Arabic does not appear in your list of languages, keep an English profile and write the first lines of About in both.",
        "وإن لم يتسع وقتك إلا لنسخة واحدة فاختر لغة الإعلانات التي تتقدم إليها، وهي الإنجليزية غالباً في الشركات العالمية والتقنية والطاقة والاستشارات. وإذا لم تظهر العربية في قائمة اللغات لديك فأبقِ الملف بالإنجليزية واكتب أول أسطر النبذة باللغتين."
      )
    ),
    section(
      "settings",
      "Three settings most people forget",
      "ثلاثة إعدادات ينساها كثيرون",
      p(
        "First, the link. Change the random numbers at the end of your profile address to your name. The custom part takes 3 to 100 characters with no spaces or symbols. It looks clean on a CV and is easy to type.",
        "أولاً، الرابط. استبدل بالأرقام العشوائية في نهاية رابط ملفك اسمك. ويقبل الجزء المخصص من 3 إلى 100 حرف دون مسافات أو رموز. سيبدو مرتباً في السيرة وتسهل كتابته."
      ),
      p(
        "Second, Open to Work. You can show it to everyone, which adds the green photo frame, or to recruiters only. If you are employed, choose recruiters only and remember LinkedIn's own warning: it hides the signal from recruiters at your current company but cannot guarantee complete privacy.",
        "ثانياً، ميزة Open to Work. يمكنك إظهارها للجميع فيظهر الإطار الأخضر حول صورتك، أو لمسؤولي التوظيف فقط. وإن كنت موظفاً فاختر الثاني، وتذكّر تنبيه لينكدإن نفسه: يحجب الإشارة عن مسؤولي التوظيف في شركتك الحالية لكنه لا يضمن الخصوصية الكاملة."
      ),
      p(
        "Third, job titles and locations inside the same form. Add two or three titles in the wording used by adverts, plus every city you would accept. Wrong locations quietly hide you from relevant searches.",
        "ثالثاً، المسميات والمدن داخل النموذج نفسه. أضف مسمّيين أو ثلاثة بالصيغة التي تستخدمها الإعلانات، وكل مدينة تقبل العمل فيها. فالموقع الخاطئ قد يخفيك عن عمليات بحث تناسبك."
      )
    ),
    section(
      "weekly-routine",
      "A weekly routine under one hour",
      "روتين أسبوعي في أقل من ساعة",
      table(
        t("Example weekly LinkedIn routine", "مثال على روتين أسبوعي في لينكدإن"),
        [
          ["Day", "Task", "Time"],
          ["اليوم", "المهمة", "الوقت"],
        ],
        [
          ["Sunday", "Review saved job alerts, open the three best", "15 minutes"],
          ["الأحد", "راجع تنبيهات الوظائف المحفوظة وافتح أفضل ثلاث", "15 دقيقة"],
        ],
        [
          ["Tuesday", "Send two connection requests with a note", "10 minutes"],
          ["الثلاثاء", "أرسل طلبي تواصل مع رسالة قصيرة", "10 دقائق"],
        ],
        [
          ["Wednesday", "Leave one useful comment in your field", "10 minutes"],
          ["الأربعاء", "اكتب تعليقاً مفيداً واحداً في مجالك", "10 دقائق"],
        ],
        [
          ["Thursday", "Post or save something you learned, or improve one profile line", "15 minutes"],
          ["الخميس", "انشر شيئاً تعلمته أو حسّن سطراً في ملفك", "15 دقيقة"],
        ]
      ),
      p(
        "Example of a connection note: Hello Ms Noura, I am an accounting graduate interested in audit. Your post about first-year auditors answered a question I had about travel. I would like to follow your work. It asks for nothing, and that is why people accept it. Ask for advice later, with one clear question. Do not open with please find me a job.",
        "مثال لرسالة طلب تواصل: «مرحباً أستاذة نورة، أنا خريج محاسبة مهتم بالمراجعة. أجاب منشورك عن المراجعين في سنتهم الأولى عن سؤال لدي حول السفر، ويسعدني متابعة ما تكتبين». هي لا تطلب شيئاً، ولهذا تُقبل. اطلب النصيحة لاحقاً بسؤال واحد واضح، ولا تبدأ بعبارة «أرجو مساعدتي في الحصول على وظيفة»."
      ),
      note(
        "You do not have to become a content creator. A complete profile and considered comments are enough for most job seekers.",
        "لست مضطراً إلى أن تصبح صانع محتوى. الملف المكتمل والتعليقات المدروسة يكفيان معظم الباحثين عن عمل."
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Headline: job title first, then field, then one proof.",
      "About: a fact in the first two lines, contact at the end.",
      "Dates and titles must match your CV.",
      "Set Open to Work to recruiters only if you are employed.",
      "Two requests and one good comment a week beat daily noise.",
    ],
    ar: [
      "العنوان: المسمى أولاً، ثم المجال، ثم دليل واحد.",
      "النبذة: معلومة في أول سطرين وطريقة التواصل في آخرها.",
      "التواريخ والمسميات مطابقة لسيرتك الذاتية.",
      "إن كنت موظفاً فاجعل إشارة البحث عن عمل لمسؤولي التوظيف فقط.",
      "طلبا تواصل وتعليق جيد كل أسبوع أنفع من نشاط يومي بلا هدف.",
    ],
  },
  faqs: [
    faq(
      t("What should a student with no job write in Experience?", "ماذا يكتب الطالب في قسم الخبرات إن لم يعمل؟"),
      t(
        "Cooperative training, a student club role, volunteering and freelance tasks all belong there with their real titles. Put course and graduation projects in the Projects section.",
        "يُكتب فيه التدريب التعاوني والدور في النادي الطلابي والتطوع والأعمال الحرة بمسمياتها الحقيقية. أما مشاريع المقررات ومشروع التخرج فمكانها قسم المشاريع."
      )
    ),
    faq(
      t("Do I need a professional photo?", "هل أحتاج إلى صورة احترافية؟"),
      t(
        "A clear face, plain background and daylight are enough, and a phone can do it. If you prefer not to publish a photo, leave it blank or use a simple neutral image, and make the headline and About stronger to compensate.",
        "يكفي وجه واضح وخلفية بسيطة وضوء نهار، ويمكن التقاطها بالجوال. وإن كنت تفضل عدم نشر صورتك فاترك الخانة أو استخدم صورة محايدة، وعوّض ذلك بعنوان ونبذة أقوى."
      )
    ),
    faq(
      t("Does the green Open to Work frame hurt my chances?", "هل يضر الإطار الأخضر بفرصي؟"),
      t(
        "Opinions differ among recruiters, and there is no rule. It helps your network notice you. If you are unsure, use the recruiters-only option, which gives the same signal without the frame.",
        "تختلف آراء مسؤولي التوظيف في ذلك ولا توجد قاعدة ثابتة. يفيد الإطار في تنبيه معارفك. وإن كنت متردداً فاختر الظهور لمسؤولي التوظيف فقط، فهو يعطي الإشارة نفسها دون إطار."
      )
    ),
    faq(
      t("Is LinkedIn Premium worth paying for?", "هل يستحق لينكدإن بريميوم الاشتراك؟"),
      t(
        "Not as a first step. Everything in this guide works on a free account. Consider a trial only after the profile is complete and you are actively applying.",
        "ليس خطوة أولى. فكل ما في هذا الدليل متاح في الحساب المجاني. فكّر في الفترة التجريبية بعد اكتمال ملفك وبدء التقديم الفعلي فقط."
      )
    ),
  ],
  sources: [
    source("https://www.linkedin.com/help/linkedin/answer/a507508", "LinkedIn Help: let recruiters know you are open to work", "مساعدة لينكدإن: إبلاغ مسؤولي التوظيف بأنك متاح"),
    source("https://www.linkedin.com/help/linkedin/answer/a541878", "LinkedIn Help: create a profile in another language", "مساعدة لينكدإن: إنشاء الملف بلغة أخرى"),
    source("https://www.linkedin.com/help/linkedin/answer/a542685/manage-your-public-profile-url?lang=en", "LinkedIn Help: manage your public profile URL", "مساعدة لينكدإن: تخصيص رابط الملف"),
    source("https://www.linkedin.com/help/linkedin/answer/a549047/add-and-remove-skills-on-your-profile", "LinkedIn Help: add and remove skills", "مساعدة لينكدإن: إضافة المهارات وحذفها"),
  ],
  tags: {
    en: ["LinkedIn profile", "LinkedIn headline", "LinkedIn About section", "Open to Work", "job search"],
    ar: ["لينكدإن", "تحسين ملف لينكدإن", "العنوان المهني", "نبذة لينكدإن", "البحث عن الوظائف"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-linkedin-profile-optimization", "solution-cv-writing"],
  relatedResourceIds: ["resource-resume-guide", "resource-apply-jobs-saudi", "resource-cover-letter-email"],
  featured: false,
  displayOrder: 3,
  seo: {
    title: t("How to Improve Your LinkedIn Profile | Wali Gran", "كيفية تحسين ملف لينكدإن مع أمثلة جاهزة | واليجران"),
    description: t(
      "Improve your LinkedIn profile: headline patterns for students and professionals, an About example, Arabic and English versions, and the settings to check.",
      "حسّن ملفك على لينكدإن بخطوات عملية: أمثلة للعنوان المهني للطلاب والموظفين، ونموذج لقسم النبذة، وإعداد الملف بالعربية والإنجليزية، والإعدادات المهمة."
    ),
    keywords: {
      en: ["how to improve LinkedIn profile", "LinkedIn headline examples", "LinkedIn About example", "LinkedIn for graduates"],
      ar: ["تحسين ملف لينكدإن", "عنوان لينكدإن", "نبذة لينكدإن", "لينكدإن للطلاب", "طريقة عمل حساب لينكدإن احترافي"],
    },
  },
  publishedAt: "2026-08-01T00:00:00.000Z",
  updatedAt: "2026-12-15",
  reviewedAt: "2026-08-01T00:00:00.000Z",
});
