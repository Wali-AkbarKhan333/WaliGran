import type { FaqItem, LocalizedText } from "@/types/common";

export const sectorSlugs = ["technology", "energy", "finance"] as const;
export type SectorSlug = (typeof sectorSlugs)[number];

/** Degree to first jobs, used by the hero drawing and the table below it. */
export interface MajorFit {
  major: LocalizedText;
  /** Short label that fits inside the drawing. */
  short: LocalizedText;
  fits: Readonly<Partial<Record<SectorSlug, LocalizedText>>>;
}

export const majorFits: readonly MajorFit[] = [
  {
    major: { en: "Computer science, software, IT", ar: "علوم الحاسب والبرمجيات وتقنية المعلومات" },
    short: { en: "Computer science", ar: "علوم الحاسب" },
    fits: {
      technology: { en: "Developer, tester, support", ar: "مطور، مختبر برمجيات، دعم فني" },
      energy: { en: "Industrial software, reliability data", ar: "برمجيات صناعية، بيانات الموثوقية" },
      finance: { en: "Banking apps, fraud data, security", ar: "تطبيقات بنكية، بيانات الاحتيال، أمن سيبراني" },
    },
  },
  {
    major: { en: "Electrical, mechanical, chemical engineering", ar: "الهندسة الكهربائية والميكانيكية والكيميائية" },
    short: { en: "Engineering", ar: "الهندسة" },
    fits: {
      technology: { en: "Telecom networks, data centres", ar: "شبكات الاتصالات، مراكز البيانات" },
      energy: { en: "Maintenance, operations, projects", ar: "الصيانة، التشغيل، المشاريع" },
    },
  },
  {
    major: { en: "Accounting, finance, economics", ar: "المحاسبة والمالية والاقتصاد" },
    short: { en: "Accounting", ar: "المحاسبة" },
    fits: {
      energy: { en: "Cost control, project accounting", ar: "ضبط التكاليف، محاسبة المشاريع" },
      finance: { en: "Credit, reconciliation, audit", ar: "الائتمان، التسويات، المراجعة" },
    },
  },
  {
    major: { en: "Business, marketing, supply chain", ar: "إدارة الأعمال والتسويق وسلاسل الإمداد" },
    short: { en: "Business", ar: "إدارة الأعمال" },
    fits: {
      technology: { en: "Business analyst, product support", ar: "محلل أعمال، دعم منتجات" },
      energy: { en: "Procurement, contracts", ar: "المشتريات، العقود" },
      finance: { en: "Branches, merchant sales", ar: "الفروع، مبيعات التجار" },
    },
  },
  {
    major: { en: "Law", ar: "القانون" },
    short: { en: "Law", ar: "القانون" },
    fits: {
      technology: { en: "Data protection, contracts", ar: "حماية البيانات، العقود" },
      finance: { en: "Compliance, anti-money-laundering", ar: "الالتزام، مكافحة غسل الأموال" },
    },
  },
  {
    major: { en: "Technical diploma", ar: "دبلوم تقني" },
    short: { en: "Tech diploma", ar: "دبلوم تقني" },
    fits: {
      technology: { en: "IT support, network technician", ar: "دعم فني، فني شبكات" },
      energy: { en: "Technician, operator", ar: "فني، مشغّل" },
    },
  },
];

/** What a normal week is like, for people choosing by lifestyle. */
export const sectorCharacter: Readonly<
  Record<
    SectorSlug,
    { choose: LocalizedText; careful: LocalizedText; proof: LocalizedText }
  >
> = {
  technology: {
    choose: {
      en: "Choose it if you enjoy learning new tools every year and prefer to be judged by what you make.",
      ar: "اختره إن كنت تستمتع بتعلّم أدوات جديدة كل عام وتفضّل أن يُحكم عليك بما تنتجه.",
    },
    careful: {
      en: "Think twice if you want stable routines. Tools, teams and priorities change often.",
      ar: "فكّر مرتين إن كنت تريد روتيناً ثابتاً، فالأدوات والفرق والأولويات تتغير كثيراً.",
    },
    proof: { en: "A link to working projects", ar: "رابط لمشاريع تعمل" },
  },
  energy: {
    choose: {
      en: "Choose it if you like equipment, sites and large projects that take years to finish.",
      ar: "اختره إن كنت تحب المعدات والمواقع والمشاريع الكبيرة التي تستغرق سنوات.",
    },
    careful: {
      en: "Think twice if you cannot relocate. Many technical jobs mean shifts, heat and distance from the big cities.",
      ar: "فكّر مرتين إن كنت لا تستطيع الانتقال، فكثير من الوظائف التقنية تعني مناوبات وحرارة وبُعداً عن المدن الكبرى.",
    },
    proof: { en: "Site training, engineering registration, safety habits", ar: "تدريب ميداني، وتسجيل هندسي، وسلوك آمن" },
  },
  finance: {
    choose: {
      en: "Choose it if you are careful with numbers, calm with customers, and comfortable with rules.",
      ar: "اختره إن كنت دقيقاً مع الأرقام وهادئاً مع العملاء ومرتاحاً للعمل وفق اللوائح.",
    },
    careful: {
      en: "Think twice if procedures frustrate you. Every step is checked, recorded and audited.",
      ar: "فكّر مرتين إن كانت الإجراءات تزعجك، فكل خطوة تُراجَع وتُسجَّل وتخضع للتدقيق.",
    },
    proof: { en: "Grades, accuracy, the right professional exam", ar: "المعدل والدقة والاختبار المهني المناسب" },
  },
};

export const industriesFaqs: readonly FaqItem[] = [
  {
    question: {
      en: "Should I choose the sector or the job first?",
      ar: "هل أختار القطاع أولاً أم الوظيفة؟",
    },
    answer: {
      en: "Choose the job if it needs long training, such as engineering or accounting, then test it in two sectors. Choose the sector first if your degree is general, such as business or languages, because sector knowledge becomes your advantage.",
      ar: "اختر الوظيفة أولاً إن كانت تحتاج إلى تأهيل طويل مثل الهندسة أو المحاسبة، ثم جرّبها في قطاعين. واختر القطاع أولاً إن كان تخصصك عاماً مثل إدارة الأعمال أو اللغات، لأن معرفتك بالقطاع تصبح ميزتك.",
    },
  },
  {
    question: {
      en: "Can I move between sectors later?",
      ar: "هل يمكنني الانتقال بين القطاعات لاحقاً؟",
    },
    answer: {
      en: "Support functions such as data, cybersecurity, procurement and accounting move most easily. Specialist roles such as credit or process engineering move less. Keep one or two skills that every employer understands.",
      ar: "تنتقل الوظائف المساندة مثل البيانات والأمن السيبراني والمشتريات والمحاسبة بسهولة أكبر، أما الوظائف المتخصصة مثل الائتمان وهندسة العمليات فأقل. احتفظ بمهارة أو مهارتين تفهمهما كل جهة.",
    },
  },
  {
    question: {
      en: "My sector is not here. Can you still help?",
      ar: "قطاعي غير موجود هنا. هل تستطيعون مساعدتي؟",
    },
    answer: {
      en: "Yes. We have written detailed guides for three sectors so far, but CV writing, LinkedIn and applying on your behalf are not limited to them. Send us the job title you want.",
      ar: "نعم. كتبنا أدلة مفصّلة لثلاثة قطاعات حتى الآن، لكن كتابة السيرة الذاتية ولينكدإن والتقديم نيابةً عنك لا تقتصر عليها. أرسل إلينا المسمى الوظيفي الذي تريده.",
    },
  },
];
