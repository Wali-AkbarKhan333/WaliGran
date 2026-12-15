import type { CityPlace } from "@/content/cities/city-place";
import type { GuideContent } from "@/types/common";

export const jeddahPlace: CityPlace = {
  map: {
    bounds: [38.5, 20.98, 40.1, 22.55],
    sea: [
      [38.3, 22.8],
      [39.02, 22.8],
      [38.97, 22.5],
      [39.1, 22.36],
      [39.08, 22.2],
      [38.98, 22.0],
      [39.02, 21.86],
      [39.1, 21.72],
      [39.1, 21.6],
      [39.15, 21.48],
      [39.17, 21.36],
      [39.1, 21.28],
      [39.16, 21.1],
      [39.2, 20.8],
      [38.3, 20.8],
    ],
    seaLabel: {
      text: { en: "Red Sea", ar: "البحر الأحمر" },
      position: [38.72, 21.98],
    },
    line: {
      points: [
        [39.83, 21.42],
        [39.23, 21.465],
        [39.19, 21.67],
        [39.2, 22.38],
        [39.4, 22.8],
      ],
      label: { en: "Haramain train, simplified", ar: "قطار الحرمين (رسم مبسط)" },
    },
    alt: {
      en: "Schematic map of the Jeddah coast. From north to south: King Abdullah Economic City, the airport, the port, the First Industrial City and the Third Industrial City.",
      ar: "خريطة مبسطة لساحل جدة من الشمال إلى الجنوب: مدينة الملك عبدالله الاقتصادية، ثم المطار، ثم الميناء، ثم المدينة الصناعية الأولى، ثم المدينة الصناعية الثالثة.",
    },
  },
  areasTitle: {
    en: "Jeddah’s work runs along the coast",
    ar: "وظائف جدة تمتد على الساحل",
  },
  areasIntro: {
    en: "The main work areas sit on a long north to south line. Where your job is on that line decides where you should live.",
    ar: "تقع مناطق العمل الرئيسية على خط طويل من الشمال إلى الجنوب، وموقع عملك على هذا الخط هو ما يحدد أين تسكن.",
  },
  areas: [
    {
      name: {
        en: "King Abdullah Economic City (KAEC)",
        ar: "مدينة الملك عبدالله الاقتصادية",
      },
      mapLabel: { en: "Economic City", ar: "المدينة الاقتصادية" },
      position: [39.13, 22.4],
      labelSide: "left",
      work: {
        en: "About 90 km north of Jeddah. Its industrial zone connects to King Abdullah Port, and its special economic zone targets car making, medicines, food and logistics.",
        ar: "تبعد نحو 90 كم شمال جدة. ترتبط منطقتها الصناعية بميناء الملك عبدالله، وتستهدف منطقتها الاقتصادية الخاصة صناعة السيارات والأدوية والأغذية والخدمات اللوجستية.",
      },
      fit: {
        en: "Manufacturing, pharmacy, automotive and supply chain",
        ar: "التصنيع والصيدلة والسيارات وسلاسل الإمداد",
      },
    },
    {
      name: {
        en: "King Abdulaziz International Airport",
        ar: "مطار الملك عبدالعزيز الدولي",
      },
      mapLabel: { en: "Airport", ar: "المطار" },
      position: [39.156, 21.68],
      labelSide: "left",
      work: {
        en: "Saudia Technic’s aircraft maintenance village is here, alongside airline, cargo and ground service work.",
        ar: "تقع فيه قرية صيانة الطائرات التابعة لشركة السعودية لهندسة الطيران، إلى جانب أعمال الطيران والشحن والخدمات الأرضية.",
      },
      fit: {
        en: "Aircraft maintenance, mechanical engineering, hospitality, languages",
        ar: "صيانة الطائرات والهندسة الميكانيكية والضيافة واللغات",
      },
    },
    {
      name: { en: "Jeddah Islamic Port", ar: "ميناء جدة الإسلامي" },
      mapLabel: { en: "Islamic Port", ar: "الميناء" },
      position: [39.17, 21.49],
      labelSide: "left",
      work: {
        en: "The largest port on the Red Sea coast, with 62 berths. DP World and Red Sea Gateway Terminal run container terminals here, and shipping agents and customs brokers work around it.",
        ar: "أكبر ميناء على ساحل البحر الأحمر ويضم 62 رصيفاً. تشغّل موانئ دبي العالمية وبوابة البحر الأحمر محطات حاويات فيه، وتعمل حوله وكالات الشحن والمخلصون الجمركيون.",
      },
      fit: {
        en: "Logistics, customs, finance, sales and IT operations",
        ar: "اللوجستيات والجمارك والمالية والمبيعات وتشغيل الأنظمة",
      },
    },
    {
      name: {
        en: "First Industrial City",
        ar: "المدينة الصناعية الأولى",
      },
      mapLabel: { en: "Industrial City 1", ar: "الصناعية الأولى" },
      position: [39.24, 21.355],
      labelSide: "right",
      work: {
        en: "South Jeddah. MODON, the industrial cities authority, puts it about 13 km from the port and 45 km from the airport.",
        ar: "تقع جنوب جدة، وتبعد بحسب «مدن» نحو 13 كم عن الميناء و45 كم عن المطار.",
      },
      fit: {
        en: "Production, quality, maintenance and warehouse supervision",
        ar: "الإنتاج والجودة والصيانة والإشراف على المستودعات",
      },
    },
    {
      name: {
        en: "Third Industrial City",
        ar: "المدينة الصناعية الثالثة",
      },
      mapLabel: { en: "Industrial City 3", ar: "الصناعية الثالثة" },
      position: [39.25, 21.13],
      labelSide: "right",
      work: {
        en: "Set up in 2012, about 30 km from the First. MODON puts the airport 77 km away, so the commute decides a lot here.",
        ar: "أُنشئت عام 2012 على بعد نحو 30 كم من الأولى. ويبعد المطار عنها 77 كم بحسب «مدن»، لذلك فكّر في المشوار اليومي قبل كل شيء.",
      },
      fit: {
        en: "Engineers and technicians who can live in the south",
        ar: "المهندسون والفنيون القادرون على السكن في الجنوب",
      },
    },
  ],
  relatedTitle: {
    en: "More help for a Jeddah job search",
    ar: "ما يفيدك في البحث عن وظيفة في جدة",
  },
  related: [
    {
      href: "/universities/king-abdulaziz-university",
      title: {
        en: "King Abdulaziz University",
        ar: "جامعة الملك عبدالعزيز",
      },
      description: {
        en: "From your KAU major to a first job.",
        ar: "من تخصصك في الجامعة إلى أول وظيفة.",
      },
    },
    {
      href: "/universities/university-of-jeddah",
      title: { en: "University of Jeddah", ar: "جامعة جدة" },
      description: {
        en: "Career guidance for UJ students and graduates.",
        ar: "إرشاد مهني لطلاب جامعة جدة وخريجيها.",
      },
    },
    {
      href: "/solutions/linkedin-profile-optimization",
      title: { en: "LinkedIn optimisation", ar: "تحسين حساب لينكدإن" },
      description: {
        en: "Useful where hiring starts with a message to a manager.",
        ar: "مفيد حين يبدأ التوظيف برسالة إلى مدير.",
      },
    },
    {
      href: "/cities/riyadh",
      title: { en: "Compare with Riyadh", ar: "قارن مع الرياض" },
      description: {
        en: "If you want finance, government or a regional head office.",
        ar: "إن كنت تستهدف المالية أو الحكومة أو المقار الإقليمية.",
      },
    },
  ],
  cta: {
    title: {
      en: "Not sure which end of Jeddah fits you?",
      ar: "لا تعرف أي جزء من جدة يناسبك؟",
    },
    description: {
      en: "Tell us your major, where you live and how far you can travel. We will help you choose targets, and can prepare and submit applications once you approve them.",
      ar: "أخبرنا بتخصصك ومكان سكنك والمسافة التي تستطيع قطعها. نساعدك على اختيار الجهات، ويمكننا تجهيز الطلبات وتقديمها بعد موافقتك.",
    },
  },
  whatsappMessage: {
    en: "Hello, I am looking for a job in Jeddah and would like your help.",
    ar: "السلام عليكم، أبحث عن وظيفة في جدة وأرغب في مساعدتكم.",
  },
};

export const jeddahGuide: Required<GuideContent> = {
  guide: [
    {
      id: "employers",
      heading: {
        en: "Sectors and starter jobs in Jeddah",
        ar: "القطاعات ووظائف البداية في جدة",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Jeddah trades, moves and hosts. Goods come through the port, pilgrims and visitors through the airport, and family business groups run many of the trading and retail companies. If you want a first job in operations, sales or service, it is a better starting point than a city of head offices.",
            ar: "جدة مدينة تجارة ونقل واستقبال. تدخل البضائع من الميناء، والحجاج والزوار من المطار، وتدير المجموعات العائلية كثيراً من شركات التجارة والتجزئة. فإن كنت تريد بداية في التشغيل أو المبيعات أو الخدمة فهي أنسب لك من مدينة المقار الرئيسية.",
          },
        },
        {
          type: "table",
          caption: {
            en: "Jeddah sectors, starter roles and useful proof",
            ar: "قطاعات جدة ووظائف البداية والدليل المفيد",
          },
          head: {
            en: ["Sector", "Starter roles", "Proof that helps"],
            ar: ["القطاع", "وظائف البداية", "ما يدعم طلبك"],
          },
          rows: [
            {
              en: [
                "Shipping and logistics",
                "Documentation clerk, customs coordinator, planner",
                "Excel, shipping terms, shift flexibility",
              ],
              ar: [
                "الشحن واللوجستيات",
                "موظف وثائق شحن، منسق تخليص، مخطط",
                "إكسل ومصطلحات الشحن وتقبّل المناوبات",
              ],
            },
            {
              en: [
                "Aviation",
                "Maintenance trainee, ground operations, cargo agent",
                "Technical diploma or engineering, English",
              ],
              ar: [
                "الطيران",
                "متدرب صيانة، عمليات أرضية، موظف شحن",
                "دبلوم تقني أو هندسة، والإنجليزية",
              ],
            },
            {
              en: [
                "Hospitals, such as King Faisal Specialist Hospital",
                "Nurse, lab specialist, health information",
                "Professional classification and registration",
              ],
              ar: [
                "المستشفيات، ومنها مستشفى الملك فيصل التخصصي",
                "تمريض، أخصائي مختبر، معلومات صحية",
                "التصنيف والتسجيل المهني",
              ],
            },
            {
              en: [
                "Hotels, travel and Umrah services",
                "Front office, reservations, guest relations",
                "Languages and calm with customers",
              ],
              ar: [
                "الفنادق والسفر وخدمات العمرة",
                "استقبال، حجوزات، علاقات ضيوف",
                "اللغات والهدوء مع العملاء",
              ],
            },
            {
              en: [
                "Family groups and retail",
                "Sales executive, accountant, marketing coordinator",
                "Targets reached, part-time work, references",
              ],
              ar: [
                "المجموعات العائلية والتجزئة",
                "تنفيذي مبيعات، محاسب، منسق تسويق",
                "أهداف حققتها، عمل جزئي، أشخاص يزكّونك",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "search",
      heading: {
        en: "Search the posted jobs and the unposted ones",
        ar: "ابحث في الوظائف المعلنة وغير المعلنة",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Large names post openings on their own sites. A small trading or freight company may never post at all, so a job board shows you only part of the market. Split your week between the two.",
            ar: "تنشر الجهات الكبيرة وظائفها في مواقعها. أما شركة التجارة أو الشحن الصغيرة فقد لا تنشر إعلاناً أبداً، ولذلك لا تعرض لك مواقع الوظائف إلا جزءاً من السوق. قسّم أسبوعك بين الطريقتين.",
          },
        },
        {
          type: "steps",
          items: {
            en: [
              "Posted jobs: check the careers pages of airport companies, port operators and hospitals every week, and keep your Jadarat account up to date.",
              "Unposted jobs: pick ten family groups or freight companies. Find the operations or branch manager on LinkedIn and send a four-line message with one relevant fact about you.",
              "Factories: MODON publishes a directory of factories in its industrial cities. Use it to build a list, then contact the HR office.",
              "Follow up once after a week. Then move on and record the result.",
            ],
            ar: [
              "الوظائف المعلنة: راجع كل أسبوع صفحات التوظيف في شركات المطار ومشغلي الميناء والمستشفيات، وحدّث حسابك في منصة جدارات.",
              "الوظائف غير المعلنة: اختر 10 مجموعات عائلية أو شركات شحن. ابحث عن مدير العمليات أو مدير الفرع في لينكدإن، وأرسل رسالة من 4 أسطر فيها معلومة واحدة عنك تهمه.",
              "المصانع: تنشر «مدن» دليلاً للمصانع في مدنها الصناعية. كوّن منه قائمتك ثم تواصل مع الموارد البشرية.",
              "تابع مرة واحدة بعد أسبوع، ثم انتقل إلى غيرها وسجّل النتيجة.",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "Here is the difference one fact makes. The names and details are invented:",
            ar: "هذا هو الفرق الذي تصنعه معلومة واحدة. الأسماء والتفاصيل توضيحية:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Hello, I am a fresh graduate looking for any suitable opportunity. My CV is attached.",
            ar: "السلام عليكم، أنا خريج جديد أبحث عن أي فرصة مناسبة، وسيرتي مرفقة.",
          },
          after: {
            en: "Hello Mr. Ahmed. I graduated in supply chain and did my co-op in a customs broker’s import team. I live 15 minutes from the port and can work shifts. Is there a documentation role I could apply for?",
            ar: "السلام عليكم أستاذ أحمد. أنا خريج سلاسل إمداد، وتدربت تعاونياً في قسم الاستيراد لدى مخلص جمركي. أسكن على بعد 15 دقيقة من الميناء وأستطيع العمل بالمناوبات. هل لديكم وظيفة في وثائق الشحن يمكنني التقديم عليها؟",
          },
        },
      ],
    },
    {
      id: "commute",
      heading: {
        en: "Check the distance before you accept",
        ar: "تحقق من المسافة قبل قبول العرض",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "“Jeddah” on a job ad can mean the far north or the far south. Ask for the site name and open it on a map at the hour you would drive.",
              "The Haramain high-speed train stops at Sulaymaniyah, the airport and King Abdullah Economic City, and runs to Makkah and Madinah. Compare its timetable with your shift before you plan on it.",
              "The city bus network had 14 routes in 2025 and added more in 2026. Check that a route and its hours cover your shift before you depend on it.",
              "Port, hospital and airport work often runs day and night. Ask how shifts rotate and whether transport is provided.",
            ],
            ar: [
              "كلمة «جدة» في الإعلان قد تعني أقصى الشمال أو أقصى الجنوب. اسأل عن اسم الموقع وافتحه في الخريطة في وقت الدوام.",
              "يتوقف قطار الحرمين السريع في السليمانية والمطار ومدينة الملك عبدالله الاقتصادية، ويصل إلى مكة والمدينة. قارن مواعيده بدوامك قبل أن تعتمد عليه.",
              "بلغت شبكة حافلات جدة 14 مساراً في 2025 وأضيفت إليها مسارات في 2026. تأكد أن المسار وساعات تشغيله يناسبان دوامك قبل الاعتماد عليها.",
              "العمل في الميناء والمستشفيات والمطار قد يستمر ليلاً ونهاراً. اسأل عن نظام المناوبات وهل النقل متوفر.",
            ],
          },
        },
      ],
    },
    {
      id: "cv",
      heading: {
        en: "What to change in your CV for Jeddah",
        ar: "ماذا تعدّل في سيرتك الذاتية لوظائف جدة؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Lead with customer, sales or operations experience, including part-time, seasonal and Hajj or Umrah work.",
              "Write your languages with a level. A third language such as Urdu, Indonesian or Turkish helps in jobs that serve visitors.",
              "Name your district and say whether you drive, especially for sites in the south.",
              "For logistics roles, list the documents and systems you have handled: invoices, bills of lading, stock counts, an ERP.",
            ],
            ar: [
              "ابدأ بخبرتك مع العملاء أو في المبيعات أو التشغيل، ومنها العمل الجزئي والموسمي وأعمال الحج والعمرة.",
              "اكتب لغاتك مع المستوى. لغة ثالثة مثل الأردية أو الإندونيسية أو التركية تفيدك في وظائف خدمة الزوار.",
              "اذكر الحي الذي تسكنه وهل لديك رخصة قيادة، خصوصاً للمواقع الجنوبية.",
              "لوظائف اللوجستيات، اذكر الوثائق والأنظمة التي تعاملت معها: الفواتير وبوالص الشحن والجرد وأنظمة ERP.",
            ],
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/cover-letter-writing",
              label: {
                en: "Cover letter service",
                ar: "خدمة كتابة خطاب التقديم",
              },
            },
            {
              href: "/resources/linkedin-profile-guide",
              label: { en: "LinkedIn profile guide", ar: "دليل حساب لينكدإن" },
            },
            {
              href: "/tools/cv-analyzer",
              label: { en: "Check your CV", ar: "افحص سيرتك الذاتية" },
            },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: {
        en: "What jobs in Jeddah suit a fresh graduate with no experience?",
        ar: "ما الوظائف المناسبة لخريج جديد بلا خبرة في جدة؟",
      },
      answer: {
        en: "Look first at shipping documentation, reservations, junior accounting, sales support and hospital administration. Choose one where you can show something close to it: a co-op, a seasonal job or a university project.",
        ar: "ابدأ بوثائق الشحن والحجوزات والمحاسبة المبتدئة ودعم المبيعات وإدارة المستشفيات. اختر ما تستطيع إثبات شيء قريب منه: تدريب تعاوني أو عمل موسمي أو مشروع جامعي.",
      },
    },
    {
      question: {
        en: "Is seasonal Hajj and Umrah work worth putting on a CV?",
        ar: "هل أذكر العمل الموسمي في الحج والعمرة في السيرة الذاتية؟",
      },
      answer: {
        en: "Yes. It shows shift work, crowds, languages and pressure. Give the employer, the dates and one number, such as the size of the group you handled.",
        ar: "نعم، فهو يثبت قدرتك على المناوبات والتعامل مع الحشود واللغات والضغط. اذكر الجهة والتواريخ ورقماً واحداً، مثل عدد أفراد المجموعة التي خدمتها.",
      },
    },
    {
      question: {
        en: "Can I live in Makkah and work in Jeddah?",
        ar: "هل يمكن السكن في مكة والعمل في جدة؟",
      },
      answer: {
        en: "It can work for jobs near the Sulaymaniyah or airport stations, because the high-speed train connects both to Makkah. For the southern industrial cities you would be driving, so test the route first.",
        ar: "ممكن للوظائف القريبة من محطتي السليمانية والمطار لأن القطار السريع يربطهما بمكة. أما المدن الصناعية الجنوبية فستحتاج إلى السيارة، لذلك جرّب الطريق أولاً.",
      },
    },
  ],
  sources: [
    {
      label: {
        en: "Saudi Press Agency: Jeddah Islamic Port and its berths",
        ar: "وكالة الأنباء السعودية: ميناء جدة الإسلامي وأرصفته",
      },
      url: "https://www.spa.gov.sa/en/N2410274",
    },
    {
      label: {
        en: "Saudi Press Agency: DP World terminal expansion in Jeddah",
        ar: "وكالة الأنباء السعودية: توسعة محطة موانئ دبي العالمية في جدة",
      },
      url: "https://spa.gov.sa/en/N2277492",
    },
    {
      label: {
        en: "MODON: Jeddah First Industrial City",
        ar: "مدن: المدينة الصناعية الأولى بجدة",
      },
      url: "https://modon.gov.sa/en/Cities/IndustrialCities/Pages/IndustrialCity.aspx?CityId=ec1f5ee4-2eaa-4356-b5a7-f0f1bd6b2a2a",
    },
    {
      label: {
        en: "MODON: Jeddah Third Industrial City",
        ar: "مدن: المدينة الصناعية الثالثة بجدة",
      },
      url: "https://modon.gov.sa/en/Cities/IndustrialCities/Pages/IndustrialCity.aspx?CityId=5c5260fb-b217-45b5-ab6c-0e4062825ad6",
    },
    {
      label: { en: "MODON: factory directory", ar: "مدن: دليل المصانع" },
      url: "https://modon.gov.sa/en/Partners/Factories/Pages/default.aspx",
    },
    {
      label: {
        en: "Saudi Press Agency: KAEC special economic zone",
        ar: "وكالة الأنباء السعودية: المنطقة الخاصة في مدينة الملك عبدالله الاقتصادية",
      },
      url: "https://www.spa.gov.sa/en/592fc8fa5fn",
    },
    {
      label: {
        en: "Saudia Technic: maintenance village at the airport",
        ar: "السعودية لهندسة الطيران: قرية الصيانة في المطار",
      },
      url: "https://www.saudiatechnic.com/media-center/news/saudia-technic-and-saudia-cargo",
    },
    {
      label: {
        en: "King Faisal Specialist Hospital, Jeddah",
        ar: "مستشفى الملك فيصل التخصصي بجدة",
      },
      url: "https://services.kfshrc.edu.sa/en/home/hospitals/jeddah",
    },
    {
      label: {
        en: "Saudi Press Agency: Haramain railway stations",
        ar: "وكالة الأنباء السعودية: محطات قطار الحرمين",
      },
      url: "https://www.spa.gov.sa/en/N2069831",
    },
    {
      label: {
        en: "Saudi Press Agency: Jeddah bus routes, 2026",
        ar: "وكالة الأنباء السعودية: مسارات حافلات جدة 2026",
      },
      url: "https://www.spa.gov.sa/en/N2545120",
    },
  ],
};
