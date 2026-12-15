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

export const graduateInterviewQuestions = article({
  id: "resource-interview-questions",
  slug: "fresh-graduate-interview-questions",
  title: t("Interview Questions for Fresh Graduates, With Answers", "أسئلة المقابلة الوظيفية لحديثي التخرج مع إجاباتها"),
  summary: t(
    "Twelve questions new graduates are often asked, what the interviewer is checking with each one, and model answers you can rebuild with your own facts.",
    "اثنا عشر سؤالاً يتكرر طرحها على الخريجين الجدد، وما الذي يقيسه المقابل بكل سؤال، ونماذج إجابات تعيد بناءها بمعلوماتك."
  ),
  introduction: t(
    "Expect three groups of questions: about you (introduce yourself, why this field), about the job (why us, what do you know about the role), and about how you behave (a problem, a conflict, a mistake). Interviewers know you have no job history. They are checking whether you are clear, honest and able to learn. Answer in under two minutes, with one real example each time.",
    "توقّع ثلاث مجموعات من الأسئلة: عنك (عرّف بنفسك، لماذا هذا التخصص)، وعن الوظيفة (لماذا شركتنا، ماذا تعرف عن العمل)، وعن سلوكك (مشكلة، خلاف، خطأ). يعرف المقابل أنك بلا خبرة وظيفية، وما يقيسه هو الوضوح والصدق والقدرة على التعلم. أجب في أقل من دقيقتين وبمثال حقيقي واحد في كل مرة."
  ),
  category: "interviews",
  format: "guide",
  guide: [
    section(
      "introduce-yourself",
      "Introduce yourself",
      "عرّف بنفسك",
      p(
        "What they check: can you choose what matters? They already have your name and GPA on paper. Use present, past, future: what you are now, one thing you did, why this job.",
        "ما يقيسه السؤال: هل تستطيع اختيار المهم؟ اسمك ومعدلك موجودان أمامهم على الورق. استخدم ترتيب الحاضر ثم الماضي ثم المستقبل: ماذا أنت الآن، وشيء واحد أنجزته، ولماذا هذه الوظيفة. مثال:"
      ),
      compare(
        t(
          "My name is Khalid, I am 23, I live in Riyadh with my family, I like football and reading, and I am looking for a job.",
          "اسمي خالد، عمري 23 سنة، أسكن في الرياض مع أسرتي، أحب كرة القدم والقراءة، وأبحث عن وظيفة."
        ),
        t(
          "I graduated in finance this year. In my cooperative training I reconciled supplier accounts for a contractor, and I found that I enjoy tracing a difference until it closes. This role is mostly reconciliation, which is why I applied.",
          "تخرجت هذا العام في تخصص المالية. خلال التدريب التعاوني طابقت حسابات الموردين لدى شركة مقاولات، واكتشفت أنني أستمتع بتتبع الفرق حتى يُقفل. ومعظم العمل في هذه الوظيفة مطابقة حسابات، ولهذا تقدمت إليها."
        )
      )
    ),
    section(
      "why-you",
      "Why should we hire you without experience?",
      "لماذا نوظفك وأنت بلا خبرة؟",
      p(
        "What they check: confidence without exaggeration. Do not apologise and do not claim to be the best. Accept the fact, then give two pieces of evidence that match the advert.",
        "ما يقيسه السؤال: الثقة دون مبالغة. لا تعتذر ولا تدّعِ أنك الأفضل. أقرّ بالواقع ثم قدّم دليلين يطابقان الإعلان."
      ),
      p(
        "Model answer: You are right that this would be my first full-time job. You asked for someone who can handle many customer requests and write clearly in two languages. For a year I answered enquiries for a student club of 400 members, in Arabic and English, and I kept a sheet of every request until it was closed. I will need to learn your system, and I have shown I can keep requests from getting lost.",
        "نموذج إجابة: «صحيح أنها ستكون وظيفتي الأولى بدوام كامل. طلبتم شخصاً يتعامل مع طلبات كثيرة ويكتب بوضوح بلغتين. أجبت طوال عام عن استفسارات نادٍ طلابي يضم 400 عضو بالعربية والإنجليزية، وكنت أسجل كل طلب في جدول حتى يُغلق. سأحتاج إلى تعلم نظامكم، لكنني أثبت أنني لا أدع الطلبات تضيع»."
      )
    ),
    section(
      "question-table",
      "Six more common questions and how to approach them",
      "ستة أسئلة أخرى شائعة وكيف تجيب عنها",
      table(
        t("Common graduate interview questions and answer approach", "أسئلة شائعة في مقابلات الخريجين وطريقة الإجابة"),
        [
          ["Question", "What they check", "Opening line you can adapt"],
          ["السؤال", "ما الذي يقيسه", "بداية إجابة تعدّلها"],
        ],
        [
          ["Why do you want to work here?", "Whether you researched them", "I use your app to pay my bills, and I noticed the new instalment feature."],
          ["لماذا تريد العمل لدينا؟", "هل بحثت عن الجهة؟", "أستخدم تطبيقكم لسداد فواتيري، ولاحظت ميزة التقسيط الجديدة."],
        ],
        [
          ["What do you know about this job?", "Whether you read the advert", "As I understand it, half the work is customer calls and half is updating orders. Is that right?"],
          ["ماذا تعرف عن هذه الوظيفة؟", "هل قرأت الإعلان؟", "فهمت أن نصف العمل مكالمات عملاء ونصفه تحديث طلبات. هل هذا صحيح؟"],
        ],
        [
          ["Why did you choose your major?", "Motivation, not family history", "I started for the maths and stayed for the second-year statistics course, because it answered real questions."],
          ["لماذا اخترت تخصصك؟", "الدافع لا القصة العائلية", "بدأت حباً في الرياضيات، وبقيت بسبب مقرر الإحصاء في السنة الثانية لأنه يجيب عن أسئلة واقعية."],
        ],
        [
          ["What is your weakness?", "Honesty and whether you act on it", "I used to give progress updates too late. Now I send one every Thursday, even when nothing has changed."],
          ["ما نقطة ضعفك؟", "الصدق وهل تعالجها", "كنت أتأخر في إبلاغ الآخرين بتقدم العمل، والآن أرسل تحديثاً كل خميس حتى لو لم يتغير شيء."],
        ],
        [
          ["Where do you see yourself in five years?", "Whether you will stay long enough to be useful", "First I want to be fully reliable in this role. After that I would like to train newcomers or specialise in claims."],
          ["أين ترى نفسك بعد خمس سنوات؟", "هل ستبقى مدة كافية؟", "أريد أولاً أن أتقن هذا العمل تماماً، ثم أن أدرّب الموظفين الجدد أو أتخصص في المطالبات."],
        ],
        [
          ["What have you done since graduating?", "Whether you stayed active", "I finished an Excel course, applied carefully to about 20 jobs, and helped my uncle organise his shop accounts."],
          ["ماذا فعلت منذ تخرجك؟", "هل بقيت نشطاً؟", "أنهيت دورة إكسل، وقدّمت بعناية على نحو 20 وظيفة، وساعدت عمي في ترتيب حسابات متجره."],
        ]
      ),
      p(
        "Every opening line above is an example. If it is not true for you, do not use it: the follow-up question will expose it.",
        "كل البدايات السابقة أمثلة. فإن لم تكن صادقة في حقك فلا تستخدمها، لأن السؤال التالي سيكشفها."
      )
    ),
    section(
      "behavioural",
      "Behavioural questions: conflict, mistake, pressure",
      "الأسئلة السلوكية: خلاف وخطأ وضغط",
      p(
        "These begin with tell me about a time. Use one event and four steps: situation, task, action, result. University examples are completely acceptable.",
        "تبدأ هذه الأسئلة غالباً بعبارة «حدثني عن موقف». استخدم حدثاً واحداً وأربع خطوات: الموقف، المهمة، الإجراء، النتيجة. والأمثلة الجامعية مقبولة تماماً."
      ),
      p(
        "Question: tell me about a mistake. Model answer: In a lab report I used last term's template and left an old value in one table. I noticed the night before submission. I told my partner, corrected it, and checked every table against the raw data together with him. We submitted two hours before the deadline. Since then I delete all values in a template before I start.",
        "السؤال: حدثني عن خطأ ارتكبته. نموذج إجابة: «استخدمت في تقرير معملي قالب الفصل السابق وتركت قيمة قديمة في أحد الجداول. لاحظت ذلك ليلة التسليم، فأخبرت زميلي وصححتها، وراجعنا معاً كل جدول مقابل البيانات الأصلية، وسلّمنا قبل الموعد بساعتين. ومنذ ذلك الوقت أحذف جميع القيم من القالب قبل أن أبدأ»."
      ),
      p(
        "Question: tell me about a disagreement in a team. Model answer: Two of us wanted different survey questions. I suggested that we try both versions on ten students. Hers was clearer on price and mine on delivery, so we merged them. I learned that a small test ends an argument faster than a long meeting.",
        "السؤال: حدثني عن خلاف داخل فريق. نموذج إجابة: «اختلفت مع زميلة على أسئلة الاستبيان، فاقترحت تجربة النسختين على عشرة طلاب. كانت أسئلتها أوضح في السعر وأسئلتي أوضح في التوصيل فدمجناهما. تعلمت أن تجربة صغيرة تنهي الخلاف أسرع من اجتماع طويل»."
      ),
      links(
        ["/resources/job-interview-preparation-guide", "The STAR method step by step", "طريقة STAR خطوة بخطوة"],
        ["/tools/interview-coach", "Practise answering aloud", "تدرّب على الإجابة"]
      )
    ),
    section(
      "salary",
      "What salary do you expect?",
      "كم الراتب الذي تتوقعه؟",
      p(
        "What they check: whether you know the market and whether you fit the budget. Prepare this answer more than any other, because a number said under pressure is hard to take back.",
        "ما يقيسه السؤال: هل تعرف السوق، وهل يناسب توقعك ميزانيتهم. حضّر هذه الإجابة أكثر من غيرها، فالرقم الذي تقوله تحت الضغط يصعب التراجع عنه."
      ),
      steps(
        [
          "Before the interview, collect the figures you can find for the same job, city and level: adverts that state pay, people who graduated a year or two before you, and published salary guides.",
          "Work out your own minimum after rent, transport and commitments.",
          "Ask what the offer includes: basic salary, housing, transport, medical insurance, commission. Two offers with the same total can have very different basics.",
          "Give a range whose lower end you would really accept, and say what it depends on.",
        ],
        [
          "قبل المقابلة اجمع ما تجده من أرقام للوظيفة نفسها والمدينة والمستوى: إعلانات تذكر الراتب، ومن تخرج قبلك بسنة أو سنتين، وأدلة الرواتب المنشورة.",
          "احسب حدك الأدنى بعد السكن والمواصلات والالتزامات.",
          "اسأل عما يشمله العرض: الأساسي والسكن والنقل والتأمين الطبي والعمولة. فقد يتساوى عرضان في الإجمالي ويختلفان كثيراً في الأساسي.",
          "قدّم نطاقاً تقبل فعلاً حده الأدنى، واذكر ما الذي يتوقف عليه.",
        ]
      ),
      p(
        "Model answer: From similar junior roles in Jeddah I understand the range is between X and Y including allowances. I am comfortable within that, depending on the basic salary and training. May I ask what range you have set for this position?",
        "نموذج إجابة: «من اطلاعي على وظائف مشابهة للمبتدئين في جدة يتراوح المجموع بين كذا وكذا شاملاً البدلات، وأنا مرتاح لهذا النطاق بحسب الراتب الأساسي وفرص التدريب. هل يمكن معرفة النطاق المحدد لهذه الوظيفة؟»"
      ),
      note(
        "We do not print salary figures here because they age quickly and differ by city, sector and package. Use current sources for your own job title.",
        "لا نذكر أرقام رواتب هنا لأنها تتغير بسرعة وتختلف بحسب المدينة والقطاع والبدلات. ارجع إلى مصادر حديثة لمسماك الوظيفي."
      )
    ),
    section(
      "any-questions",
      "Do you have any questions for us?",
      "هل لديك أسئلة لنا؟",
      p(
        "Never say no. One question about the work and one about the next step are enough. Good ones for a first job:",
        "لا تقل «لا». يكفي سؤال عن العمل وسؤال عن الخطوة التالية. ومن الأسئلة المناسبة للوظيفة الأولى:"
      ),
      list(
        [
          "Who will train me in the first month, and how?",
          "Which mistake do new graduates make most often in this role?",
          "How will you know after three months that hiring me was right?",
        ],
        [
          "من سيدربني في الشهر الأول وكيف؟",
          "ما أكثر خطأ يقع فيه الخريجون الجدد في هذه الوظيفة؟",
          "كيف ستعرفون بعد ثلاثة أشهر أن توظيفي كان قراراً صحيحاً؟",
        ]
      )
    ),
    section(
      "practice",
      "How to practise without memorising",
      "كيف تتدرب دون أن تحفظ؟",
      steps(
        [
          "Write each answer as three keywords, never as full sentences.",
          "Record yourself answering on your phone and listen once. Count how long you talk before the first fact.",
          "Practise with someone who will interrupt you with why and how.",
          "Repeat the two weakest answers the next day, not all twelve.",
        ],
        [
          "اكتب كل إجابة في ثلاث كلمات مفتاحية لا في جمل كاملة.",
          "سجّل إجاباتك بالجوال واستمع مرة واحدة، واحسب كم تتكلم قبل أن تذكر أول معلومة.",
          "تدرّب مع شخص يقاطعك بسؤال «لماذا» و«كيف».",
          "في اليوم التالي أعد أضعف إجابتين فقط لا الأسئلة كلها.",
        ]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Present, past, future: introduce yourself in about a minute.",
      "Admit the lack of experience, then give two matching proofs.",
      "University examples count if you say what you did yourself.",
      "Prepare a salary range and ask about basic pay and allowances.",
      "Practise with keywords so you never sound memorised.",
    ],
    ar: [
      "الحاضر ثم الماضي ثم المستقبل: عرّف بنفسك في نحو دقيقة.",
      "أقرّ بعدم وجود خبرة ثم قدّم دليلين يطابقان الإعلان.",
      "أمثلة الجامعة مقبولة إذا وضحت ما فعلته أنت.",
      "جهّز نطاقاً للراتب واسأل عن الأساسي والبدلات.",
      "تدرّب بالكلمات المفتاحية حتى لا تبدو حافظاً.",
    ],
  },
  faqs: [
    faq(
      t("Will the interview be in English?", "هل ستكون المقابلة بالإنجليزية؟"),
      t(
        "It depends on the employer and role. A common pattern is an Arabic conversation with one or two questions in English to check your level. Prepare your introduction and one project in both languages.",
        "يعتمد ذلك على الجهة والوظيفة. ومن الشائع أن تكون بالعربية مع سؤال أو سؤالين بالإنجليزية لقياس مستواك. جهّز تعريفك بنفسك وشرح مشروع واحد باللغتين."
      )
    ),
    faq(
      t("What if I get nervous and forget?", "ماذا لو توترت ونسيت؟"),
      t(
        "Pause, take a sip of water and say: let me think for a moment. A short silence feels long only to you. If you lose the thread, finish with the result and stop.",
        "توقف واشرب رشفة ماء وقل: «اسمح لي بلحظة للتفكير». الصمت القصير يبدو طويلاً لك وحدك. وإن فقدت تسلسل القصة فاذكر النتيجة وتوقف."
      )
    ),
    faq(
      t("Should I mention that I was rejected by other companies?", "هل أذكر أن شركات أخرى رفضتني؟"),
      t(
        "There is no need to raise it. If asked about other applications, say truthfully that you are applying to similar roles and explain why this one fits.",
        "لا داعي لذكره من نفسك. وإن سُئلت عن طلباتك الأخرى فقل بصدق إنك تقدّم على وظائف مشابهة ووضّح لماذا تناسبك هذه."
      )
    ),
    faq(
      t("How is this different from a Tamheer or coop interview?", "ما الفرق بينها وبين مقابلة تمهير أو التدريب التعاوني؟"),
      t(
        "Training interviews focus more on your study plan, available dates and willingness to learn. Salary is rarely negotiated. Prepare to explain what you want to have learned by the end.",
        "تركز مقابلات التدريب أكثر على خطتك الدراسية والتواريخ المتاحة ورغبتك في التعلم، ونادراً ما يُناقش فيها الراتب. جهّز إجابة عما تريد أن تتعلمه بنهاية التدريب."
      )
    ),
  ],
  sources: [
    source("https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method", "UK National Careers Service: the STAR method", "خدمة المهن الوطنية البريطانية: طريقة STAR"),
    source("https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions", "UK National Careers Service: common interview questions", "خدمة المهن الوطنية البريطانية: أسئلة المقابلات الشائعة"),
  ],
  tags: {
    en: ["fresh graduate interview", "interview questions and answers", "introduce yourself", "expected salary", "first job"],
    ar: ["أسئلة المقابلة الوظيفية", "أسئلة المقابلة الشخصية", "عرّف بنفسك", "الراتب المتوقع", "حديثو التخرج"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-interview-preparation", "solution-career-consultation"],
  relatedResourceIds: ["resource-interview-guide", "resource-fresh-graduate-cv", "resource-tamheer"],
  featured: false,
  displayOrder: 7,
  seo: {
    title: t("Fresh Graduate Interview Questions & Answers | Wali Gran", "أسئلة المقابلة الوظيفية لحديثي التخرج وإجاباتها | واليجران"),
    description: t(
      "Common interview questions for fresh graduates with model answers: introduce yourself, why hire you, weaknesses, mistakes, and what salary you expect.",
      "أسئلة المقابلة الوظيفية الشائعة لحديثي التخرج مع نماذج إجابات: عرّف بنفسك، لماذا نوظفك بلا خبرة، نقاط الضعف، حدثني عن خطأ، وكم الراتب المتوقع."
    ),
    keywords: {
      en: ["fresh graduate interview questions", "interview questions and answers", "introduce yourself interview"],
      ar: ["أسئلة المقابلة الوظيفية", "أسئلة المقابلة الشخصية وأجوبتها", "عرف بنفسك في المقابلة", "الراتب المتوقع في المقابلة"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
