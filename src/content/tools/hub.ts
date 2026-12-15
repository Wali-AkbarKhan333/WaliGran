import type { ContentSection, FaqItem } from "@/types/common";

export const toolsHubGuide: readonly ContentSection[] = [
  {
    id: "which-tool",
    heading: {
      en: "Some tools look alike. Which one do you need?",
      ar: "بعض الأدوات متشابهة، فأيها تحتاج؟",
    },
    blocks: [
      {
        type: "table",
        caption: {
          en: "How the similar tools differ",
          ar: "الفرق بين الأدوات المتشابهة",
        },
        head: {
          en: ["Choose", "When you have", "You get"],
          ar: ["اختر", "عندما يكون لديك", "تحصل على"],
        },
        rows: [
          {
            en: ["CV checker", "A CV, but no job in mind yet", "General fixes to wording, sections and length"],
            ar: ["تقييم السيرة الذاتية", "سيرة دون وظيفة محددة", "إصلاحات عامة للصياغة والأقسام والطول"],
          },
          {
            en: ["ATS CV checker", "A CV and one job ad", "The words in that ad that your CV does not mention"],
            ar: ["فحص ATS", "سيرة وإعلان وظيفة واحد", "كلمات الإعلان التي لم تذكرها سيرتك"],
          },
          {
            en: ["Career test", "Interests, but no clear field", "Six fields ranked by what you like"],
            ar: ["اختبار الميول المهنية", "اهتمامات دون مجال واضح", "ستة مجالات مرتبة حسب ما تحبه"],
          },
          {
            en: ["Career direction quiz", "A degree and priorities", "Three directions and what to develop first"],
            ar: ["استبيان الاتجاه المهني", "تخصص وأولويات", "ثلاثة اتجاهات وما تطوره أولاً"],
          },
          {
            en: ["Skills gap check", "One job you already want", "Missing skills in order, and a plan"],
            ar: ["تحليل فجوة المهارات", "وظيفة محددة تريدها", "المهارات الناقصة مرتبة مع خطة"],
          },
        ],
      },
    ],
  },
  {
    id: "how-they-work",
    heading: {
      en: "How the tools reach their answers",
      ar: "كيف تصل الأدوات إلى نتائجها؟",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Every tool follows fixed rules: it counts words, compares lists, adds up points or fills in a template. The same answers always give the same result, and each page shows how it works. A tool cannot understand your story, judge whether something is true or know what an employer is thinking.",
          ar: "تتبع كل أداة قواعد ثابتة: تعدّ الكلمات أو تقارن القوائم أو تجمع النقاط أو تملأ قالباً. الإجابات نفسها تعطي النتيجة نفسها دائماً، وتوضح كل صفحة طريقة عملها. لكن الأداة لا تفهم قصتك، ولا تحكم على صحة ما كتبته، ولا تعرف ما يفكر فيه صاحب العمل.",
        },
      },
      {
        type: "paragraph",
        text: {
          en: "Use a result as a list of things to look at. If the tool and your own judgement disagree, ask a person who knows the field.",
          ar: "تعامل مع النتيجة على أنها قائمة أمور تستحق المراجعة. وإذا اختلفت الأداة مع تقديرك، فاسأل شخصاً يعرف المجال.",
        },
      },
    ],
  },
];

export const toolsHubFaqs: readonly FaqItem[] = [
  {
    question: { en: "Are all the tools free?", ar: "هل جميع الأدوات مجانية؟" },
    answer: {
      en: "Yes, all seven, including the full result. Our services, such as CV writing and job application support, are separate. You do not have to buy anything.",
      ar: "نعم، الأدوات السبع مجانية مع النتيجة الكاملة. أما خدماتنا، مثل كتابة السيرة الذاتية والمساعدة في التقديم على الوظائف، فهي منفصلة. ولست ملزماً بشراء أي شيء.",
    },
  },
  {
    question: {
      en: "Do you keep my CV or my answers?",
      ar: "هل تحتفظون بسيرتي أو إجاباتي؟",
    },
    answer: {
      en: "No. What you enter is sent to our server to work out the result, and the tools do not save it to a database. Close or refresh the page and it is gone. Each tool page explains what is sent.",
      ar: "لا. يُرسل ما تدخله إلى خادمنا لحساب النتيجة، ولا تحفظه الأدوات في قاعدة بيانات. أغلق الصفحة أو حدّثها فيختفي. وتوضح صفحة كل أداة ما يُرسل.",
    },
  },
  {
    question: {
      en: "Which tool should a fresh graduate start with?",
      ar: "بأي أداة يبدأ الخريج الجديد؟",
    },
    answer: {
      en: "If you know the job you want, start with the CV checker. If you do not, take the career test first, because a CV is hard to write without a target.",
      ar: "إذا كنت تعرف الوظيفة التي تريدها فابدأ بتقييم السيرة الذاتية. وإن لم تعرفها فابدأ باختبار الميول المهنية، لأن كتابة السيرة دون هدف أمر صعب.",
    },
  },
];
