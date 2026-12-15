import type {
  ContentSection,
  FaqItem,
  LocalizedStringList,
  LocalizedText,
  SourceLink,
} from "@/types/common";

type CitySlug = "riyadh" | "jeddah" | "dammam";

/** What you studied, the city to try first, and why. */
export const fieldChoices: readonly {
  field: LocalizedText;
  first: CitySlug;
  reason: LocalizedText;
  second: LocalizedText;
}[] = [
  {
    field: {
      en: "Petroleum, chemical and process engineering",
      ar: "هندسة البترول والكيمياء والعمليات",
    },
    first: "dammam",
    reason: {
      en: "Dhahran, Jubail and Abqaiq hold the largest plants and their suppliers.",
      ar: "تضم الظهران والجبيل وبقيق أكبر المصانع وشركات التوريد لها.",
    },
    second: { en: "Yanbu", ar: "ينبع" },
  },
  {
    field: { en: "Finance, accounting and law", ar: "المالية والمحاسبة والقانون" },
    first: "riyadh",
    reason: {
      en: "Banks, investment firms and regional headquarters sit in and around the financial district.",
      ar: "تتركز البنوك وشركات الاستثمار والمقار الإقليمية في المركز المالي وحوله.",
    },
    second: { en: "Jeddah", ar: "جدة" },
  },
  {
    field: {
      en: "Computing, cybersecurity and data",
      ar: "الحاسب والأمن السيبراني والبيانات",
    },
    first: "riyadh",
    reason: {
      en: "Government systems, telecom and head-office IT teams are here.",
      ar: "فيها أنظمة الجهات الحكومية وشركات الاتصالات وفرق التقنية في المقار.",
    },
    second: {
      en: "Dhahran, for industrial technology",
      ar: "الظهران للتقنية الصناعية",
    },
  },
  {
    field: { en: "Supply chain and customs", ar: "سلاسل الإمداد والتخليص الجمركي" },
    first: "jeddah",
    reason: {
      en: "The Red Sea’s largest port, an airport cargo hub and King Abdullah Port to the north.",
      ar: "أكبر ميناء على البحر الأحمر، والشحن الجوي، وميناء الملك عبدالله إلى الشمال.",
    },
    second: { en: "Dammam port, Riyadh airport zone", ar: "ميناء الدمام ومنطقة مطار الرياض" },
  },
  {
    field: {
      en: "Hospitality, tourism and languages",
      ar: "الضيافة والسياحة واللغات",
    },
    first: "jeddah",
    reason: {
      en: "It receives many of the pilgrims and visitors on their way to Makkah.",
      ar: "تستقبل كثيراً من الحجاج والزوار في طريقهم إلى مكة.",
    },
    second: { en: "Makkah and Madinah", ar: "مكة والمدينة" },
  },
  {
    field: {
      en: "Mechanical, electrical and industrial engineering",
      ar: "الهندسة الميكانيكية والكهربائية والصناعية",
    },
    first: "dammam",
    reason: {
      en: "Maintenance, projects and equipment makers, from Ras Al-Khair to SPARK.",
      ar: "الصيانة والمشاريع ومصنّعو المعدات من رأس الخير إلى سبارك.",
    },
    second: {
      en: "Industrial cities in Riyadh and Jeddah",
      ar: "المدن الصناعية في الرياض وجدة",
    },
  },
  {
    field: {
      en: "Public administration and policy",
      ar: "الإدارة العامة والسياسات",
    },
    first: "riyadh",
    reason: {
      en: "Ministries and national authorities are based in the capital.",
      ar: "مقار الوزارات والهيئات الوطنية في العاصمة.",
    },
    second: { en: "Your own region’s offices", ar: "فروع الجهات في منطقتك" },
  },
];

export const cityPanels: Record<
  CitySlug,
  { heading: LocalizedText; text: LocalizedText; areas: LocalizedStringList }
> = {
  riyadh: {
    heading: {
      en: "Riyadh: head offices and government",
      ar: "الرياض: المقار الرئيسية والجهات الحكومية",
    },
    text: {
      en: "Choose it for analysis, finance, technology or public sector work. Expect many applicants for the well-known names, and prepare Arabic and English versions of your CV.",
      ar: "اخترها للتحليل والمالية والتقنية والعمل الحكومي. توقع كثرة المتقدمين على الأسماء المعروفة، وجهّز نسختين من سيرتك بالعربية والإنجليزية.",
    },
    areas: {
      en: ["Financial district", "Airport logistics zone", "City centre", "Second Industrial City"],
      ar: ["المركز المالي", "المنطقة اللوجستية بالمطار", "وسط المدينة", "المدينة الصناعية الثانية"],
    },
  },
  jeddah: {
    heading: {
      en: "Jeddah: trade, travel and health",
      ar: "جدة: التجارة والسفر والصحة",
    },
    text: {
      en: "Choose it for operations, sales and service. Part of the market never appears in job ads, so direct messages matter.",
      ar: "اخترها للتشغيل والمبيعات والخدمة. جزء من السوق لا يظهر في الإعلانات، لذلك تهم الرسائل المباشرة.",
    },
    areas: {
      en: ["Economic City", "Airport", "Islamic Port", "Industrial cities in the south"],
      ar: ["المدينة الاقتصادية", "المطار", "الميناء", "المدن الصناعية جنوباً"],
    },
  },
  dammam: {
    heading: {
      en: "Eastern Province: energy and industry",
      ar: "المنطقة الشرقية: الطاقة والصناعة",
    },
    text: {
      en: "Choose it for engineering, plants and technical trades. Programme dates and the exact site matter more than the city name.",
      ar: "اخترها للهندسة والمصانع والمهن الفنية. مواعيد البرامج والموقع الفعلي أهم من اسم المدينة.",
    },
    areas: {
      en: ["Dhahran", "Dammam", "Khobar", "Jubail", "SPARK"],
      ar: ["الظهران", "الدمام", "الخبر", "الجبيل", "سبارك"],
    },
  },
};

export const citiesGuide: readonly ContentSection[] = [
  {
    id: "undecided",
    heading: {
      en: "Still torn between two cities?",
      ar: "محتار بين مدينتين؟",
    },
    blocks: [
      {
        type: "steps",
        items: {
          en: [
            "Search your target job title in both cities on the same day and count only the jobs you could apply for now.",
            "Compare one real offer, or one real ad, after rent and transport. A higher salary in one city can leave you with less.",
            "Ask who you know there. A relative’s spare room for three months, or one former colleague, can decide it.",
            "Apply in both for four weeks with two versions of your CV. Then put your effort where the replies come from.",
          ],
          ar: [
            "ابحث عن المسمى الوظيفي نفسه في المدينتين في اليوم نفسه، واحسب فقط الوظائف التي تستطيع التقديم عليها الآن.",
            "قارن عرضاً حقيقياً أو إعلاناً حقيقياً بعد خصم الإيجار والنقل. فقد يبقى لك أقل من راتب أعلى.",
            "اسأل من تعرف هناك. غرفة عند قريب لمدة 3 أشهر أو زميل سابق قد يحسمان القرار.",
            "قدّم في المدينتين 4 أسابيع بنسختين من سيرتك، ثم ركّز جهدك حيث تأتيك الردود.",
          ],
        },
      },
    ],
  },
  {
    id: "other-cities",
    heading: {
      en: "Looking in another city?",
      ar: "تبحث في مدينة أخرى؟",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "We have written guides for three areas so far. Elsewhere, start with the region’s largest employer types. Yanbu is an industrial city like Jubail, under the same Royal Commission. In Madinah and Makkah look at hospitality and health. In smaller cities look at hospitals, universities, schools and branches of national companies. Filter Jadarat by region to see what is posted.",
          ar: "كتبنا حتى الآن أدلة لـ 3 مناطق. أما غيرها فابدأ بأنواع جهات العمل الأكبر في المنطقة. ينبع مدينة صناعية مثل الجبيل وتتبع الهيئة الملكية نفسها. وفي المدينة المنورة ومكة انظر إلى الضيافة والصحة. وفي المدن الأصغر ابحث في المستشفيات والجامعات والمدارس وفروع الشركات الوطنية. واستخدم تصفية المنطقة في منصة جدارات لمعرفة المعلن.",
        },
      },
      {
        type: "links",
        items: [
          {
            href: "/solutions/job-internship-search",
            label: {
              en: "Job and internship search help",
              ar: "المساعدة في البحث عن وظيفة أو تدريب",
            },
          },
          {
            href: "/companies",
            label: { en: "Employer application guides", ar: "أدلة التقديم على الشركات" },
          },
          {
            href: "/universities",
            label: { en: "University career guides", ar: "الأدلة المهنية للجامعات" },
          },
        ],
      },
    ],
  },
];

export const citiesFaqs: readonly FaqItem[] = [
  {
    question: {
      en: "Which Saudi city has the most jobs for fresh graduates?",
      ar: "أي مدينة سعودية أفضل لتوظيف الخريجين الجدد؟",
    },
    answer: {
      en: "It depends on your major. For finance, technology and government, begin with Riyadh. For engineering and plants, the Eastern Province. For logistics, aviation and hospitality, Jeddah. The table above gives a second choice for each field.",
      ar: "يعتمد ذلك على تخصصك. للمالية والتقنية والعمل الحكومي ابدأ بالرياض، وللهندسة والمصانع بالمنطقة الشرقية، وللّوجستيات والطيران والضيافة بجدة. ويعطيك الجدول أعلاه خياراً ثانياً لكل تخصص.",
    },
  },
  {
    question: {
      en: "Should I say on my CV that I am willing to relocate?",
      ar: "هل أذكر في سيرتي الذاتية أنني مستعد للانتقال؟",
    },
    answer: {
      en: "Yes, if it is true, and name the city: “Ready to relocate to Jeddah from March”. “Willing to work anywhere” gives a recruiter nothing to plan with.",
      ar: "نعم إذا كان ذلك صحيحاً، مع ذكر المدينة: «مستعد للانتقال إلى جدة ابتداءً من مارس». أما «مستعد للعمل في أي مكان» فلا تفيد مسؤول التوظيف.",
    },
  },
  {
    question: {
      en: "Do you list job vacancies for these cities?",
      ar: "هل تعرضون وظائف شاغرة في هذه المدن؟",
    },
    answer: {
      en: "No. These pages explain where to look. If you choose our application service, we search for current openings that fit you, send them to you for approval, and apply to the ones you accept.",
      ar: "لا، هذه الصفحات توضح أين تبحث. وإذا اخترت خدمة التقديم، نبحث لك عن وظائف معلنة تناسبك ونرسلها إليك للموافقة، ثم نقدّم على ما تقبله منها.",
    },
  },
];

export const citiesSources: readonly SourceLink[] = [
  {
    label: {
      en: "Royal Commission for Jubail and Yanbu",
      ar: "الهيئة الملكية للجبيل وينبع",
    },
    url: "https://www.rcjy.gov.sa/en/",
  },
  {
    label: {
      en: "Saudi Press Agency: Jeddah Islamic Port",
      ar: "وكالة الأنباء السعودية: ميناء جدة الإسلامي",
    },
    url: "https://www.spa.gov.sa/en/N2410274",
  },
  {
    label: { en: "MODON: industrial cities", ar: "مدن: المدن الصناعية" },
    url: "https://modon.gov.sa/en/Cities/Pages/default.aspx",
  },
];
