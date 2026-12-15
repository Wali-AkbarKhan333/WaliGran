import type { CompanyRoute } from "@/content/companies/company-route";
import type { GuideContent } from "@/types/common";

export const sabicRoute: CompanyRoute = {
  title: {
    en: "How to apply to SABIC: co-op, Tamheer and jobs",
    ar: "التقديم على سابك: التدريب التعاوني وتمهير والوظائف",
  },
  intro: {
    en: "At SABIC your route depends on your stage of study, and two of the student routes start outside the company: one with your university, one with the Human Resources Development Fund.",
    ar: "يعتمد طريقك إلى سابك على مرحلتك الدراسية، ويبدأ اثنان من مسارات الطلاب والخريجين من خارج الشركة: أحدهما من جامعتك، والآخر من صندوق تنمية الموارد البشرية.",
  },
  portal: { url: "https://jobs.sabic.com/", display: "jobs.sabic.com" },
  doorsTitle: { en: "Where do you start?", ar: "من أين تبدأ؟" },
  doors: [
    {
      who: { en: "Finishing high school", ar: "في نهاية الثانوية" },
      route: {
        en: "Scholarship or operator training (Tadarruj)",
        ar: "الابتعاث أو تدريب المشغلين (تدرج)",
      },
    },
    {
      who: { en: "Final-year student", ar: "طالب في السنة الأخيرة" },
      route: {
        en: "Co-op, nominated by your university",
        ar: "التدريب التعاوني بترشيح الجامعة",
      },
    },
    {
      who: { en: "Saudi graduate", ar: "خريج سعودي" },
      route: {
        en: "Tamheer or the Early Career Program",
        ar: "تمهير أو برنامج المسار المهني المبكر",
      },
    },
    {
      who: { en: "Experienced", ar: "صاحب خبرة" },
      route: { en: "Open jobs on the portal", ar: "الوظائف المعلنة في البوابة" },
    },
  ],
  independence: {
    en: "Wali Gran is an independent career service with no link to SABIC. We do not collect applications for the company or sell training places. Apply through SABIC’s own careers site, and treat any request to pay SABIC, or someone claiming to represent it, for a job as a warning sign. What you pay us covers our help with your CV and application, and does not affect SABIC’s decision.",
    ar: "واليجران خدمة مهنية مستقلة لا صلة لها بسابك. لا نستقبل الطلبات نيابة عن الشركة ولا نبيع مقاعد تدريب. قدّم عبر موقع التوظيف الرسمي لسابك، واعتبر أي طلب للدفع لسابك أو لمن يدّعي تمثيلها مقابل وظيفة علامة تحذير. وما تدفعه لنا هو مقابل مساعدتك في السيرة والتقديم، ولا يؤثر في قرار سابك.",
  },
  stagesTitle: {
    en: "From nomination to the first day",
    ar: "من الترشيح إلى أول يوم",
  },
  stagesIntro: {
    en: "SABIC publishes conditions and not a numbered list of stages. We put the published conditions in the order you will usually need them.",
    ar: "تعلن سابك الشروط ولا تنشر قائمة مرقمة بالمراحل. رتّبنا الشروط المعلنة بالترتيب الذي ستحتاج إليه عادة.",
  },
  lines: [
    {
      name: { en: "Co-op training", ar: "التدريب التعاوني" },
      stops: {
        en: [
          "University nominates you",
          "Apply in the registration period",
          "Pass SABIC’s selection tests",
          "Be medically fit",
          "Train for 3 to 6 months",
        ],
        ar: [
          "ترشيح من الجامعة",
          "التقديم خلال فترة التسجيل",
          "اجتياز اختبارات القبول",
          "اللياقة الطبية",
          "تدريب من 3 إلى 6 أشهر",
        ],
      },
    },
    {
      name: {
        en: "Operator training for high school graduates",
        ar: "تدريب المشغلين لخريجي الثانوية",
      },
      stops: {
        en: [
          "Saudi, under 24, with a high school certificate",
          "Level test",
          "Personal interview",
          "Medical examination",
          "Full-time training",
        ],
        ar: [
          "سعودي، أقل من 24 سنة، وشهادة ثانوية",
          "اختبار القبول",
          "المقابلة الشخصية",
          "الفحص الطبي",
          "تدريب بتفرغ كامل",
        ],
      },
    },
  ],
  stagesNote: {
    en: "Jobs for experienced people depend on the role, and the job ad is the only reliable description. If nothing fits today, SABIC’s site offers a Talent Community you can join for future openings.",
    ar: "أما وظائف ذوي الخبرة فتختلف بحسب الدور، والإعلان نفسه هو الوصف الموثوق الوحيد. وإن لم تجد ما يناسبك اليوم، يتيح موقع سابك الانضمام إلى «مجتمع المواهب» للفرص القادمة.",
  },
  relatedTitle: {
    en: "Useful next steps for a chemicals career",
    ar: "خطوات مفيدة للعمل في الكيماويات",
  },
  related: [
    {
      href: "/cities/dammam",
      title: {
        en: "Jubail and the Eastern Province",
        ar: "الجبيل والمنطقة الشرقية",
      },
      description: {
        en: "Where the plants are, and what shift work means for where you live.",
        ar: "مواقع المصانع، وأثر المناوبات في اختيار السكن.",
      },
    },
    {
      href: "/companies/saudi-aramco",
      title: { en: "Compare with Saudi Aramco", ar: "قارن مع أرامكو السعودية" },
      description: {
        en: "Its own internship and graduate routes, with separate applications.",
        ar: "لها تدريب ومسار خريجين خاص بها وطلبات مستقلة.",
      },
    },
    {
      href: "/universities/king-fahd-university-petroleum-minerals",
      title: { en: "KFUPM career guide", ar: "دليل جامعة الملك فهد المهني" },
      description: {
        en: "For chemical, mechanical and materials students.",
        ar: "لطلاب الهندسة الكيميائية والميكانيكية والمواد.",
      },
    },
    {
      href: "/solutions/final-year-project-guidance",
      title: { en: "Graduation project guidance", ar: "إرشاد مشروع التخرج" },
      description: {
        en: "Choose a project an industrial employer understands.",
        ar: "اختر مشروعاً تفهمه جهة صناعية.",
      },
    },
  ],
  cta: {
    title: {
      en: "Turn your lab and plant hours into a strong CV",
      ar: "حوّل ساعات المختبر والمصنع إلى سيرة قوية",
    },
    description: {
      en: "Send us your CV and the SABIC role or programme you have in mind. We will show you what to change before you apply on the company’s site.",
      ar: "أرسل لنا سيرتك والوظيفة أو البرنامج الذي تستهدفه في سابك، ونوضح لك ما ينبغي تعديله قبل التقديم في موقع الشركة.",
    },
  },
  whatsappMessage: {
    en: "Hello, I want to apply to SABIC and would like your help with my CV.",
    ar: "السلام عليكم، أريد التقديم على سابك وأرغب في مساعدتكم في السيرة الذاتية.",
  },
  compare: {
    field: {
      en: "Chemistry, process and mechanical engineering, supply chain",
      ar: "الكيمياء وهندسة العمليات والميكانيكا وسلاسل الإمداد",
    },
    student: {
      en: "Co-op, by university nomination",
      ar: "التدريب التعاوني بترشيح الجامعة",
    },
    graduate: {
      en: "Tamheer, Early Career Program",
      ar: "تمهير وبرنامج المسار المهني المبكر",
    },
    grades: {
      en: "Co-op: 2.5 of 4 or 3.5 of 5",
      ar: "للتدريب التعاوني: 2.5 من 4 أو 3.5 من 5",
    },
    places: {
      en: "Riyadh, Jubail and Yanbu",
      ar: "الرياض والجبيل وينبع",
    },
  },
};

export const sabicGuide: Required<GuideContent> = {
  guide: [
    {
      id: "programmes",
      heading: {
        en: "SABIC programmes by stage of study",
        ar: "برامج سابك بحسب مرحلتك الدراسية",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "SABIC student and graduate programmes in Saudi Arabia",
            ar: "برامج سابك للطلاب والخريجين في السعودية",
          },
          head: {
            en: ["Programme", "What it is", "Who it is for"],
            ar: ["البرنامج", "ما هو", "لمن"],
          },
          rows: [
            {
              en: [
                "Cooperative Training (Co-op)",
                "3 to 6 months of training that counts towards your degree",
                "Final-year students nominated by their university, GPA 2.5 of 4 or 3.5 of 5, not yet graduated",
              ],
              ar: [
                "التدريب التعاوني",
                "تدريب من 3 إلى 6 أشهر يُحتسب ضمن متطلبات التخرج",
                "طلاب السنة الأخيرة المرشحون من جامعاتهم بمعدل 2.5 من 4 أو 3.5 من 5 ولم يتخرجوا بعد",
              ],
            },
            {
              en: [
                "Tamheer",
                "On-the-job training run with the Human Resources Development Fund",
                "Saudi graduates who meet the Fund’s conditions and pass SABIC’s tests",
              ],
              ar: [
                "تمهير",
                "تدريب على رأس العمل بالتعاون مع صندوق تنمية الموارد البشرية",
                "الخريجون السعوديون المستوفون لشروط الصندوق مع اجتياز اختبارات سابك",
              ],
            },
            {
              en: [
                "Early Career Program",
                "One to two years in six-month rotations, according to SABIC’s brochure",
                "New graduates with a relevant bachelor’s degree and fluent English",
              ],
              ar: [
                "برنامج المسار المهني المبكر",
                "من سنة إلى سنتين بتناوب كل 6 أشهر، بحسب كتيب سابك",
                "خريجون جدد ببكالوريوس في تخصص مناسب وإنجليزية بطلاقة",
              ],
            },
            {
              en: [
                "Scholarship Program",
                "Full scholarship at local and international universities",
                "Science-stream high school graduates with 90% or more and aged up to 20; also some current university students",
              ],
              ar: [
                "برنامج الابتعاث",
                "ابتعاث كامل في جامعات محلية وعالمية",
                "خريجو الثانوية (المسار العلمي) بمعدل 90% فأعلى وعمر لا يتجاوز 20 سنة، وبعض الطلبة الجامعيين الحاليين",
              ],
            },
            {
              en: [
                "Operators and technicians (Tadarruj)",
                "Basic training for frontline plant jobs",
                "Saudi high school graduates under 24, with priority for the current year’s graduates",
              ],
              ar: [
                "المشغلون والفنيون (تدرج)",
                "تدريب أساسي للعمل في المصانع",
                "خريجو الثانوية السعوديون دون 24 سنة، والأولوية لخريجي العام الحالي",
              ],
            },
          ],
        },
        {
          type: "note",
          text: {
            en: "SABIC’s programme page is updated from time to time and the Early Career brochure is an older document. Read the conditions on the official page in the week you apply.",
            ar: "تحدّث سابك صفحة البرامج من وقت إلى آخر، وكتيب المسار المهني المبكر وثيقة أقدم. راجع الشروط في الصفحة الرسمية في الأسبوع الذي تقدّم فيه.",
          },
        },
      ],
    },
    {
      id: "coop",
      heading: {
        en: "Getting a SABIC co-op place: start at your university",
        ar: "التدريب التعاوني في سابك يبدأ من جامعتك",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "SABIC’s conditions ask for a nomination from your university, so an application on the website is not enough alone. The nomination comes first.",
            ar: "تشترط سابك ترشيح الجامعة، لذلك لا يكفي التقديم في الموقع وحده. الترشيح هو الخطوة الأولى.",
          },
        },
        {
          type: "steps",
          items: {
            en: [
              "Two terms before training, ask your department’s training coordinator whether it nominates students to SABIC, how many, and by what date.",
              "Ask for the rule used to choose. If it is GPA alone, know your position. If projects count, prepare a one-page summary.",
              "Check that co-op is a graduation requirement in your plan. SABIC asks for this.",
              "Watch the careers page for the registration period and apply there as well, with the same name and student details as the nomination.",
              "Have a second company ready. A nomination gives you a chance to be selected and nothing more.",
            ],
            ar: [
              "قبل التدريب بفصلين، اسأل منسق التدريب في قسمك: هل يرشح الطلاب لسابك؟ وكم عددهم؟ وما الموعد النهائي؟",
              "اسأل عن معيار الاختيار. إن كان المعدل وحده فاعرف ترتيبك، وإن كانت المشاريع تُحتسب فجهّز ملخصاً من صفحة واحدة.",
              "تأكد أن التدريب التعاوني متطلب تخرج في خطتك، فسابك تشترط ذلك.",
              "تابع صفحة الوظائف لمعرفة فترة التسجيل وقدّم فيها أيضاً، بالاسم والبيانات نفسها الواردة في الترشيح.",
              "جهّز جهة ثانية. فالترشيح يمنحك فرصة للاختيار لا أكثر.",
            ],
          },
        },
      ],
    },
    {
      id: "backgrounds",
      heading: {
        en: "Which backgrounds fit, and what to put forward",
        ar: "التخصصات المناسبة وما تبرزه في كل منها",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "SABIC is a chemicals manufacturer with its head office and a technology centre in Riyadh and its main plants in Jubail and Yanbu. Saudi Aramco owns 70% of it, but hiring is separate. The Early Career brochure names manufacturing, engineering and projects, finance, IT, procurement and supply chain.",
            ar: "سابك شركة لتصنيع الكيماويات، مقرها الرئيس ومركز للتقنية في الرياض، ومصانعها الرئيسية في الجبيل وينبع. تملك أرامكو السعودية 70% منها، لكن التوظيف مستقل. ويذكر كتيب المسار المهني المبكر مجالات التصنيع والهندسة والمشاريع والمالية والتقنية والمشتريات وسلاسل الإمداد.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Chemical engineering and chemistry: the process or analysis you ran, the instrument, and how you checked the result.",
              "Mechanical, electrical and instrumentation: equipment you have opened, tested or drawn, with the standard used.",
              "Supply chain and procurement: a stock, price or delivery problem you measured.",
              "IT and data: a system linked to operations, such as a maintenance dashboard, before a general website.",
              "Finance: cost, variance or inventory work, which is closer to a manufacturer than stock-market projects.",
            ],
            ar: [
              "الهندسة الكيميائية والكيمياء: العملية أو التحليل الذي نفذته، والجهاز، وكيف تحققت من النتيجة.",
              "الميكانيكا والكهرباء والأجهزة الدقيقة: معدات فككتها أو اختبرتها أو رسمتها مع المعيار المستخدم.",
              "سلاسل الإمداد والمشتريات: مشكلة في المخزون أو السعر أو التوريد قستها بالأرقام.",
              "التقنية والبيانات: نظام يخدم التشغيل مثل لوحة متابعة الصيانة قبل أي موقع إلكتروني عام.",
              "المالية: أعمال التكاليف والانحرافات والمخزون، فهي أقرب إلى شركة صناعية من مشاريع سوق الأسهم.",
            ],
          },
        },
        {
          type: "compare",
          before: {
            en: "Good knowledge of laboratory equipment and chemicals.",
            ar: "معرفة جيدة بأجهزة المختبر والمواد الكيميائية.",
          },
          after: {
            en: "Ran 40 gas chromatography samples for a polymer course project. Repeated every fifth sample and reported the error range (example).",
            ar: "حللت 40 عينة بجهاز كروماتوغرافيا الغاز في مشروع لمادة البوليمرات، وأعدت تحليل كل عينة خامسة وذكرت نطاق الخطأ (مثال توضيحي).",
          },
        },
      ],
    },
    {
      id: "interview",
      heading: {
        en: "Questions to prepare for, and errors to avoid",
        ar: "أسئلة تستعد لها وأخطاء تتجنبها",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "These are practice questions written by us for an industrial employer. They are not leaked or official questions.",
            ar: "هذه أسئلة تدريبية كتبناها لجهة عمل صناعية، وليست أسئلة رسمية أو مسربة.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Explain a process from your studies to someone outside your field, in one minute.",
              "Tell us about a time when you stopped or questioned an unsafe step.",
              "A measurement looks wrong, but the shift is under pressure. What do you do?",
              "Would you work rotating shifts in Jubail or Yanbu? Decide your honest answer now.",
            ],
            ar: [
              "اشرح عملية درستها لشخص من خارج تخصصك في دقيقة واحدة.",
              "حدثنا عن موقف أوقفت فيه خطوة غير آمنة أو اعترضت عليها.",
              "قراءة تبدو خاطئة والمناوبة تحت ضغط، ماذا تفعل؟",
              "هل تقبل العمل بالمناوبات في الجبيل أو ينبع؟ احسم إجابتك الصادقة من الآن.",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "Common errors: sending the same CV to SABIC and to a bank, writing “safety” as a skill with no training behind it, missing the nomination date, and applying for a role abroad by accident. The portal lists jobs worldwide, so filter by country.",
            ar: "أخطاء متكررة: إرسال السيرة نفسها إلى سابك وإلى بنك، وكتابة «السلامة» ضمن المهارات دون دورة تثبتها، وتفويت موعد الترشيح، والتقديم بالخطأ على وظيفة خارج المملكة. فالبوابة تعرض وظائف الشركة حول العالم، لذلك حدد الدولة أولاً.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/tools/interview-coach",
              label: { en: "Practise interview answers", ar: "تدرب على إجابات المقابلة" },
            },
            {
              href: "/solutions/cv-writing",
              label: { en: "CV writing", ar: "كتابة السيرة الذاتية" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I apply for SABIC co-op without a university nomination?",
        ar: "هل يمكن التقديم على التدريب التعاوني في سابك دون ترشيح الجامعة؟",
      },
      answer: {
        en: "The published conditions say the student must be nominated by the university or college. If yours does not nominate to SABIC, ask whether it can send a request, and plan another company at the same time.",
        ar: "تنص الشروط المعلنة على أن يكون الطالب مرشحاً من جامعته أو كليته. إن كانت جامعتك لا ترشح لسابك فاسأل هل يمكنها إرسال طلب، وخطط لجهة أخرى في الوقت نفسه.",
      },
    },
    {
      question: {
        en: "Does Tamheer at SABIC lead to a job?",
        ar: "هل ينتهي تمهير في سابك بالتوظيف؟",
      },
      answer: {
        en: "It can, but it is not promised. SABIC’s 2025 community disclosure says candidates may be considered for employment based on feedback from the business. Treat it as a long working interview and ask for feedback every month.",
        ar: "قد يحدث ذلك لكنه غير مضمون. يذكر إفصاح سابك المجتمعي لعام 2025 أن المتدربين قد يُنظر في توظيفهم بناءً على تقييم الإدارات. تعامل معه كمقابلة عمل طويلة، واطلب تقييماً كل شهر.",
      },
    },
    {
      question: {
        en: "If I apply to Aramco, am I considered for SABIC too?",
        ar: "هل يكفي التقديم في أرامكو للنظر في طلبي لدى سابك؟",
      },
      answer: {
        en: "Do not rely on it. SABIC has its own careers site and its own programmes, so send a separate application with a CV written for chemicals manufacturing.",
        ar: "لا تعتمد على ذلك. لسابك موقع توظيف وبرامج خاصة بها، لذلك أرسل طلباً مستقلاً بسيرة مكتوبة لقطاع تصنيع الكيماويات.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "SABIC: students and fresh graduates, Middle East and Africa",
        ar: "سابك: الطلاب والخريجون",
      },
      url: "https://www.sabic.com/en/careers/middle-east-africa/students-and-fresh-graduates",
    },
    {
      label: { en: "SABIC: careers", ar: "سابك: الوظائف" },
      url: "https://www.sabic.com/en/careers",
    },
    {
      label: {
        en: "SABIC: Early Career Program brochure (PDF)",
        ar: "سابك: كتيب برنامج المسار المهني المبكر (PDF)",
      },
      url: "https://www.sabic.com/en/Images/early_career_programs_tcm12-15532_tcm1010-5417.pdf",
    },
    {
      label: {
        en: "SABIC: community engagement summary 2025 (PDF)",
        ar: "سابك: ملخص المشاركة المجتمعية 2025 (PDF)",
      },
      url: "https://www.sabic.com/en/Images/SABIC-Community-Engagement-Summary-2025_tcm1010-49446.pdf",
    },
    {
      label: {
        en: "SABIC: about the company",
        ar: "سابك: نبذة عن الشركة",
      },
      url: "https://www.sabic.com/en/about",
    },
    {
      label: {
        en: "SABIC: ownership and corporate profile",
        ar: "سابك: الملكية ولمحة عن الشركة",
      },
      url: "https://www.sabic.com/en/about/corporate-profile/sabic-at-a-glance",
    },
  ],
};
