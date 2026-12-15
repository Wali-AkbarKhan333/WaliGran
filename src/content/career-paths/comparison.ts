import type { FaqItem, LocalizedText } from "@/types/common";

/** How each career answers the same questions, for the listing page. */
export interface CareerComparison {
  slug: string;
  /** What this person does about the payment problem in the hero. */
  response: LocalizedText;
  cells: Readonly<
    Record<
      "output" | "dull" | "enjoy" | "first" | "entry" | "certificates",
      LocalizedText
    >
  >;
}

export const comparisonRows = [
  { key: "output", label: { en: "What you finish in a week", ar: "ما تُنجزه في أسبوع" } },
  { key: "enjoy", label: { en: "You will enjoy it if", ar: "ستستمتع به إن كنت" } },
  { key: "dull", label: { en: "The part nobody mentions", ar: "الجزء الذي لا يذكره أحد" } },
  { key: "first", label: { en: "First thing to learn", ar: "أول ما تتعلمه" } },
  { key: "entry", label: { en: "Entry from another major", ar: "الدخول من تخصص آخر" } },
  { key: "certificates", label: { en: "Do certificates matter?", ar: "هل الشهادات مهمة؟" } },
] as const;

export const careerComparisons: readonly CareerComparison[] = [
  {
    slug: "software-engineer",
    response: {
      en: "Reads the logs, finds that the last update broke one payment step, rolls it back, and writes a test so it cannot happen twice.",
      ar: "يقرأ السجلات، ويكتشف أن آخر تحديث عطّل إحدى خطوات الدفع، فيتراجع عنه ويكتب اختباراً يمنع تكراره.",
    },
    cells: {
      output: { en: "A feature or a fix that people use", ar: "ميزة أو إصلاح يستخدمه الناس" },
      enjoy: { en: "You like building and can stay with one problem for hours", ar: "تحب البناء وتصبر على مشكلة واحدة ساعات" },
      dull: { en: "Reading old code written by others", ar: "قراءة شفرة قديمة كتبها غيرك" },
      first: { en: "One programming language and Git", ar: "لغة برمجة واحدة وGit" },
      entry: { en: "Possible, but needs the longest practice", ar: "ممكن، لكنه يحتاج إلى أطول فترة تدريب" },
      certificates: { en: "Least of the three. A working project counts more", ar: "الأقل أهمية بين الثلاثة. المشروع العامل أقوى" },
    },
  },
  {
    slug: "data-analyst",
    response: {
      en: "Shows that failures started at 7:40 and hit only one card type, and estimates how many orders were lost.",
      ar: "يوضح أن الأعطال بدأت عند 7:40 وطالت نوعاً واحداً من البطاقات، ويقدّر عدد الطلبات المفقودة.",
    },
    cells: {
      output: { en: "A report, a dashboard, an answer to \"why?\"", ar: "تقرير أو لوحة أو إجابة عن «لماذا؟»" },
      enjoy: { en: "You ask why and like explaining things simply", ar: "تسأل «لماذا؟» وتحب تبسيط الأمور" },
      dull: { en: "Cleaning data takes longer than analysing it", ar: "تنظيف البيانات أطول من تحليلها" },
      first: { en: "Spreadsheets, then SQL", ar: "الجداول ثم SQL" },
      entry: { en: "Easiest from business, accounting or science", ar: "الأسهل من الأعمال أو المحاسبة أو العلوم" },
      certificates: { en: "One helps at the start", ar: "شهادة واحدة تفيد في البداية" },
    },
  },
  {
    slug: "cybersecurity-specialist",
    response: {
      en: "Checks whether this is an attack or an accident, keeps the evidence, and checks whether any card data left the system.",
      ar: "يتحقق إن كان ما حدث هجوماً أم خللاً، ويحفظ الأدلة، ويفحص إن تسرّبت بيانات أي بطاقة.",
    },
    cells: {
      output: { en: "Alerts investigated, risks written down, gaps closed", ar: "تنبيهات فُحصت ومخاطر وُثّقت وثغرات أُغلقت" },
      enjoy: { en: "You are suspicious by nature and careful with detail", ar: "كثير الشك بطبعك ودقيقاً في التفاصيل" },
      dull: { en: "Shifts in some teams, and a lot of documentation", ar: "مناوبات في بعض الفرق، وتوثيق كثير" },
      first: { en: "Networks and operating systems", ar: "الشبكات وأنظمة التشغيل" },
      entry: { en: "Law and audit fit compliance roles. IT support fits analysis", ar: "القانون والمراجعة يناسبان الالتزام، والدعم الفني يناسب التحليل" },
      certificates: { en: "Most of the three. Start with one, entry level", ar: "الأكثر أهمية بين الثلاثة. ابدأ بواحدة للمبتدئين" },
    },
  },
];

export const careerPathsFaqs: readonly FaqItem[] = [
  {
    question: {
      en: "I am still at university. When should I decide?",
      ar: "ما زلت في الجامعة. متى أقرر؟",
    },
    answer: {
      en: "Before you choose electives and your graduation project, since both become your first evidence. You do not need certainty. Spend one weekend on a tiny task from each path and notice which one you wanted to continue.",
      ar: "قبل اختيار المواد الاختيارية ومشروع التخرج، لأنهما أول دليل على مهاراتك. لا تحتاج إلى يقين كامل: خصص عطلة أسبوعية لمهمة صغيرة من كل مسار، ولاحظ أيها أردت أن تكمله.",
    },
  },
  {
    question: {
      en: "Can I change from one of these paths to another later?",
      ar: "هل أستطيع الانتقال بين هذه المسارات لاحقاً؟",
    },
    answer: {
      en: "Yes. SQL carries from analysis to engineering, and programming carries from engineering to security. The easiest move is inside your current employer, where people already trust your work.",
      ar: "نعم. تنتقل معك SQL من التحليل إلى الهندسة، وتنتقل البرمجة من الهندسة إلى الأمن. وأسهل انتقال يكون داخل جهة عملك الحالية حيث يثق الناس بعملك.",
    },
  },
  {
    question: {
      en: "Do you only help with these three careers?",
      ar: "هل تقتصر خدماتكم على هذه المهن الثلاث؟",
    },
    answer: {
      en: "No. These are the paths we have written in depth so far. CV writing, LinkedIn and applying on your behalf are open to other professions too.",
      ar: "لا. هذه هي المسارات التي كتبنا عنها بالتفصيل حتى الآن. أما كتابة السيرة الذاتية ولينكدإن والتقديم نيابةً عنك فمتاحة لمهن أخرى أيضاً.",
    },
  },
];
