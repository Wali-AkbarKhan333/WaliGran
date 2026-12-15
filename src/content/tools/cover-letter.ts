import type { CareerTool } from "@/types/career-tool";

export const coverLetter: CareerTool = {
  id: "tool-cover-letter",
  slug: "cover-letter",
  status: "published",
  name: { en: "Cover letter builder", ar: "إنشاء خطاب تقديم" },
  shortName: { en: "Cover letter builder", ar: "خطاب التقديم" },
  summary: {
    en: "Finish four sentences and get a complete cover letter you can edit and copy, in English or Arabic.",
    ar: "أكمل أربع جمل واحصل على خطاب تقديم كامل تعدّله وتنسخه، بالعربية أو الإنجليزية.",
  },
  description: {
    en: "A free template-based builder that puts your own words into a formal cover letter.",
    ar: "أداة مجانية تضع كلماتك في قالب خطاب تقديم رسمي.",
  },
  category: "application-support",
  categoryLabel: { en: "Applications", ar: "التقديم على الوظائف" },
  interaction: "guided-generator",
  interactionLabel: { en: "Guided builder", ar: "إنشاء موجّه" },
  availability: "available",
  availabilityLabel: { en: "Available", ar: "متاح" },
  inputs: [],
  outputs: [],
  steps: [],
  benefits: {
    en: ["Creates a cover letter draft", "Checks the letter for key terms"],
    ar: ["ينشئ مسودة خطاب تقديم", "يتحقق من مصطلحات الإعلان في الخطاب"],
  },
  suitableFor: {
    en: ["Anyone asked for a cover letter", "Graduates writing a first letter"],
    ar: ["كل من طُلب منه خطاب تقديم", "الخريجون الذين يكتبون أول خطاب"],
  },
  privacyNotes: {
    en: [
      "Your name, the company and your four sentences go to our server, which returns the letter. They are not saved to a database.",
      "The key terms from the ad and your edits to the draft stay in your browser.",
      "There is no copy on our side, so we cannot recover a letter after you close the page.",
      "Leave out confidential details about a current or past employer.",
    ],
    ar: [
      "يُرسل اسمك واسم الشركة وجملك الأربع إلى خادمنا ليعود إليك الخطاب، ولا تُحفظ في قاعدة بيانات.",
      "تبقى مصطلحات الإعلان وتعديلاتك على المسودة داخل متصفحك.",
      "لا توجد نسخة لدينا، لذلك لا يمكننا استعادة الخطاب بعد إغلاق الصفحة.",
      "لا تكتب معلومات سرية عن جهة عمل حالية أو سابقة.",
    ],
  },
  limitations: {
    en: [
      "Whether your example is the right one for this employer.",
      "What the company does. The tool never looks it up, so the fact about them has to come from you.",
      "Grammar. Your words are inserted exactly as typed.",
      "Originality. Other people get the same fixed sentences, so edit them.",
    ],
    ar: [
      "إن كان مثالك هو الأنسب لهذه الجهة.",
      "طبيعة عمل الشركة. لا تبحث الأداة عنها، فالمعلومة عنها يجب أن تأتي منك.",
      "سلامة اللغة. تُدرج كلماتك كما كتبتها تماماً.",
      "التميز. يحصل غيرك على الجمل الثابتة نفسها، لذلك عدّلها.",
    ],
  },
  guide: [
    {
      id: "what-to-write",
      heading: {
        en: "What to write in a cover letter",
        ar: "ماذا تكتب في خطاب التقديم؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "A cover letter answers one question your CV cannot: why you, for this job, at this company? It needs four short parts, and the builder asks for them in this order.",
            ar: "يجيب خطاب التقديم عن سؤال لا تجيب عنه السيرة: لماذا أنت، لهذه الوظيفة، في هذه الشركة؟ ويحتاج إلى أربعة أجزاء قصيرة تطلبها الأداة بهذا الترتيب.",
          },
        },
        {
          type: "table",
          caption: {
            en: "The four parts of the letter",
            ar: "الأجزاء الأربعة في الخطاب",
          },
          head: {
            en: ["Part", "Write", "Avoid"],
            ar: ["الجزء", "اكتب", "تجنب"],
          },
          rows: [
            {
              en: ["Background", "One field and where you gained it", "Your life story"],
              ar: ["الخلفية", "مجالاً واحداً وأين اكتسبته", "سرد قصة حياتك"],
            },
            {
              en: ["Skills", "Three skills the ad asks for", "A list of ten"],
              ar: ["المهارات", "ثلاث مهارات يطلبها الإعلان", "قائمة من عشر مهارات"],
            },
            {
              en: ["Proof", "One example with a result", "\"I am a hard worker\""],
              ar: ["الدليل", "مثالاً واحداً بنتيجته", "\"أنا شخص مجتهد\""],
            },
            {
              en: ["Reason", "Something true about this job", "\"Your esteemed company\""],
              ar: ["السبب", "أمراً حقيقياً يخص هذه الوظيفة", "\"شركتكم الموقرة\" دون سبب"],
            },
          ],
        },
      ],
    },
    {
      id: "strong-reason",
      heading: {
        en: "Example: a reason that sounds real",
        ar: "مثال: سبب يبدو حقيقياً",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "The reason is the part people copy most and the part a reader notices first. Connect one duty in the ad to something you have done. This example is invented.",
            ar: "السبب هو أكثر جزء يُنسخ من النماذج، وأول ما يلاحظه القارئ. اربط مهمة واحدة في الإعلان بشيء فعلته. وهذا مثال افتراضي.",
          },
        },
        {
          type: "compare",
          before: {
            en: "… because your company is a leader in its field and I want to develop my career.",
            ar: "… لأن شركتكم رائدة في مجالها وأرغب في تطوير مسيرتي المهنية.",
          },
          after: {
            en: "… because the role plans delivery routes, and my graduation project compared three ways to do that for a campus shop.",
            ar: "… لأن الوظيفة تشمل تخطيط مسارات التوصيل، وقد قارن مشروع تخرجي ثلاث طرق لذلك في متجر جامعي.",
          },
        },
      ],
    },
    {
      id: "edit-the-draft",
      heading: {
        en: "How to edit the draft in five minutes",
        ar: "كيف تعدّل المسودة في خمس دقائق؟",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Read the join between the fixed wording and your words. Change the small words until it flows.",
              "Cut any fixed sentence that adds nothing. Shorter is better than padded.",
              "Add one sentence about the company that could not be sent to another one.",
              "Write your phone number and email under your name.",
              "Save it with a clear file name, such as your name and the job title.",
            ],
            ar: [
              "اقرأ موضع التقاء الجمل الثابتة بكلماتك، وعدّل حروف الربط حتى يستقيم الكلام.",
              "احذف أي جملة ثابتة لا تضيف شيئاً. الخطاب القصير أفضل من المحشو.",
              "أضف جملة واحدة عن الشركة لا تصلح لإرسالها إلى غيرها.",
              "اكتب رقم جوالك وبريدك تحت اسمك.",
              "احفظه باسم واضح، مثل اسمك والمسمى الوظيفي.",
            ],
          },
        },
        {
          type: "note",
          text: {
            en: "Sending it by email? Put the first line in the subject field and the rest in the message. You rarely need to attach the same text again.",
            ar: "سترسله بالبريد؟ ضع السطر الأول في خانة الموضوع وبقية الخطاب في نص الرسالة. ونادراً ما تحتاج إلى إرفاق النص نفسه مرة أخرى.",
          },
        },
      ],
    },
    {
      id: "when-to-send",
      heading: {
        en: "Do you need a cover letter at all?",
        ar: "هل تحتاج إلى خطاب تقديم أصلاً؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Yes, if the ad asks for one or the form has a field for it.",
              "Yes, if your CV raises a question, such as a change of field or a gap.",
              "Yes, if you are writing to a company that has not advertised a job.",
              "No, if there is nowhere to put it. Spend the time on your CV instead.",
            ],
            ar: [
              "نعم، إذا طلبه الإعلان أو وُجدت له خانة في النموذج.",
              "نعم، إذا كانت سيرتك تثير سؤالاً، مثل تغيير المجال أو فترة انقطاع.",
              "نعم، إذا كنت تراسل شركة لم تعلن عن وظيفة.",
              "لا، إذا لم يكن له مكان. خصص الوقت لسيرتك بدلاً منه.",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "How long should a cover letter be?",
        ar: "كم يجب أن يكون طول خطاب التقديم؟",
      },
      answer: {
        en: "Keep it under one page. The draft from this tool is usually short enough for an email. Add detail only if it answers something the ad asks.",
        ar: "اجعله أقل من صفحة. وتكون مسودة هذه الأداة عادة قصيرة بما يناسب رسالة بريد. أضف تفاصيل فقط إذا كانت تجيب عن شيء يطلبه الإعلان.",
      },
    },
    {
      question: {
        en: "Should I write it in Arabic or English?",
        ar: "هل أكتبه بالعربية أم بالإنجليزية؟",
      },
      answer: {
        en: "Use the language of the job ad. If the ad is in both, use the one you would be comfortable speaking in the interview. The site language sets the letter language.",
        ar: "استخدم لغة الإعلان. وإن كان باللغتين فاختر اللغة التي ترتاح للتحدث بها في المقابلة. ولغة الموقع هي التي تحدد لغة الخطاب.",
      },
    },
    {
      question: {
        en: "Who do I address it to if there is no name?",
        ar: "إلى من أوجّه الخطاب إذا لم أعرف الاسم؟",
      },
      answer: {
        en: "\"Dear Hiring Manager\" is fine, and the draft already uses it. Do not guess a name or a title.",
        ar: "عبارة \"السيد/السيدة مسؤول التوظيف\" مناسبة، وهي موجودة في المسودة. لا تخمّن اسماً أو لقباً.",
      },
    },
    {
      question: {
        en: "Can I use the same letter for several jobs?",
        ar: "هل أستخدم الخطاب نفسه لعدة وظائف؟",
      },
      answer: {
        en: "Keep your background and skills, but change the example and the reason each time. Those two sentences show that you read the ad.",
        ar: "احتفظ بالخلفية والمهارات، وغيّر المثال والسبب في كل مرة. فهاتان الجملتان تثبتان أنك قرأت الإعلان.",
      },
    },
  ],
  estimatedMinutes: 6,
  requiresAccount: false,
  acceptsFileUpload: false,
  careerPathIds: [],
  industryIds: [],
  solutionIds: ["solution-cover-letter-writing"],
  resourceIds: ["resource-resume-guide"],
  relatedToolIds: ["tool-ats-scanner", "tool-cv-analyzer"],
  featured: false,
  displayOrder: 5,
  seo: {
    title: {
      en: "Free Cover Letter Builder You Can Edit | Wali Gran",
      ar: "إنشاء خطاب تقديم على وظيفة مجاناً | واليجران",
    },
    description: {
      en: "Build a cover letter for free: finish four sentences, edit the draft and copy it. Includes what to write, a real-sounding example and final checks.",
      ar: "أنشئ خطاب تقديم على وظيفة مجاناً: أكمل أربع جمل، ثم عدّل المسودة وانسخها. مع شرح ما تكتبه ومثال واضح ومراجعة أخيرة قبل الإرسال.",
    },
  },
  publishedAt: "2026-08-02T00:00:00.000Z",
  updatedAt: "2026-12-15T00:00:00.000Z",
  reviewedAt: "2026-08-02T00:00:00.000Z",
};
