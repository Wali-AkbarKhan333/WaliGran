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

export const interviewPreparationGuide = article({
  id: "resource-interview-guide",
  slug: "job-interview-preparation-guide",
  title: t("How to Prepare for a Job Interview", "كيفية الاستعداد للمقابلة الوظيفية"),
  summary: t(
    "A three-day plan from the invitation to the follow-up: what to research, how to build stories with STAR, video interviews, and your rights as an applicant.",
    "خطة من ثلاثة أيام من وصول الدعوة حتى رسالة المتابعة: عمّ تبحث، وكيف تبني قصصك بطريقة STAR، والمقابلة عن بعد، وحقوقك بصفتك متقدماً."
  ),
  introduction: t(
    "Prepare in three blocks. First, study the advert and the employer until you can say what problem this job solves. Second, prepare five true stories from your work or studies and shape each one with STAR: situation, task, action, result. Third, rehearse aloud, test the route or the video link, and write three questions to ask them. Do not memorise answers word for word.",
    "قسّم استعدادك إلى ثلاث مراحل. الأولى: ادرس الإعلان والجهة حتى تستطيع أن تقول ما المشكلة التي تحلها هذه الوظيفة. الثانية: جهّز خمس قصص حقيقية من عملك أو دراستك وصغ كل واحدة بطريقة STAR، أي الموقف والمهمة والإجراء والنتيجة. الثالثة: تدرّب بصوت مسموع، واختبر الطريق أو رابط المقابلة، واكتب ثلاثة أسئلة تطرحها. ولا تحفظ الإجابات حرفياً."
  ),
  category: "interviews",
  format: "guide",
  guide: [
    section(
      "invitation",
      "When the invitation arrives",
      "عندما تصلك الدعوة",
      p(
        "Reply the same day. Confirm the time and ask for anything missing: who you will meet, how long it will last, whether there is a test, and whether it will be in Arabic or English. Under the Ministry of Human Resources rules for private employers, the invitation should reach you at least three working days before the date and state whether the interview is in person, remote or by phone. If you are given only a few hours, it is reasonable to ask politely for another slot.",
        "رد في اليوم نفسه. أكّد الموعد واسأل عما ينقص الدعوة: من سيقابلك، وكم ستستغرق المقابلة، وهل فيها اختبار، وهل ستكون بالعربية أم بالإنجليزية. ووفق ضوابط وزارة الموارد البشرية للقطاع الخاص ينبغي أن تصلك الدعوة قبل الموعد بثلاثة أيام عمل على الأقل، وأن توضح هل المقابلة حضورية أم عن بعد أم هاتفية. فإذا أُعطيت ساعات قليلة فقط فمن المعقول أن تطلب موعداً آخر بلباقة."
      ),
      p(
        "Example reply: Thank you for the invitation to interview for the procurement officer position. I confirm Tuesday at 11:00. Could you tell me the expected length and whether I should prepare a presentation?",
        "مثال للرد: «شكراً لدعوتي إلى مقابلة وظيفة مسؤول مشتريات. أؤكد حضوري يوم الثلاثاء الساعة 11 صباحاً. هل يمكن إفادتي بمدة المقابلة المتوقعة وهل يلزم تجهيز عرض؟»"
      )
    ),
    section(
      "three-day-plan",
      "A three-day plan",
      "خطة الأيام الثلاثة",
      table(
        t("Interview preparation over three days", "الاستعداد للمقابلة خلال ثلاثة أيام"),
        [
          ["When", "What to do", "You are ready when"],
          ["متى", "ماذا تفعل", "علامة الجاهزية"],
        ],
        [
          ["Three days before", "Mark up the advert. Read the employer's About page, latest news and main product or service.", "You can explain the job to a friend in two sentences"],
          ["قبل ثلاثة أيام", "علّم على نقاط الإعلان، واقرأ صفحة «من نحن» وآخر أخبار الجهة وأهم خدماتها.", "تستطيع شرح الوظيفة لصديق في جملتين"],
        ],
        [
          ["Two days before", "Write five STAR stories as short notes. Match each to a requirement in the advert.", "Every main requirement has a story"],
          ["قبل يومين", "اكتب خمس قصص STAR كملاحظات قصيرة، واربط كل قصة بمتطلب في الإعلان.", "لكل متطلب رئيسي قصة"],
        ],
        [
          ["One day before", "Rehearse aloud with a person or a recording. Prepare clothes, documents and route.", "Your introduction takes 60 to 90 seconds"],
          ["قبل يوم", "تدرّب بصوت مسموع مع شخص أو بالتسجيل، وجهّز الملابس والمستندات والطريق.", "تعريفك بنفسك بين 60 و90 ثانية"],
        ],
        [
          ["On the day", "Arrive 10 to 15 minutes early. Reread your notes once, then close them.", "You can name three questions you will ask"],
          ["يوم المقابلة", "احضر قبل الموعد بـ 10 إلى 15 دقيقة، واقرأ ملاحظاتك مرة ثم أغلقها.", "تتذكر الأسئلة الثلاثة التي ستطرحها"],
        ]
      )
    ),
    section(
      "research",
      "Research that changes your answers",
      "بحث يغيّر إجاباتك فعلاً",
      p(
        "Reading the founding year of a company does not help you. Look for things you can use in a sentence.",
        "معرفة سنة تأسيس الشركة لن تفيدك. ابحث عما يمكن أن تستخدمه في جملة."
      ),
      list(
        [
          "What do they sell or provide, and to whom? Use one of their services if you can.",
          "What changed this year: a new branch, system, project or regulation in their sector?",
          "Who would be your manager, and what is the team's background on LinkedIn?",
          "What do other open jobs at the same employer say about where it is growing?",
          "Why might this vacancy exist: growth, replacement, or a new function?",
        ],
        [
          "ماذا يبيعون أو يقدمون، ولمن؟ جرّب إحدى خدماتهم إن أمكن.",
          "ما الذي تغيّر هذا العام: فرع جديد، أو نظام، أو مشروع، أو تنظيم في قطاعهم؟",
          "من سيكون مديرك، وما خلفية أعضاء الفريق على لينكدإن؟",
          "ماذا تكشف الوظائف الأخرى المعلنة في الجهة نفسها عن اتجاه نموها؟",
          "لماذا وُجد هذا الشاغر: توسع، أم بديل لموظف، أم وظيفة مستحدثة؟",
        ]
      ),
      p(
        "Example of using it: I saw that you opened two pharmacies in Abha this year. In my training I prepared the opening stock list for a new branch, so I would like to hear how you handle that stage.",
        "مثال على الاستفادة منه: «لاحظت أنكم افتتحتم صيدليتين في أبها هذا العام. أعددت خلال تدريبي قائمة مخزون الافتتاح لفرع جديد، وأود أن أعرف كيف تديرون هذه المرحلة»."
      )
    ),
    section(
      "star",
      "Build stories with the STAR method",
      "ابنِ قصصك بطريقة STAR",
      p(
        "When an interviewer says tell me about a time, they want one event, not your general opinion. STAR keeps the story in order. Spend most of your time on the action, because that is the part about you.",
        "عندما يقول لك المقابل «حدثني عن موقف» فهو يريد حدثاً واحداً لا رأيك العام. وطريقة STAR تحفظ ترتيب القصة. خصص معظم الوقت للإجراء لأنه الجزء الذي يتحدث عنك."
      ),
      table(
        t("A STAR answer built step by step, example", "مثال على بناء إجابة STAR خطوة بخطوة"),
        [
          ["Part", "Share of the answer", "Example: a team member stopped responding"],
          ["الجزء", "نصيبه من الإجابة", "مثال: زميل في الفريق توقف عن الرد"],
        ],
        [
          ["Situation", "Short", "Five of us had three weeks left on a market study and one member had gone quiet."],
          ["الموقف", "قصير", "كنا خمسة وبقيت ثلاثة أسابيع على تسليم دراسة سوق، وتوقف أحد الأعضاء عن الرد."],
        ],
        [
          ["Task", "One sentence", "I was coordinating, so the deadline was my responsibility."],
          ["المهمة", "جملة واحدة", "كنت المنسق، فكان الموعد النهائي مسؤوليتي."],
        ],
        [
          ["Action", "More than half", "I called him instead of writing in the group. He had a family problem. We agreed that he would do the charts, which could be done late at night, and I split his interviews between two of us."],
          ["الإجراء", "أكثر من النصف", "اتصلت به بدلاً من الكتابة في المجموعة، وعرفت أن لديه ظرفاً عائلياً. اتفقنا أن يتولى الرسوم البيانية لأنه يستطيع إنجازها ليلاً، ووزعت مقابلاته على اثنين منا."],
        ],
        [
          ["Result", "Short, with a lesson", "We submitted on time. Since then I agree on a weekly call at the start of any group work."],
          ["النتيجة", "قصيرة مع درس مستفاد", "سلّمنا في الموعد. ومنذ ذلك الحين أتفق على مكالمة أسبوعية في بداية أي عمل جماعي."],
        ]
      ),
      p(
        "Choose five stories that cover: a problem you solved, a disagreement, a mistake, a tight deadline and something you learned quickly. With small changes, those five answer most behavioural questions.",
        "اختر خمس قصص تغطي: مشكلة حللتها، وخلافاً، وخطأ ارتكبته، وموعداً ضيقاً، وشيئاً تعلمته بسرعة. وبتعديلات بسيطة تجيب هذه القصص عن معظم الأسئلة السلوكية."
      ),
      links(
        ["/resources/fresh-graduate-interview-questions", "Graduate questions with worked answers", "أسئلة الخريجين مع نماذج إجابات"],
        ["/tools/interview-coach", "Practise with the interview tool", "تدرّب بأداة المقابلات"]
      )
    ),
    section(
      "formats",
      "In person, video and panel interviews",
      "المقابلة الحضورية وعن بعد وأمام لجنة",
      list(
        [
          "In person: carry two printed CVs, your certificates and your ID. Switch your phone off before you enter the building, not in the room.",
          "Video: put the camera at eye level with light in front of you. Test the link, sound and your displayed name the day before, and keep a phone number to call if the connection drops.",
          "Panel: private-sector rules call for a committee of at least two people. Answer the person who asked, then include the others with your eyes.",
          "Phone screening: usually about your availability, location, salary range and basic conditions. Take it sitting down with the advert open.",
          "Technical test: ask which tool will be used, and talk through your reasoning while you work.",
        ],
        [
          "حضورية: أحضر نسختين مطبوعتين من سيرتك وشهاداتك وهويتك، وأغلق جوالك قبل دخول المبنى لا داخل الغرفة.",
          "عن بعد: ضع الكاميرا بمستوى العين والإضاءة أمامك، واختبر الرابط والصوت واسمك الظاهر قبل يوم، واحتفظ برقم تتصل به إذا انقطع الاتصال.",
          "أمام لجنة: تنص ضوابط القطاع الخاص على لجنة من شخصين على الأقل. أجب من سألك ثم أشرك البقية بنظرك.",
          "مكالمة أولية: تدور غالباً حول جاهزيتك وموقعك ونطاق الراتب والشروط الأساسية. أجب عنها جالساً والإعلان مفتوح أمامك.",
          "اختبار فني: اسأل عن الأداة المستخدمة، واشرح طريقة تفكيرك أثناء العمل.",
        ]
      )
    ),
    section(
      "ask-them",
      "Questions to ask at the end",
      "أسئلة تطرحها في نهاية المقابلة",
      steps(
        [
          "What would a good first three months look like in this role?",
          "What is the hardest part of the job for new people?",
          "How is the team divided, and who would I work with every day?",
          "What are the next steps, and when should I expect to hear from you?",
        ],
        [
          "كيف تبدو الأشهر الثلاثة الأولى الناجحة في هذه الوظيفة؟",
          "ما أصعب جزء في العمل على الموظف الجديد؟",
          "كيف يتوزع العمل في الفريق، ومع من سأعمل يومياً؟",
          "ما الخطوات التالية، ومتى أتوقع الرد؟",
        ]
      ),
      p(
        "Leave leave, bonuses and remote days until they raise the offer, unless one of them decides whether you can take the job at all.",
        "أجّل السؤال عن الإجازات والمكافآت والعمل عن بعد حتى يُطرح العرض، إلا إذا كان أحدها يحدد هل يمكنك قبول الوظيفة أصلاً."
      )
    ),
    section(
      "after-interview",
      "After the interview: follow-up and your rights",
      "بعد المقابلة: المتابعة وحقوقك",
      p(
        "Within a day, write down the questions you were asked and send a short thank-you message. Example: Thank you for your time today. I enjoyed hearing how the team plans the Ramadan season, and I remain interested in the role. I am happy to send the sample report we discussed.",
        "خلال يوم واحد دوّن الأسئلة التي طُرحت عليك وأرسل رسالة شكر قصيرة. مثال: «شكراً على وقتكم اليوم. استفدت من حديثكم عن تخطيط الفريق لموسم رمضان، وما زلت مهتماً بالوظيفة، ويسعدني إرسال نموذج التقرير الذي تحدثنا عنه»."
      ),
      note(
        "The ministry's rules for private employers also say that applicants must be told the result within 30 days of the interview, and that questions about personal freedoms or confidential information of your former employers are not allowed. If you are asked for a former employer's data, you can say: I cannot share that, but I can describe my own work. Rules are updated, so check the ministry's site.",
        "تنص ضوابط الوزارة للقطاع الخاص أيضاً على إبلاغ المتقدم بالنتيجة خلال 30 يوماً من تاريخ المقابلة، وعلى عدم طرح أسئلة تمس الحريات الشخصية أو المعلومات السرية لجهات عملك السابقة. فإن سُئلت عن بيانات جهة سابقة فيمكنك القول: «لا أستطيع مشاركة ذلك، لكن يمكنني وصف عملي أنا». والضوابط قابلة للتحديث، فراجع موقع الوزارة."
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Ask about format, length and language when you confirm.",
      "Link every main requirement to one true story.",
      "Spend more than half of each STAR answer on what you did.",
      "Rehearse aloud. Reading notes silently is not practice.",
      "Send a short thank-you and note the date you expect a reply.",
    ],
    ar: [
      "اسأل عن نوع المقابلة ومدتها ولغتها عند تأكيد الموعد.",
      "اربط كل متطلب رئيسي بقصة حقيقية واحدة.",
      "خصص أكثر من نصف إجابة STAR لما فعلته أنت.",
      "تدرّب بصوت مسموع، فالقراءة الصامتة ليست تدريباً.",
      "أرسل شكراً قصيراً وسجّل التاريخ المتوقع للرد.",
    ],
  },
  faqs: [
    faq(
      t("What should I wear to an interview in Saudi Arabia?", "ماذا أرتدي في المقابلة الوظيفية في السعودية؟"),
      t(
        "Clean, pressed and slightly more formal than the workplace. For Saudi men a thobe with ghutra or shemagh suits most employers, and a suit is equally accepted in many private companies. For women, a formal abaya or modest business dress. If you are unsure, ask the person who invited you about the dress code.",
        "ملابس نظيفة ومكوية وأكثر رسمية قليلاً من المعتاد في مكان العمل. الثوب مع الغترة أو الشماغ يناسب معظم الجهات، والبدلة مقبولة أيضاً في كثير من الشركات الخاصة. وللنساء عباءة رسمية أو لباس عملي محتشم. وإن ترددت فاسأل من دعاك عن اللباس المتوقع."
      )
    ),
    faq(
      t("What do I do if I do not know the answer?", "ماذا أفعل إذا لم أعرف الإجابة؟"),
      t(
        "Say so, then show how you would find out. Example: I have not used that system. I learned a similar one in two weeks during training by building a small test file, and I would start the same way here.",
        "قل ذلك بوضوح ثم بيّن كيف ستصل إلى الإجابة. مثال: «لم أستخدم هذا النظام، لكنني تعلمت نظاماً مشابهاً خلال أسبوعين في التدريب بإنشاء ملف تجريبي صغير، وسأبدأ بالطريقة نفسها هنا»."
      )
    ),
    faq(
      t("How long does a job interview usually last?", "كم تستغرق المقابلة الوظيفية عادة؟"),
      t(
        "It varies by employer and level. A first call may take 15 minutes and a full interview often 30 to 60. The invitation should state the expected length, and you can ask if it does not.",
        "تختلف حسب الجهة والمستوى. قد تستغرق المكالمة الأولى 15 دقيقة، والمقابلة الكاملة غالباً من 30 إلى 60 دقيقة. وينبغي أن توضح الدعوة المدة المتوقعة، ويمكنك السؤال إن لم تذكرها."
      )
    ),
    faq(
      t("Can I bring notes into the interview?", "هل يمكنني إحضار ملاحظات إلى المقابلة؟"),
      t(
        "Yes. One page with your questions, key figures and the names of the panel is normal. Glance at it, do not read from it.",
        "نعم. ورقة واحدة فيها أسئلتك وأهم أرقامك وأسماء اللجنة أمر طبيعي. انظر إليها سريعاً ولا تقرأ منها."
      )
    ),
  ],
  sources: [
    source("https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/regulation-and-procedures/%D8%B6%D9%88%D8%A7%D8%A8%D8%B7-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86-%D8%B9%D9%86-%D8%A7%D9%84%D8%B4%D9%88%D8%A7%D8%BA%D8%B1-%D8%A7%D9%84%D9%88%D8%B8%D9%8A%D9%81%D9%8A%D8%A9-%D9%88%D8%A5%D8%AC%D8%B1%D8%A7%D8%A1-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A7%D8%AA", "HRSD: rules for job adverts and interviews (2025)", "وزارة الموارد البشرية: ضوابط الإعلان عن الشواغر وإجراء المقابلات (2025)"),
    source("https://www.hrsd.gov.sa/media-center/media/%D8%B9%D8%AF%D9%85-%D8%A5%D8%B4%D8%B9%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%AA%D9%82%D8%AF%D9%85%D9%8A%D9%86-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%B4%D9%88%D8%A7%D8%BA%D8%B1-%D8%A8%D9%86%D8%AA%D9%8A%D8%AC%D8%A9-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A9-%D8%A7%D9%84%D9%88%D8%B8%D9%8A%D9%81%D9%8A%D8%A9-%D9%87%D9%8A-%D9%85%D8%AE%D8%A7%D9%84%D9%81%D8%A9-%D9%84%D9%84%D8%A3%D9%86%D8%B8%D9%85%D8%A9-%D9%88%D8%A7%D9%84%D9%84%D9%88%D8%A7%D8%A6%D8%AD", "HRSD: applicants must be told the interview result (2026)", "وزارة الموارد البشرية: إشعار المتقدمين بنتيجة المقابلة (2026)"),
    source("https://ajel.sa/local/79h4vg7r18", "Ajel: details of the interview rules", "صحيفة عاجل: تفاصيل ضوابط المقابلات"),
    source("https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method", "UK National Careers Service: the STAR method", "خدمة المهن الوطنية البريطانية: طريقة STAR"),
  ],
  tags: {
    en: ["job interview", "interview preparation", "STAR method", "video interview", "interview rights"],
    ar: ["المقابلة الوظيفية", "الاستعداد للمقابلة", "طريقة STAR", "المقابلة عن بعد", "المقابلة الشخصية"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-interview-preparation", "solution-career-consultation"],
  relatedResourceIds: ["resource-interview-questions", "resource-apply-jobs-saudi", "resource-resume-guide"],
  featured: true,
  displayOrder: 2,
  seo: {
    title: t("How to Prepare for a Job Interview | Wali Gran", "كيفية الاستعداد للمقابلة الوظيفية | واليجران"),
    description: t(
      "Prepare for a job interview in three days: research that helps, STAR stories with an example, video and panel tips, questions to ask, and your rights.",
      "استعد للمقابلة الوظيفية خلال ثلاثة أيام: ما تبحث عنه، وطريقة STAR مع مثال كامل، ونصائح المقابلة عن بعد، وأسئلة تطرحها في النهاية، وحقوقك النظامية."
    ),
    keywords: {
      en: ["how to prepare for a job interview", "STAR method example", "interview tips Saudi Arabia"],
      ar: ["الاستعداد للمقابلة الوظيفية", "المقابلة الشخصية للوظيفة", "طريقة STAR", "نصائح للمقابلة الشخصية"],
    },
  },
  publishedAt: "2026-08-01T00:00:00.000Z",
  updatedAt: "2026-12-15",
  reviewedAt: "2026-08-01T00:00:00.000Z",
});
