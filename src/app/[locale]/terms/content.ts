import type { ContentSection } from "@/types/common";

export const termsSections: readonly ContentSection[] = [
  {
    id: "acceptance",
    heading: { en: "Using the site", ar: "استخدام الموقع" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "By using Wali Gran you agree to these terms. If you do not agree with them, please do not use the site.",
          ar: "باستخدامك واليجران فإنك توافق على هذه الشروط. إذا لم توافق عليها فالرجاء عدم استخدام الموقع.",
        },
      },
    ],
  },
  {
    id: "no-guarantee",
    heading: {
      en: "Guidance, not a guarantee",
      ar: "إرشاد لا ضمان",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Our articles, tools and services help you prepare and apply. Employers and universities make their own decisions. We do not guarantee a job, an interview, admission or any other result.",
          ar: "تساعدك مقالاتنا وأدواتنا وخدماتنا على الاستعداد والتقديم، أما القرار فلجهات التوظيف والجامعات. ولا نضمن وظيفة أو مقابلة أو قبولاً أو أي نتيجة أخرى.",
        },
      },
      {
        type: "paragraph",
        text: {
          en: "The career tools follow fixed rules and can miss things. Check their results, and confirm important facts such as requirements and deadlines with the official source before you rely on them.",
          ar: "تعمل الأدوات المهنية وفق قواعد ثابتة وقد يفوتها شيء. راجع نتائجها، وتأكد من المعلومات المهمة كالشروط والمواعيد من المصدر الرسمي قبل الاعتماد عليها.",
        },
      },
    ],
  },
  {
    id: "applications",
    heading: {
      en: "When we apply for jobs for you",
      ar: "عندما نقدّم على الوظائف نيابةً عنك",
    },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "We submit an application only after you approve that job.",
            "The information you give us must be true and up to date. Check your CV before it is sent, because it goes out in your name.",
            "We have no influence over the employer’s decision, and we do not represent the employer.",
          ],
          ar: [
            "لا نرسل أي طلب إلا بعد موافقتك على تلك الوظيفة.",
            "يجب أن تكون المعلومات التي تقدمها لنا صحيحة ومحدّثة. راجع سيرتك قبل إرسالها لأنها تُرسل باسمك.",
            "ليس لنا تأثير في قرار جهة التوظيف، ولا نمثلها.",
          ],
        },
      },
    ],
  },
  {
    id: "prices",
    heading: { en: "Prices and scope", ar: "الأسعار ونطاق العمل" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "The pricing page shows what each service costs and includes. We agree the scope and the price with you before work starts. Extra or much larger work may need a separate quote, which you can accept or decline.",
          ar: "توضح صفحة الأسعار تكلفة كل خدمة وما تشمله. ونتفق معك على النطاق والسعر قبل بدء العمل. وقد يحتاج العمل الإضافي أو الأكبر بكثير إلى عرض سعر منفصل يمكنك قبوله أو رفضه.",
        },
      },
      {
        type: "links",
        items: [
          { href: "/pricing", label: { en: "See all prices", ar: "عرض كل الأسعار" } },
        ],
      },
    ],
  },
  {
    id: "academic-work",
    heading: { en: "Graduation projects", ar: "مشاريع التخرج" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "We give guidance, reviews and feedback. You remain responsible for completing and submitting your assessed work, and for following your university’s rules.",
          ar: "نقدم الإرشاد والمراجعة والملاحظات. وتبقى أنت مسؤولاً عن إنجاز عملك المقيَّم وتسليمه، وعن الالتزام بأنظمة جامعتك.",
        },
      },
    ],
  },
  {
    id: "your-content",
    heading: {
      en: "What you send and upload",
      ar: "ما ترسله وترفعه",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Send only information and documents you have the right to share. Leave out passwords, ID numbers, financial details and private information about other people. Read every document or result yourself before you use it.",
          ar: "أرسل فقط المعلومات والملفات التي يحق لك مشاركتها. ولا ترسل كلمات مرور أو أرقام هوية أو بيانات مالية أو معلومات خاصة بغيرك. واقرأ كل مستند أو نتيجة بنفسك قبل استخدامها.",
        },
      },
      {
        type: "links",
        items: [
          {
            href: "/privacy",
            label: { en: "How we handle your data", ar: "كيف نتعامل مع بياناتك" },
          },
        ],
      },
    ],
  },
  {
    id: "acceptable-use",
    heading: { en: "What is not allowed", ar: "ما لا يُسمح به" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Do not use the site for anything unlawful or harmful, to disrupt it, to send malicious content, or to try to reach systems or information that are not yours.",
          ar: "لا تستخدم الموقع لأي غرض مخالف للأنظمة أو ضار، أو لتعطيله، أو لإرسال محتوى خبيث، أو لمحاولة الوصول إلى أنظمة أو معلومات لا تخصك.",
        },
      },
    ],
  },
  {
    id: "our-content",
    heading: { en: "Our content and brand", ar: "محتوانا وعلامتنا" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "The text, design, brand and software of this site are protected by intellectual property rights unless we say otherwise. The names of companies, universities and other organisations belong to them, and mentioning them does not mean they are connected with us.",
          ar: "نصوص الموقع وتصميمه وعلامته وبرمجياته محمية بحقوق الملكية الفكرية ما لم نذكر غير ذلك. وأسماء الشركات والجامعات والجهات الأخرى ملك لأصحابها، وذكرها لا يعني ارتباطها بنا.",
        },
      },
    ],
  },
  {
    id: "availability",
    heading: { en: "Availability and liability", ar: "توفر الخدمة والمسؤولية" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "We may change, pause or stop parts of the site for maintenance, development, security or other practical reasons. Wali Gran is not responsible for decisions made only on the basis of general content or automatic tool results.",
          ar: "قد نغيّر أجزاء من الموقع أو نوقفها مؤقتاً أو نهائياً لأسباب تتعلق بالصيانة أو التطوير أو الأمان أو التشغيل. ولا تتحمل واليجران مسؤولية القرارات المبنية فقط على المحتوى العام أو نتائج الأدوات الآلية.",
        },
      },
    ],
  },
  {
    id: "changes",
    heading: { en: "Changes to these terms", ar: "تعديل هذه الشروط" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "We may update these terms and will change the date at the top when we do. If you keep using the site after an update, you accept the new version.",
          ar: "قد نحدّث هذه الشروط، وعندها نغيّر التاريخ في أعلى الصفحة. واستمرارك في استخدام الموقع بعد التحديث يعني قبولك النسخة الجديدة.",
        },
      },
      {
        type: "links",
        items: [
          {
            href: "/contact",
            label: { en: "Ask about these terms", ar: "اسأل عن هذه الشروط" },
          },
        ],
      },
    ],
  },
];
