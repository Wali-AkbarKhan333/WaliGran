import type { CareerTool } from "@/types/career-tool";

export const skillsGap: CareerTool = {
  id: "tool-skills-gap",
  slug: "skills-gap",
  status: "published",
  name: { en: "Skills gap check", ar: "تحليل فجوة المهارات" },
  shortName: { en: "Skills gap check", ar: "فجوة المهارات" },
  summary: {
    en: "Rate your proof for the skills one job needs and get your gaps in order, with a plan.",
    ar: "قيّم ما تستطيع إثباته من مهارات وظيفة محددة، واحصل على ما ينقصك مرتباً مع خطة.",
  },
  description: {
    en: "A free skills gap analysis for six job roles with a staged learning plan.",
    ar: "تحليل مجاني لفجوة المهارات في ست وظائف مع خطة تعلم على مراحل.",
  },
  category: "skills-development",
  categoryLabel: { en: "Skills", ar: "المهارات" },
  interaction: "assessment",
  interactionLabel: { en: "Self-assessment", ar: "تقييم ذاتي" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Orders missing skills by importance", "Builds a staged learning plan"],
    ar: ["يرتب المهارات الناقصة حسب أهميتها", "يبني خطة تعلم على مراحل"],
  },
  suitableFor: {
    en: ["Students and graduates with a target job", "Employees moving to a new role"],
    ar: ["الطلاب والخريجون الذين حددوا وظيفة", "الموظفون المنتقلون إلى دور جديد"],
  },
  privacyNotes: {
    en: [
      "The job, your ratings, your hours and your timeline are sent to our server. They are not saved to a database.",
      "You type nothing personal. The only number you enter is your weekly hours.",
      "The plan is not stored, so save or print the page if you want to follow it later.",
    ],
    ar: [
      "تُرسل الوظيفة وتقييماتك وساعاتك والمدة إلى خادمنا، ولا تُحفظ في قاعدة بيانات.",
      "لا تكتب أي معلومة شخصية. الرقم الوحيد الذي تدخله هو ساعاتك الأسبوعية.",
      "لا تُحفظ الخطة، لذلك احفظ الصفحة أو اطبعها إن أردت اتباعها لاحقاً.",
    ],
  },
  limitations: {
    en: [
      "Your real ability. You rate yourself, and it is easy to rate too high or too low.",
      "Any job outside the six in the list.",
      "Specific tools. It asks about \"databases\", while an ad may ask for one product by name.",
      "Whether your hours are enough. The plan divides your time, but it does not predict how fast you learn.",
    ],
    ar: [
      "قدرتك الفعلية. فأنت من يقيّم نفسه، ومن السهل المبالغة في التقييم أو التقليل منه.",
      "أي وظيفة خارج القائمة.",
      "الأدوات المحددة. تسأل عن \"قواعد البيانات\" بينما قد يطلب الإعلان منتجاً بالاسم.",
      "كفاية ساعاتك. فالخطة تقسم وقتك لكنها لا تتوقع سرعة تعلمك.",
    ],
  },
  guide: [
    {
      id: "rate-honestly",
      heading: {
        en: "How to rate your skills honestly",
        ar: "كيف تقيّم مهاراتك بصدق؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Ask what you could show someone tomorrow, not how confident you feel. This is how the five levels look for one skill, databases and SQL.",
            ar: "اسأل نفسك: ماذا أستطيع أن أُري شخصاً غداً؟ لا: كم أنا واثق؟ وهكذا تبدو المستويات الخمسة في مهارة واحدة هي قواعد البيانات وSQL.",
          },
        },
        {
          type: "table",
          caption: {
            en: "The five levels of proof, using SQL as an example",
            ar: "مستويات الدليل الخمسة مع SQL مثالاً",
          },
          head: {
            en: ["Level", "Points", "What you could show"],
            ar: ["المستوى", "النقاط", "ما تستطيع عرضه"],
          },
          rows: [
            { en: ["Not yet", "0", "Nothing"], ar: ["ليس بعد", "0", "لا شيء"] },
            {
              en: ["Know the basics", "1", "You can explain what a table is and read a simple query"],
              ar: ["أعرف الأساسيات", "1", "تشرح معنى الجدول وتقرأ استعلاماً بسيطاً"],
            },
            {
              en: ["Studied it", "2", "Course assignments with joins and grouping"],
              ar: ["درستها في مقرر", "2", "واجبات فيها ربط جداول وتجميع"],
            },
            {
              en: ["Used in a project", "3", "A project whose database you designed and can walk through"],
              ar: ["استخدمتها في مشروع", "3", "مشروع صممت قاعدة بياناته وتستطيع شرحه"],
            },
            {
              en: ["Used at work", "4", "Queries someone else relied on"],
              ar: ["استخدمتها في عمل", "4", "استعلامات اعتمد عليها غيرك"],
            },
          ],
        },
      ],
    },
    {
      id: "how-calculated",
      heading: { en: "How your gaps are put in order", ar: "كيف تُرتب الفجوات؟" },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Each job has six or seven skills, weighted from 2 to 5. A gap is the weight multiplied by the points you are missing. For example, someone who wants to be a data analyst and has no statistics (weight 4) has a gap of 16. If they know only the basics of data analysis (weight 5), that gap is 15. Statistics comes first, but only just.",
            ar: "لكل وظيفة ست أو سبع مهارات بأوزان من 2 إلى 5. والفجوة هي الوزن مضروباً في النقاط الناقصة. فمثلاً، من يريد العمل محلل بيانات ولا يعرف الإحصاء (وزنه 4) لديه فجوة 16. وإن كان يعرف أساسيات تحليل البيانات فقط (وزنه 5) فالفجوة 15. يأتي الإحصاء أولاً لكن بفارق بسيط.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "The percentage is the points you have out of the points possible. It is not your chance of being hired. Someone with 40% and one strong project may be a better candidate than someone with 60% and only courses.",
            ar: "النسبة هي النقاط التي لديك من أصل النقاط الممكنة، وليست احتمال توظيفك. وقد يكون من حصل على 40% ولديه مشروع قوي مرشحاً أفضل ممن حصل على 60% وكل ما لديه دورات.",
          },
        },
      ],
    },
    {
      id: "close-the-gap",
      heading: { en: "Close two gaps with one project", ar: "عالج فجوتين بمشروع واحد" },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "A separate course for every gap is slow and can leave you with certificates and nothing to show. Choose a project that needs two of your gaps together.",
            ar: "دورة منفصلة لكل فجوة طريق بطيء قد ينتهي بشهادات دون شيء تعرضه. اختر مشروعاً يحتاج إلى اثنتين من فجواتك معاً.",
          },
        },
        {
          type: "table",
          caption: { en: "Small project ideas for each job", ar: "أفكار مشاريع صغيرة لكل وظيفة" },
          head: {
            en: ["Job", "Project idea", "Skills it proves"],
            ar: ["الوظيفة", "فكرة المشروع", "المهارات التي يثبتها"],
          },
          rows: [
            {
              en: ["Software engineer", "A booking page that saves to a database", "Web development, databases"],
              ar: ["مهندس برمجيات", "صفحة حجز تحفظ في قاعدة بيانات", "تطوير الويب، قواعد البيانات"],
            },
            {
              en: ["Data analyst", "A dashboard from a public dataset with three findings", "Statistics, dashboards"],
              ar: ["محلل بيانات", "لوحة متابعة من بيانات عامة مع ثلاث نتائج", "الإحصاء، لوحات المتابعة"],
            },
            {
              en: ["Cybersecurity specialist", "A risk review of your own home network", "Networks, risk management"],
              ar: ["أخصائي أمن سيبراني", "مراجعة مخاطر شبكة منزلك", "الشبكات، إدارة المخاطر"],
            },
            {
              en: ["Project coordinator", "The plan and follow-up notes for a club event", "Planning, communication"],
              ar: ["منسق مشاريع", "خطة فعالية نادٍ ومحاضر متابعتها", "التخطيط، التواصل"],
            },
            {
              en: ["Business analyst", "Requirements for fixing one slow process you know", "Requirements, processes"],
              ar: ["محلل أعمال", "متطلبات لإصلاح إجراء بطيء تعرفه", "المتطلبات، الإجراءات"],
            },
            {
              en: ["Digital marketing specialist", "Four weeks of posts for a small page, with the numbers", "Content, data analysis"],
              ar: ["أخصائي تسويق رقمي", "منشورات أربعة أسابيع لصفحة صغيرة مع أرقامها", "المحتوى، تحليل البيانات"],
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "My job is not in the list. Can I still use it?",
        ar: "وظيفتي ليست في القائمة، هل أستفيد من الأداة؟",
      },
      answer: {
        en: "Use the method by hand. Collect ten ads for your job, list the skills that appear in at least five, and rate yourself from 0 to 4 on each. Start with the one that appears most and scores least.",
        ar: "طبّق الطريقة يدوياً: اجمع عشرة إعلانات لوظيفتك، واكتب المهارات التي تظهر في خمسة منها على الأقل، وقيّم نفسك في كل واحدة من 0 إلى 4. ابدأ بالأكثر ظهوراً والأقل درجة.",
      },
    },
    {
      question: { en: "Do certificates count?", ar: "هل تُحتسب الشهادات؟" },
      answer: {
        en: "A course counts as \"studied it\", which is 2 of 4 points. If you used the skill in a project afterwards, choose the project level. Some jobs do require a named certificate, so check the ads.",
        ar: "الدورة تعني \"درستها\"، أي نقطتين من 4. وإذا استخدمت المهارة بعدها في مشروع فاختر مستوى المشروع. وتشترط بعض الوظائف شهادة محددة، لذلك راجع الإعلانات.",
      },
    },
    {
      question: {
        en: "Should I wait until I close every gap before applying?",
        ar: "هل أنتظر حتى أسد كل الفجوات قبل التقديم؟",
      },
      answer: {
        en: "No. Apply once you can prove the two or three skills that repeat in most ads, and keep learning while you apply.",
        ar: "لا. ابدأ التقديم عندما تستطيع إثبات المهارتين أو الثلاث الأكثر تكراراً في الإعلانات، وواصل التعلم أثناء ذلك.",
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
  solutionIds: ["solution-career-roadmap"],
  resourceIds: [],
  relatedToolIds: ["tool-career-match", "tool-interview-coach"],
  featured: false,
  displayOrder: 7,
  seo: {
    title: {
      en: "Free Skills Gap Analysis for Six Jobs | Wali Gran",
      ar: "تحليل فجوة المهارات مجاناً لست وظائف | واليجران",
    },
    description: {
      en: "Choose a job and rate your proof for each skill. Get a free skills gap analysis, your gaps in order, project ideas and a step-by-step plan.",
      ar: "اختر وظيفة وقيّم ما تستطيع إثباته في كل مهارة، واحصل مجاناً على ما ينقصك مرتباً حسب الأهمية، مع أفكار مشاريع وخطة موزعة على الأسابيع.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
