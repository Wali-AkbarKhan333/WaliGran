import type { CompanyRoute } from "@/content/companies/company-route";
import type { GuideContent } from "@/types/common";

export const aramcoRoute: CompanyRoute = {
  title: {
    en: "How to apply for a job at Saudi Aramco",
    ar: "طريقة التقديم على وظائف أرامكو السعودية",
  },
  intro: {
    en: "Saudi Aramco has a separate way in for school leavers, university students, graduates and experienced staff. Pick the right one first. Applying through the wrong one wastes the season.",
    ar: "لدى أرامكو السعودية مسار مستقل لخريجي الثانوية، وآخر لطلاب الجامعات، وآخر للخريجين، وآخر لأصحاب الخبرة. حدد مسارك أولاً، فالتقديم في المسار الخطأ يضيّع عليك الموسم.",
  },
  portal: { url: "https://careers.aramco.com/saudi/", display: "careers.aramco.com" },
  doorsTitle: { en: "Which door is yours?", ar: "أي مسار يناسبك؟" },
  doors: [
    {
      who: { en: "Finishing high school", ar: "في نهاية الثانوية" },
      route: {
        en: "College Degree Program or Apprenticeship",
        ar: "الابتعاث الجامعي أو برنامج التدرج",
      },
    },
    {
      who: { en: "Studying at university", ar: "طالب جامعي" },
      route: {
        en: "University Internship or College Continuation",
        ar: "التدريب الجامعي أو المتابعة الجامعية",
      },
    },
    {
      who: { en: "Graduate, under 3 years’ work", ar: "خريج بخبرة أقل من 3 سنوات" },
      route: { en: "Graduate applicants", ar: "المرشحون حديثو التخرج" },
    },
    {
      who: { en: "3 years’ work or more", ar: "خبرة 3 سنوات أو أكثر" },
      route: { en: "Experienced applicants", ar: "المرشحون ذوو الخبرة" },
    },
  ],
  independence: {
    en: "Wali Gran is an independent career service. We are not part of Saudi Aramco, do not represent it and have no say in its hiring. Apply only on its official site. Aramco states that it never asks for fees or payment at any stage of recruitment. What you pay us covers our help with your CV and application, and does not affect Aramco’s decision.",
    ar: "واليجران خدمة مهنية مستقلة. لسنا جزءاً من أرامكو السعودية ولا نمثلها ولا دور لنا في قرارات التوظيف لديها. قدّم عبر موقعها الرسمي فقط. وتؤكد أرامكو أنها لا تطلب أي رسوم أو مدفوعات في أي مرحلة من مراحل التوظيف. وما تدفعه لنا هو مقابل مساعدتك في السيرة والتقديم، ولا يؤثر في قرار أرامكو.",
  },
  stagesTitle: {
    en: "What happens after you apply",
    ar: "ماذا يحدث بعد التقديم؟",
  },
  stagesIntro: {
    en: "Aramco publishes different steps for different programmes. These are the steps on its own pages.",
    ar: "تعلن أرامكو خطوات مختلفة لكل برنامج، وهذه هي الخطوات كما وردت في صفحاتها.",
  },
  lines: [
    {
      name: {
        en: "University Internship Program",
        ar: "برنامج التدريب الجامعي",
      },
      stops: {
        en: [
          "Apply in the open window",
          "Data and eligibility check",
          "Initial nomination",
          "Sign the agreement, get your ID",
          "Orientation, then start",
        ],
        ar: [
          "التقديم خلال الفترة المعلنة",
          "مطابقة البيانات والأهلية",
          "الترشيح المبدئي",
          "توقيع العقد وإصدار البطاقة",
          "اللقاء التعريفي ثم المباشرة",
        ],
      },
    },
    {
      name: {
        en: "High school and diploma programmes",
        ar: "برامج خريجي الثانوية والدبلوم",
      },
      stops: {
        en: [
          "Apply in the open window",
          "English and math test",
          "Initial nomination",
          "Medical examination",
          "Sign the agreement, then start",
        ],
        ar: [
          "التقديم خلال الفترة المعلنة",
          "اختبار الإنجليزية والرياضيات",
          "الترشيح المبدئي",
          "الفحص الطبي",
          "توقيع العقد ثم المباشرة",
        ],
      },
    },
  ],
  stagesNote: {
    en: "For graduate and experienced jobs, Aramco’s pages describe creating a profile, applying, and logging in to follow your status. They do not list the later stages, so be wary of anyone who sells you “the exact Aramco stages”.",
    ar: "أما وظائف الخريجين وأصحاب الخبرة، فتذكر صفحات أرامكو إنشاء ملف شخصي والتقديم ومتابعة الحالة بتسجيل الدخول، ولا تذكر المراحل التالية. لذلك احذر ممن يبيعك «مراحل أرامكو بالتفصيل».",
  },
  relatedTitle: {
    en: "Prepare for the application",
    ar: "استعد للتقديم",
  },
  related: [
    {
      href: "/cities/dammam",
      title: {
        en: "Working in the Eastern Province",
        ar: "العمل في المنطقة الشرقية",
      },
      description: {
        en: "Dhahran, Jubail and the suppliers around Aramco, on a map.",
        ar: "الظهران والجبيل والشركات المحيطة بأرامكو على الخريطة.",
      },
    },
    {
      href: "/companies/sabic",
      title: { en: "Apply to SABIC too", ar: "قدّم على سابك أيضاً" },
      description: {
        en: "Similar majors, different programmes and conditions.",
        ar: "تخصصات متقاربة، وبرامج وشروط مختلفة.",
      },
    },
    {
      href: "/industries/energy",
      title: { en: "Energy careers", ar: "الوظائف في قطاع الطاقة" },
      description: {
        en: "Roles beyond the biggest name in the field.",
        ar: "أدوار خارج أكبر اسم في القطاع.",
      },
    },
    {
      href: "/solutions/interview-preparation",
      title: { en: "Interview preparation", ar: "التحضير للمقابلة" },
      description: {
        en: "Mock interviews are for recent graduates.",
        ar: "المقابلات التجريبية مخصصة لحديثي التخرج.",
      },
    },
  ],
  cta: {
    title: {
      en: "Get your application ready before the window opens",
      ar: "جهّز طلبك قبل فتح باب التقديم",
    },
    description: {
      en: "We can review your route, rewrite your CV and check your documents. The application itself goes through Aramco’s own site, and the decision is Aramco’s alone.",
      ar: "نراجع مسارك ونعيد كتابة سيرتك الذاتية ونتحقق من اكتمال مستنداتك. أما التقديم فيكون عبر موقع أرامكو، والقرار لأرامكو وحدها.",
    },
  },
  whatsappMessage: {
    en: "Hello, I want to prepare an application to Saudi Aramco and would like your help with my CV.",
    ar: "السلام عليكم، أريد تجهيز طلبي للتقديم على أرامكو السعودية وأرغب في مساعدتكم في السيرة الذاتية.",
  },
  compare: {
    field: {
      en: "Engineering, geoscience, computing, finance, law",
      ar: "الهندسة وعلوم الأرض والحاسب والمالية والقانون",
    },
    student: {
      en: "University Internship Program",
      ar: "برنامج التدريب الجامعي",
    },
    graduate: {
      en: "Graduate applicants: under 3 years’ experience",
      ar: "المرشحون حديثو التخرج: خبرة أقل من 3 سنوات",
    },
    grades: {
      en: "Graduates: 2.0 of 4 technical, 2.5 of 4 administrative",
      ar: "للخريجين: 2 من 4 للفنية، و2.5 من 4 للإدارية",
    },
    places: {
      en: "Dhahran and sites across the Kingdom",
      ar: "الظهران ومواقع في أنحاء المملكة",
    },
  },
};

export const aramcoGuide: Required<GuideContent> = {
  guide: [
    {
      id: "programmes",
      heading: {
        en: "Aramco programmes and their published conditions",
        ar: "برامج أرامكو وشروطها المعلنة",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Conditions change from one intake to the next. This table shows what Aramco’s site said on 15 December 2026. Open the programme page before you decide that you do or do not qualify.",
            ar: "تتغير الشروط من دفعة إلى أخرى. يعرض الجدول ما ورد في موقع أرامكو بتاريخ 15 ديسمبر 2026. افتح صفحة البرنامج قبل أن تحكم بأن الشروط تنطبق عليك أو لا.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Saudi Aramco programmes for Saudi applicants",
            ar: "برامج أرامكو السعودية للمتقدمين السعوديين",
          },
          head: {
            en: ["Programme", "For", "Main conditions"],
            ar: ["البرنامج", "الفئة", "أبرز الشروط"],
          },
          rows: [
            {
              en: [
                "College Degree Program (CDPNE)",
                "Grade 12 students; a scholarship abroad after a preparatory year in Dhahran",
                "School average 85% or more, Qudurat 90 or more, age up to 22 Hijri years",
              ],
              ar: [
                "برنامج الابتعاث الجامعي لخريجي الثانوية",
                "طلاب الصف الثالث الثانوي؛ ابتعاث للخارج بعد سنة تحضيرية في الظهران",
                "معدل 85% فأعلى، وقدرات 90 فأعلى، وعمر لا يتجاوز 22 سنة هجرية",
              ],
            },
            {
              en: [
                "Apprenticeship Program (APNE)",
                "High school graduates; training for operator, technician and clerk jobs",
                "School average 75, Qudurat 72, age up to 24 Hijri years",
              ],
              ar: [
                "برنامج التدرج للمرحلة الثانوية",
                "خريجو الثانوية؛ تأهيل لوظائف التشغيل والصيانة والأعمال الكتابية",
                "معدل 75، وقدرات 72، وعمر لا يتجاوز 24 سنة هجرية",
              ],
            },
            {
              en: [
                "Vocational College Graduates (VCGNE)",
                "Diploma holders from listed colleges and majors",
                "GPA 2.0 of 4 or 3.0 of 5, age up to 28 Hijri years, within 3 years of the diploma",
              ],
              ar: [
                "برنامج التدرج للخريجين من الكليات",
                "حملة الدبلوم من كليات وتخصصات محددة",
                "معدل 2 من 4 أو 3 من 5، وعمر لا يتجاوز 28 سنة هجرية، وخلال 3 سنوات من التخرج",
              ],
            },
            {
              en: [
                "University Internship Program (UIP)",
                "Students who must train before they graduate",
                "GPA 2.0 of 4 technical or 2.5 of 4 non-technical, at least 8 weeks, no classes meanwhile",
              ],
              ar: [
                "برنامج التدريب الجامعي",
                "طلاب يشترط تخصصهم التدريب قبل التخرج",
                "معدل 2 من 4 للتخصصات الفنية أو 2.5 من 4 لغيرها، ومدة 8 أسابيع على الأقل دون دراسة مواد",
              ],
            },
            {
              en: [
                "College Continuation Program",
                "Full-time bachelor students already at university; a scholarship",
                "GPA 2.5 of 4 and at least 30 credits, 9 of them in the major",
              ],
              ar: [
                "برنامج المتابعة الجامعية",
                "طلاب بكالوريوس منتظمون؛ منحة دراسية",
                "معدل 2.5 من 4، وإنهاء 30 ساعة على الأقل منها 9 في التخصص",
              ],
            },
            {
              en: [
                "Graduate applicants",
                "Bachelor’s or higher, under 3 years’ experience",
                "GPA 2.0 of 4 technical or 2.5 of 4 administrative, full-time study",
              ],
              ar: [
                "المرشحون حديثو التخرج",
                "بكالوريوس أو أعلى بخبرة أقل من 3 سنوات",
                "معدل 2 من 4 للتخصصات الفنية أو 2.5 من 4 للإدارية، ودراسة بدوام كامل",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "apply",
      heading: {
        en: "Apply step by step",
        ar: "خطوات التقديم",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Open aramco.com, then Careers, then “For Saudi applicants”, and choose graduates, experienced or student programs. Starting there takes you to the right form.",
              "Create a profile with an email you will still use in a year. Older accounts were not carried over for experienced applicants: the site asks them to make a new one.",
              "Upload clear copies: national ID, the latest official transcript and, for the internship, a university letter giving the purpose and length of the training.",
              "Engineers: attach proof of Saudi Council of Engineers registration. Aramco asks for it from all engineering applicants.",
              "Set a job alert on the careers site and check the programme page weekly, because windows are announced there.",
              "Log in to follow your status. Keep your phone and email the same until you get an answer.",
            ],
            ar: [
              "افتح موقع أرامكو ثم «الوظائف» ثم «التقديم للسعوديين»، واختر الخريجين أو ذوي الخبرة أو برامج الطلبة. البدء من هناك يوصلك إلى النموذج الصحيح.",
              "أنشئ ملفاً ببريد إلكتروني ستبقى تستخدمه بعد سنة. وإن كنت من ذوي الخبرة ولديك حساب قديم، فالموقع يطلب إنشاء حساب جديد بعد تغيير النظام.",
              "ارفع نسخاً واضحة: الهوية الوطنية وآخر سجل أكاديمي رسمي، وللتدريب الجامعي خطاب من الجامعة يوضح غرض التدريب ومدته.",
              "المهندسون: أرفق ما يثبت التسجيل في الهيئة السعودية للمهندسين، فهو مطلوب من جميع المتقدمين المهندسين.",
              "فعّل تنبيه الوظائف في موقع التوظيف، وراجع صفحة البرنامج أسبوعياً لأن مواعيد التقديم تُعلن فيها.",
              "سجّل الدخول لمتابعة حالتك، ولا تغيّر رقم جوالك أو بريدك حتى يصلك الرد.",
            ],
          },
        },
      ],
    },
    {
      id: "cv",
      heading: {
        en: "Write the CV for a technical reader",
        ar: "اكتب السيرة لقارئ متخصص",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Aramco says it looks for people in engineering, geosciences, drilling, research, education, finance, law and administration. Whatever your field, use one page, in English, with the major and GPA exactly as printed on your transcript. Here is how a project line can change (an invented example):",
            ar: "تذكر أرامكو أنها تبحث عن مرشحين في الهندسة وعلوم الأرض والحفر والأبحاث والتعليم والمالية والقانون والإدارة. أياً كان تخصصك، اكتب صفحة واحدة بالإنجليزية، مع التخصص والمعدل كما وردا في السجل الأكاديمي. وهذا مثال توضيحي لتحسين سطر عن مشروع:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Graduation project about heat exchangers.",
            ar: "مشروع تخرج عن المبادلات الحرارية.",
          },
          after: {
            en: "Graduation project: modelled a shell-and-tube heat exchanger in Aspen HYSYS and compared 3 baffle spacings. Responsible for the pressure-drop calculations in a team of 4.",
            ar: "مشروع التخرج: محاكاة مبادل حراري أنبوبي في Aspen HYSYS ومقارنة 3 مسافات بين الحواجز. كنت مسؤولاً عن حسابات فقد الضغط ضمن فريق من 4 طلاب.",
          },
        },
      ],
    },
    {
      id: "test-interview",
      heading: {
        en: "Prepare for the test and the interview",
        ar: "استعد للاختبار والمقابلة",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "School and diploma programmes: use the sample English and math questions that Aramco publishes on the programme pages. The apprenticeship page says you get only one retest and cannot change the appointment.",
              "Know your own transcript. Be ready to explain the hardest course in your major and any weak semester.",
              "Prepare two safety stories: a hazard you noticed, and what you did. Industrial employers care about this in every role.",
              "Say where you can work. Aramco’s job pages leave the location “to be specified in the job offer”.",
            ],
            ar: [
              "برامج الثانوية والدبلوم: تدرّب على نماذج أسئلة الإنجليزية والرياضيات المنشورة في صفحات البرامج. وتذكر صفحة برنامج التدرج أن لك إعادة واحدة فقط ولا يمكن تغيير الموعد.",
              "اعرف سجلك الأكاديمي جيداً، وكن مستعداً لشرح أصعب مادة في تخصصك وأي فصل تراجع فيه معدلك.",
              "جهّز قصتين عن السلامة: خطر لاحظته، وماذا فعلت. فهذا يهم جهات العمل الصناعية في كل الأدوار.",
              "حدد أين تستطيع العمل. فإعلانات أرامكو تترك الموقع ليُحدد في العرض الوظيفي.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/resources/job-interview-preparation-guide",
              label: { en: "Interview guide", ar: "دليل المقابلة الوظيفية" },
            },
            {
              href: "/solutions/cv-writing",
              label: { en: "CV writing", ar: "كتابة السيرة الذاتية" },
            },
          ],
        },
      ],
    },
    {
      id: "mistakes",
      heading: {
        en: "Mistakes that cost people a season",
        ar: "أخطاء تضيّع عليك الموسم",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Waiting for the window to open before asking the university for a letter.",
              "Applying for the internship after graduating. The programme is only for students who have not graduated.",
              "Counting Gregorian years for an age limit that is written in Hijri years.",
              "Answering a “recruiter” on WhatsApp or X who wants a fee. Aramco warns about fake domains and social accounts that use its name.",
            ],
            ar: [
              "انتظار فتح باب التقديم ثم طلب الخطاب من الجامعة.",
              "التقديم على التدريب الجامعي بعد التخرج، وهو مخصص لمن لم يتخرج بعد.",
              "حساب العمر بالسنوات الميلادية بينما الشرط مكتوب بالسنوات الهجرية.",
              "الرد على «مسؤول توظيف» في واتساب أو منصة X يطلب رسوماً. تحذر أرامكو من نطاقات وحسابات وهمية تستخدم اسمها.",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "What GPA does Saudi Aramco require?",
        ar: "ما المعدل المطلوب للتوظيف في أرامكو؟",
      },
      answer: {
        en: "For graduate applicants the published minimum is 2.0 out of 4 (3.0 out of 5) in technical majors and 2.5 out of 4 (3.5 out of 5) in administrative majors. It is a minimum to apply and not a promise of an interview.",
        ar: "الحد الأدنى المعلن للخريجين هو 2 من 4 (أو 3 من 5) للتخصصات الفنية، و2.5 من 4 (أو 3.5 من 5) للتخصصات الإدارية. وهو حد للتقديم ولا يعني ضمان المقابلة.",
      },
    },
    {
      question: {
        en: "When does Aramco registration open?",
        ar: "متى يفتح التقديم في أرامكو؟",
      },
      answer: {
        en: "Student programmes open for short periods announced on the Aramco site, and there is no fixed date to rely on. When we checked on 15 December 2026, registration for the internship, apprenticeship and college degree programmes was closed. Graduate and experienced applications go through the careers site.",
        ar: "تفتح برامج الطلبة لفترات قصيرة تُعلن في موقع أرامكو، ولا يوجد تاريخ ثابت يُعتمد عليه. عند مراجعتنا في 15 ديسمبر 2026 كان التسجيل مغلقاً في التدريب الجامعي والتدرج والابتعاث الجامعي. أما طلبات الخريجين وذوي الخبرة فتكون عبر موقع التوظيف.",
      },
    },
    {
      question: {
        en: "Can Wali Gran get me a job at Aramco?",
        ar: "هل تستطيع واليجران توظيفي في أرامكو؟",
      },
      answer: {
        en: "No. Nobody outside Aramco can. We can help you choose the right route, improve your CV and prepare for questions. You pay us for that work only, never for a place.",
        ar: "لا، ولا يستطيع ذلك أحد من خارج أرامكو. نساعدك على اختيار المسار الصحيح وتحسين سيرتك والاستعداد للأسئلة. وما تدفعه لنا هو مقابل هذا العمل فقط، لا مقابل وظيفة.",
      },
    },
    {
      question: {
        en: "I was rejected from a programme. Can I apply again?",
        ar: "لم أُقبل في أحد البرامج، هل يمكنني التقديم مرة أخرى؟",
      },
      answer: {
        en: "For the apprenticeship and vocational programmes, yes, if you still meet that year’s conditions. Aramco allows applicants one retest only, so prepare before you use it.",
        ar: "نعم في برنامجي التدرج للثانوية وللكليات إذا بقيت الشروط تنطبق عليك في تلك السنة. وتسمح أرامكو بإعادة الاختبار مرة واحدة فقط، فاستعد قبل استخدامها.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "Saudi Aramco: student programs",
        ar: "أرامكو السعودية: البرامج المخصصة للطلبة",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities",
    },
    {
      label: {
        en: "Saudi Aramco: graduate applicants",
        ar: "أرامكو السعودية: المرشحون حديثو التخرج",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/career-opportunities/graduate-applicant-opportunities",
    },
    {
      label: {
        en: "Saudi Aramco: experienced applicants",
        ar: "أرامكو السعودية: المرشحون ذوو الخبرة",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/career-opportunities/experienced-applicant-opportunities",
    },
    {
      label: {
        en: "Saudi Aramco: University Internship Program",
        ar: "أرامكو السعودية: برنامج التدريب الجامعي",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/university-and-vocational-college-internship-programs/university-internship-program",
    },
    {
      label: {
        en: "Saudi Aramco: College Degree Program",
        ar: "أرامكو السعودية: برنامج الابتعاث الجامعي",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/college-degree-program",
    },
    {
      label: {
        en: "Saudi Aramco: Apprenticeship Program",
        ar: "أرامكو السعودية: برنامج التدرج للمرحلة الثانوية",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/apprenticeship-program",
    },
    {
      label: {
        en: "Saudi Aramco: vocational college graduates",
        ar: "أرامكو السعودية: برنامج التدرج للخريجين من الكليات",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/vocational-colleges-graduates",
    },
    {
      label: {
        en: "Saudi Aramco: College Continuation Program",
        ar: "أرامكو السعودية: برنامج المتابعة الجامعية",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/college-continuation-program",
    },
    {
      label: {
        en: "Saudi Aramco: scam and fraud alert",
        ar: "أرامكو السعودية: تنبيه الاحتيال",
      },
      url: "https://www.aramco.com/en/scam-and-fraud",
    },
  ],
};
