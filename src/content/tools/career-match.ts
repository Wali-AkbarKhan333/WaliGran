import type { CareerTool } from "@/types/career-tool";

export const careerMatch: CareerTool = {
  id: "tool-career-match",
  slug: "career-match",
  status: "published",
  name: { en: "Career test", ar: "اختبار الميول المهنية" },
  shortName: { en: "Career test", ar: "اختبار الميول" },
  summary: {
    en: "Compare your interests, skills and preferred workplace with six fields and see why the top three came up.",
    ar: "قارن اهتماماتك ومهاراتك وبيئة العمل التي تفضلها بستة مجالات، واعرف سبب ظهور أقرب ثلاثة.",
  },
  description: {
    en: "A short free career test for six technology and business fields, with a visible scoring method.",
    ar: "اختبار ميول قصير ومجاني لستة مجالات في التقنية والأعمال، بطريقة حساب معلنة.",
  },
  category: "career-discovery",
  categoryLabel: { en: "Career choice", ar: "اختيار المجال" },
  interaction: "assessment",
  interactionLabel: { en: "Short test", ar: "اختبار قصير" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Ranks six career fields", "Explains each match"],
    ar: ["يرتب ستة مجالات مهنية", "يوضح سبب كل ترشيح"],
  },
  suitableFor: {
    en: ["Students choosing a major or a first field", "Anyone thinking of changing field"],
    ar: ["الطلاب عند اختيار التخصص أو المجال الأول", "كل من يفكر في تغيير مجاله"],
  },
  privacyNotes: {
    en: [
      "Your choices and the optional sentence are sent to our server to work out the ranking. They are not saved to a database.",
      "We do not ask for your name, email or age.",
      "The result disappears when you close the page. Take a screenshot if you want to keep it.",
    ],
    ar: [
      "تُرسل اختياراتك والجملة الاختيارية إلى خادمنا لحساب الترتيب، ولا تُحفظ في قاعدة بيانات.",
      "لا نطلب اسمك أو بريدك أو عمرك.",
      "تختفي النتيجة عند إغلاق الصفحة. التقط صورة للشاشة إن أردت الاحتفاظ بها.",
    ],
  },
  limitations: {
    en: [
      "Fields outside its six. Medicine, law, teaching, engineering and design are not covered.",
      "How good you are. You tick a skill, and the test believes you.",
      "Pay, demand or which jobs are open now.",
      "Personality. It is a sorting exercise, not a validated psychological test.",
    ],
    ar: [
      "المجالات خارج الستة. لا يشمل الطب والقانون والتعليم والهندسة والتصميم.",
      "مستوى إتقانك. فأنت تختار المهارة والاختبار يصدقك.",
      "الرواتب أو الطلب على الوظائف أو الشواغر الحالية.",
      "الشخصية. فهو تمرين ترتيب وليس مقياساً نفسياً معتمداً.",
    ],
  },
  guide: [
    {
      id: "six-fields",
      heading: {
        en: "The six fields the test compares",
        ar: "المجالات الستة التي يقارنها الاختبار",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "What a normal day looks like in each field",
            ar: "كيف يبدو يوم العمل المعتاد في كل مجال",
          },
          head: {
            en: ["Field", "A normal day", "Harder if you dislike"],
            ar: ["المجال", "يوم عمل معتاد", "يصعب عليك إن كنت تكره"],
          },
          rows: [
            {
              en: ["Software engineering", "Writing, testing and fixing code", "Long hours on one bug"],
              ar: ["هندسة البرمجيات", "كتابة الشيفرة واختبارها وإصلاحها", "قضاء ساعات في خطأ واحد"],
            },
            {
              en: ["Data analytics", "Cleaning data and explaining what it shows", "Repeated checking"],
              ar: ["تحليل البيانات", "تنظيف البيانات وشرح ما تدل عليه", "التدقيق المتكرر"],
            },
            {
              en: ["Cybersecurity", "Watching systems, testing and documenting risks", "Strict procedures"],
              ar: ["الأمن السيبراني", "مراقبة الأنظمة واختبارها وتوثيق المخاطر", "الإجراءات الصارمة"],
            },
            {
              en: ["Project management", "Meetings, schedules and follow-up", "Chasing other people"],
              ar: ["إدارة المشاريع", "الاجتماعات والجداول والمتابعة", "ملاحقة الآخرين لإنجاز العمل"],
            },
            {
              en: ["Business analysis", "Asking what people need and writing it down clearly", "Ambiguity"],
              ar: ["تحليل الأعمال", "معرفة ما يحتاجه الناس وتوثيقه بوضوح", "الغموض"],
            },
            {
              en: ["Digital marketing", "Writing content and measuring the response", "Public results that change daily"],
              ar: ["التسويق الرقمي", "كتابة المحتوى وقياس التفاعل", "نتائج معلنة تتغير كل يوم"],
            },
          ],
        },
        {
          type: "links",
          items: [
            {
              href: "/career-paths/software-engineer",
              label: { en: "Software engineer", ar: "مسار مهندس البرمجيات" },
            },
            {
              href: "/career-paths/data-analyst",
              label: { en: "Data analyst", ar: "مسار محلل البيانات" },
            },
            {
              href: "/career-paths/cybersecurity-specialist",
              label: { en: "Cybersecurity specialist", ar: "مسار أخصائي الأمن السيبراني" },
            },
          ],
        },
      ],
    },
    {
      id: "how-it-works",
      heading: {
        en: "How the career test decides",
        ar: "كيف يصل الاختبار إلى النتيجة؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Each answer adds points to one or two fields. An interest adds 5 points to its main field and 3 to a related one. A skill adds 4 and 2. A workplace adds 3 and 1. If you write a sentence, certain words in it, such as \"website\" or \"research\", add 2 each.",
            ar: "تضيف كل إجابة نقاطاً إلى مجال أو مجالين. الاهتمام يضيف 5 نقاط إلى مجاله الأساسي و3 إلى مجال قريب، والمهارة 4 و2، وبيئة العمل 3 و1. وإذا كتبت جملة فإن كلمات معينة فيها، مثل \"موقع\" أو \"بحث\"، تضيف نقطتين لكل منها.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "An invented example: Sara chooses finding patterns (5), spreadsheets (4) and research (3). Data analytics gets 12 points. The first two choices also give business analysis 3 and 2, so 5 points. Its bar shows 42%, which means 42% of the first field's points, not a 42% chance of success.",
            ar: "مثال افتراضي: اختارت سارة اكتشاف الأنماط (5) والجداول والإحصاء (4) والبحث (3). يحصل تحليل البيانات على 12 نقطة. ويضيف الاختياران الأولان 3 و2 إلى تحليل الأعمال، أي 5 نقاط. يظهر شريطه عند 42%، أي 42% من نقاط المجال الأول، لا احتمال نجاح قدره 42%.",
          },
        },
      ],
    },
    {
      id: "career-test-for-major",
      heading: {
        en: "Using it to choose a university major",
        ar: "كيف تستفيد منه في اختيار التخصص الجامعي؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Take the first two fields, not one. Keep both open until you have tried each.",
              "Look at the study plans of majors that lead there and count the courses you would look forward to.",
              "Ask the university what your grades and test scores allow before you fix on one choice.",
            ],
            ar: [
              "خذ أول مجالين لا مجالاً واحداً، واترك الاثنين مفتوحين حتى تجرب كلاً منهما.",
              "راجع الخطط الدراسية للتخصصات المؤدية إليهما، وعدّ المقررات التي تتحمس لها.",
              "اسأل الجامعة عما تتيحه درجاتك ومعدلك قبل أن تتمسك بخيار واحد.",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "How long does the career test take?",
        ar: "كم يستغرق اختبار الميول المهنية؟",
      },
      answer: {
        en: "A few minutes. There are three steps of checkboxes and one optional sentence, and you can go back and change any answer.",
        ar: "بضع دقائق. ثلاث خطوات من الاختيارات وجملة واحدة اختيارية، ويمكنك الرجوع وتغيير أي إجابة.",
      },
    },
    {
      question: {
        en: "Why do I get a different field when I repeat it?",
        ar: "لماذا يتغير المجال عندما أعيد الاختبار؟",
      },
      answer: {
        en: "Because your answers changed. The same answers always give the same ranking. If one extra tick moves a field to the top, the first two were close, and that is useful to know.",
        ar: "لأن إجاباتك تغيرت. فالإجابات نفسها تعطي الترتيب نفسه دائماً. وإذا نقل اختيار واحد مجالاً إلى القمة، فهذا يعني أن المجالين متقاربان، وهي معلومة مفيدة.",
      },
    },
    {
      question: {
        en: "What if I do not like any of the three?",
        ar: "ماذا لو لم يعجبني أي من المجالات الثلاثة؟",
      },
      answer: {
        en: "Then the test has ruled something out for you. Look at what you ticked and ask which choice you made because it sounded good. Your field may also be outside the six.",
        ar: "إذن ساعدك الاختبار على الاستبعاد. راجع اختياراتك واسأل: أيها اخترته لأنه بدا جيداً فقط؟ وقد يكون مجالك خارج المجالات الستة.",
      },
    },
    {
      question: {
        en: "What is the difference between this and the career direction quiz?",
        ar: "ما الفرق بينه وبين استبيان الاتجاه المهني؟",
      },
      answer: {
        en: "This test compares what you like and where you like to work. The direction quiz starts from your degree and priorities, such as stability or income, and adds what to develop first.",
        ar: "يقارن هذا الاختبار ما تحبه والمكان الذي تحب العمل فيه. أما الاستبيان فيبدأ من تخصصك وأولوياتك، مثل الاستقرار أو الدخل، ويضيف ما تطوره أولاً.",
      },
    },
  ],
  estimatedMinutes: 3,
  requiresAccount: false,
  acceptsFileUpload: false,
  careerPathIds: [
    "career-software-engineer",
    "career-data-analyst",
    "career-cybersecurity-specialist",
  ],
  industryIds: ["industry-technology", "industry-energy", "industry-finance"],
  solutionIds: ["solution-career-consultation"],
  resourceIds: [],
  relatedToolIds: ["tool-skills-gap", "tool-career-advisor"],
  featured: true,
  displayOrder: 2,
  seo: {
    title: {
      en: "Free Career Test: Which Field Suits You? | Wali Gran",
      ar: "اختبار الميول المهنية مجاناً | واليجران",
    },
    description: {
      en: "Take a short free career test. Compare your interests and skills with six fields, see why each one came up and learn how to test the result.",
      ar: "اختبار ميول مهنية قصير ومجاني: قارن اهتماماتك ومهاراتك بستة مجالات، واعرف سبب ظهور كل مجال وكيف تتحقق من النتيجة قبل أن تقرر.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
