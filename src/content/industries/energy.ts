import type { IndustryDetails } from "@/content/industries/industry-details";
import type { GuideContent } from "@/types/common";

export const energyDetails: IndustryDetails = {
  heading: {
    en: "Working in the Saudi energy sector",
    ar: "العمل في قطاع الطاقة في السعودية",
  },
  intro: {
    en: "Oil and gas are the best known part, but power stations, the electricity grid, solar and wind sites, petrochemical plants and their contractors hire too. Engineers get the attention. Technicians, safety officers, buyers and data people keep the sector running.",
    ar: "النفط والغاز أشهر ما فيه، لكن محطات الكهرباء وشبكتها ومواقع الطاقة الشمسية والرياح ومصانع البتروكيماويات ومقاوليها توظّف أيضاً. يلفت المهندسون الأنظار، لكن الفنيين ومسؤولي السلامة والمشتريات ومحللي البيانات هم من يُبقي القطاع عاملاً.",
  },
  trailTitle: {
    en: "Follow one unit of electricity",
    ar: "تتبّع وحدة كهرباء واحدة",
  },
  trailNote: {
    en: "From the ground or the sun to an air conditioner in Dammam. Each stop is a different kind of employer.",
    ar: "من باطن الأرض أو ضوء الشمس إلى مكيّف في الدمام. كل محطة نوع مختلف من جهات العمل.",
  },
  trail: [
    {
      title: { en: "Source", ar: "المصدر" },
      what: {
        en: "Gas is produced and treated, or a solar field collects light.",
        ar: "يُنتَج الغاز ويُعالَج، أو يجمع الحقل الشمسي الضوء.",
      },
      roles: {
        en: "Field operator, process engineer, geoscientist",
        ar: "مشغّل حقول، مهندس عمليات، جيولوجي",
      },
    },
    {
      title: { en: "Power plant", ar: "محطة التوليد" },
      what: {
        en: "Turbines or inverters turn that source into electricity.",
        ar: "تحوّل التوربينات أو العاكسات هذا المصدر إلى كهرباء.",
      },
      roles: {
        en: "Mechanical and electrical technician, control room operator",
        ar: "فني ميكانيكا وكهرباء، مشغّل غرفة تحكم",
      },
    },
    {
      title: { en: "Transmission", ar: "النقل" },
      what: {
        en: "High-voltage lines carry it across the country.",
        ar: "تنقلها خطوط الجهد العالي عبر المملكة.",
      },
      roles: {
        en: "Power systems engineer, line crew, project engineer",
        ar: "مهندس نظم قوى، فرق الخطوط، مهندس مشاريع",
      },
    },
    {
      title: { en: "Distribution", ar: "التوزيع" },
      what: {
        en: "Substations lower the voltage and faults are repaired.",
        ar: "تخفض المحطات الفرعية الجهد وتُصلَح الأعطال.",
      },
      roles: {
        en: "Maintenance planner, protection engineer, safety officer",
        ar: "مخطط صيانة، مهندس حماية، مسؤول سلامة",
      },
    },
    {
      title: { en: "Customer", ar: "المشترك" },
      what: {
        en: "A meter records use, a bill is issued, and demand is forecast.",
        ar: "يسجّل العداد الاستهلاك، وتصدر الفاتورة، ويُتوقَّع الطلب.",
      },
      roles: {
        en: "Customer care, billing, demand analyst",
        ar: "خدمة المشتركين، الفوترة، محلل طلب",
      },
    },
  ],
  related: [
    {
      href: "/companies/saudi-aramco",
      title: { en: "Aramco", ar: "أرامكو السعودية" },
      description: {
        en: "What the company does and how to prepare before applying.",
        ar: "نشاط الشركة وكيف تستعد قبل التقديم.",
      },
    },
    {
      href: "/companies/sabic",
      title: { en: "SABIC", ar: "سابك" },
      description: {
        en: "Petrochemicals, and where chemistry and engineering graduates fit.",
        ar: "البتروكيماويات، وأين يجد خريجو الكيمياء والهندسة مكانهم.",
      },
    },
    {
      href: "/cities/dammam",
      title: { en: "Working in Dammam", ar: "العمل في الدمام" },
      description: {
        en: "The Eastern Province, close to the industry's main sites.",
        ar: "المنطقة الشرقية، بالقرب من مواقع الصناعة الرئيسية.",
      },
    },
    {
      href: "/universities/king-fahd-university-petroleum-minerals",
      title: { en: "King Fahd University of Petroleum and Minerals", ar: "جامعة الملك فهد للبترول والمعادن" },
      description: {
        en: "For students planning courses and training with this sector in mind.",
        ar: "للطلاب الذين يخططون موادهم وتدريبهم وهذا القطاع في أذهانهم.",
      },
    },
  ],
  ctaTitle: {
    en: "Engineering CV, operator CV or office CV?",
    ar: "سيرة مهندس أم فني أم موظف مكتبي؟",
  },
  ctaDescription: {
    en: "Tell us your major and the region you can work in. We tailor the CV and apply on your behalf to each job you approve.",
    ar: "أخبرنا بتخصصك والمنطقة التي تستطيع العمل فيها. نخصّص سيرتك الذاتية ونتقدم نيابةً عنك على كل وظيفة توافق عليها.",
  },
  whatsapp: {
    en: "Hello Wali Gran, I am looking for work in the energy sector and would like help.",
    ar: "السلام عليكم، أبحث عن عمل في قطاع الطاقة وأحتاج إلى مساعدتكم.",
  },
};

export const energyGuide: Required<GuideContent> = {
  guide: [
    {
      id: "employers",
      heading: {
        en: "Who sets policy, who regulates, who hires",
        ar: "من يضع السياسات؟ ومن ينظّم؟ ومن يوظّف؟",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Ministry of Energy: sets policy and regulation for the sector. Its plan for 2030 moves electricity production toward natural gas and renewables and away from liquid fuel, which is why solar, wind and grid projects appear beside oil and gas in adverts.",
              "Saudi Electricity Regulatory Authority (SERA): licenses and monitors electricity companies.",
              "Producers: Aramco in oil and gas, SABIC in petrochemicals.",
              "Power companies: the national electricity company, whose site now uses the name Saudi Energy, and developers such as ACWA Power.",
              "Contractors: engineering, construction, inspection and maintenance firms. They are less famous, and for many people they are the first door.",
            ],
            ar: [
              "وزارة الطاقة: تضع سياسات القطاع وتشريعاته. وتتجه خطتها حتى 2030 إلى إنتاج الكهرباء من الغاز الطبيعي والطاقة المتجددة وتقليل الوقود السائل، ولهذا تظهر مشاريع الشمس والرياح والشبكات في الإعلانات إلى جانب النفط والغاز.",
              "الهيئة السعودية لتنظيم الكهرباء: ترخّص لشركات الكهرباء وتراقب أداءها.",
              "المنتجون: أرامكو في النفط والغاز، وسابك في البتروكيماويات.",
              "شركات الكهرباء: الشركة الوطنية التي يستخدم موقعها الآن اسم «السعودية للطاقة»، ومطوّرون مثل أكوا باور.",
              "المقاولون: شركات الهندسة والإنشاء والفحص والصيانة. هم أقل شهرة، لكنهم الباب الأول لكثيرين.",
            ],
          },
        },
      ],
    },
    {
      id: "roles",
      heading: {
        en: "Entry roles by background",
        ar: "وظائف البداية حسب المؤهل",
      },
      blocks: [
        {
          type: "table",
          caption: { en: "Entry roles in energy", ar: "وظائف البداية في قطاع الطاقة" },
          head: {
            en: ["Background", "Entry roles", "Worth preparing"],
            ar: ["المؤهل", "وظائف البداية", "ما يستحق التحضير"],
          },
          rows: [
            {
              en: ["Mechanical, electrical, chemical engineering", "Maintenance, operations, process or project engineer", "Saudi Council of Engineers registration, one site-based internship"],
              ar: ["هندسة ميكانيكية أو كهربائية أو كيميائية", "مهندس صيانة أو تشغيل أو عمليات أو مشاريع", "التسجيل في الهيئة السعودية للمهندسين، وتدريب ميداني واحد"],
            },
            {
              en: ["Technical diploma", "Technician, operator, inspector", "Tools and equipment you have used, named precisely"],
              ar: ["دبلوم تقني", "فني، مشغّل، مفتش", "أسماء المعدات والأدوات التي استخدمتها بدقة"],
            },
            {
              en: ["High school", "Apprenticeship leading to operator, craft or clerical jobs", "English and maths for the screening tests"],
              ar: ["الثانوية العامة", "برامج تدرّج تؤهل لوظائف التشغيل والحرف والأعمال المكتبية", "الإنجليزية والرياضيات لاختبارات القبول"],
            },
            {
              en: ["Business, law, supply chain", "Procurement, contracts, cost control, document control", "Spreadsheets and technical vocabulary in English"],
              ar: ["إدارة أعمال أو قانون أو سلاسل إمداد", "مشتريات، عقود، ضبط تكاليف، ضبط وثائق", "الجداول والمصطلحات التقنية بالإنجليزية"],
            },
            {
              en: ["Computer science, data", "Reliability data, industrial software, OT security", "Experience first: the national framework starts OT defense analysts at level 2"],
              ar: ["علوم الحاسب أو البيانات", "بيانات الموثوقية، البرمجيات الصناعية، أمن الأنظمة التشغيلية", "الخبرة أولاً: يبدأ محلل دفاع الأنظمة التشغيلية في الإطار الوطني من المستوى 2"],
            },
          ],
        },
      ],
    },
    {
      id: "conditions",
      heading: {
        en: "Conditions to check before you apply",
        ar: "شروط تحقّق منها قبل التقديم",
      },
      blocks: [
        {
          type: "list",
          items: {
            en: [
              "Grade limits are real. Aramco's page for Saudi graduate applicants (under three years of experience) lists a minimum of 2.0 out of 4 for technical majors and 2.5 out of 4 for administrative ones, with a full-time degree.",
              "Engineering adverts often ask for Saudi Council of Engineers registration. Aramco states it for engineers, so start early.",
              "Some programmes set an age or graduation-year limit. Aramco's apprenticeship for Saudi high school graduates is one example, and it opens only at set times.",
              "Location and shifts. Ask whether the job is in an office, on a rotation, or at a remote site, and whether transport and housing are included.",
            ],
            ar: [
              "حدود المعدل حقيقية. تذكر صفحة أرامكو للخريجين السعوديين (خبرة أقل من ثلاث سنوات) حداً أدنى 2.0 من 4 للتخصصات التقنية و2.5 من 4 للإدارية، مع الدراسة بنظام الانتظام.",
              "كثيراً ما تطلب الإعلانات الهندسية التسجيل في الهيئة السعودية للمهندسين. وأرامكو تنص عليه للمهندسين، فابدأ مبكراً.",
              "لبعض البرامج حد للعمر أو سنة التخرج، ومنها برنامج التدرج لخريجي الثانوية السعوديين في أرامكو الذي يفتح في أوقات محددة فقط.",
              "الموقع والمناوبات. اسأل إن كان العمل في مكتب أو بنظام المناوبات أو في موقع بعيد، وهل يشمل السكن والنقل.",
            ],
          },
        },
        {
          type: "paragraph",
          text: {
            en: "Safety is its own career. If you want it, the NEBOSH International General Certificate is designed for people with health and safety duties and for those starting out in the field.",
            ar: "السلامة مهنة قائمة بذاتها. إن كانت هدفك فشهادة NEBOSH الدولية العامة مصممة لمن لديهم مسؤوليات في الصحة والسلامة ولمن يبدأ في هذا المجال.",
          },
        },
      ],
    },
    {
      id: "recruiters",
      heading: {
        en: "Write for someone who runs a plant",
        ar: "اكتب لمن يدير منشأة",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            en: "Site managers look for safe habits, equipment names and proof that you finish what you start. Invented examples:",
            ar: "يبحث مديرو المواقع عن سلوك آمن وأسماء المعدات ودليل على أنك تُكمل ما بدأته. أمثلة افتراضية:",
          },
        },
        {
          type: "compare",
          before: {
            en: "Summer trainee at a power company. Learned many things about maintenance.",
            ar: "متدرب صيفي في شركة كهرباء. تعلمت الكثير عن الصيانة.",
          },
          after: {
            en: "8-week training at a substation: assisted 12 planned inspections of transformers and breakers under permit-to-work rules.",
            ar: "تدريب لمدة 8 أسابيع في محطة فرعية: ساعدت في 12 فحصاً مجدولاً للمحولات والقواطع وفق نظام تصاريح العمل.",
          },
        },
        {
          type: "compare",
          before: {
            en: "Graduation project about solar energy.",
            ar: "مشروع تخرج عن الطاقة الشمسية.",
          },
          after: {
            en: "Graduation project: measured output loss from dust on a 2 kW panel set for 60 days and proposed a cleaning schedule.",
            ar: "مشروع تخرج: قست انخفاض إنتاج ألواح بقدرة 2 كيلوواط بسبب الغبار لمدة 60 يوماً، واقترحت جدولاً للتنظيف.",
          },
        },
        {
          type: "links",
          items: [
            {
              href: "/solutions/final-year-project-guidance",
              label: { en: "Guidance on a graduation project", ar: "إرشاد في مشروع التخرج" },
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
        en: "Do I have to live in the Eastern Province?",
        ar: "هل يجب أن أسكن في المنطقة الشرقية؟",
      },
      answer: {
        en: "Not for everything. Oil, gas and petrochemical sites are concentrated there, while electricity networks, renewable projects, ministries and head offices create work in Riyadh and other regions. Say on your CV if you can relocate.",
        ar: "ليس لكل الوظائف. تتركز مواقع النفط والغاز والبتروكيماويات هناك، بينما توفر شبكات الكهرباء والمشاريع المتجددة والوزارات والمراكز الرئيسية عملاً في الرياض ومناطق أخرى. اذكر في سيرتك الذاتية إن كنت مستعداً للانتقال.",
      },
    },
    {
      question: {
        en: "Can non-engineers work in energy?",
        ar: "هل يستطيع غير المهندسين العمل في قطاع الطاقة؟",
      },
      answer: {
        en: "Yes. Aramco, for instance, lists accounting, management, marketing, economics, law, English and public relations among administrative majors. Show that you understand the sector's basic terms and you stand out.",
        ar: "نعم. تذكر أرامكو مثلاً المحاسبة والإدارة والتسويق والاقتصاد والقانون واللغة الإنجليزية والعلاقات العامة ضمن التخصصات الإدارية. أظهر فهمك للمصطلحات الأساسية في القطاع لتتميز.",
      },
    },
    {
      question: {
        en: "Is renewable energy a safer choice than oil and gas?",
        ar: "هل الطاقة المتجددة خيار أضمن من النفط والغاز؟",
      },
      answer: {
        en: "No one can promise that. Choose skills that work in both: electrical systems, project controls, safety and data. A maintenance engineer can move between a gas plant and a solar site more easily than between professions.",
        ar: "لا أحد يضمن ذلك. اختر مهارات تصلح للاثنين: الأنظمة الكهربائية وضبط المشاريع والسلامة والبيانات. انتقال مهندس الصيانة بين محطة غاز وموقع شمسي أسهل من تغيير المهنة.",
      },
    },
    {
      question: {
        en: "When should I apply to the national electricity company?",
        ar: "متى أتقدم إلى شركة الكهرباء؟",
      },
      answer: {
        en: "Its help page says applications from university graduates are open all year for the majors announced on its site, while training programmes open for fixed periods. Check the careers page monthly and keep your file complete.",
        ar: "توضح صفحة الأسئلة لديها أن التقديم مفتوح طوال العام للخريجين الجامعيين في التخصصات المعلنة على الموقع، أما برامج التدريب فتفتح لفترات محددة. راجع صفحة التوظيف شهرياً واحرص على اكتمال ملفك.",
      },
    },
  ],
  sources: [
    {
      label: { en: "Ministry of Energy: our business", ar: "وزارة الطاقة: أعمالنا" },
      url: "https://www.moenergy.gov.sa/en/ministry/about/our-business",
    },
    {
      label: { en: "GOV.SA: power and electricity", ar: "المنصة الوطنية: الطاقة والكهرباء" },
      url: "https://my.gov.sa/en/content/power-electricity",
    },
    {
      label: { en: "Saudipedia: Saudi Electricity Regulatory Authority", ar: "سعوديبيديا: الهيئة السعودية لتنظيم الكهرباء" },
      url: "https://saudipedia.com/الهيئة-السعودية-لتنظيم-الكهرباء",
    },
    {
      label: { en: "Aramco: graduate applicants", ar: "أرامكو: المتقدمون الخريجون" },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/career-opportunities/graduate-applicant-opportunities",
    },
    {
      label: { en: "Aramco: apprenticeship program", ar: "أرامكو: برنامج التدرج" },
      url: "https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/apprenticeship-program",
    },
    {
      label: { en: "Saudi Energy: recruitment questions", ar: "السعودية للطاقة: أسئلة التوظيف" },
      url: "https://www.se.com.sa/Support/FAQs/Human-Resources/",
    },
    {
      label: { en: "NEBOSH International General Certificate", ar: "شهادة NEBOSH الدولية العامة" },
      url: "https://www.nebosh.org.uk/qualifications/international-general-certificate/",
    },
    {
      label: { en: "National Cybersecurity Authority: SCyWF career progression (PDF)", ar: "الهيئة الوطنية للأمن السيبراني: التدرج المهني في سيوف (PDF)" },
      url: "https://cdn.nca.gov.sa/api/files/public/upload/fbf83e21-921e-49e3-aba5-6574b26be2c7_SCyWF_CP-En--.pdf",
    },
  ],
};
