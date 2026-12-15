import { list, t, type UniversityField } from "@/content/universities/shared";
import type { ContentSection, FaqItem, LocalizedText } from "@/types/common";

/** Order of the field index on the listing page. */
export const fieldLabels: readonly {
  id: UniversityField;
  label: LocalizedText;
}[] = [
  { id: "computing", label: t("Computing and AI", "الحاسب والذكاء الاصطناعي") },
  { id: "engineering", label: t("Engineering", "الهندسة") },
  { id: "business", label: t("Business and finance", "الأعمال والمالية") },
  { id: "health", label: t("Health", "التخصصات الصحية") },
  { id: "law", label: t("Law", "القانون") },
  { id: "design", label: t("Architecture and design", "العمارة والتصميم") },
  { id: "languages", label: t("Languages and translation", "اللغات والترجمة") },
  { id: "tourism", label: t("Tourism and heritage", "السياحة والتراث") },
  { id: "maritime", label: t("Maritime", "الدراسات البحرية") },
];

/** Cities from west to east. */
export const cityGroups: readonly {
  cityId: string;
  label: LocalizedText;
}[] = [
  { cityId: "city-jeddah", label: t("Jeddah", "جدة") },
  { cityId: "city-riyadh", label: t("Riyadh", "الرياض") },
  {
    cityId: "city-dammam",
    label: t("Dammam and Dhahran", "الدمام والظهران"),
  },
];

/** Advice that follows the training comparison. */
export const comparisonAdvice: ContentSection = {
  id: "before-you-choose",
  heading: t("Before you choose", "قبل أن تختار"),
  blocks: [
    {
      type: "list",
      items: list(
        [
          "If you need an income while you study, ask how many courses you may take during training. Some plans allow none.",
          "If you want to change city after graduating, pick a training host that has a branch there.",
          "If your major is taught at several universities, compare the last-year plans. That is where you will notice the differences.",
        ],
        [
          "إذا كنت تحتاج إلى دخل أثناء الدراسة فاسأل عن عدد المقررات المسموح بها مع التدريب، فبعض الخطط لا تسمح بأي مقرر.",
          "إذا كنت تنوي الانتقال إلى مدينة أخرى بعد التخرج فاختر جهة تدريب لها فرع هناك.",
          "إذا كان تخصصك متاحًا في أكثر من جامعة فقارن خطط السنة الأخيرة، ففيها تظهر الفروق.",
        ],
      ),
    },
    {
      type: "links",
      items: [
        {
          href: "/solutions/course-selection-career-alignment",
          label: t(
            "Help choosing courses and a direction",
            "مساعدة في اختيار المقررات والمسار",
          ),
        },
        {
          href: "/tools/career-match",
          label: t("Career match tool", "أداة المطابقة المهنية"),
        },
      ],
    },
  ],
};

export const listingFaqs: readonly FaqItem[] = [
  {
    question: t(
      "Which Saudi university is best for jobs?",
      "ما أفضل جامعة سعودية للحصول على وظيفة؟",
    ),
    answer: t(
      "There is no single answer, and we do not rank them. Your major, training place and finished projects give an employer more to judge than the university name alone. Start with the field you want, then compare how each university trains students in it.",
      "لا توجد إجابة واحدة، ونحن لا نرتب الجامعات. تخصصك وجهة تدريبك ومشاريعك المكتملة تعطي جهة العمل معلومات أكثر من اسم الجامعة وحده. ابدأ بالمجال الذي تريده ثم قارن طريقة التدريب فيه.",
    ),
  },
  {
    question: t(
      "Can you help me with university admission?",
      "هل تساعدون في القبول الجامعي؟",
    ),
    answer: t(
      "No. Admission is handled by each university and the official admission platforms. We help with choosing a direction, then with training, projects, CVs and job applications.",
      "لا. القبول من اختصاص كل جامعة ومنصات القبول الرسمية. نساعدك على اختيار المسار، ثم في التدريب والمشاريع والسيرة الذاتية والتقديم على الوظائف.",
    ),
  },
  {
    question: t(
      "My university is not listed. Can I still get help?",
      "جامعتي ليست في القائمة، فهل يمكنكم مساعدتي؟",
    ),
    answer: t(
      "Yes. Our services do not depend on the university. Send us your study plan and training requirements and we will work from those.",
      "نعم. خدماتنا لا ترتبط بجامعة معينة. أرسل لنا خطتك الدراسية ومتطلبات التدريب ونعمل عليها معك.",
    ),
  },
  {
    question: t(
      "Do you write graduation projects?",
      "هل تكتبون مشاريع التخرج؟",
    ),
    answer: t(
      "No. We guide students on the idea, scope, plan and presentation. The research, the code and the writing must be the student's own work.",
      "لا. نرشد الطالب في الفكرة والنطاق والخطة والعرض. أما البحث والبرمجة والكتابة فيجب أن تكون من عمله.",
    ),
  },
];
