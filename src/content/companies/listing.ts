import type { ContentSection, FaqItem, SourceLink } from "@/types/common";

export const companiesGuide: readonly ContentSection[] = [
  {
    id: "choose",
    heading: {
      en: "How to choose which employer to apply to first",
      ar: "كيف تختار الجهة التي تبدأ بها؟",
    },
    blocks: [
      {
        type: "steps",
        items: {
          en: [
            "Cross out any programme whose published grade or experience limit you do not meet. Keep the company if it also has open jobs.",
            "Put dates first. A programme that closes this month comes before a job board that is always open.",
            "Ask where you would really work. A headquarters job in Riyadh and a shift job in Jubail are different lives.",
            "Write one CV for each company. The same project can stress process safety for SABIC and automation for stc.",
            "Add ten smaller employers in the same field. Places in large programmes are limited, and suppliers give you experience that counts later.",
          ],
          ar: [
            "استبعد البرامج التي لا ينطبق عليك شرط المعدل أو الخبرة المعلن فيها، وأبقِ الشركة إن كان لديها وظائف معلنة أيضاً.",
            "ابدأ بالمواعيد. فالبرنامج الذي يغلق هذا الشهر يسبق موقع توظيف مفتوحاً دائماً.",
            "اسأل أين ستعمل فعلاً. فوظيفة في مقر بالرياض تختلف تماماً عن وظيفة بالمناوبات في الجبيل.",
            "اكتب سيرة لكل شركة. فالمشروع نفسه يمكن أن يبرز سلامة العمليات لسابك والأتمتة لـ stc.",
            "أضف 10 جهات أصغر في المجال نفسه. فالبرامج الكبرى مقاعدها محدودة، والشركات الموردة تمنحك خبرة تفيدك لاحقاً.",
          ],
        },
      },
    ],
  },
  {
    id: "real-or-fake",
    heading: {
      en: "Real job ad or fraud? Check before you reply",
      ar: "إعلان حقيقي أم احتيال؟ تحقق قبل الرد",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Famous employers are the names fraudsters borrow. Saudi Aramco’s own alert describes look-alike email domains and fake accounts on LinkedIn and X.",
          ar: "أسماء الشركات المعروفة هي ما ينتحله المحتالون. ويصف تنبيه أرامكو السعودية نطاقات بريد مشابهة وحسابات وهمية في لينكدإن ومنصة X.",
        },
      },
      {
        type: "list",
        items: {
          en: [
            "Find the same job on the employer’s own site. If it is not there, do not send documents.",
            "Read the address after the @ letter by letter. An extra word or a different ending is enough to fool you.",
            "Never pay an employer, or anyone who claims to represent one, for a job, an interview, a medical test “booking” or a guaranteed place. This is a common fraud. A preparation service like ours is separate: you pay for help with your CV and applications, and it has no effect on the employer’s decision.",
            "Do not send your national ID, bank details or a one-time code in a chat.",
          ],
          ar: [
            "ابحث عن الوظيفة نفسها في موقع الشركة. إن لم تجدها فلا ترسل مستنداتك.",
            "اقرأ ما بعد علامة @ حرفاً حرفاً. فكلمة زائدة أو نهاية مختلفة تكفي لخداعك.",
            "لا تدفع أبداً لجهة العمل أو لمن يدّعي تمثيلها مقابل وظيفة أو مقابلة أو «حجز» فحص طبي أو ضمان قبول، فهذا أسلوب احتيال شائع. أما خدمة التحضير مثل خدمتنا فأمر مختلف: تدفع مقابل المساعدة في سيرتك وطلباتك، ولا يؤثر ذلك في قرار جهة العمل.",
            "لا ترسل الهوية الوطنية أو بياناتك البنكية أو رمز التحقق في محادثة.",
          ],
        },
      },
    ],
  },
];

export const companiesFaqs: readonly FaqItem[] = [
  {
    question: {
      en: "Can I apply to Saudi Aramco, SABIC and stc at the same time?",
      ar: "هل يمكنني التقديم على أرامكو وسابك وstc في الوقت نفسه؟",
    },
    answer: {
      en: "Yes. Each has its own site, programmes and conditions. Keep a simple record of the profile email, the date and the version of the CV you used for each one.",
      ar: "نعم، فلكل منها موقع وبرامج وشروط مستقلة. احتفظ بسجل بسيط يضم البريد المستخدم والتاريخ ونسخة السيرة التي أرسلتها لكل جهة.",
    },
  },
  {
    question: {
      en: "Does Wali Gran work with these companies?",
      ar: "هل تتعاون واليجران مع هذه الشركات؟",
    },
    answer: {
      en: "No. We are independent, we have no agreement with any of them and we do not hold vacancies for them. We help you prepare, and with your approval we can submit your application through the employer’s official channel.",
      ar: "لا. نحن جهة مستقلة ولا تربطنا اتفاقية بأي منها ولا نملك شواغر لديها. نساعدك على الاستعداد، ويمكننا بعد موافقتك تقديم طلبك عبر القناة الرسمية لجهة العمل.",
    },
  },
  {
    question: {
      en: "My GPA is below the limit. What now?",
      ar: "معدلي أقل من الحد المطلوب، ماذا أفعل؟",
    },
    answer: {
      en: "A programme limit is not a limit on your career. Contractors, suppliers and mid-size companies often care more about skills and training. A year or two of relevant work also opens the experienced route at larger employers later.",
      ar: "شرط البرنامج ليس حداً لمسارك المهني. كثير من المقاولين والموردين والشركات المتوسطة يهتمون أكثر بالمهارات والتدريب. وبعد اكتساب خبرة مناسبة يمكنك العودة إلى الجهات الكبرى عبر مسار ذوي الخبرة.",
    },
  },
];

export const companiesSources: readonly SourceLink[] = [
  {
    label: {
      en: "Saudi Aramco: for Saudi applicants",
      ar: "أرامكو السعودية: التقديم للسعوديين",
    },
    url: "https://www.aramco.com/en/careers/for-saudi-applicants",
  },
  {
    label: {
      en: "Saudi Aramco: scam and fraud alert",
      ar: "أرامكو السعودية: تنبيه الاحتيال",
    },
    url: "https://www.aramco.com/en/scam-and-fraud",
  },
  {
    label: {
      en: "SABIC: students and fresh graduates",
      ar: "سابك: الطلاب والخريجون",
    },
    url: "https://www.sabic.com/en/careers/middle-east-africa/students-and-fresh-graduates",
  },
  {
    label: { en: "stc careers: development programs", ar: "وظائف stc: برامج التطوير" },
    url: "https://careers.stc.com.sa/content/Development-Programs/?locale=en_US",
  },
];
