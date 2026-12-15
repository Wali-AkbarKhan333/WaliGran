import type { CareerTool } from "@/types/career-tool";

export const careerAdvisor: CareerTool = {
  id: "tool-career-advisor",
  slug: "career-advisor",
  status: "published",
  name: { en: "Career direction quiz", ar: "استبيان الاتجاه المهني" },
  shortName: { en: "Career direction quiz", ar: "الاتجاه المهني" },
  summary: {
    en: "Start from your degree, strengths and priorities and get three directions to explore.",
    ar: "ابدأ من تخصصك ونقاط قوتك وأولوياتك، واحصل على ثلاثة اتجاهات تستكشفها.",
  },
  description: {
    en: "A free quiz that weighs enjoyment, ability, priorities and background across six career directions.",
    ar: "استبيان مجاني يوازن بين ما تستمتع به وما تجيده وأولوياتك وخلفيتك في ستة اتجاهات مهنية.",
  },
  category: "career-discovery",
  categoryLabel: { en: "Career choice", ar: "اختيار المجال" },
  interaction: "questionnaire",
  interactionLabel: { en: "Quiz", ar: "استبيان" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Suggests career directions after a degree", "Shows what to develop first"],
    ar: ["يقترح اتجاهات مهنية بعد التخرج", "يوضح ما تطوره أولاً"],
  },
  suitableFor: {
    en: ["Final-year students", "Recent graduates unsure where to apply"],
    ar: ["طلاب السنة الأخيرة", "الخريجون الجدد الذين لا يعرفون أين يتقدمون"],
  },
  privacyNotes: {
    en: [
      "Your answers go to our server, which works out the directions and sends them back. They are not saved to a database.",
      "You are not asked for a name, a university or an email address.",
      "Booking a consultation does not send us this result. Copy the three directions into your message if you want to discuss them.",
    ],
    ar: [
      "تُرسل إجاباتك إلى خادمنا ليحسب الاتجاهات ويعيدها إليك، ولا تُحفظ في قاعدة بيانات.",
      "لا نطلب منك اسماً أو جامعة أو بريداً إلكترونياً.",
      "حجز استشارة لا يرسل إلينا هذه النتيجة. انسخ الاتجاهات الثلاثة في رسالتك إن أردت مناقشتها.",
    ],
  },
  limitations: {
    en: [
      "Your degree as a whole. It only looks for certain words, such as \"software\", \"finance\" or \"marketing\".",
      "Licensed professions, such as medicine, nursing, law and engineering practice.",
      "Family, city and money, which can matter as much as interest.",
      "How hard a direction is to enter today.",
    ],
    ar: [
      "تخصصك بكامله. فهو يبحث عن كلمات معينة فقط، مثل \"برمجيات\" أو \"تمويل\" أو \"تسويق\".",
      "المهن التي تتطلب ترخيصاً، مثل الطب والتمريض والمحاماة وممارسة الهندسة.",
      "الأسرة والمدينة والمال، وقد لا تقل أهمية عن الميول.",
      "صعوبة الدخول إلى كل اتجاه اليوم.",
    ],
  },
  guide: [
    {
      id: "degree-is-a-start",
      heading: {
        en: "Your degree is a starting point, not a job title",
        ar: "تخصصك نقطة بداية لا مسمى وظيفي",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Many degrees lead to several kinds of work. A useful way to choose is to take what your degree already gives you and combine it with one skill that employers can see. These are examples of that move, not a complete list.",
            ar: "يقود كثير من التخصصات إلى أنواع مختلفة من العمل. ومن الطرق المفيدة للاختيار أن تأخذ ما يمنحك إياه تخصصك وتضيف إليه مهارة واحدة يراها صاحب العمل. وهذه أمثلة على ذلك وليست قائمة كاملة.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Examples of moving from a degree to a direction",
            ar: "أمثلة على الانتقال من التخصص إلى اتجاه مهني",
          },
          head: {
            en: ["If you studied", "You may already have", "Add", "Directions to look at"],
            ar: ["إذا درست", "فقد تملك", "أضف", "اتجاهات تستحق النظر"],
          },
          rows: [
            {
              en: ["Business or accounting", "Reports, how companies work", "Excel dashboards, SQL", "Business, data"],
              ar: ["إدارة الأعمال أو المحاسبة", "التقارير وفهم عمل الشركات", "لوحات Excel وSQL", "الأعمال، البيانات"],
            },
            {
              en: ["Computer science or IT", "Programming, systems", "One finished project online", "Software, cybersecurity"],
              ar: ["علوم الحاسب أو تقنية المعلومات", "البرمجة والأنظمة", "مشروعاً مكتملاً منشوراً", "البرمجيات، الأمن السيبراني"],
            },
            {
              en: ["Languages or media", "Writing, audience", "Content measurement", "Marketing and communication"],
              ar: ["اللغات أو الإعلام", "الكتابة وفهم الجمهور", "قياس أداء المحتوى", "التسويق والاتصال"],
            },
            {
              en: ["Industrial engineering or management", "Processes, scheduling", "A project you ran yourself", "Projects, data"],
              ar: ["الهندسة الصناعية أو الإدارة", "العمليات والجدولة", "مشروعاً أدرته بنفسك", "المشاريع، البيانات"],
            },
          ],
        },
      ],
    },
    {
      id: "how-ranked",
      heading: {
        en: "How the quiz ranks your directions",
        ar: "كيف يرتب الاستبيان اتجاهاتك؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Enjoying a kind of work counts slightly more than being good at it: up to 4 points against 3.",
              "Doing both is the strongest signal.",
              "Priorities add 1 to 3 points to the directions they suit.",
              "Words in your degree, skills and goal add 2 points when they match a direction.",
              "Your experience does not change the ranking. It only changes the advice on what to develop.",
            ],
            ar: [
              "الاستمتاع بالعمل يزن أكثر قليلاً من إجادته: حتى 4 نقاط مقابل 3.",
              "الجمع بينهما أقوى إشارة.",
              "تضيف الأولويات من نقطة إلى 3 نقاط إلى الاتجاهات التي تناسبها.",
              "تضيف كلمات تخصصك ومهاراتك وهدفك نقطتين لكل كلمة مرتبطة باتجاه.",
              "لا تغير الخبرة الترتيب، بل تغير فقط النصائح حول ما تطوره.",
            ],
          },
        },
        {
          type: "note",
          text: {
            en: "Be strict with \"I am good at it\". Tick it only if you can name one thing you finished using that skill.",
            ar: "كن دقيقاً مع خيار \"أجيده\". لا تختره إلا إذا استطعت ذكر شيء واحد أنجزته بهذه المهارة.",
          },
        },
      ],
    },
    {
      id: "four-week-trial",
      heading: {
        en: "Try a direction in four weeks before you commit",
        ar: "جرّب الاتجاه أربعة أسابيع قبل أن تلتزم به",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Week 1: read ten job ads for the first direction and write down the five requirements that repeat.",
              "Week 2: learn the beginnings of one of them from a free course or your library.",
              "Week 3: make something small with it. A one-page report, a simple web page or a plan for a real event all count.",
              "Week 4: show it to someone who does that work and ask what they would improve.",
            ],
            ar: [
              "الأسبوع 1: اقرأ عشرة إعلانات في الاتجاه الأول، واكتب أكثر خمسة متطلبات تكراراً.",
              "الأسبوع 2: تعلم بدايات أحدها من دورة مجانية أو من مكتبتك.",
              "الأسبوع 3: أنجز به شيئاً صغيراً: تقريراً من صفحة، أو صفحة ويب بسيطة، أو خطة لفعالية حقيقية.",
              "الأسبوع 4: اعرضه على شخص يعمل في المجال واسأله عما يحسّنه.",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "If you would happily start week 5, keep going. If you avoided it every evening, repeat the month with your second direction. Either way you now have something to put on your CV.",
            ar: "إذا كنت متحمساً للأسبوع الخامس فواصل. وإن كنت تتهرب منه كل مساء فكرر الشهر مع اتجاهك الثاني. وفي الحالتين صار لديك ما تضيفه إلى سيرتك.",
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I work outside my degree?",
        ar: "هل أستطيع العمل خارج تخصصي؟",
      },
      answer: {
        en: "It can be possible if the profession does not require a licence and you can show proof of the new skill. Read the ad first. Some employers name the degrees they accept, and then the degree decides.",
        ar: "قد يكون ذلك ممكناً إذا كانت المهنة لا تتطلب ترخيصاً وكان لديك دليل على المهارة الجديدة. اقرأ الإعلان أولاً، فبعض الجهات تحدد التخصصات المقبولة وعندها يحسم التخصص الأمر.",
      },
    },
    {
      question: {
        en: "I enjoy one thing and am good at another. Which do I follow?",
        ar: "أستمتع بشيء وأجيد شيئاً آخر، فأيهما أتبع؟",
      },
      answer: {
        en: "For a first job, start from what you can prove, because that is what an employer can check. Use small projects to build the one you enjoy until you can prove that too.",
        ar: "في الوظيفة الأولى ابدأ بما تستطيع إثباته، فهو ما يمكن لصاحب العمل التحقق منه. وابنِ ما تستمتع به بمشاريع صغيرة حتى تستطيع إثباته أيضاً.",
      },
    },
    {
      question: {
        en: "Should I choose the direction with the highest income?",
        ar: "هل أختار الاتجاه الأعلى دخلاً؟",
      },
      answer: {
        en: "Income is a fair priority, but it depends on the employer, the city and your level as well as the field. Use it to choose between two directions you already like.",
        ar: "الدخل أولوية مشروعة، لكنه يعتمد على الجهة والمدينة والمستوى إضافة إلى المجال. استخدمه للمفاضلة بين اتجاهين يعجبانك أصلاً.",
      },
    },
  ],
  estimatedMinutes: 4,
  requiresAccount: false,
  acceptsFileUpload: false,
  careerPathIds: [
    "career-software-engineer",
    "career-data-analyst",
    "career-cybersecurity-specialist",
  ],
  industryIds: ["industry-technology", "industry-energy", "industry-finance"],
  solutionIds: [
    "solution-career-consultation",
    "solution-course-selection-career-alignment",
  ],
  resourceIds: [],
  relatedToolIds: ["tool-career-match", "tool-skills-gap"],
  featured: true,
  displayOrder: 1,
  seo: {
    title: {
      en: "What Career Should I Choose? Free Quiz | Wali Gran",
      ar: "ما الوظيفة المناسبة لتخصصي؟ استبيان مجاني | واليجران",
    },
    description: {
      en: "A free quiz for students and graduates: use your degree, strengths and priorities to find three career directions, then try one in four weeks.",
      ar: "استبيان مجاني للطلاب والخريجين: انطلق من تخصصك ونقاط قوتك وأولوياتك لتعرف ثلاثة اتجاهات مهنية تستكشفها، ثم جرّب أحدها خلال أربعة أسابيع.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
