import type { CityPlace } from "@/content/cities/city-place";
import type { GuideContent } from "@/types/common";

export const dammamPlace: CityPlace = {
  map: {
    bounds: [48.8, 25.62, 50.95, 27.72],
    sea: [
      [51.3, 28.1],
      [48.95, 28.1],
      [49.0, 27.75],
      [49.28, 27.58],
      [49.3, 27.42],
      [49.4, 27.2],
      [49.66, 27.12],
      [49.68, 26.96],
      [49.86, 26.88],
      [50.0, 26.74],
      [50.16, 26.7],
      [50.04, 26.6],
      [50.1, 26.48],
      [50.22, 26.44],
      [50.22, 26.2],
      [50.12, 26.05],
      [50.14, 25.8],
      [50.26, 25.5],
      [51.3, 25.5],
    ],
    seaLabel: {
      text: { en: "Arabian Gulf", ar: "الخليج العربي" },
      position: [50.5, 27.35],
    },
    line: {
      points: [
        [50.07, 26.4],
        [50.0, 26.28],
        [49.7, 25.93],
        [49.6, 25.4],
      ],
      label: { en: "Train to Riyadh, simplified", ar: "القطار إلى الرياض (رسم مبسط)" },
    },
    alt: {
      en: "Schematic map of the Eastern Province coast. Ras Al-Khair and Jubail are in the north, Dammam, Khobar and Dhahran sit together in the middle, and King Salman Energy Park is inland to the south.",
      ar: "خريطة مبسطة لساحل المنطقة الشرقية: رأس الخير والجبيل في الشمال، والدمام والخبر والظهران متجاورة في الوسط، ومدينة الملك سلمان للطاقة في الداخل جنوباً.",
    },
  },
  areasTitle: {
    en: "Three cities together, and industry on both sides",
    ar: "3 مدن متجاورة، والصناعة على جانبيها",
  },
  areasIntro: {
    en: "Dammam, Khobar and Dhahran work as one job market. The large plants are an hour or so north or south of it, so always ask which site a job is at.",
    ar: "الدمام والخبر والظهران سوق عمل واحد، أما المصانع الكبرى فتقع إلى الشمال والجنوب خارجها. لذلك اسأل دائماً عن موقع العمل.",
  },
  areas: [
    {
      name: { en: "Dhahran", ar: "الظهران" },
      position: [50.03, 26.3],
      labelSide: "left",
      work: {
        en: "Saudi Aramco’s home city, with KFUPM next door. Dhahran Techno Valley lists more than 20 multinational research centres, among its partners SLB, Baker Hughes, Honeywell, Halliburton and Yokogawa.",
        ar: "مدينة أرامكو السعودية، وبجوارها جامعة الملك فهد للبترول والمعادن. ويضم وادي الظهران للتقنية أكثر من 20 مركز أبحاث لشركات عالمية، ومن شركائه SLB وبيكر هيوز وهانيويل وهاليبرتون ويوكوجاوا.",
      },
      fit: {
        en: "Petroleum, chemical, software and automation engineers, researchers",
        ar: "مهندسو البترول والكيمياء والبرمجيات والأتمتة والباحثون",
      },
    },
    {
      name: { en: "Dammam and King Abdulaziz Port", ar: "الدمام وميناء الملك عبدالعزيز" },
      mapLabel: { en: "Dammam", ar: "الدمام" },
      position: [50.14, 26.47],
      labelSide: "right",
      work: {
        en: "The region’s administrative centre. Its port has 43 berths and a rail link to the Riyadh Dry Port. Dammam’s Second Industrial City is on the Dhahran to Al-Ahsa road.",
        ar: "المركز الإداري للمنطقة. يضم ميناؤها 43 رصيفاً ويرتبط بالسكة الحديدية مع الميناء الجاف في الرياض. وتقع المدينة الصناعية الثانية على طريق الظهران الأحساء.",
      },
      fit: {
        en: "Logistics, manufacturing, banking, health and public services",
        ar: "اللوجستيات والتصنيع والبنوك والصحة والخدمات العامة",
      },
    },
    {
      name: { en: "Khobar", ar: "الخبر" },
      position: [50.2, 26.25],
      labelSide: "right",
      work: {
        en: "The commercial side of the three cities: contractors, engineering offices, hotels, retail and private clinics.",
        ar: "الوجه التجاري للمدن الثلاث: شركات المقاولات والمكاتب الهندسية والفنادق والتجزئة والعيادات الخاصة.",
      },
      fit: {
        en: "Sales, accounting, HR, design and project coordination",
        ar: "المبيعات والمحاسبة والموارد البشرية والتصميم وتنسيق المشاريع",
      },
    },
    {
      name: { en: "Jubail Industrial City", ar: "مدينة الجبيل الصناعية" },
      mapLabel: { en: "Jubail", ar: "الجبيل" },
      position: [49.55, 27.03],
      labelSide: "left",
      work: {
        en: "A petrochemical city run by the Royal Commission for Jubail and Yanbu. SABIC’s main Gulf coast plants are here.",
        ar: "مدينة للصناعات البتروكيماوية تديرها الهيئة الملكية للجبيل وينبع، وفيها مصانع سابك الرئيسية على ساحل الخليج.",
      },
      fit: {
        en: "Process, mechanical and electrical engineers, operators, lab and safety staff",
        ar: "مهندسو العمليات والميكانيكا والكهرباء، والمشغلون، والمختبرات والسلامة",
      },
    },
    {
      name: { en: "Ras Al-Khair", ar: "رأس الخير" },
      position: [49.18, 27.5],
      labelSide: "right",
      work: {
        en: "About 60 km north-west of Jubail. Home to Ma’aden’s phosphate and aluminium complexes and to marine industries.",
        ar: "على بعد نحو 60 كم شمال غرب الجبيل. فيها مجمعات معادن للفوسفات والألمنيوم، والصناعات البحرية.",
      },
      fit: {
        en: "Metallurgy, mining, marine and maintenance",
        ar: "المعادن والتعدين والصناعات البحرية والصيانة",
      },
    },
    {
      name: {
        en: "King Salman Energy Park (SPARK)",
        ar: "مدينة الملك سلمان للطاقة (سبارك)",
      },
      mapLabel: { en: "SPARK", ar: "سبارك" },
      position: [49.82, 25.95],
      labelSide: "right",
      work: {
        en: "A 50 square kilometre energy industry city near Abqaiq, for makers of oilfield, electrical and process equipment, with its own logistics zone.",
        ar: "مدينة لصناعات الطاقة بمساحة 50 كيلومتراً مربعاً قرب بقيق، لمصنّعي معدات حقول النفط والكهرباء والعمليات، وفيها منطقة لوجستية.",
      },
      fit: {
        en: "Manufacturing, quality, service engineering and warehousing",
        ar: "التصنيع والجودة وهندسة الخدمات والمستودعات",
      },
    },
  ],
  relatedTitle: {
    en: "Next pages for an Eastern Province search",
    ar: "صفحات تفيدك في البحث بالمنطقة الشرقية",
  },
  related: [
    {
      href: "/companies/saudi-aramco",
      title: { en: "How to apply to Saudi Aramco", ar: "التقديم على أرامكو السعودية" },
      description: {
        en: "Which programme fits you, and the published minimum grades.",
        ar: "أي برنامج يناسبك، والحد الأدنى المعلن للمعدل.",
      },
    },
    {
      href: "/companies/sabic",
      title: { en: "How to apply to SABIC", ar: "التقديم على سابك" },
      description: {
        en: "Co-op, Tamheer and graduate routes into petrochemicals.",
        ar: "التدريب التعاوني وتمهير ومسار الخريجين في البتروكيماويات.",
      },
    },
    {
      href: "/industries/energy",
      title: { en: "Energy careers", ar: "الوظائف في قطاع الطاقة" },
      description: {
        en: "Roles in plants, projects and services.",
        ar: "الأدوار في المصانع والمشاريع وشركات الخدمات.",
      },
    },
    {
      href: "/universities/king-fahd-university-petroleum-minerals",
      title: { en: "KFUPM", ar: "جامعة الملك فهد للبترول والمعادن" },
      description: {
        en: "Career guidance for KFUPM students and graduates.",
        ar: "إرشاد مهني لطلاب الجامعة وخريجيها.",
      },
    },
    {
      href: "/universities/imam-abdulrahman-bin-faisal-university",
      title: {
        en: "Imam Abdulrahman Bin Faisal University",
        ar: "جامعة الإمام عبدالرحمن بن فيصل",
      },
      description: {
        en: "Career guidance for IAU students and graduates.",
        ar: "إرشاد مهني لطلاب الجامعة وخريجيها.",
      },
    },
  ],
  cta: {
    title: {
      en: "Aiming for a technical role in the Eastern Province?",
      ar: "تستهدف وظيفة فنية في المنطقة الشرقية؟",
    },
    description: {
      en: "Bring your transcript, your certificates and the job you want. We will tell you plainly what is missing, rewrite the CV around site evidence and submit applications you approve.",
      ar: "أحضر سجلك الأكاديمي وشهاداتك والوظيفة التي تريدها. نوضح لك ما ينقصك بصراحة، ونعيد كتابة سيرتك بما يثبت خبرتك الميدانية، ونقدّم على الوظائف التي توافق عليها.",
    },
  },
  whatsappMessage: {
    en: "Hello, I am looking for a job in the Eastern Province and would like your help.",
    ar: "السلام عليكم، أبحث عن وظيفة في المنطقة الشرقية وأرغب في مساعدتكم.",
  },
};

export const dammamGuide: Required<GuideContent> = {
  guide: [
    {
      id: "three-layers",
      heading: {
        en: "Operators, contractors and suppliers: who to target",
        ar: "الشركات المالكة والمقاولون والموردون: من تستهدف؟",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Most graduates here apply only to the two or three biggest names. Around each plant owner there is a ring of service companies, contractors and equipment makers that also need engineers and technicians, and the first job there can be easier to reach. Work on all three layers at once.",
            ar: "يكتفي كثير من الخريجين هنا بالتقديم على اسمين أو ثلاثة من كبرى الشركات. لكن حول كل شركة مالكة للمصانع شركات خدمات ومقاولين ومصنّعي معدات تحتاج أيضاً إلى مهندسين وفنيين، وقد يكون الوصول إلى أول وظيفة فيها أسهل. اعمل على المستويات الثلاثة معاً.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Three layers of Eastern Province employers",
            ar: "3 مستويات من جهات العمل في المنطقة الشرقية",
          },
          head: {
            en: ["Layer", "Entry point", "Good for"],
            ar: ["المستوى", "طريق الدخول", "مناسب لمن"],
          },
          rows: [
            {
              en: [
                "Plant owners: Saudi Aramco, SABIC, Ma’aden",
                "Dated programmes and the company portal",
                "Those who meet the published grade and age limits",
              ],
              ar: [
                "الشركات المالكة: أرامكو السعودية وسابك ومعادن",
                "برامج بمواعيد محددة وبوابة الشركة",
                "من تنطبق عليه شروط المعدل والعمر المعلنة",
              ],
            },
            {
              en: [
                "Service and technology companies in Dhahran and Khobar",
                "Global careers sites filtered to Saudi Arabia",
                "Strong English, field work, travel",
              ],
              ar: [
                "شركات الخدمات والتقنية في الظهران والخبر",
                "مواقع التوظيف العالمية مع تحديد السعودية",
                "إنجليزية قوية وعمل ميداني وسفر",
              ],
            },
            {
              en: [
                "Contractors, factories and suppliers",
                "Direct contact, Jadarat, industrial city directories",
                "Diploma holders and a first site job",
              ],
              ar: [
                "المقاولون والمصانع والموردون",
                "التواصل المباشر وجدارات وأدلة المدن الصناعية",
                "حملة الدبلوم وأول وظيفة ميدانية",
              ],
            },
          ],
        },
        {
          type: "paragraph",
          text: {
            en: "Not an engineer? Plants also hire accountants, buyers, HR officers, data analysts, nurses and translators. Say in your first line that you want an industrial employer, and why.",
            ar: "لست مهندساً؟ توظف المصانع أيضاً محاسبين ومسؤولي مشتريات وموارد بشرية ومحللي بيانات وممرضين ومترجمين. اذكر في أول سطر أنك تريد العمل في جهة صناعية، ولماذا.",
          },
        },
      ],
    },
    {
      id: "calendar",
      heading: {
        en: "Search by season, not only by job ad",
        ar: "ابحث حسب المواسم لا حسب الإعلانات فقط",
      },
      blocks: [
        {
          type: "steps",
          items: {
            en: [
              "Final year: ask your university about nominated co-op places. SABIC’s co-op requires a nomination, and Saudi Aramco’s internship needs a letter from the university.",
              "Before graduation: build profiles on the company portals with your transcript and ID ready. Programme windows open and close, and late applications are refused.",
              "Engineers: register with the Saudi Council of Engineers. Saudi Aramco asks every engineer who applies to do so.",
              "After graduation: look at Tamheer through Jadarat while you apply for permanent jobs. It is training and not a job contract.",
              "Every week: contact five contractors or suppliers. Ask about current projects and the site, not just about vacancies.",
            ],
            ar: [
              "السنة الأخيرة: اسأل جامعتك عن مقاعد التدريب التعاوني بالترشيح. فالتدريب في سابك يتطلب ترشيح الجامعة، وبرنامج أرامكو يتطلب خطاباً منها.",
              "قبل التخرج: أنشئ ملفك في بوابات الشركات وجهّز السجل الأكاديمي والهوية. فترات التقديم تفتح وتغلق، ولا تُقبل الطلبات المتأخرة.",
              "المهندسون: سجّل في الهيئة السعودية للمهندسين. تطلب أرامكو السعودية ذلك من كل مهندس يتقدم إليها.",
              "بعد التخرج: اطلع على فرص «تمهير» عبر جدارات وأنت تقدّم على الوظائف الدائمة. وهو تدريب وليس عقد عمل.",
              "كل أسبوع: تواصل مع 5 شركات مقاولات أو توريد. اسأل عن المشاريع القائمة والموقع، لا عن الشواغر فقط.",
            ],
          },
        },
      ],
    },
    {
      id: "commute",
      heading: {
        en: "Shifts, sites and where to live",
        ar: "المناوبات والمواقع ومكان السكن",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Public buses cover Dammam, Khobar, Dhahran and Qatif for about 18 hours a day. Jubail, Ras Al-Khair and SPARK are outside that network, so plan on a car, a company bus or living near the plant. Plant jobs can also mean rotating shifts.",
            ar: "تغطي الحافلات العامة الدمام والخبر والظهران والقطيف نحو 18 ساعة يومياً. أما الجبيل ورأس الخير وسبارك فخارج هذه الشبكة، لذلك خطط للتنقل بسيارة أو حافلة الشركة أو السكن قرب المصنع. وقد تعني وظائف المصانع مناوبات متغيرة.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Ask: which site, what shift pattern, and is transport or housing provided?",
              "Ask whether the contract is with the plant owner or with a contractor. Both can be good jobs, but the employer, the benefits and the length of work differ.",
              "The train connects Dammam with Abqaiq, Hofuf and Riyadh if your family is in one of them.",
            ],
            ar: [
              "اسأل: في أي موقع؟ وما نظام المناوبات؟ وهل النقل أو السكن متوفر؟",
              "اسأل هل العقد مع الشركة المالكة أم مع المقاول. كلاهما قد يكون خياراً جيداً، لكن جهة العمل والمزايا ومدة العمل تختلف.",
              "يربط القطار الدمام ببقيق والهفوف والرياض إن كانت أسرتك في إحداها.",
            ],
          },
        },
      ],
    },
    {
      id: "cv",
      heading: {
        en: "A CV that a plant manager can use",
        ar: "سيرة ذاتية تفيد مدير المصنع",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Name the equipment, the standard and the site. “Good technical skills” tells a plant nothing. An invented example:",
            ar: "اذكر المعدات والمعيار والموقع. فعبارة «مهارات فنية جيدة» لا تفيد المصنع بشيء. مثال توضيحي:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Summer training in maintenance. Learned about pumps and safety.",
            ar: "تدريب صيفي في الصيانة. تعلمت عن المضخات والسلامة.",
          },
          after: {
            en: "8-week maintenance training at a water treatment plant. Assisted with 6 centrifugal pump overhauls and logged vibration readings under the permit-to-work system.",
            ar: "تدريب في الصيانة لمدة 8 أسابيع في محطة معالجة مياه. شاركت في صيانة 6 مضخات طرد مركزي، وسجلت قراءات الاهتزاز وفق نظام تصاريح العمل.",
          },
        },
        {
          type: "list",
          items: {
            en: [
              "Put safety training near the top with the issuer and the date.",
              "List software by name, for example AutoCAD, SAP, Aspen HYSYS or MATLAB, and only what you could use in a test.",
              "Write the CV in English unless the ad is in Arabic, and state whether you accept shifts and remote sites.",
            ],
            ar: [
              "ضع دورات السلامة في الأعلى مع الجهة المانحة والتاريخ.",
              "اذكر البرامج بأسمائها مثل AutoCAD وSAP وAspen HYSYS وMATLAB، واكتفِ بما تستطيع استخدامه في اختبار.",
              "اكتب السيرة بالإنجليزية ما لم يكن الإعلان بالعربية، واذكر هل تقبل المناوبات والمواقع البعيدة.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/resources/professional-cv-guide",
              label: { en: "CV writing guide", ar: "دليل كتابة السيرة الذاتية" },
            },
            {
              href: "/tools/skills-gap",
              label: { en: "Find your skills gap", ar: "حدد فجوة مهاراتك" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "Can I get an engineering job in the Eastern Province without experience?",
        ar: "هل أجد وظيفة هندسية في المنطقة الشرقية دون خبرة؟",
      },
      answer: {
        en: "Graduate programmes are written for people without experience, so start there if you meet the grade limits. If not, aim at contractors and factories, and use your co-op, graduation project and safety courses as the evidence.",
        ar: "برامج الخريجين موجهة لمن لا خبرة لديهم، فابدأ بها إذا انطبقت عليك شروط المعدل. وإلا فاستهدف المقاولين والمصانع، واجعل التدريب التعاوني ومشروع التخرج ودورات السلامة دليلك.",
      },
    },
    {
      question: {
        en: "Should I live in Dammam or in Jubail?",
        ar: "هل أسكن في الدمام أم في الجبيل؟",
      },
      answer: {
        en: "Follow the plant. If the job is inside Jubail Industrial City with rotating shifts, living there saves a long drive after night duty. If you work in Dhahran or Khobar, Dammam is close and has bus links.",
        ar: "اتبع موقع المصنع. إذا كان العمل داخل مدينة الجبيل الصناعية بمناوبات، فالسكن فيها يوفر عليك طريقاً طويلاً بعد دوام الليل. أما إذا كان عملك في الظهران أو الخبر فالدمام قريبة وتربطها الحافلات.",
      },
    },
    {
      question: {
        en: "Are there jobs for women in industrial companies here?",
        ar: "هل توجد وظائف للنساء في الشركات الصناعية في المنطقة؟",
      },
      answer: {
        en: "Yes. Saudi Aramco’s college degree programme, for example, is open to male and female students. Laboratories, engineering design, IT, finance, safety and operations are all worth searching. Ask about the site’s transport and facilities as you would any other condition.",
        ar: "نعم. فبرنامج الابتعاث الجامعي في أرامكو مثلاً متاح للطلاب والطالبات. ابحثي في المختبرات والتصميم الهندسي والتقنية والمالية والسلامة والتشغيل، واسألي عن النقل والمرافق في الموقع كما تسألين عن أي شرط آخر.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "Dhahran Techno Valley: research centres and partners",
        ar: "وادي الظهران للتقنية: مراكز الأبحاث والشركاء",
      },
      url: "https://dtv.sa/",
    },
    {
      label: {
        en: "Saudi Press Agency: King Abdulaziz Port in Dammam",
        ar: "وكالة الأنباء السعودية: ميناء الملك عبدالعزيز بالدمام",
      },
      url: "https://www.spa.gov.sa/en/N2115345",
    },
    {
      label: {
        en: "MODON: Dammam Second Industrial City",
        ar: "مدن: المدينة الصناعية الثانية بالدمام",
      },
      url: "https://modon.gov.sa/en/MediaCenter/modon-news/News/Pages/embracing-1048-factories.aspx",
    },
    {
      label: {
        en: "Royal Commission for Jubail and Yanbu",
        ar: "الهيئة الملكية للجبيل وينبع",
      },
      url: "https://www.rcjy.gov.sa/en/",
    },
    {
      label: {
        en: "Royal Commission: Ras Al-Khair",
        ar: "الهيئة الملكية: رأس الخير",
      },
      url: "https://www.rcjy.gov.sa/en/rasalkhairsezen",
    },
    {
      label: {
        en: "SPARK: location and zones",
        ar: "سبارك: الموقع والمناطق",
      },
      url: "https://www.spark.sa/",
    },
    {
      label: {
        en: "SAPTCO: Eastern Region buses",
        ar: "سابتكو: حافلات المنطقة الشرقية",
      },
      url: "https://saptco.com.sa/en/eastern-bus",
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
        en: "Saudi Aramco: student programs",
        ar: "أرامكو السعودية: البرامج المخصصة للطلبة",
      },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities",
    },
  ],
};
