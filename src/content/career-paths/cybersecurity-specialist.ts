import type { CareerPathDetails } from "@/content/career-paths/career-path-details";

export const cybersecuritySpecialistDetails: CareerPathDetails = {
  heading: {
    en: "How to start a cybersecurity career in Saudi Arabia",
    ar: "كيف أدخل مجال الأمن السيبراني في السعودية؟",
  },
  intro: {
    en: "Aim for a role that really hires at entry level. In the national framework, alert analysis, vulnerability assessment, risk and compliance start at level 1. Penetration testing, the job many beginners want, starts at level 3.",
    ar: "استهدف دوراً يقبل المبتدئين فعلاً. في الإطار الوطني تبدأ أدوار تحليل التنبيهات وتقييم الثغرات والمخاطر والالتزام من المستوى 1، بينما يبدأ اختبار الاختراق، وهو ما يطمح إليه كثير من المبتدئين، من المستوى 3.",
  },
  workdayTitle: {
    en: "A shift in a security operations centre",
    ar: "مناوبة في مركز العمليات الأمنية",
  },
  workdayNote: {
    en: "An example shift for a junior defense analyst. Many centres run day and night, so ask about shifts in the interview.",
    ar: "مناوبة افتراضية لمحلل دفاع سيبراني مبتدئ. تعمل مراكز كثيرة على مدار الساعة، فاسأل عن المناوبات في المقابلة.",
  },
  workday: [
    {
      time: { en: "Handover", ar: "الاستلام" },
      task: {
        en: "You read the previous shift's notes: two open cases, one waiting for a reply from IT.",
        ar: "تقرأ ملاحظات المناوبة السابقة: حالتان مفتوحتان، إحداهما بانتظار رد تقنية المعلومات.",
      },
    },
    {
      time: { en: "First hours", ar: "الساعات الأولى" },
      task: {
        en: "Forty alerts arrive. Most are harmless. You record why you closed each one.",
        ar: "يصل أربعون تنبيهاً، أغلبها غير ضار. تسجّل سبب إغلاق كل منها.",
      },
    },
    {
      time: { en: "One stands out", ar: "تنبيه مختلف" },
      task: {
        en: "A finance account signs in from Jeddah and from abroad within ten minutes. You escalate it with a timeline.",
        ar: "حساب في الإدارة المالية يسجّل الدخول من جدة ومن خارج المملكة خلال عشر دقائق. ترفعه مع تسلسل زمني.",
      },
    },
    {
      time: { en: "Before leaving", ar: "قبل المغادرة" },
      task: {
        en: "You write the handover. Clear writing is half of this job.",
        ar: "تكتب ملاحظات التسليم. الكتابة الواضحة نصف هذه المهنة.",
      },
    },
  ],
  planTitle: {
    en: "Build a lab, then write about it",
    ar: "ابنِ معملاً ثم اكتب عنه",
  },
  planNote: {
    en: "Practise only on machines you own or on training platforms that give permission. Testing someone else's system without written permission is not practice, and it can end a career before it starts.",
    ar: "تدرّب فقط على أجهزتك أو على منصات تدريب تمنحك الإذن. فحص أنظمة الآخرين دون إذن مكتوب ليس تدريباً، وقد ينهي مسيرتك قبل أن تبدأ.",
  },
  stages: [
    {
      title: { en: "Networks and operating systems", ar: "الشبكات وأنظمة التشغيل" },
      learn: {
        en: "IP, DNS, HTTP, ports, Linux commands, Windows event logs.",
        ar: "IP وDNS وHTTP والمنافذ، وأوامر لينكس، وسجلات أحداث ويندوز.",
      },
      build: {
        en: "Two virtual machines. Capture the traffic between them and label ten packets.",
        ar: "جهازان افتراضيان. التقط حركة البيانات بينهما واشرح عشر حزم.",
      },
      ready: {
        en: "You can describe what happens between typing an address and seeing a page.",
        ar: "تستطيع وصف ما يحدث بين كتابة العنوان وظهور الصفحة.",
      },
    },
    {
      title: { en: "Detection", ar: "الاكتشاف" },
      learn: {
        en: "Log collection, a SIEM tool, common attack techniques.",
        ar: "جمع السجلات، وأداة SIEM، وأساليب الهجوم الشائعة.",
      },
      build: {
        en: "Send your lab logs to a free SIEM. Write three rules, such as repeated failed sign-ins.",
        ar: "أرسل سجلات معملك إلى أداة SIEM مجانية واكتب ثلاث قواعد، مثل تكرار فشل تسجيل الدخول.",
      },
      ready: {
        en: "You trigger your own rule and explain how you would avoid false alarms.",
        ar: "تُفعّل قاعدتك بنفسك وتشرح كيف تقلل الإنذارات الخاطئة.",
      },
    },
    {
      title: { en: "Weaknesses and controls", ar: "الثغرات والضوابط" },
      learn: {
        en: "Vulnerability scanning, severity, patching, access control, and the National Cybersecurity Authority's published controls.",
        ar: "فحص الثغرات ودرجات خطورتها والتحديثات والتحكم في الوصول، والضوابط المنشورة من الهيئة الوطنية للأمن السيبراني.",
      },
      build: {
        en: "Scan your lab, fix three findings, and write a two-page report for a manager.",
        ar: "افحص معملك، وأصلح ثلاث ملاحظات، واكتب تقريراً من صفحتين موجهاً لمدير.",
      },
      ready: {
        en: "A non-technical reader knows what to fix first and why.",
        ar: "يعرف القارئ غير التقني ما الذي يُصلَح أولاً ولماذا.",
      },
    },
    {
      title: { en: "Choose one lane", ar: "اختر مساراً واحداً" },
      learn: {
        en: "Either analysis and response, or governance, risk and compliance (GRC).",
        ar: "إما التحليل والاستجابة، أو الحوكمة والمخاطر والالتزام (GRC).",
      },
      build: {
        en: "Analysis: three written investigations. GRC: a risk register for an imaginary clinic with ten risks.",
        ar: "للتحليل: ثلاثة تحقيقات مكتوبة. وللحوكمة: سجل مخاطر لعيادة افتراضية فيه عشرة مخاطر.",
      },
      ready: {
        en: "Your CV headline can name one role instead of \"cybersecurity enthusiast\".",
        ar: "يستطيع عنوان سيرتك الذاتية أن يذكر دوراً محدداً بدلاً من «مهتم بالأمن السيبراني».",
      },
    },
  ],
  guide: [
    {
      id: "framework",
      heading: {
        en: "What the Saudi framework says about starting out",
        ar: "ماذا يقول الإطار السعودي عن البداية؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "The National Cybersecurity Authority publishes SCyWF, the Saudi Cybersecurity Workforce Framework. The 2026 version sorts the field into 5 categories, 12 specialty areas and 40 job roles. Its career progression document says fresh graduates and career changers with no experience can be appointed at level 1, and typically stay there one to three years.",
            ar: "تنشر الهيئة الوطنية للأمن السيبراني الإطار السعودي لكوادر الأمن السيبراني (سيوف). يقسم إصدار 2026 المجال إلى 5 فئات و12 مجال تخصص و40 دوراً وظيفياً. وتوضح وثيقة التدرج المهني أن الخريجين الجدد ومن يغيّرون مسارهم دون خبرة يمكن تعيينهم في المستوى 1، وأن البقاء فيه يستغرق عادةً من سنة إلى ثلاث سنوات.",
          },
        },
        {
          type: "note",
          text: {
            en: "Use it as a vocabulary list. If an advert describes the tasks of a Cybersecurity Defense Analyst, look up that role and answer its skills in your CV.",
            ar: "استخدمه كقاموس للمسميات. إن وصف الإعلان مهام محلل الدفاع السيبراني فارجع إلى هذا الدور في الإطار، وأظهر مهاراته في سيرتك الذاتية.",
          },
        },
      ],
    },
    {
      id: "entry-routes",
      heading: {
        en: "Your best first role, by background",
        ar: "أنسب دور أول حسب خلفيتك",
      },
      blocks: [
        {
          type: "table",
          caption: {
            en: "Background and first cybersecurity role",
            ar: "الخلفية وأول دور في الأمن السيبراني",
          },
          head: {
            en: ["Background", "Realistic first role", "What to prove"],
            ar: ["الخلفية", "دور أول واقعي", "ما عليك إثباته"],
          },
          rows: [
            {
              en: ["Cybersecurity or computer science degree", "Defense (SOC) analyst, vulnerability assessment", "A lab and written investigations"],
              ar: ["تخصص أمن سيبراني أو علوم حاسب", "محلل دفاع سيبراني (SOC)، تقييم الثغرات", "معمل خاص وتحقيقات مكتوبة"],
            },
            {
              en: ["Network or system administration", "Infrastructure security, then incident response", "Changes you secured at work"],
              ar: ["إدارة الشبكات أو الأنظمة", "أمن البنية التحتية ثم الاستجابة للحوادث", "تغييرات أمنية نفذتها في عملك"],
            },
            {
              en: ["Law, audit, business", "Compliance or risk officer", "A control matched to real evidence, clear Arabic policy writing"],
              ar: ["قانون أو مراجعة أو إدارة أعمال", "مسؤول التزام أو مخاطر", "ربط ضابط أمني بدليل فعلي، وكتابة سياسات بعربية واضحة"],
            },
            {
              en: ["Software development", "Secure software assessment", "Security fixes in your own code"],
              ar: ["تطوير البرمجيات", "تقييم أمن البرمجيات", "إصلاحات أمنية في مشاريعك"],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "For level 1 the document sets an intermediate diploma in cybersecurity, or a relevant diploma, as the minimum qualification. Employers may ask for more.",
            ar: "تحدد الوثيقة الدبلوم المتوسط في الأمن السيبراني أو دبلوماً ذا صلة حداً أدنى للمستوى 1، وقد تطلب جهات العمل أكثر من ذلك.",
          },
        },
      ],
    },
    {
      id: "skills-level",
      heading: { en: "Skills expected at level 1", ar: "المهارات المتوقعة في المستوى 1" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Networks: read a log line and say which machine started the connection",
              "Triage: decide to close, watch or escalate, and defend it in three sentences",
              "Scripting: filter a large log file with Python or PowerShell",
              "Risk language: the difference between a threat, a weakness and an impact",
              "Writing: a timeline with times, sources and no guesses",
            ],
            ar: [
              "الشبكات: تقرأ سطراً من السجل وتحدد الجهاز الذي بدأ الاتصال",
              "الفرز: تقرر الإغلاق أو المراقبة أو التصعيد، وتبرر قرارك في ثلاث جمل",
              "البرمجة النصية: تصفّي ملف سجلات كبيراً باستخدام Python أو PowerShell",
              "لغة المخاطر: تفرّق بين التهديد والثغرة والأثر",
              "الكتابة: تسلسل زمني بالأوقات والمصادر دون تخمين",
            ],
          },
        },
      ],
    },
    {
      id: "certifications",
      heading: {
        en: "Certifications, in the order that makes sense",
        ar: "الشهادات بالترتيب المنطقي",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Cybersecurity certifications", ar: "شهادات الأمن السيبراني" },
          head: {
            en: ["Certification", "Issuer", "When"],
            ar: ["الشهادة", "الجهة المانحة", "متى؟"],
          },
          rows: [
            {
              en: ["Certified in Cybersecurity (CC)", "ISC2", "First. No work experience required"],
              ar: ["Certified in Cybersecurity (CC)", "ISC2", "أولاً. لا تشترط خبرة عملية"],
            },
            {
              en: [
                "Security+",
                "CompTIA",
                "After your lab. Version 8 (SY0-801) launched on 17 November 2026. The older English exam retires on 11 June 2027, so match your book to your exam",
              ],
              ar: [
                "Security+\u200e",
                "CompTIA",
                "بعد معملك. صدر الإصدار 8 (SY0-801) في 17 نوفمبر 2026، ويتوقف الاختبار الإنجليزي الأقدم في 11 يونيو 2027، فتأكد أن كتابك يطابق اختبارك",
              ],
            },
            {
              en: [
                "CISSP",
                "ISC2",
                "Later. It needs five years of work in two or more of its eight domains. A relevant degree can cover one year",
              ],
              ar: [
                "CISSP",
                "ISC2",
                "لاحقاً. تتطلب خمس سنوات عمل في مجالين أو أكثر من مجالاتها الثمانية، وقد تغطي الشهادة الجامعية المناسبة سنة واحدة",
              ],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "Five certificates and no investigation make a weak page. One certificate and three good write-ups make a stronger one.",
            ar: "خمس شهادات دون تحقيق واحد تصنع صفحة ضعيفة. شهادة واحدة مع ثلاثة تقارير جيدة أقوى منها.",
          },
        },
      ],
    },
    {
      id: "apply",
      heading: { en: "Evidence and applications", ar: "الأدلة والتقديم" },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "A lab becomes a CV line like this (both lines are invented examples):",
            ar: "هكذا يتحول المعمل إلى سطر في السيرة الذاتية (السطران مثالان افتراضيان):",
          },
        },
        {
          type: "compare",
          before: {
            en: "Passionate about ethical hacking and cybersecurity.",
            ar: "شغوف بالاختراق الأخلاقي والأمن السيبراني.",
          },
          after: {
            en: "Built a home lab with a SIEM, wrote 3 detection rules, and documented a simulated password attack from first log to closure.",
            ar: "أنشأت معملاً منزلياً مع أداة SIEM، وكتبت 3 قواعد كشف، ووثّقت محاكاة لهجوم على كلمات المرور من أول سجل حتى الإغلاق.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Search these titles: SOC Analyst (محلل مركز عمليات أمنية), Cybersecurity Analyst (محلل أمن سيبراني), Vulnerability Analyst (محلل ثغرات), GRC Analyst (أخصائي حوكمة ومخاطر والتزام).",
              "Look beyond security companies. The Saudi Central Bank's framework expects the banks, insurers and finance companies it covers to have a cybersecurity function independent of IT.",
              "Some adverts are open to Saudi nationals only. Read that line first.",
              "Never publish a real organisation's weakness to impress a recruiter.",
            ],
            ar: [
              "ابحث بهذه المسميات: محلل مركز عمليات أمنية (SOC Analyst)، ومحلل أمن سيبراني (Cybersecurity Analyst)، ومحلل ثغرات (Vulnerability Analyst)، وأخصائي حوكمة ومخاطر والتزام (GRC Analyst).",
              "لا تقتصر على شركات الأمن. يتطلب إطار البنك المركزي السعودي من البنوك وشركات التأمين والتمويل المشمولة به وجود وظيفة أمن سيبراني مستقلة عن تقنية المعلومات.",
              "بعض الإعلانات مقصورة على السعوديين. اقرأ هذا الشرط أولاً.",
              "لا تنشر ثغرة في جهة حقيقية لتثير إعجاب مسؤول التوظيف.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/cv-writing",
              label: { en: "Turn your lab into a CV", ar: "حوّل معملك إلى سيرة ذاتية" },
            },
            {
              href: "/tools/ats-scanner",
              label: { en: "Check your CV against an advert", ar: "افحص سيرتك مقابل إعلان وظيفي" },
            },
          ],
        },
      ],
    },
    {
      id: "mistakes",
      heading: { en: "Mistakes to avoid", ar: "أخطاء تجنّبها" },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Learning attack tools before networking",
              "Applying only for penetration testing",
              "Ignoring GRC because it looks less exciting. It suits people who write well and ask good questions",
              "Listing tools you opened once. You will be asked about each of them",
            ],
            ar: [
              "تعلّم أدوات الهجوم قبل الشبكات",
              "التقديم على اختبار الاختراق فقط",
              "تجاهل الحوكمة والالتزام لأنها أقل إثارة. هي تناسب من يكتب جيداً ويسأل أسئلة دقيقة",
              "ذكر أدوات فتحتها مرة واحدة. ستُسأل عن كل منها",
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Do I need programming for cybersecurity?",
        ar: "هل يحتاج الأمن السيبراني إلى برمجة؟",
      },
      answer: {
        en: "Scripting, yes. Full software development, usually no. Reading simple Python and writing a short script saves hours in analysis. Compliance and risk roles need far less of it.",
        ar: "تحتاج إلى البرمجة النصية، لا إلى تطوير برمجيات كامل في الغالب. قراءة Python بسيطة وكتابة نص قصير توفر ساعات في التحليل، أما أدوار الالتزام والمخاطر فحاجتها إليها أقل بكثير.",
      },
    },
    {
      question: {
        en: "Can I switch from IT support?",
        ar: "هل أستطيع الانتقال من الدعم الفني؟",
      },
      answer: {
        en: "It is one of the better starting points. You already know users, tickets and Windows. Ask to own a security task where you are, such as access reviews or patch tracking, and record the result.",
        ar: "هو من أفضل نقاط الانطلاق، فأنت تعرف المستخدمين والتذاكر وويندوز. اطلب تولي مهمة أمنية في مكانك الحالي، مثل مراجعة الصلاحيات أو متابعة التحديثات، ووثّق نتيجتها.",
      },
    },
    {
      question: {
        en: "SOC or GRC: which should I choose?",
        ar: "مركز العمليات الأمنية أم الحوكمة والالتزام: أيهما أختار؟",
      },
      answer: {
        en: "Choose SOC if you like technical puzzles and can accept shifts. Choose GRC if you like structure, documents and meetings. Moving between them later is possible because both need to understand risk.",
        ar: "اختر مركز العمليات إن كنت تحب الألغاز التقنية وتتقبل المناوبات، واختر الحوكمة إن كنت تفضّل التنظيم والوثائق والاجتماعات. والانتقال بينهما ممكن لاحقاً لأن كليهما يقوم على فهم المخاطر.",
      },
    },
    {
      question: {
        en: "Where can I train in Saudi Arabia?",
        ar: "أين أتدرّب على الأمن السيبراني في السعودية؟",
      },
      answer: {
        en: "Tuwaiq Academy lists cybersecurity camps alongside programming ones. Dates, entry tests and conditions change with each camp, so check the academy's own page before planning around one.",
        ar: "تعرض أكاديمية طويق معسكرات في الأمن السيبراني إلى جانب البرمجة. تتغير المواعيد واختبارات القبول والشروط مع كل معسكر، فراجع صفحة الأكاديمية نفسها قبل أن تبني خطتك عليه.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "National Cybersecurity Authority: SCyWF 2026 (PDF)",
        ar: "الهيئة الوطنية للأمن السيبراني: إطار سيوف 2026 (PDF)",
      },
      url: "https://cdn.nca.gov.sa/api/files/public/upload/10e84574-a212-4056-b280-6fbca6e49455_SCyWF_main-En-.pdf",
    },
    {
      label: {
        en: "National Cybersecurity Authority: SCyWF career progression (PDF)",
        ar: "الهيئة الوطنية للأمن السيبراني: التدرج المهني في سيوف (PDF)",
      },
      url: "https://cdn.nca.gov.sa/api/files/public/upload/fbf83e21-921e-49e3-aba5-6574b26be2c7_SCyWF_CP-En--.pdf",
    },
    {
      label: { en: "ISC2: Certified in Cybersecurity", ar: "ISC2: شهادة Certified in Cybersecurity" },
      url: "https://www.isc2.org/certifications/cc",
    },
    {
      label: { en: "ISC2: CISSP experience requirements", ar: "ISC2: متطلبات خبرة CISSP" },
      url: "https://www.isc2.org/certifications/cissp/cissp-experience-requirements",
    },
    {
      label: { en: "CompTIA: Security+", ar: "CompTIA: شهادة Security+\u200e" },
      url: "https://www.comptia.org/en-us/certifications/security/",
    },
    {
      label: {
        en: "Saudi Central Bank rulebook: Cyber Security Framework",
        ar: "البنك المركزي السعودي: إطار الأمن السيبراني",
      },
      url: "https://rulebook.sama.gov.sa/en/entiresection/3850",
    },
    {
      label: { en: "Tuwaiq Academy: bootcamps", ar: "أكاديمية طويق: المعسكرات" },
      url: "https://tuwaiq.edu.sa/bootcamps",
    },
  ],
  related: [
    {
      href: "/industries/energy",
      title: { en: "Security in the energy sector", ar: "الأمن السيبراني في قطاع الطاقة" },
      description: {
        en: "Industrial systems have their own security roles, and they start higher up the ladder.",
        ar: "للأنظمة الصناعية أدوار أمنية خاصة بها، وهي تبدأ من مستوى أعلى.",
      },
    },
    {
      href: "/career-paths/data-analyst",
      title: { en: "Data analyst", ar: "محلل بيانات" },
      description: {
        en: "Similar curiosity about patterns, without shifts or incidents.",
        ar: "الفضول نفسه تجاه الأنماط، دون مناوبات أو حوادث.",
      },
    },
    {
      href: "/solutions/career-consultation",
      title: { en: "Career consultation", ar: "استشارة مهنية" },
      description: {
        en: "Students and recent graduates: choose between SOC, GRC and engineering before you pay for exams.",
        ar: "للطلاب والخريجين الجدد: قرّر بين العمليات الأمنية والحوكمة والهندسة قبل أن تدفع رسوم الاختبارات.",
      },
    },
  ],
  ctaTitle: {
    en: "Applying for your first security role?",
    ar: "تتقدم لأول وظيفة في الأمن السيبراني؟",
  },
  ctaDescription: {
    en: "We match your CV to the role names employers use, look for entry-level openings that fit, and submit each application after your approval.",
    ar: "نوائم سيرتك الذاتية مع المسميات التي تستخدمها جهات العمل، ونبحث عن وظائف مناسبة للمبتدئين، ونرسل كل طلب بعد موافقتك.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I want to start in cybersecurity and would like help.",
    ar: "السلام عليكم، أرغب في بدء مسيرتي في الأمن السيبراني وأحتاج إلى مساعدتكم.",
  },
};
