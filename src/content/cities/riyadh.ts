import type { CityPlace } from "@/content/cities/city-place";
import type { GuideContent } from "@/types/common";

export const riyadhPlace: CityPlace = {
  map: {
    bounds: [46.3, 24.44, 47.04, 25.04],
    sea: [],
    line: {
      points: [
        [46.699, 24.958],
        [46.735, 24.83],
        [46.643, 24.765],
        [46.675, 24.7],
        [46.711, 24.63],
      ],
      label: { en: "Metro, simplified", ar: "المترو (رسم مبسط)" },
    },
    alt: {
      en: "Schematic map of Riyadh. The airport and logistics zone are in the north, the financial district is in the north of the city, the old centre is in the middle and the Second Industrial City is in the south-east.",
      ar: "خريطة مبسطة للرياض: المطار والمنطقة اللوجستية في الشمال، والمركز المالي شمال المدينة، والوسط القديم في المنتصف، والمدينة الصناعية الثانية في الجنوب الشرقي.",
    },
  },
  areasTitle: {
    en: "Where the jobs are in Riyadh",
    ar: "أين تتركز الوظائف في الرياض؟",
  },
  areasIntro: {
    en: "Office work gathers in the north, factory work in the south-east. The numbers match the map above.",
    ar: "تتجمع الوظائف المكتبية في شمال المدينة، والوظائف الصناعية في جنوبها الشرقي. الأرقام مطابقة للخريطة أعلاه.",
  },
  areas: [
    {
      name: {
        en: "King Abdullah Financial District (KAFD)",
        ar: "مركز الملك عبدالله المالي (كافد)",
      },
      mapLabel: { en: "Financial district", ar: "المركز المالي" },
      position: [46.643, 24.765],
      labelSide: "left",
      work: {
        en: "More than 140 corporate tenants, including the Public Investment Fund, Saudi National Bank and Riyad Bank, plus regional headquarters of international companies.",
        ar: "أكثر من 140 شركة مستأجرة، منها صندوق الاستثمارات العامة والبنك الأهلي السعودي وبنك الرياض، إضافة إلى مقار إقليمية لشركات عالمية.",
      },
      fit: {
        en: "Finance, accounting, law, risk, data and consulting graduates",
        ar: "خريجو المالية والمحاسبة والقانون والمخاطر والبيانات والاستشارات",
      },
    },
    {
      name: {
        en: "Airport and Riyadh Integrated",
        ar: "المطار ومنطقة الرياض المتكاملة",
      },
      mapLabel: { en: "Airport, logistics", ar: "المطار واللوجستيات" },
      position: [46.699, 24.958],
      labelSide: "left",
      work: {
        en: "A special logistics zone near King Khalid International Airport. DHL Supply Chain and Lenovo have both announced sites in it.",
        ar: "منطقة لوجستية خاصة قرب مطار الملك خالد الدولي، أعلنت فيها شركتا DHL لسلاسل الإمداد ولينوفو عن مواقع لهما.",
      },
      fit: {
        en: "Supply chain, industrial engineering, customs and aviation",
        ar: "سلاسل الإمداد والهندسة الصناعية والتخليص الجمركي والطيران",
      },
    },
    {
      name: {
        en: "City centre and government",
        ar: "وسط المدينة والجهات الحكومية",
      },
      mapLabel: { en: "City centre", ar: "وسط المدينة" },
      position: [46.711, 24.63],
      labelSide: "left",
      work: {
        en: "Riyadh is the seat of government. Ministries, authorities and the firms that work for them are spread across the centre and the districts north of it.",
        ar: "الرياض مقر الحكومة. وتنتشر الوزارات والهيئات والشركات المتعاقدة معها في وسط المدينة والأحياء الواقعة شماله.",
      },
      fit: {
        en: "Public administration, law, HR, IT and policy",
        ar: "الإدارة العامة والقانون والموارد البشرية والتقنية والسياسات",
      },
    },
    {
      name: {
        en: "Second Industrial City",
        ar: "المدينة الصناعية الثانية",
      },
      position: [46.9, 24.54],
      labelSide: "left",
      work: {
        en: "Set up in 1976 and run by MODON, the industrial cities authority. MODON also runs Riyadh’s First and Third industrial cities and Sudair, north of the capital.",
        ar: "أُنشئت عام 1976 وتديرها «مدن»، الهيئة المسؤولة عن المدن الصناعية. وتدير «مدن» كذلك المدينتين الأولى والثالثة في الرياض، ومدينة سدير شمال العاصمة.",
      },
      fit: {
        en: "Mechanical, electrical and industrial engineers, quality and safety",
        ar: "مهندسو الميكانيكا والكهرباء والصناعة، والجودة والسلامة",
      },
    },
  ],
  relatedTitle: {
    en: "Go deeper on your Riyadh search",
    ar: "أكمل بحثك في الرياض",
  },
  related: [
    {
      href: "/companies/stc",
      title: { en: "How to apply to stc", ar: "التقديم على وظائف stc" },
      description: {
        en: "Head office in Riyadh, where its co-op training also takes place.",
        ar: "مقرها الرئيس في الرياض، وفيها يُنفَّذ التدريب التعاوني أيضاً.",
      },
    },
    {
      href: "/companies/sabic",
      title: { en: "How to apply to SABIC", ar: "التقديم على وظائف سابك" },
      description: {
        en: "Headquartered in Riyadh, with its main plants in Jubail and Yanbu.",
        ar: "مقرها الرياض، ومصانعها الرئيسية في الجبيل وينبع.",
      },
    },
    {
      href: "/industries/finance",
      title: { en: "Finance careers", ar: "الوظائف في القطاع المالي" },
      description: {
        en: "Roles and entry points behind the financial district names.",
        ar: "الأدوار ونقاط الدخول في البنوك وشركات الاستثمار.",
      },
    },
    {
      href: "/universities/king-saud-university",
      title: { en: "King Saud University", ar: "جامعة الملك سعود" },
      description: {
        en: "Career guidance for KSU students and graduates.",
        ar: "إرشاد مهني لطلاب الجامعة وخريجيها.",
      },
    },
    {
      href: "/universities/princess-nourah-bint-abdulrahman-university",
      title: {
        en: "Princess Nourah University",
        ar: "جامعة الأميرة نورة",
      },
      description: {
        en: "Career guidance for PNU students and graduates.",
        ar: "إرشاد مهني لطالبات الجامعة وخريجاتها.",
      },
    },
  ],
  cta: {
    title: {
      en: "Want someone to run the Riyadh search with you?",
      ar: "تريد من يتولى البحث معك في الرياض؟",
    },
    description: {
      en: "We find roles that fit, tailor your CV to each one and submit it after you approve. Start with a consultation and bring one job you like.",
      ar: "نبحث عن الوظائف المناسبة، ونخصص سيرتك الذاتية لكل وظيفة، ونقدّم نيابة عنك بعد موافقتك. ابدأ باستشارة وأحضر إعلان وظيفة أعجبك.",
    },
  },
  whatsappMessage: {
    en: "Hello, I am looking for a job in Riyadh and would like your help.",
    ar: "السلام عليكم، أبحث عن وظيفة في الرياض وأرغب في مساعدتكم.",
  },
};

export const riyadhGuide: Required<GuideContent> = {
  guide: [
    {
      id: "graduate-roles",
      heading: {
        en: "Which Riyadh employers hire graduates, and for what",
        ar: "من يوظف الخريجين في الرياض، وفي أي أدوار؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Riyadh is where national bodies and large companies keep their head offices, and more keep arriving: the Royal Commission for Riyadh City says the regional headquarters programme had attracted over 700 international companies by the end of 2025. Head offices need analysts, coordinators and specialists more than field crews, so the right job titles matter here.",
            ar: "في الرياض مقار الجهات الوطنية والشركات الكبرى، وهي في ازدياد: تذكر الهيئة الملكية لمدينة الرياض أن برنامج المقار الإقليمية استقطب أكثر من 700 شركة عالمية بنهاية 2025. والمقار تحتاج إلى محللين ومنسقين وأخصائيين أكثر من حاجتها إلى فرق ميدانية، لذلك يهم أن تبحث بالمسميات الصحيحة.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Riyadh employer types and common graduate job titles",
            ar: "أنواع جهات العمل في الرياض ومسميات وظائف الخريجين",
          },
          head: {
            en: ["Employer type", "Titles to search for", "What to show first"],
            ar: ["نوع الجهة", "مسميات تبحث عنها", "ما تبرزه أولاً"],
          },
          rows: [
            {
              en: [
                "Banks and investment firms",
                "Graduate trainee, credit analyst, compliance officer",
                "Major, grades, Excel and English",
              ],
              ar: [
                "البنوك وشركات الاستثمار",
                "متدرب خريجين، محلل ائتمان، أخصائي التزام",
                "التخصص والمعدل وإكسل والإنجليزية",
              ],
            },
            {
              en: [
                "Ministries, authorities and their contractors",
                "Specialist, project coordinator, business analyst",
                "Formal Arabic writing and reporting",
              ],
              ar: [
                "الوزارات والهيئات والشركات المتعاقدة معها",
                "أخصائي، منسق مشاريع، محلل أعمال",
                "الكتابة الرسمية بالعربية وإعداد التقارير",
              ],
            },
            {
              en: [
                "Technology and telecom",
                "Junior developer, SOC analyst, data analyst",
                "Projects they can open and test",
              ],
              ar: [
                "التقنية والاتصالات",
                "مطور مبتدئ، محلل مركز عمليات أمنية، محلل بيانات",
                "مشاريع يمكنهم فتحها وتجربتها",
              ],
            },
            {
              en: [
                "Consulting and audit",
                "Associate, audit trainee, research analyst",
                "Case thinking and clear slides",
              ],
              ar: [
                "الاستشارات والمراجعة",
                "مستشار مبتدئ، متدرب مراجعة، محلل أبحاث",
                "تحليل الحالات وعرض واضح للأفكار",
              ],
            },
          ],
        },
        {
          type: "links",
          items: [
            {
              href: "/career-paths/data-analyst",
              label: { en: "Data analyst path", ar: "مسار محلل البيانات" },
            },
            {
              href: "/career-paths/cybersecurity-specialist",
              label: {
                en: "Cybersecurity path",
                ar: "مسار أخصائي الأمن السيبراني",
              },
            },
            {
              href: "/career-paths/software-engineer",
              label: {
                en: "Software engineer path",
                ar: "مسار مهندس البرمجيات",
              },
            },
          ],
        },
      ],
    },
    {
      id: "search",
      heading: {
        en: "How to search for a job in Riyadh",
        ar: "كيف تبحث عن وظيفة في الرياض؟",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Choose one employer type from the table, not the whole city. A CV written for a bank reads wrong at a ministry.",
              "Open an account on Jadarat, the national employment platform. You also need it for Tamheer, the on-the-job training scheme for Saudi graduates run by the Human Resources Development Fund.",
              "List 20 target organisations. Financial district tenants and companies with a regional headquarters are a good first list. Check each one’s own careers page as well as the job boards.",
              "Search in both languages. The same job may be posted as “Business Analyst” or as “محلل أعمال”.",
              "If you are ready to move, set your LinkedIn location to Riyadh and say so in your About section.",
            ],
            ar: [
              "اختر نوعاً واحداً من جهات العمل في الجدول، لا المدينة كلها. فالسيرة المكتوبة لبنك لا تناسب وزارة.",
              "أنشئ حساباً في «جدارات»، المنصة الوطنية الموحدة للتوظيف. وستحتاج إليه أيضاً للتسجيل في «تمهير»، برنامج التدريب على رأس العمل للخريجين السعوديين من صندوق تنمية الموارد البشرية.",
              "اكتب قائمة من 20 جهة مستهدفة. شركات المركز المالي والشركات ذات المقار الإقليمية بداية جيدة. راجع صفحة التوظيف في موقع كل جهة إلى جانب مواقع الوظائف.",
              "ابحث باللغتين. قد تُنشر الوظيفة نفسها باسم «محلل أعمال» أو باسم Business Analyst.",
              "إن كنت مستعداً للانتقال، فاجعل موقعك في لينكدإن «الرياض» واذكر ذلك في النبذة.",
            ],
          },
        },
      ],
    },
    {
      id: "commute",
      heading: {
        en: "Commuting in Riyadh, and moving there for work",
        ar: "التنقل في الرياض والانتقال إليها للعمل",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "The Riyadh Metro has six lines and 85 stations. The Yellow Line runs to the airport, and three lines meet at the KAFD station, so a job in the financial district can work without a car if you live near a station. Factory sites in the south-east are different. Ask about a company bus before you accept.",
            ar: "يضم مترو الرياض 6 مسارات و85 محطة. يصل المسار الأصفر إلى المطار، وتلتقي 3 مسارات في محطة المركز المالي، لذلك يمكن العمل فيه دون سيارة إذا سكنت قرب محطة. أما المصانع في الجنوب الشرقي فوضعها مختلف، فاسأل عن حافلة الشركة قبل قبول العرض.",
          },
        },
        {
          type: "paragraph",
          text: {
            en: "Coming from the Eastern Province? A passenger train links Riyadh with Hofuf, Abqaiq and Dammam, so you can plan an interview trip without driving. Before you sign, look at rent near the actual office and not a city average. Then compare the whole offer: basic salary, housing, transport and medical cover.",
            ar: "قادم من المنطقة الشرقية؟ يربط قطار الركاب الرياض بالهفوف وبقيق والدمام، فيمكنك السفر إلى المقابلة دون قيادة. وقبل توقيع العقد، انظر إلى الإيجارات قرب مقر العمل الفعلي لا إلى متوسط المدينة، ثم قارن العرض كاملاً: الراتب الأساسي والسكن والنقل والتأمين الطبي.",
          },
        },
      ],
    },
    {
      id: "cv",
      heading: {
        en: "Adapt your CV for a Riyadh head office",
        ar: "عدّل سيرتك الذاتية لتناسب المقار الرئيسية",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "For head-office roles, show that you can analyse something and explain it. Replace lists of duties with a result and the tool you used. This is an invented example:",
            ar: "في وظائف المقار الرئيسية، أثبت أنك تحلل وتشرح. استبدل قائمة المهام بنتيجة والأداة التي استخدمتها. هذا مثال توضيحي:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Worked on reports during my training at a bank.",
            ar: "عملت على التقارير خلال تدريبي في بنك.",
          },
          after: {
            en: "Built a weekly Excel report on 3 branches during co-op training. The team used it in its Sunday meeting.",
            ar: "أعددت تقريراً أسبوعياً في إكسل لـ 3 فروع خلال التدريب التعاوني، واعتمده الفريق في اجتماع يوم الأحد.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Put your city, or “Relocating to Riyadh”, beside your phone number.",
              "Keep an Arabic and an English version with the same dates and titles.",
              "For government work, name the formal documents you have written: minutes, tenders, policy notes.",
            ],
            ar: [
              "اكتب مدينتك أو «مستعد للانتقال إلى الرياض» بجانب رقم جوالك.",
              "احتفظ بنسخة عربية وأخرى إنجليزية بالتواريخ والمسميات نفسها.",
              "للعمل مع الجهات الحكومية، اذكر الوثائق الرسمية التي كتبتها: محاضر اجتماعات، كراسات منافسات، مذكرات.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/cv-writing",
              label: {
                en: "CV writing service",
                ar: "خدمة كتابة السيرة الذاتية",
              },
            },
            {
              href: "/tools/ats-scanner",
              label: {
                en: "Compare your CV with a job ad",
                ar: "قارن سيرتك بإعلان الوظيفة",
              },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I find a job in Riyadh before I move there?",
        ar: "هل يمكنني إيجاد وظيفة في الرياض قبل الانتقال إليها؟",
      },
      answer: {
        en: "Yes. First interviews are often by phone or video. State your earliest start date and that you can attend a final interview in person. Silence about location is an easy reason to skip a CV.",
        ar: "نعم، فكثير من المقابلات الأولى تكون بالهاتف أو الفيديو. اذكر أقرب موعد للمباشرة وأنك تستطيع حضور المقابلة النهائية، لأن السكوت عن موقعك سبب سهل لتجاوز سيرتك.",
      },
    },
    {
      question: {
        en: "Do I need strong English to work in Riyadh?",
        ar: "هل أحتاج إلى لغة إنجليزية قوية للعمل في الرياض؟",
      },
      answer: {
        en: "It depends on the employer type. Regional headquarters and consultancies often work in English. Many government-facing roles depend more on formal Arabic. The language of the job ad is a good clue to the language of the work.",
        ar: "يعتمد ذلك على نوع الجهة. فالمقار الإقليمية وشركات الاستشارات تعمل غالباً بالإنجليزية، بينما تعتمد وظائف كثيرة مرتبطة بالجهات الحكومية على العربية الرسمية. ولغة الإعلان مؤشر جيد على لغة العمل.",
      },
    },
    {
      question: {
        en: "Is Riyadh a good choice for engineering graduates?",
        ar: "هل الرياض خيار مناسب لخريجي الهندسة؟",
      },
      answer: {
        en: "Yes for project management, construction, manufacturing and design offices. If you want plant operations, oil and gas or petrochemicals, start with the Eastern Province and keep Riyadh as your second list.",
        ar: "نعم، في إدارة المشاريع والإنشاءات والتصنيع ومكاتب التصميم. أما إن كنت تريد تشغيل المصانع أو النفط والغاز أو البتروكيماويات فابدأ بالمنطقة الشرقية، واجعل الرياض قائمتك الثانية.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "KAFD: tenants and location",
        ar: "كافد: المستأجرون والموقع",
      },
      url: "https://www.kafd.sa/en/faq",
    },
    {
      label: {
        en: "Royal Commission for Riyadh City: Regional Headquarters Program",
        ar: "الهيئة الملكية لمدينة الرياض: برنامج المقار الإقليمية",
      },
      url: "https://www.rcrc.gov.sa/en/projects/saudi-program-to-attract-the-regional-headquarters-of-international-companies-rhq-2/",
    },
    {
      label: {
        en: "Saudi Press Agency: Riyadh Metro lines and stations",
        ar: "وكالة الأنباء السعودية: مسارات مترو الرياض ومحطاته",
      },
      url: "https://www.spa.gov.sa/en/N2215160",
    },
    {
      label: {
        en: "SILZ: Riyadh Integrated logistics zone",
        ar: "المنطقة الخاصة اللوجستية المتكاملة: الرياض المتكاملة",
      },
      url: "https://silz.sa/en/riyadh-integrated",
    },
    {
      label: {
        en: "MODON: Riyadh Second Industrial City",
        ar: "مدن: المدينة الصناعية الثانية بالرياض",
      },
      url: "https://modon.gov.sa/en/Cities/IndustrialCities/Pages/IndustrialCity.aspx?CityId=20b51c2e-200a-46dc-ab02-a18bfe5d4c15",
    },
    {
      label: {
        en: "Saudi Arabia Railways: network",
        ar: "الخطوط الحديدية السعودية (سار): الشبكة",
      },
      url: "https://sar.com.sa/about-sar/railnetwork/",
    },
    {
      label: {
        en: "Human Resources Development Fund: Tamheer",
        ar: "صندوق تنمية الموارد البشرية: تمهير",
      },
      url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/",
    },
  ],
};
