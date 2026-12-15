import type {
  ContentBlock,
  ContentSection,
  FaqItem,
  LocalizedStringList,
  LocalizedText,
} from "@/types/common";
import type { Solution } from "@/types/solution";

/** Page content that only the service pages need, keyed by slug. */
export interface SolutionBrief {
  /** Keys in config/service-pricing.ts. The first one is the main option. */
  pricingKeys: readonly [string, ...string[]];
  tone: "navy" | "amber" | "blue" | "green";
  /** Who acts in each process step, in the same order as `process`. */
  stepOwners: readonly ("you" | "us" | "both")[];
  sendUs: LocalizedStringList;
  /** Situations where a different page serves the visitor better. */
  notFor: readonly { text: LocalizedText; href: string; label: LocalizedText }[];
  related: readonly {
    href: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  whatsapp: LocalizedText;
  cta: { title: LocalizedText; description: LocalizedText };
}

const t = (en: string, ar: string): LocalizedText => ({ en, ar });
const list = (
  en: readonly string[],
  ar: readonly string[]
): LocalizedStringList => ({ en, ar });

const item = (id: string, title: LocalizedText, description: LocalizedText) => ({
  id,
  title,
  description,
});

const section = (
  id: string,
  heading: LocalizedText,
  ...blocks: readonly ContentBlock[]
): ContentSection => ({ id, heading, blocks });

const p = (en: string, ar: string): ContentBlock => ({
  type: "paragraph",
  text: t(en, ar),
});
const bullets = (
  en: readonly string[],
  ar: readonly string[]
): ContentBlock => ({ type: "list", items: list(en, ar) });
const steps = (
  en: readonly string[],
  ar: readonly string[]
): ContentBlock => ({ type: "steps", items: list(en, ar) });
const compare = (
  before: LocalizedText,
  after: LocalizedText
): ContentBlock => ({ type: "compare", before, after });
const table = (
  caption: LocalizedText,
  head: LocalizedStringList,
  ...rows: readonly LocalizedStringList[]
): ContentBlock => ({ type: "table", caption, head, rows });

const faq = (question: LocalizedText, answer: LocalizedText): FaqItem => ({
  question,
  answer,
});

const techPaths = [
  "career-software-engineer",
  "career-data-analyst",
  "career-cybersecurity-specialist",
] as const;
const allIndustries = [
  "industry-technology",
  "industry-finance",
  "industry-energy",
] as const;

const strategyLabel = t("Career Strategy", "الاستراتيجية المهنية");
const brandingLabel = t("Professional Branding", "الهوية المهنية");
const jobSearchLabel = t("Job Search", "البحث عن وظيفة");

/** `outcomes` and `features` are required by the type but not shown. */
const unused = { outcomes: list([], []), features: [] } as const;

export const solutions: readonly Solution[] = [
  {
    id: "solution-job-application-support",
    slug: "job-application-support",
    status: "published",
    title: t("We Apply for Jobs on Your Behalf", "نقدّم على الوظائف نيابةً عنك"),
    shortTitle: t("Job Applications", "التقديم على الوظائف"),
    summary: t(
      "We find jobs that fit you, show you each one, tailor your CV to the ones you approve, and submit the applications in your name.",
      "نبحث عن وظائف تناسبك ونعرضها عليك واحدة واحدة، ثم نخصص سيرتك الذاتية لما توافق عليه ونرسل الطلب باسمك."
    ),
    description: t(
      "A package of targeted job applications in Saudi Arabia, prepared and submitted for you. You choose how many. Nothing is sent until you say yes to that specific job.",
      "باقة من طلبات التوظيف المستهدفة في السعودية نجهزها ونرسلها نيابةً عنك. تختار أنت عدد الطلبات، ولا نرسل أي طلب قبل موافقتك على تلك الوظيفة تحديداً."
    ),
    category: "job-search",
    categoryLabel: jobSearchLabel,
    audience: list(
      [
        "You are employed and have no time to search and fill in forms after work",
        "You graduated recently and want focused applications instead of one CV sent everywhere",
        "You are a student applying for internships",
        "You know your target role but rarely finish the applications you start",
      ],
      [
        "تعمل حالياً ولا تجد وقتاً للبحث وتعبئة النماذج بعد الدوام",
        "تخرجت حديثاً وتريد طلبات مركزة بدلاً من إرسال سيرة واحدة لكل الجهات",
        "طالب وتتقدم على فرص التدريب",
        "تعرف الوظيفة التي تريدها لكنك نادراً ما تكمل الطلبات التي تبدأها",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-target",
        t("Set the target", "نحدد الهدف"),
        t(
          "You send your CV and tell us the roles, cities, and salary range you would accept, plus any employer we must avoid. We confirm the scope and price.",
          "ترسل سيرتك وتخبرنا بالمسميات والمدن ونطاق الراتب المقبول لديك، وأي جهة لا تريد التقديم عليها. ثم نؤكد النطاق والسعر."
        )
      ),
      item(
        "process-find",
        t("We shortlist jobs", "نرشح الوظائف"),
        t(
          "We look for open vacancies whose main requirements you already meet, and drop expired or vague adverts.",
          "نبحث عن وظائف مفتوحة تستوفي متطلباتها الأساسية، ونستبعد الإعلانات المنتهية أو الغامضة."
        )
      ),
      item(
        "process-approve",
        t("You approve each job", "توافق على كل وظيفة"),
        t(
          "You see the job link, why we think it fits, and any gap. Answer yes or no. If it is a no, that job is not sent.",
          "نعرض عليك رابط الوظيفة وسبب ترشيحها وأي نقص نلاحظه، فترد بنعم أو لا. وإذا رفضت فلن نرسل الطلب."
        )
      ),
      item(
        "process-tailor",
        t("We tailor the CV", "نخصص السيرة الذاتية"),
        t(
          "We reorder and reword your real experience around that advert. We do not add skills or dates you do not have.",
          "نعيد ترتيب خبرتك الحقيقية وصياغتها حسب ذلك الإعلان، ولا نضيف مهارات أو تواريخ غير صحيحة."
        )
      ),
      item(
        "process-submit",
        t("We submit and record it", "نرسل الطلب ونسجله"),
        t(
          "The application goes in with your name and contact details, and we add a line to your record.",
          "نرسل الطلب باسمك وبيانات التواصل الخاصة بك، ونضيفه إلى سجلك."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-applications",
        t("The applications in your package, submitted", "إرسال عدد الطلبات المحدد في باقتك"),
        t("Only for jobs you approved.", "للوظائف التي وافقت عليها فقط.")
      ),
      item(
        "deliverable-cv-versions",
        t("A CV version for each job", "نسخة من السيرة لكل وظيفة"),
        t(
          "So you know exactly what the employer has read before an interview.",
          "لتعرف قبل المقابلة ما الذي وصل إلى جهة العمل بالضبط."
        )
      ),
      item(
        "deliverable-record",
        t("An application record", "سجل الطلبات"),
        t(
          "Role, employer, date, where it was submitted, and which CV was used.",
          "المسمى وجهة العمل والتاريخ ومكان التقديم ونسخة السيرة المستخدمة."
        )
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 1,
    guide: [
      section(
        "what-we-submit",
        t("What we submit, and where", "ماذا نرسل وأين"),
        p(
          "A typical application contains the tailored CV, answers to the form's factual questions, and any document the advert asks for that you have given us. The route depends on the employer.",
          "يتكون الطلب عادةً من السيرة المخصصة، وإجابات الأسئلة الأساسية في النموذج، وأي مستند يطلبه الإعلان وزودتنا به. أما طريقة التقديم فتعتمد على جهة العمل."
        ),
        table(
          t("Where applications go and what you do", "أماكن التقديم وما يلزم منك"),
          list(
            ["Channel", "What happens", "What may need you"],
            ["القناة", "ما الذي يحدث", "ما قد يتطلب تدخلك"]
          ),
          list(
            [
              "Employer careers page",
              "We complete the form and upload the tailored CV",
              "A confirmation email or code sent to you",
            ],
            [
              "صفحة التوظيف في موقع الجهة",
              "نعبئ النموذج ونرفع السيرة المخصصة",
              "رسالة تأكيد أو رمز يصل إليك",
            ]
          ),
          list(
            [
              "Email to the recruiter",
              "We prepare the message, subject line, and CV",
              "Agreeing which address it is sent from",
            ],
            [
              "بريد مسؤول التوظيف",
              "نجهز الرسالة والعنوان والسيرة",
              "الاتفاق على البريد الذي تُرسل منه",
            ]
          ),
          list(
            [
              "LinkedIn or a job board",
              "We prepare the CV and answers for that listing",
              "The final step, if it requires your own sign-in",
            ],
            [
              "لينكدإن أو موقع توظيف",
              "نجهز السيرة والإجابات لذلك الإعلان",
              "الخطوة الأخيرة إذا تطلبت تسجيل دخولك",
            ]
          ),
          list(
            [
              "Jadarat, the national platform",
              "We help you prepare your profile text and choose jobs",
              "Signing in, because it uses your own Nafath login",
            ],
            [
              "جدارات، المنصة الوطنية",
              "نساعدك في تجهيز نصوص ملفك واختيار الوظائف",
              "تسجيل الدخول لأنه يتم عبر حسابك في نفاذ",
            ]
          )
        ),
        p(
          "Keep passwords, Nafath approvals, and one-time codes to yourself. LinkedIn's user agreement, for example, says members must not share their account. When a site needs your own login, we agree before starting how you will complete that step.",
          "احتفظ بكلمات المرور وموافقات نفاذ ورموز التحقق لنفسك. فاتفاقية لينكدإن مثلاً تمنع مشاركة الحساب مع أي شخص. وعندما يتطلب الموقع تسجيل دخولك، نتفق قبل البدء على طريقة إكمالك لهذه الخطوة."
        )
      ),
      section(
        "good-match",
        t("When a job is worth one of your applications", "متى تستحق الوظيفة طلباً من باقتك؟"),
        p(
          "Your package is a fixed number, so each application should have a reason behind it. We read an advert in this order.",
          "عدد الطلبات في باقتك محدد، لذلك يجب أن يكون لكل طلب سبب. نقرأ الإعلان بهذا الترتيب."
        ),
        steps(
          [
            "Conditions you cannot change: nationality rule, licence, degree, city. If one fails, skip the job.",
            "The daily work: the main duties should appear somewhere in your experience, training, or projects.",
            "Years of experience: a small shortfall can be worth a try. Five years short is not.",
            "The advert itself: a named employer, a clear role, and an application route that can be verified.",
          ],
          [
            "الشروط التي لا يمكن تغييرها: الجنسية أو الترخيص أو المؤهل أو المدينة. إذا لم يتحقق أحدها فتجاوز الوظيفة.",
            "العمل اليومي: يجب أن تظهر المهام الرئيسية في خبرتك أو تدريبك أو مشاريعك.",
            "سنوات الخبرة: النقص البسيط قد يستحق المحاولة، أما نقص خمس سنوات فلا.",
            "الإعلان نفسه: جهة معروفة ومسمى واضح وطريقة تقديم يمكن التحقق منها.",
          ]
        ),
        p(
          "An advert that asks you to pay for a job, or wants your bank details before an interview, is a reason to stop, not to apply.",
          "أي إعلان يطلب منك دفع مبلغ مقابل الوظيفة، أو يطلب بياناتك البنكية قبل المقابلة، سبب كافٍ للتوقف وعدم التقديم."
        )
      ),
      section(
        "limits",
        t("What we cannot do", "ما الذي لا يمكننا فعله"),
        bullets(
          [
            "Promise a reply, an interview, or a job. The employer decides.",
            "Influence a recruiter. We have no reserved vacancies and no special arrangement with employers.",
            "Sit an online assessment, record a video answer, or attend an interview for you.",
            "Put anything on your CV or in a form that is not true.",
            "Provide sponsorship or a work visa.",
          ],
          [
            "ضمان رد أو مقابلة أو وظيفة، فالقرار لجهة العمل.",
            "التأثير على مسؤول التوظيف. ليست لدينا وظائف محجوزة ولا ترتيبات خاصة مع جهات العمل.",
            "أداء اختبار إلكتروني أو تسجيل إجابة مرئية أو حضور مقابلة بدلاً عنك.",
            "كتابة معلومة غير صحيحة في سيرتك أو في نموذج التقديم.",
            "توفير كفالة أو تأشيرة عمل.",
          ]
        )
      ),
      section(
        "which-package",
        t("Which package should you choose?", "أي باقة تختار؟"),
        table(
          t("Choosing a package size", "اختيار حجم الباقة"),
          list(["Package", "Choose it when"], ["الباقة", "اخترها عندما"]),
          list(
            [
              "5 applications",
              "You want to see how we work, your field is narrow, or you already have a few jobs in mind",
            ],
            [
              "5 وظائف",
              "تريد تجربة طريقة عملنا، أو مجالك متخصص، أو لديك وظائف محددة في ذهنك",
            ]
          ),
          list(
            [
              "10 applications",
              "You have one clear role and can consider two or three cities",
            ],
            ["10 وظائف", "لديك مسمى واضح ويمكنك العمل في مدينتين أو ثلاث"]
          ),
          list(
            [
              "20 applications",
              "You are open to related job titles and can reply to our suggestions regularly",
            ],
            ["20 وظيفة", "تقبل مسميات متقاربة ويمكنك الرد على ترشيحاتنا بانتظام"]
          )
        ),
        p(
          "A larger package does not fix a weak CV. If your base CV is out of date, start with the CV and apply afterwards.",
          "الباقة الأكبر لا تعالج سيرة ضعيفة. إذا كانت سيرتك الأساسية قديمة فابدأ بها ثم قدّم."
        )
      ),
      section(
        "after-applying",
        t("After an application is sent", "بعد إرسال الطلب"),
        p(
          "Replies come to your email and phone, so check both, including spam, and answer unknown numbers professionally. When someone calls, open your record, find the role, and read the CV version that was used. If you graduated recently and get an interview, a mock interview can be booked separately.",
          "تصل الردود إلى بريدك وجوالك، فتابعهما بما في ذلك البريد غير المرغوب، ورد على الأرقام الجديدة بأسلوب مهني. عند الاتصال افتح سجلك وابحث عن الوظيفة واقرأ نسخة السيرة المستخدمة. وإذا كنت خريجاً جديداً ووصلتك مقابلة فيمكنك حجز مقابلة تجريبية بشكل منفصل."
        )
      ),
    ],
    faqs: [
      faq(
        t("Will employers know that someone applied for me?", "هل ستعرف جهة العمل أن شخصاً آخر قدّم عني؟"),
        t(
          "The application carries your name, your CV, and your contact details, and the employer replies to you. If an employer asks directly, the honest answer is that you had help. The content must be true, because you are the one who will discuss it in the interview.",
          "الطلب يحمل اسمك وسيرتك وبيانات تواصلك، وترد الجهة عليك مباشرة. وإذا سألتك الجهة فأجب بصدق أنك استعنت بمن يساعدك. المهم أن يكون المحتوى صحيحاً لأنك من سيناقشه في المقابلة."
        )
      ),
      faq(
        t("I have a job now. Can this stay private?", "أنا على رأس العمل، هل يبقى الأمر خاصاً؟"),
        t(
          "Give us the names of your employer and any related companies at the start so that we leave them out. Because you approve every job, nothing goes to a company you did not choose.",
          "أعطنا في البداية اسم جهة عملك والشركات المرتبطة بها لنستبعدها. ولأنك توافق على كل وظيفة، لن يصل طلبك إلى جهة لم تخترها."
        )
      ),
      faq(
        t("How long does a package take?", "كم تستغرق الباقة؟"),
        t(
          "It depends on how many suitable vacancies are open in your field and how quickly you reply. We agree the timing with you before work starts.",
          "يعتمد ذلك على عدد الوظائف المناسبة المفتوحة في مجالك وسرعة ردك. ونتفق معك على المدة قبل بدء العمل."
        )
      ),
      faq(
        t("Can I send you jobs that I found myself?", "هل يمكنني إرسال وظائف وجدتها بنفسي؟"),
        t(
          "Yes. Send the link, and we check it against your profile before you use one of your applications on it.",
          "نعم، أرسل الرابط وسنراجعه مقارنةً بملفك قبل أن تستخدم له طلباً من باقتك."
        )
      ),
      faq(
        t("Is a cover letter included?", "هل يشمل ذلك خطاب التغطية؟"),
        t(
          "The package covers the tailored CV and the submission. Many forms do not ask for a letter. If a job you approve needs one, cover letter writing is a separate service.",
          "تشمل الباقة السيرة المخصصة وإرسال الطلب، وكثير من النماذج لا يطلب خطاباً. وإذا احتاجت وظيفة وافقت عليها إلى خطاب فكتابته خدمة منفصلة."
        )
      ),
    ],
    sources: [
      {
        label: t(
          "HRDF: Jadarat for individuals",
          "صندوق تنمية الموارد البشرية: جدارات للأفراد"
        ),
        url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/",
      },
      {
        label: t(
          "LinkedIn: User Agreement summary",
          "لينكدإن: ملخص اتفاقية المستخدم"
        ),
        url: "https://www.linkedin.com/legal/user-agreement-summary",
      },
    ],
    seo: {
      title: t(
        "Job Application Service in Saudi Arabia | Wali Gran",
        "خدمة التقديم على الوظائف نيابةً عنك | واليجران"
      ),
      description: t(
        "We find suitable jobs in Saudi Arabia, tailor your CV to each, and apply in your name once you approve. See packages, prices, and limits.",
        "نبحث لك عن وظائف مناسبة في السعودية ونخصص سيرتك ونقدّم نيابةً عنك بعد موافقتك على كل وظيفة. تعرف على الباقات والأسعار وسجل الطلبات."
      ),
    },
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-linkedin-profile-optimization",
    slug: "linkedin-profile-optimization",
    status: "published",
    title: t("LinkedIn Profile Optimisation", "تحسين ملف لينكدإن"),
    shortTitle: t("LinkedIn Optimisation", "تحسين لينكدإن"),
    summary: t(
      "We rewrite your headline, About section, experience, and skills around the job you want. No account yet? We set one up with you.",
      "نعيد كتابة العنوان المهني والنبذة والخبرات والمهارات حول الوظيفة التي تريدها. وإذا لم يكن لديك حساب ننشئه معك."
    ),
    description: t(
      "Choose a full rewrite, or a review that tells you what to change so that you can do it yourself. Both start from one question: what should a recruiter understand about you in the first few seconds?",
      "اختر إعادة كتابة كاملة، أو مراجعة توضح لك ما يجب تغييره لتنفذه بنفسك. كلاهما يبدأ بسؤال واحد: ماذا يجب أن يفهم مسؤول التوظيف عنك في الثواني الأولى؟"
    ),
    category: "professional-branding",
    categoryLabel: brandingLabel,
    audience: list(
      [
        "Your headline is only a job title, or still says \"Student\" or \"Looking for opportunities\"",
        "You work in one field and want to be found for another",
        "You finished university and your projects and training are missing",
        "Your profile and CV show different dates or titles",
      ],
      [
        "عنوانك مجرد مسمى وظيفي أو ما زال «طالب» أو «أبحث عن فرصة»",
        "تعمل في مجال وتريد أن يجدك مسؤولو التوظيف في مجال آخر",
        "تخرجت ولم تضف مشاريعك وتدريبك",
        "التواريخ أو المسميات في ملفك تختلف عن سيرتك الذاتية",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-direction",
        t("Agree the direction", "نتفق على الاتجاه"),
        t(
          "You send the profile link, your CV, and two or three adverts you would apply to. We settle on one main target.",
          "ترسل رابط ملفك وسيرتك وإعلانين أو ثلاثة ترغب في التقديم عليها، ثم نحدد هدفاً رئيسياً واحداً."
        )
      ),
      item(
        "process-evidence",
        t("Find your evidence", "نجمع ما يثبت خبرتك"),
        t(
          "We ask for what the profile leaves out: tools, sizes, results, projects, and what you did yourself.",
          "نسألك عما لا يذكره ملفك: الأدوات وحجم العمل والنتائج والمشاريع وما أنجزته بنفسك."
        )
      ),
      item(
        "process-write",
        t("Write or review", "نكتب أو نراجع"),
        t(
          "For the full service we write each section. For the review we list the changes in order of importance.",
          "في الخدمة الكاملة نكتب كل قسم، وفي المراجعة نرتب لك التعديلات حسب أهميتها."
        )
      ),
      item(
        "process-publish",
        t("Check and publish", "تراجع وتنشر"),
        t(
          "You confirm every fact. We agree how the text goes on your profile while the account stays yours alone.",
          "تتأكد من صحة كل معلومة، ونتفق على طريقة إضافة النص إلى ملفك مع بقاء حسابك بيدك وحدك."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-headline",
        t("A headline that names your role and strengths", "عنوان مهني يحدد دورك ونقاط قوتك"),
        t(
          "Written for your target job, not copied from a list.",
          "مكتوب لوظيفتك المستهدفة وليس عبارة جاهزة."
        )
      ),
      item(
        "deliverable-about",
        t("An About section in your own voice", "نبذة بأسلوبك أنت"),
        t(
          "What you do, the proof, and what you want next.",
          "ماذا تعمل وما الدليل وما الخطوة التي تريدها."
        )
      ),
      item(
        "deliverable-experience",
        t("Rewritten experience and projects", "صياغة جديدة للخبرات والمشاريع"),
        t(
          "Consistent with the dates and titles in your CV.",
          "متوافقة مع التواريخ والمسميات في سيرتك."
        )
      ),
      item(
        "deliverable-skills",
        t("A skills list matched to real adverts", "قائمة مهارات مرتبطة بإعلانات حقيقية"),
        t(
          "With the review option you receive recommendations for all of these sections instead of finished text.",
          "في خيار المراجعة تستلم توصيات لكل هذه الأقسام بدلاً من النصوص الجاهزة."
        )
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 2,
    guide: [
      section(
        "headline",
        t("How to write a LinkedIn headline", "كيف تكتب عنواناً مهنياً في لينكدإن"),
        p(
          "Your headline appears next to your name, so it often decides whether someone opens your profile. Build it from three parts: the role, the specialism, and one concrete strength or setting. Illustrative examples:",
          "يظهر عنوانك بجانب اسمك، وغالباً ما يحدد هل يفتح القارئ ملفك أم لا. ابنِه من ثلاثة أجزاء: الدور، والتخصص، ونقطة قوة أو بيئة عمل محددة. أمثلة توضيحية:"
        ),
        compare(
          t("Employee at a logistics company", "موظف في شركة خدمات لوجستية"),
          t(
            "Supply chain coordinator | Inventory planning in SAP | Cold-chain distribution",
            "منسق سلاسل إمداد | تخطيط المخزون على SAP | توزيع المنتجات المبردة"
          )
        ),
        compare(
          t("Fresh graduate looking for any opportunity", "خريج جديد أبحث عن أي فرصة"),
          t(
            "Junior data analyst | SQL and Power BI | Graduation project on three years of sales data",
            "محلل بيانات مبتدئ | SQL وPower BI | مشروع تخرج عن بيانات مبيعات ثلاث سنوات"
          )
        ),
        p(
          "\"Any opportunity\" tells a recruiter nothing about where to place you. A named role gives them a reason to open the profile.",
          "عبارة «أي فرصة» لا توضح لمسؤول التوظيف أين يضعك، أما تحديد الدور فيعطيه سبباً لفتح ملفك."
        )
      ),
      section(
        "about",
        t("What goes in the About section", "ماذا تكتب في النبذة"),
        steps(
          [
            "First sentence: what you do and for whom. Visitors read this before they expand the section.",
            "Two or three proofs: a project, a system you ran, a result you can explain.",
            "Tools and methods in normal sentences, not a wall of keywords.",
            "What you want next, and how to reach you.",
          ],
          [
            "الجملة الأولى: ماذا تعمل ولمن. هذا ما يراه الزائر قبل توسيع القسم.",
            "دليلان أو ثلاثة: مشروع أو نظام أدرته أو نتيجة تستطيع شرحها.",
            "الأدوات والأساليب في جمل طبيعية، وليس سرداً طويلاً للكلمات المفتاحية.",
            "ما الخطوة التي تريدها وكيف يتواصلون معك.",
          ]
        ),
        compare(
          t(
            "I am a passionate and motivated professional with excellent communication skills who works well under pressure.",
            "أنا شخص شغوف وطموح أمتلك مهارات تواصل ممتازة وأعمل تحت الضغط."
          ),
          t(
            "I run payroll and attendance for a contracting company of 300 people. Last year I moved our leave requests from paper to an online form. I am looking for an HR operations role in Riyadh.",
            "أدير الرواتب والحضور في شركة مقاولات يعمل بها 300 شخص. في العام الماضي نقلت طلبات الإجازة من الورق إلى نموذج إلكتروني، وأبحث عن وظيفة في عمليات الموارد البشرية في الرياض."
          )
        )
      ),
      section(
        "language",
        t("Arabic, English, or both?", "بالعربية أم الإنجليزية أم كلتيهما؟"),
        p(
          "Use the language of the adverts you want to answer. If you need both, do not squeeze them into one headline. LinkedIn lets you add the same profile in another language, and visitors see the version that matches their site language. It does not translate your text for you, and its help page says the mobile app does not support this, so use a computer.",
          "استخدم لغة الإعلانات التي تستهدفها. وإذا احتجت إلى اللغتين فلا تجمعهما في عنوان واحد. يتيح لينكدإن إضافة الملف نفسه بلغة أخرى، ويرى الزائر النسخة المطابقة للغة موقعه. لكنه لا يترجم محتواك، وتوضح صفحة المساعدة أن تطبيق الجوال لا يدعم ذلك، فاستخدم الحاسوب."
        )
      ),
      section(
        "open-to-work",
        t("Should you turn on Open to Work?", "هل تفعّل خيار «متاح للعمل»؟"),
        table(
          t("Open to Work visibility options", "خيارات ظهور «متاح للعمل»"),
          list(["Setting", "Who sees it", "Suits"], ["الإعداد", "من يراه", "يناسب"]),
          list(
            [
              "All LinkedIn members",
              "Everyone, including people at your current company. Adds the photo frame",
              "Graduates and people who are not employed",
            ],
            [
              "جميع أعضاء لينكدإن",
              "الجميع بمن فيهم العاملون في شركتك الحالية، مع إطار حول الصورة",
              "الخريجين ومن لا يعملون حالياً",
            ]
          ),
          list(
            [
              "Recruiters only",
              "People using LinkedIn Recruiter",
              "Employed people who accept a small risk",
            ],
            [
              "مسؤولو التوظيف فقط",
              "مستخدمو LinkedIn Recruiter",
              "من يعمل حالياً ويقبل بهامش مخاطرة بسيط",
            ]
          )
        ),
        p(
          "With the second setting, LinkedIn tries to hide your status from recruiters at the company you list as your current employer, but it states that it cannot guarantee complete privacy.",
          "في الخيار الثاني يحاول لينكدإن إخفاء حالتك عن مسؤولي التوظيف في الشركة المسجلة جهةَ عملك الحالية، لكنه يذكر صراحةً أنه لا يضمن الخصوصية الكاملة."
        )
      ),
      section(
        "full-or-review",
        t("Full service or review?", "الخدمة الكاملة أم المراجعة؟"),
        p(
          "Choose the review if you write comfortably and want to know what to fix first. Choose creation and optimisation if you have no account, if you are changing field, or if you have rewritten the same paragraph three times and still dislike it.",
          "اختر المراجعة إذا كنت تجيد الكتابة وتريد معرفة ما تبدأ بإصلاحه. واختر الإنشاء والتحسين إذا لم يكن لديك حساب، أو كنت تغير مجالك، أو أعدت كتابة الفقرة نفسها عدة مرات ولم ترضَ عنها."
        ),
        p(
          "Either way, start with three things yourself this week: add a clear photo with a plain background, correct your city, and remove skills you could not discuss in an interview.",
          "وفي الحالتين ابدأ بنفسك بثلاثة أمور هذا الأسبوع: أضف صورة واضحة بخلفية بسيطة، وصحح مدينتك، واحذف المهارات التي لا تستطيع مناقشتها في مقابلة."
        )
      ),
    ],
    faqs: [
      faq(
        t("Do you need my LinkedIn password?", "هل تحتاجون كلمة مرور حسابي؟"),
        t(
          "No. LinkedIn's agreement says members keep their password secret and do not share an account. We work from your link and documents, and agree with you how the final text is added.",
          "لا. تنص اتفاقية لينكدإن على إبقاء كلمة المرور سرية وعدم مشاركة الحساب. نعمل من رابط ملفك ومستنداتك ونتفق معك على طريقة إضافة النص النهائي."
        )
      ),
      faq(
        t("Will my current colleagues see the changes?", "هل سيلاحظ زملائي التعديلات؟"),
        t(
          "Anyone who opens your profile can see the new text. Tell us if you are looking quietly, and we write about your strengths without mentioning a job search.",
          "كل من يفتح ملفك يمكنه رؤية النص الجديد. أخبرنا إذا كنت تبحث بهدوء لنركز الصياغة على خبرتك دون ذكر أنك تبحث عن وظيفة."
        )
      ),
      faq(
        t(
          "Will a better profile get me messages from recruiters?",
          "هل سيجلب الملف المحسّن رسائل من مسؤولي التوظيف؟"
        ),
        t(
          "It makes you easier to find and understand, but nobody can promise messages. Demand for your role, your location, and your own activity matter too.",
          "يسهّل العثور عليك وفهم خبرتك، لكن لا أحد يستطيع ضمان الرسائل. فالطلب على تخصصك وموقعك ونشاطك عوامل مؤثرة أيضاً."
        )
      ),
      faq(
        t("I have no work experience. Is it worth it?", "ليست لدي خبرة عملية، هل يفيدني ذلك؟"),
        t(
          "Yes, if you have something to show: a graduation project, training, volunteering, or coursework. If you do not know which job to aim at, settle the direction first and write the profile afterwards.",
          "نعم إذا كان لديك ما تعرضه مثل مشروع تخرج أو تدريب أو تطوع أو أعمال دراسية. وإذا لم تحدد الوظيفة التي تستهدفها فحدد اتجاهك أولاً ثم اكتب الملف."
        )
      ),
    ],
    sources: [
      {
        label: t("LinkedIn Help: Open to Work", "مساعدة لينكدإن: متاح للعمل"),
        url: "https://www.linkedin.com/help/linkedin/answer/a507508/let-recruiters-know-you-re-open-to-work?lang=en",
      },
      {
        label: t(
          "LinkedIn Help: profile in another language",
          "مساعدة لينكدإن: الملف بلغة أخرى"
        ),
        url: "https://www.linkedin.com/help/linkedin/answer/a541878",
      },
      {
        label: t(
          "LinkedIn: User Agreement summary",
          "لينكدإن: ملخص اتفاقية المستخدم"
        ),
        url: "https://www.linkedin.com/legal/user-agreement-summary",
      },
    ],
    seo: {
      title: t(
        "LinkedIn Profile Optimisation in Saudi Arabia | Wali Gran",
        "تحسين ملف لينكدإن في السعودية | واليجران"
      ),
      description: t(
        "Get your LinkedIn headline, About, and experience rewritten for the job you want, or a review you apply yourself. Examples and prices inside.",
        "نعيد كتابة عنوانك المهني ونبذتك وخبراتك في لينكدإن لتناسب الوظيفة التي تريدها، أو نراجع ملفك بتوصيات تنفذها بنفسك. أمثلة وأسعار واضحة."
      ),
    },
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-cv-writing",
    slug: "cv-writing",
    status: "published",
    title: t("CV Writing That Shows What You Did", "كتابة سيرة ذاتية تُظهر ما أنجزته"),
    shortTitle: t("CV Writing", "كتابة السيرة الذاتية"),
    summary: t(
      "We write a clear, ATS-friendly CV from your real experience, or tailor the CV you have to one specific job.",
      "نكتب لك سيرة ذاتية واضحة ومتوافقة مع أنظمة ATS من خبرتك الحقيقية، أو نخصص سيرتك الحالية لوظيفة محددة."
    ),
    description: t(
      "Most weak CVs list duties. Ours start with questions: what did you change, how big was it, and which tool did you use? The answers become short lines you can defend in an interview.",
      "معظم السير الضعيفة تسرد المهام. نحن نبدأ بالأسئلة: ما الذي تغيّر بسببك، وما حجم العمل، وأي أداة استخدمت؟ ثم نحول الإجابات إلى جمل قصيرة تستطيع شرحها في المقابلة."
    ),
    category: "professional-branding",
    categoryLabel: brandingLabel,
    audience: list(
      [
        "Your CV is a list of duties copied from a job description",
        "You are graduating and do not know how to fill the page",
        "You use a heavily designed template that application systems may read badly",
        "You found one job you really want and your CV is too general for it",
      ],
      [
        "سيرتك قائمة مهام منسوخة من الوصف الوظيفي",
        "توشك على التخرج ولا تعرف ماذا تكتب",
        "تستخدم قالباً كثير التصميم قد لا تقرؤه أنظمة التقديم جيداً",
        "وجدت وظيفة تريدها فعلاً وسيرتك عامة جداً بالنسبة لها",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-information",
        t("Send what you have", "أرسل ما لديك"),
        t(
          "An old CV, a LinkedIn link, or plain notes are enough, plus the kind of job you want.",
          "تكفي سيرة قديمة أو رابط لينكدإن أو ملاحظات بسيطة، مع نوع الوظيفة التي تريدها."
        )
      ),
      item(
        "process-questions",
        t("Answer our questions", "أجب عن أسئلتنا"),
        t(
          "We ask about results, team size, tools, and projects. This step matters most, so give yourself time for it.",
          "نسألك عن النتائج وحجم الفريق والأدوات والمشاريع. هذه أهم خطوة فخصص لها وقتاً."
        )
      ),
      item(
        "process-writing",
        t("We write and structure", "نكتب وننظم"),
        t(
          "The most relevant evidence goes in the top third of page one, in a simple layout.",
          "نضع أهم ما يثبت ملاءمتك في الثلث الأول من الصفحة الأولى بتنسيق بسيط."
        )
      ),
      item(
        "process-review",
        t("You check the facts", "تراجع المعلومات"),
        t(
          "You read the draft for accuracy and tell us what is wrong. The final files follow.",
          "تقرأ المسودة للتأكد من دقتها وتخبرنا بما يحتاج إلى تصحيح، ثم تستلم الملفات النهائية."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-cv-document",
        t("A finished CV", "سيرة ذاتية جاهزة"),
        t("Written around your target role.", "مكتوبة حول الوظيفة التي تستهدفها.")
      ),
      item(
        "deliverable-editable-file",
        t("An editable document", "ملف قابل للتعديل"),
        t("So you can update it later yourself.", "لتحدّثه لاحقاً بنفسك.")
      ),
      item(
        "deliverable-pdf",
        t("A PDF for applications", "ملف PDF للتقديم"),
        t(
          "With real text that software can read.",
          "بنص حقيقي تستطيع الأنظمة قراءته."
        )
      ),
    ],
    careerPathIds: techPaths,
    industryIds: [],
    resourceIds: ["resource-resume-guide"],
    featured: true,
    displayOrder: 3,
    guide: [
      section(
        "cv-bullets",
        t("How to turn a duty into evidence", "كيف تحوّل المهمة إلى إنجاز"),
        p(
          "Use this order: what you did, on what scale, with which tool, and what changed. Not every line needs a number. A clear scope is better than an invented percentage. These examples are illustrative.",
          "استخدم هذا الترتيب: ماذا فعلت، وبأي حجم، وبأي أداة، وما الذي تغيّر. لا يحتاج كل سطر إلى رقم، فوصف واضح لحجم العمل أفضل من نسبة مختلقة. الأمثلة التالية توضيحية."
        ),
        compare(
          t("Responsible for customer service.", "مسؤول عن خدمة العملاء."),
          t(
            "Answered about 60 customer calls a day in Arabic and English, and wrote the reply guide that new staff now use.",
            "أجبت عن نحو 60 مكالمة يومياً بالعربية والإنجليزية، وكتبت دليل الردود الذي يستخدمه الموظفون الجدد."
          )
        ),
        compare(
          t("Graduation project: clinic website.", "مشروع التخرج: موقع عيادة."),
          t(
            "Built the booking module of a clinic website in a team of four, using Laravel and MySQL, and tested it with 15 users.",
            "طورت وحدة الحجز في موقع عيادة ضمن فريق من أربعة باستخدام Laravel وMySQL، واختبرتها مع 15 مستخدماً."
          )
        )
      ),
      section(
        "ats",
        t("What an ATS-friendly CV really means", "ما معنى سيرة ذاتية متوافقة مع ATS؟"),
        p(
          "An applicant tracking system stores applications, and many can pull text from your file into form fields. ATS-friendly means the software can read your CV. It does not mean that a secret score gets you hired.",
          "نظام تتبع المتقدمين يحفظ الطلبات، وكثير من هذه الأنظمة يستخرج النص من ملفك ويضعه في الحقول. التوافق مع ATS يعني أن النظام يستطيع قراءة سيرتك، ولا يعني وجود درجة سرية تضمن لك الوظيفة."
        ),
        bullets(
          [
            "Use ordinary section names: Experience, Education, Skills.",
            "Keep contact details in the body of the page, as text.",
            "Avoid skill bars, icons that replace words, and text inside pictures. Workday's own guide advises using resumes without images for best results.",
            "Use the employer's term when it is true for you. If the advert says \"accounts payable\", do not write only \"supplier invoices\".",
          ],
          [
            "استخدم عناوين مألوفة: الخبرات، التعليم، المهارات.",
            "اكتب بيانات التواصل نصاً داخل الصفحة.",
            "تجنب أشرطة قياس المهارات والأيقونات بدل الكلمات والنص داخل الصور. ينصح دليل Workday نفسه بسيرة خالية من الصور للحصول على أفضل نتيجة.",
            "استخدم مصطلح جهة العمل إذا كان ينطبق عليك. إذا ذكر الإعلان «الحسابات الدائنة» فلا تكتفِ بعبارة «فواتير الموردين».",
          ]
        )
      ),
      section(
        "cv-order",
        t("What order should the sections go in?", "ما الترتيب المناسب لأقسام السيرة؟"),
        table(
          t("CV section order by situation", "ترتيب أقسام السيرة حسب الحالة"),
          list(
            ["Your situation", "Put first", "Keep short"],
            ["حالتك", "ضع أولاً", "اختصر"]
          ),
          list(
            [
              "Student or new graduate",
              "Degree, projects, training",
              "Personal statement, school history",
            ],
            [
              "طالب أو خريج جديد",
              "المؤهل والمشاريع والتدريب",
              "النبذة الشخصية والمراحل الدراسية الأولى",
            ]
          ),
          list(
            [
              "Three or more years of work",
              "Recent experience and results",
              "Coursework and old short courses",
            ],
            [
              "خبرة ثلاث سنوات فأكثر",
              "الخبرة الحديثة ونتائجها",
              "المقررات والدورات القصيرة القديمة",
            ]
          ),
          list(
            [
              "Changing field",
              "A summary that explains the move, then transferable work",
              "Duties that do not help the new role",
            ],
            [
              "تغيير المجال",
              "ملخص يوضح سبب الانتقال ثم الخبرات القابلة للنقل",
              "المهام التي لا تخدم الدور الجديد",
            ]
          )
        )
      ),
      section(
        "new-or-tailored",
        t("A new CV or a tailored one?", "سيرة جديدة أم تخصيص لوظيفة؟"),
        p(
          "Choose CV writing if your current document is weak or missing. It becomes the base you reuse. Choose customisation if the base is already good and you want it rebuilt around one advert: different order, matching terms, and a sharper summary.",
          "اختر كتابة السيرة إذا كان ملفك الحالي ضعيفاً أو غير موجود، لتكون أساساً تعود إليه. واختر التخصيص إذا كان الأساس جيداً وتريد تعديله حول إعلان واحد من حيث الترتيب والمصطلحات والملخص."
        ),
        p(
          "Planning to let us apply for you? Every application package already includes tailoring for each job, so you only need a solid base CV.",
          "هل تنوي أن نقدّم نيابةً عنك؟ تشمل كل باقة تقديم تخصيص السيرة لكل وظيفة، فلا تحتاج إلا إلى سيرة أساسية جيدة."
        )
      ),
      section(
        "cv-mistakes",
        t("Five things to remove today", "خمسة أشياء احذفها اليوم"),
        bullets(
          [
            "Your ID or Iqama number and full home address. City and phone are enough.",
            "\"References available on request\".",
            "An objective that could belong to anyone.",
            "Software you used once, years ago.",
            "Dates that disagree with your LinkedIn profile.",
          ],
          [
            "رقم الهوية أو الإقامة والعنوان الكامل. تكفي المدينة ورقم الجوال.",
            "عبارة «المراجع متوفرة عند الطلب».",
            "هدف وظيفي يصلح لأي شخص.",
            "برنامج استخدمته مرة واحدة قبل سنوات.",
            "التواريخ التي تتعارض مع ملفك في لينكدإن.",
          ]
        ),
        {
          type: "links",
          items: [
            {
              href: "/resources/professional-cv-guide",
              label: t("Read the full CV guide", "اقرأ دليل السيرة الذاتية الكامل"),
            },
          ],
        }
      ),
    ],
    faqs: [
      faq(
        t("Should my CV be in Arabic or English?", "هل أكتب السيرة بالعربية أم الإنجليزية؟"),
        t(
          "Follow the language of the advert. If your target employers use both, tell us at the start, because a version in a second language is extra work and belongs in the agreed scope.",
          "اتبع لغة الإعلان. وإذا كانت الجهات التي تستهدفها تستخدم اللغتين فأخبرنا في البداية، لأن إعداد نسخة بلغة ثانية عمل إضافي يجب أن يدخل ضمن النطاق المتفق عليه."
        )
      ),
      faq(
        t("One page or two?", "صفحة واحدة أم صفحتان؟"),
        t(
          "One page usually suits a student or graduate. Two is fine when you have several years of relevant work. Cut weak lines before you shrink the font.",
          "صفحة واحدة تناسب الطالب والخريج غالباً، وصفحتان مقبولتان لمن لديه عدة سنوات من الخبرة المرتبطة. احذف الأسطر الضعيفة قبل تصغير الخط."
        )
      ),
      faq(
        t("How should I explain a gap?", "كيف أشرح فترة الانقطاع عن العمل؟"),
        t(
          "Give the dates honestly and add one short reason if you wish, such as study, family, or relocation, plus anything useful you did in that time. We will not hide a gap by changing dates.",
          "اذكر التواريخ بصدق وأضف سبباً مختصراً إن أردت مثل الدراسة أو العائلة أو الانتقال، مع ما أنجزته خلالها. ولا نخفي الانقطاع بتغيير التواريخ."
        )
      ),
      faq(
        t("When is it ready, and can I ask for corrections?", "متى تكون السيرة جاهزة وهل يمكنني طلب تعديلات؟"),
        t(
          "Checking the facts in the draft is part of the process. The timing, and anything beyond that check, are agreed with you before work starts.",
          "مراجعة معلومات المسودة وتصحيحها جزء من العمل. أما المدة وما يزيد على ذلك فنتفق عليه معك قبل البدء."
        )
      ),
    ],
    sources: [
      {
        label: t(
          "Workday: how resume parsing fills in candidate data",
          "Workday: كيف يُستخرج محتوى السيرة الذاتية آلياً"
        ),
        url: "https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html",
      },
    ],
    seo: {
      title: t(
        "CV Writing Service in Saudi Arabia | Wali Gran",
        "كتابة سيرة ذاتية احترافية متوافقة مع ATS | واليجران"
      ),
      description: t(
        "A clear, ATS-friendly CV written from your real experience, or your CV tailored to one job. See before and after examples, price, and what to send.",
        "سيرة ذاتية واضحة ومتوافقة مع أنظمة ATS نكتبها من خبرتك الحقيقية، أو نخصص سيرتك لوظيفة محددة. شاهد أمثلة قبل وبعد والسعر وما ترسله لنا."
      ),
    },
    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "solution-cover-letter-writing",
    slug: "cover-letter-writing",
    status: "published",
    title: t("Cover Letter Writing for One Specific Job", "كتابة خطاب تغطية لوظيفة محددة"),
    shortTitle: t("Cover Letter Writing", "كتابة خطاب التغطية"),
    summary: t(
      "One letter, written for one vacancy, that connects what the employer asked for with what you have actually done.",
      "خطاب واحد لوظيفة واحدة يربط بين ما تطلبه جهة العمل وما أنجزته فعلاً."
    ),
    description: t(
      "You send the advert and your CV. We pick the two or three requirements where your evidence is strongest and build a letter of about one page around them.",
      "ترسل الإعلان وسيرتك الذاتية، فنختار متطلبين أو ثلاثة تملك فيها أقوى دليل ونبني حولها خطاباً في حدود صفحة واحدة."
    ),
    category: "professional-branding",
    categoryLabel: brandingLabel,
    audience: list(
      [
        "The form has a required cover letter field",
        "You are changing field and the CV alone raises a question",
        "You are applying by email and the message itself is your introduction",
        "You want an internship and have motivation but little experience to list",
      ],
      [
        "نموذج التقديم يشترط إرفاق خطاب تغطية",
        "تغير مجالك والسيرة وحدها تثير تساؤلاً",
        "تقدّم بالبريد الإلكتروني ورسالتك هي أول تعريف بك",
        "تريد فرصة تدريب ولديك دافع واضح وخبرة قليلة",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-opportunity",
        t("Send the advert", "أرسل الإعلان"),
        t(
          "Include the link or full text, the employer's name, and any word limit.",
          "أرسل الرابط أو النص الكامل واسم الجهة وأي حد لعدد الكلمات."
        )
      ),
      item(
        "process-evidence",
        t("Choose the evidence", "نختار الأدلة"),
        t(
          "We mark the key requirements and ask you for one real example behind each.",
          "نحدد أهم المتطلبات ونطلب منك مثالاً حقيقياً واحداً لكل منها."
        )
      ),
      item(
        "process-write",
        t("We write the letter", "نكتب الخطاب"),
        t(
          "It adds reasons and context. It does not repeat the CV in sentences.",
          "يضيف الخطاب الأسباب والسياق ولا يكرر السيرة في جمل."
        )
      ),
      item(
        "process-review",
        t("You read it aloud", "تقرؤه بصوت مسموع"),
        t(
          "If a sentence does not sound like you or is not accurate, we correct it before the final version.",
          "إذا لم تشبهك جملة أو لم تكن دقيقة نصححها قبل النسخة النهائية."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-cover-letter",
        t("A finished letter for that vacancy", "خطاب جاهز لتلك الوظيفة"),
        t(
          "Addressed to the right employer and role.",
          "موجه إلى الجهة والوظيفة المحددتين."
        )
      ),
      item(
        "deliverable-editable-letter",
        t("An editable version", "نسخة قابلة للتعديل"),
        t(
          "So you can paste it into a form or an email.",
          "لتنسخها في نموذج التقديم أو البريد."
        )
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 4,
    guide: [
      section(
        "need-one",
        t("Do you need a cover letter at all?", "هل تحتاج إلى خطاب تغطية أصلاً؟"),
        table(
          t("When to write a cover letter", "متى تكتب خطاب تغطية"),
          list(["Situation", "Our advice"], ["الحالة", "نصيحتنا"]),
          list(
            ["The advert or form asks for one", "Write it. Leaving it out can look careless"],
            ["الإعلان أو النموذج يطلبه", "اكتبه، فتجاهله قد يبدو إهمالاً"]
          ),
          list(
            [
              "The field is optional and your fit is obvious",
              "Spend the time tailoring the CV first",
            ],
            ["الحقل اختياري وملاءمتك واضحة", "خصص وقتك لتعديل السيرة أولاً"]
          ),
          list(
            [
              "You are changing field, returning after a break, or moving city",
              "Write it. It answers the question the CV raises",
            ],
            [
              "تغير مجالك أو تعود بعد انقطاع أو تنتقل إلى مدينة أخرى",
              "اكتبه، فهو يجيب عن السؤال الذي تثيره السيرة",
            ]
          ),
          list(
            ["There is no place to upload it", "Skip it, or use a short email message"],
            ["لا يوجد مكان لإرفاقه", "تجاوزه أو اكتف برسالة بريد قصيرة"]
          )
        )
      ),
      section(
        "letter-structure",
        t("A structure you can copy", "هيكل يمكنك استخدامه"),
        steps(
          [
            "Opening: the role, and the strongest reason you fit it.",
            "Evidence: one or two examples that match the advert's main requirements.",
            "Why this employer: one specific reason, such as a project, a branch, or a type of customer you know.",
            "Close: thank them, say when you could start if it is asked, and sign with your phone number.",
          ],
          [
            "الافتتاح: المسمى الوظيفي وأقوى سبب لملاءمتك.",
            "الدليل: مثال أو مثالان يطابقان أهم متطلبات الإعلان.",
            "لماذا هذه الجهة: سبب محدد مثل مشروع أو فرع أو نوع عملاء تعرفه.",
            "الختام: اشكرهم، واذكر موعد المباشرة إن طُلب، ووقّع باسمك ورقم جوالك.",
          ]
        ),
        p(
          "University career services give similar advice: keep it to about one page, name the role early, and address a person when you can find the name.",
          "تقدم مراكز الإرشاد المهني الجامعية نصائح مشابهة: صفحة واحدة تقريباً، وذكر الوظيفة في البداية، ومخاطبة شخص باسمه إن عرفته."
        )
      ),
      section(
        "letter-opening",
        t("The opening line, before and after", "الجملة الأولى قبل التحسين وبعده"),
        p(
          "An illustrative example for a warehouse supervisor role that asks for stock-count experience.",
          "مثال توضيحي لوظيفة مشرف مستودع تتطلب خبرة في الجرد."
        ),
        compare(
          t(
            "I am writing to express my interest in joining your esteemed company, where I can develop my skills.",
            "أتقدم إليكم بطلبي هذا راجياً الانضمام إلى شركتكم الموقرة لتطوير مهاراتي."
          ),
          t(
            "Your warehouse supervisor role asks for someone who can run monthly stock counts. I have led them for two years at a 4,000-item spare-parts warehouse in Dammam.",
            "تبحثون عن مشرف مستودع يدير الجرد الشهري، وقد توليت ذلك لمدة عامين في مستودع قطع غيار يضم 4000 صنف في الدمام."
          )
        ),
        p(
          "The second version talks about the employer's need first. It also gives the interviewer something to ask about.",
          "تبدأ النسخة الثانية بحاجة جهة العمل، وتعطي المحاور ما يسألك عنه."
        )
      ),
      section(
        "arabic-letter",
        t("Arabic letters and email messages", "الخطاب بالعربية ورسالة البريد"),
        p(
          "In Arabic, one polite greeting is enough. Long formal praise pushes your evidence below the first screen. When you apply by email, put the role title and your name in the subject line, use a four or five line version of the letter as the message, and attach the CV as a PDF with your name in the file name.",
          "في الخطاب العربي تكفي تحية مهذبة واحدة، فالمقدمات الطويلة تؤخر ظهور خبرتك. وعند التقديم بالبريد اكتب المسمى الوظيفي واسمك في عنوان الرسالة، واستخدم نسخة من أربعة أو خمسة أسطر في متن الرسالة، وأرفق السيرة بصيغة PDF مع اسمك في اسم الملف."
        )
      ),
    ],
    faqs: [
      faq(
        t("Can I reuse the same letter for other jobs?", "هل يمكنني استخدام الخطاب نفسه لوظائف أخرى؟"),
        t(
          "You can reuse the structure. Change the opening, the examples, and the reason for that employer, or it will read like a mass message. The service covers one letter for one vacancy.",
          "يمكنك استخدام الهيكل نفسه، لكن غيّر الافتتاح والأمثلة وسبب اختيار الجهة وإلا بدا الخطاب رسالة جماعية. وتشمل الخدمة خطاباً واحداً لوظيفة واحدة."
        )
      ),
      faq(
        t("What is the difference from your free cover letter tool?", "ما الفرق بين الخدمة وأداة خطاب التغطية المجانية؟"),
        t(
          "The tool arranges the details you type into a first draft. In the service, a person reads the advert, asks for missing evidence, and writes the letter with you.",
          "ترتب الأداة المعلومات التي تكتبها في مسودة أولى، أما في الخدمة فيقرأ شخص الإعلان ويسألك عن الأدلة الناقصة ويكتب الخطاب معك."
        )
      ),
      faq(
        t("Should I mention salary?", "هل أذكر الراتب المتوقع؟"),
        t(
          "Only if the advert asks for it. Then give the figure or range in one short sentence near the end.",
          "فقط إذا طلب الإعلان ذلك، واذكر الرقم أو النطاق في جملة قصيرة قرب النهاية."
        )
      ),
      faq(
        t("What if I do not meet every requirement?", "ماذا لو لم أستوفِ كل المتطلبات؟"),
        t(
          "Lead with the ones you meet. Mention a gap only if it is central to the role, and say what you are doing about it. We do not claim experience you do not have.",
          "ابدأ بما تستوفيه، ولا تذكر النقص إلا إذا كان أساسياً للدور مع توضيح ما تفعله لمعالجته. ولا ندّعي خبرة ليست لديك."
        )
      ),
    ],
    sources: [
      {
        label: t(
          "MIT Career Advising: how to write an effective cover letter",
          "الإرشاد المهني في جامعة MIT: كيف تكتب خطاب تغطية فعالاً"
        ),
        url: "https://capd.mit.edu/resources/how-to-write-an-effective-cover-letter/",
      },
      {
        label: t("Prospects: how to write a cover letter", "Prospects: كيف تكتب خطاب تغطية"),
        url: "https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/cover-letters/",
      },
    ],
    seo: {
      title: t(
        "Cover Letter Writing Service in Saudi Arabia | Wali Gran",
        "كتابة خطاب تغطية للتقديم على وظيفة | واليجران"
      ),
      description: t(
        "A cover letter written for one vacancy from your real experience. See a before and after opening, when you need a letter, the price, and what to send.",
        "خطاب تغطية مكتوب لوظيفة محددة من خبرتك الحقيقية. شاهد مثالاً قبل وبعد، واعرف متى تحتاج إلى الخطاب وهيكله وسعر الخدمة وما ترسله لنا."
      ),
    },
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  {
    id: "solution-portfolio-github-review",
    slug: "portfolio-github-review",
    status: "published",
    title: t("GitHub and Developer Portfolio Review", "مراجعة GitHub وملف الأعمال التقني"),
    shortTitle: t("GitHub and Portfolio Review", "مراجعة GitHub وملف الأعمال"),
    summary: t(
      "A software engineer looks at your profile the way a hiring team would and tells you what to pin, fix, or archive.",
      "مهندس برمجيات يراجع حسابك كما يراه فريق التوظيف، ويخبرك بما تثبّته وما تصلحه وما تؤرشفه."
    ),
    description: t(
      "The review covers your GitHub profile, repositories, README files, and portfolio site. You get a list of changes in priority order, written for each project rather than as general tips.",
      "تشمل المراجعة حسابك في GitHub والمستودعات وملفات README وموقع أعمالك. وتستلم قائمة تعديلات مرتبة حسب الأولوية ومكتوبة لكل مشروع، وليست نصائح عامة."
    ),
    category: "professional-branding",
    categoryLabel: brandingLabel,
    audience: list(
      [
        "You study computing and have course projects spread over many repositories",
        "Your best project has no README or will not run for a stranger",
        "You worked in a team and your own part is not clear",
        "You are applying for developer, data, or security roles and the form asks for a GitHub link",
      ],
      [
        "تدرس تخصصاً حاسوبياً ومشاريعك موزعة على مستودعات كثيرة",
        "أفضل مشاريعك بلا README أو لا يعمل عند شخص آخر",
        "عملت ضمن فريق ودورك غير واضح",
        "تتقدم لوظائف البرمجة أو البيانات أو الأمن السيبراني ويطلب النموذج رابط GitHub",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-target",
        t("Share links and a target", "أرسل الروابط والهدف"),
        t(
          "Send your GitHub username, portfolio link, and the role you want.",
          "أرسل اسم المستخدم في GitHub ورابط أعمالك والوظيفة التي تريدها."
        )
      ),
      item(
        "process-first-look",
        t("First look", "النظرة الأولى"),
        t(
          "We open the profile as a stranger and note what is clear without explanation.",
          "نفتح الحساب كزائر لا يعرفك ونسجل ما يتضح دون شرح."
        )
      ),
      item(
        "process-projects",
        t("Project by project", "مراجعة كل مشروع"),
        t(
          "We check the README, setup steps, structure, commit history, and visible contribution.",
          "نراجع README وخطوات التشغيل والتنظيم وسجل الإيداعات ومدى وضوح مساهمتك."
        )
      ),
      item(
        "process-plan",
        t("Agree what to fix first", "نتفق على الأولويات"),
        t(
          "You get the ordered list and ask questions. You make the changes yourself.",
          "تستلم القائمة المرتبة وتطرح أسئلتك، ثم تنفذ التعديلات بنفسك."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-portfolio-assessment",
        t("A profile assessment", "تقييم للحساب"),
        t("What a visitor understands now, and what is missing.", "ما يفهمه الزائر الآن وما ينقصه.")
      ),
      item(
        "deliverable-project-recommendations",
        t("Notes for each project", "ملاحظات لكل مشروع"),
        t("Pin, improve, archive, or leave.", "تثبيت أو تحسين أو أرشفة أو إبقاء.")
      ),
      item(
        "deliverable-readme-recommendations",
        t("README recommendations", "توصيات لملفات README"),
        t("Including sections to add and wording to change.", "تشمل الأقسام الناقصة والصياغات التي تحتاج إلى تعديل.")
      ),
      item(
        "deliverable-improvement-plan",
        t("A prioritised list", "قائمة مرتبة حسب الأولوية"),
        t("The change with the most effect comes first.", "تبدأ بالتعديل الأكثر أثراً.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: ["industry-technology"],
    resourceIds: [],
    featured: false,
    displayOrder: 5,
    guide: [
      section(
        "pin",
        t("Which projects should you pin?", "أي المشاريع تثبّت في حسابك؟"),
        p(
          "GitHub lets you pin up to six repositories and gists combined. You do not have to fill six places. Three finished projects say more than six half-built ones.",
          "يتيح GitHub تثبيت ستة عناصر كحد أقصى من المستودعات وGists مجتمعة. ولا يلزمك ملء الأماكن الستة، فثلاثة مشاريع مكتملة أفضل من ستة غير مكتملة."
        ),
        table(
          t("Pin, fix, or archive", "تثبيت أو إصلاح أو أرشفة"),
          list(["Decision", "The project looks like this"], ["القرار", "حالة المشروع"]),
          list(
            ["Pin", "It runs, matches your target role, and you can explain each decision"],
            ["ثبّته", "يعمل ويرتبط بالوظيفة المستهدفة وتستطيع شرح قراراتك فيه"]
          ),
          list(
            ["Fix, then pin", "Good idea, but no README, no screenshots, or broken setup steps"],
            ["أصلحه ثم ثبّته", "فكرته جيدة لكن ينقصه README أو صور أو خطوات تشغيل صحيحة"]
          ),
          list(
            ["Archive", "An old exercise, a copied tutorial, or a fork you never changed"],
            ["أرشفه", "تمرين قديم أو تطبيق منقول من درس أو نسخة Fork لم تعدلها"]
          ),
          list(
            ["Remove from public view now", "It contains passwords, API keys, or another person's data"],
            ["أخفِه عن العامة فوراً", "يحتوي على كلمات مرور أو مفاتيح API أو بيانات أشخاص آخرين"]
          )
        )
      ),
      section(
        "readme",
        t("What a README should answer", "ما الذي يجب أن يجيب عنه README؟"),
        p(
          "GitHub's documentation says a README usually covers what the project does, why it is useful, how to get started, where to find help, and who maintains it. For a job application, add your role and one design decision.",
          "توضح وثائق GitHub أن README يشرح عادةً ما يفعله المشروع وفائدته وكيفية البدء وأين تجد المساعدة ومن يديره. ولأغراض التوظيف أضف دورك وقراراً تقنياً واحداً اتخذته."
        ),
        compare(
          t(
            "My final project. Made with React and Node.",
            "مشروعي النهائي. باستخدام React وNode."
          ),
          t(
            "A clinic booking app for patients and reception staff. I built the API and the double-booking check. To run it: copy .env.example, then npm install and npm run dev. Test login and screenshots below.",
            "تطبيق حجز مواعيد للمرضى وموظفي الاستقبال. طورت الواجهة البرمجية والتحقق من عدم تكرار الحجز. للتشغيل: انسخ ملف \u2066.env.example\u2069 ثم نفذ \u2066npm install\u2069 ثم \u2066npm run dev\u2069. تجد حساب التجربة والصور في الأسفل."
          )
        )
      ),
      section(
        "profile-readme",
        t("Make the profile page do some work", "اجعل صفحة حسابك مفيدة"),
        p(
          "To show text at the top of your profile, create a public repository with the same name as your username and add a README.md with some content. Keep it short: your target role, the two projects to open first, and how to contact you. Badges and activity counters take space and prove little.",
          "لإظهار نص في أعلى حسابك أنشئ مستودعاً عاماً بالاسم نفسه لاسم المستخدم وأضف إليه ملف README.md فيه محتوى. اجعله قصيراً: الوظيفة المستهدفة، والمشروعان اللذان يبدأ بهما الزائر، وطريقة التواصل. أما الشارات وعدادات النشاط فتأخذ مساحة ولا تثبت الكثير."
        )
      ),
      section(
        "team-project",
        t("How to show your part of a team project", "كيف توضح دورك في مشروع جماعي"),
        bullets(
          [
            "Add a short section called \"My contribution\" and link to two or three of your commits or pull requests.",
            "Credit your teammates. Claiming everything is easy to disprove in an interview.",
            "If the code belongs to a company, do not publish it. Describe the problem and your approach without confidential details.",
          ],
          [
            "أضف قسماً قصيراً بعنوان «مساهمتي» مع روابط لاثنين أو ثلاثة من إيداعاتك أو طلبات الدمج.",
            "اذكر زملاءك، فادعاء العمل كله يسهل كشفه في المقابلة.",
            "إذا كان الكود ملكاً لشركة فلا تنشره، واشرح المشكلة وطريقتك في حلها دون تفاصيل سرية.",
          ]
        )
      ),
      section(
        "thirty-minutes",
        t("If you only have 30 minutes", "إذا كان لديك 30 دقيقة فقط"),
        steps(
          [
            "Open your profile in a private browser window and ask: what job does this person want?",
            "Unpin anything you would not want to explain.",
            "Write three lines at the top of your best README: what it does, what you built, how to run it.",
            "Add one screenshot.",
          ],
          [
            "افتح حسابك في نافذة تصفح خاصة واسأل: ما الوظيفة التي يريدها هذا الشخص؟",
            "ألغِ تثبيت أي مشروع لا ترغب في شرحه.",
            "اكتب ثلاثة أسطر في أعلى README لأفضل مشاريعك: ماذا يفعل، وماذا بنيت، وكيف يعمل.",
            "أضف صورة واحدة للتطبيق.",
          ]
        )
      ),
    ],
    faqs: [
      faq(
        t("Will you rewrite my code?", "هل ستعيدون كتابة الكود؟"),
        t(
          "No. This is a review of how your work is presented and what it shows. You make the changes, so you can explain them in an interview.",
          "لا. هذه مراجعة لطريقة عرض عملك وما يثبته. أنت من ينفذ التعديلات لتتمكن من شرحها في المقابلة."
        )
      ),
      faq(
        t("My repositories are private. Can you still review them?", "مستودعاتي خاصة، هل يمكن مراجعتها؟"),
        t(
          "Tell us first. Remove keys and personal data, and share only work you are allowed to share. We agree how we will view it before starting.",
          "أخبرنا أولاً، واحذف المفاتيح والبيانات الشخصية، وشارك ما يحق لك مشاركته فقط. ونتفق على طريقة الاطلاع عليها قبل البدء."
        )
      ),
      faq(
        t("Does an empty contribution graph matter?", "هل يؤثر مخطط النشاط الفارغ؟"),
        t(
          "Much less than one good project. Many developers work in private company repositories. Do not create fake commits to fill the squares.",
          "أقل بكثير من مشروع جيد واحد، فكثير من المطورين يعملون في مستودعات شركات خاصة. ولا تُنشئ إيداعات وهمية لملء المربعات."
        )
      ),
      faq(
        t("I work in design or data, not software. Is this for me?", "أعمل في التصميم أو البيانات وليس البرمجة، هل تناسبني؟"),
        t(
          "Data work on GitHub or in notebooks fits well. For a design portfolio, send the link before booking so that we can tell you honestly whether the review would help.",
          "أعمال البيانات على GitHub أو في Notebooks مناسبة. أما ملف التصميم فأرسل رابطه قبل الحجز لنخبرك بصراحة هل ستفيدك المراجعة."
        )
      ),
    ],
    sources: [
      {
        label: t("GitHub Docs: pinning items to your profile", "وثائق GitHub: تثبيت العناصر في حسابك"),
        url: "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile",
      },
      {
        label: t("GitHub Docs: about READMEs", "وثائق GitHub: عن ملفات README"),
        url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
      },
      {
        label: t("GitHub Docs: your profile README", "وثائق GitHub: ملف README الشخصي"),
        url: "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme",
      },
    ],
    seo: {
      title: t(
        "GitHub and Portfolio Review for Developers | Wali Gran",
        "مراجعة GitHub وملف الأعمال للمبرمجين | واليجران"
      ),
      description: t(
        "A software engineer reviews your GitHub, READMEs, and portfolio, then lists what to pin, fix, or archive first. See the checklist and the price.",
        "مهندس برمجيات يراجع حسابك في GitHub وملفات README ومشاريعك، ويحدد لك ما تثبّته وما تصلحه أولاً. اطلع على قائمة المراجعة والسعر."
      ),
    },
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  {
    id: "solution-job-internship-search",
    slug: "job-internship-search",
    status: "published",
    title: t("A Job and Internship Search Plan You Can Follow", "خطة عملية للبحث عن وظيفة أو تدريب"),
    shortTitle: t("Job and Internship Search Plan", "خطة البحث عن وظيفة أو تدريب"),
    summary: t(
      "You will know which job titles to search, where to look, and what to do each week. You do the applying; we build the plan with you.",
      "تعرف ما المسميات التي تبحث عنها وأين تبحث وماذا تفعل كل أسبوع. أنت من يقدّم، ونحن نبني الخطة معك."
    ),
    description: t(
      "This service suits people who want to run their own search with less guesswork. We replace \"apply to everything\" with a target list, a small set of channels, and a tracker.",
      "تناسب هذه الخدمة من يريد إدارة بحثه بنفسه بقدر أقل من التخمين. نستبدل «التقديم على كل شيء» بقائمة أهداف وقنوات محددة وجدول متابعة."
    ),
    category: "job-search",
    categoryLabel: jobSearchLabel,
    audience: list(
      [
        "You apply often and hear nothing, and you cannot tell why",
        "You are a student who needs a summer or cooperative training place",
        "You graduated and your degree fits several job titles",
        "You want to search quietly while you are employed",
      ],
      [
        "تقدّم كثيراً دون رد ولا تعرف السبب",
        "طالب تبحث عن تدريب صيفي أو تعاوني",
        "تخرجت وتخصصك يناسب عدة مسميات وظيفية",
        "تريد البحث بهدوء وأنت على رأس العمل",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-profile",
        t("Share your position", "أخبرنا بوضعك"),
        t(
          "Send your CV, city, the hours you can give each week, and what you have tried so far.",
          "أرسل سيرتك ومدينتك والساعات المتاحة لديك أسبوعياً وما جربته حتى الآن."
        )
      ),
      item(
        "process-titles",
        t("Fix the target titles", "نحدد المسميات"),
        t(
          "We test possible titles against real adverts and keep the ones where you meet the core requirements.",
          "نقارن المسميات المحتملة بإعلانات حقيقية ونبقي ما تستوفي متطلباته الأساسية."
        )
      ),
      item(
        "process-channels",
        t("Choose the channels", "نختار القنوات"),
        t(
          "You get a short list of employers and sites to check, instead of twenty open tabs.",
          "تحصل على قائمة قصيرة من الجهات والمواقع بدلاً من عشرين صفحة مفتوحة."
        )
      ),
      item(
        "process-routine",
        t("Set the weekly routine", "نضع الروتين الأسبوعي"),
        t(
          "We fit searching, applying, and follow-up into the hours you really have. Then you run it.",
          "نوزع البحث والتقديم والمتابعة على الساعات المتاحة فعلاً، ثم تبدأ أنت التنفيذ."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-targets",
        t("A target-role list", "قائمة الوظائف المستهدفة"),
        t("Including the search words in Arabic and English.", "مع كلمات البحث بالعربية والإنجليزية.")
      ),
      item(
        "deliverable-channels",
        t("Your search channels", "قنوات البحث"),
        t("Employers and platforms that suit your field.", "الجهات والمنصات المناسبة لمجالك.")
      ),
      item(
        "deliverable-search-plan",
        t("A weekly search plan", "خطة بحث أسبوعية"),
        t("Built around your available hours.", "مبنية على الوقت المتاح لديك.")
      ),
      item(
        "deliverable-tracker",
        t("A tracking layout", "نموذج متابعة الطلبات"),
        t("So you can see which titles and channels bring replies.", "لتعرف أي المسميات والقنوات تجلب الردود.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 6,
    guide: [
      section(
        "where-to-look",
        t("Where to look for jobs in Saudi Arabia", "أين تبحث عن وظائف في السعودية"),
        table(
          t("Job search channels in Saudi Arabia", "قنوات البحث عن وظيفة في السعودية"),
          list(["Channel", "Best for", "Watch out for"], ["القناة", "تناسب", "انتبه إلى"]),
          list(
            [
              "Jadarat",
              "Saudi nationals looking at public and private sector vacancies in one place",
              "You sign in with Nafath and need a complete, verified profile first",
            ],
            [
              "جدارات",
              "المواطنين الباحثين عن وظائف القطاعين العام والخاص في مكان واحد",
              "الدخول عبر نفاذ ويحتاج ملفك إلى الاكتمال والتحقق أولاً",
            ]
          ),
          list(
            [
              "Employer careers pages",
              "Large companies, graduate programmes, and cooperative training",
              "Each has its own account and opening dates",
            ],
            [
              "مواقع التوظيف في الشركات",
              "الشركات الكبرى وبرامج الخريجين والتدريب التعاوني",
              "لكل موقع حساب ومواعيد تقديم مختلفة",
            ]
          ),
          list(
            [
              "LinkedIn",
              "Private companies and direct contact with recruiters",
              "Old and repeated listings. Confirm on the employer's site",
            ],
            [
              "لينكدإن",
              "الشركات الخاصة والتواصل المباشر مع مسؤولي التوظيف",
              "الإعلانات القديمة والمكررة، فتأكد من موقع الجهة",
            ]
          ),
          list(
            [
              "Your university career office",
              "Training places and employer visits",
              "Deadlines set by your college, not by the employer",
            ],
            [
              "مكتب الإرشاد المهني في جامعتك",
              "فرص التدريب ولقاءات جهات العمل",
              "مواعيد تحددها كليتك وليس جهة العمل",
            ]
          ),
          list(
            [
              "People you know",
              "Smaller companies that rarely advertise",
              "Ask for information, not for a job",
            ],
            [
              "معارفك",
              "الشركات الصغيرة التي نادراً ما تعلن",
              "اطلب معلومة ولا تطلب وظيفة",
            ]
          )
        )
      ),
      section(
        "tamheer",
        t("Graduated but no experience? Check Tamheer", "تخرجت بلا خبرة؟ اطلع على تمهير"),
        p(
          "Tamheer is the Human Resources Development Fund's on-the-job training programme for Saudi graduates. At the time of writing, the Fund's conditions include being a Saudi national, not being employed, and having little prior work experience. Conditions change, so read the official page before you plan around it.",
          "تمهير برنامج تدريب على رأس العمل للخريجين السعوديين يقدمه صندوق تنمية الموارد البشرية. وتشمل شروطه وقت كتابة هذه الصفحة أن يكون المتقدم سعودي الجنسية وغير موظف وخبرته السابقة محدودة. قد تتغير الشروط، فاقرأ الصفحة الرسمية قبل أن تبني عليها خطتك."
        )
      ),
      section(
        "diagnose",
        t("No replies? Find where the search breaks", "لا تصلك ردود؟ اكتشف موضع الخلل"),
        table(
          t("What the silence usually means", "ماذا يعني عدم الرد غالباً"),
          list(["What you see", "Likely cause", "Change this first"], ["ما تلاحظه", "السبب المحتمل", "غيّر هذا أولاً"]),
          list(
            ["Many applications, no calls", "Wrong titles or a general CV", "Compare your CV with five adverts line by line"],
            ["طلبات كثيرة دون اتصال", "مسميات غير مناسبة أو سيرة عامة", "قارن سيرتك بخمسة إعلانات سطراً بسطر"]
          ),
          list(
            ["Calls, but no interviews", "Salary, notice period, or location mismatch", "Decide your honest answers before the call"],
            ["اتصالات دون مقابلات", "عدم توافق الراتب أو مدة الإشعار أو الموقع", "جهز إجاباتك الصريحة قبل الاتصال"]
          ),
          list(
            ["Interviews, but no offers", "Answers without evidence", "Practise with real examples from your work"],
            ["مقابلات دون عروض", "إجابات بلا أدلة", "تدرب بأمثلة حقيقية من عملك"]
          ),
          list(
            ["You find few jobs at all", "One narrow title or only one city", "Add related titles in both languages"],
            ["وظائف قليلة جداً", "مسمى واحد ضيق أو مدينة واحدة", "أضف مسميات قريبة باللغتين"]
          )
        )
      ),
      section(
        "tracker",
        t("Five columns are enough for tracking", "خمسة أعمدة تكفي للمتابعة"),
        bullets(
          [
            "Job title and link. Save the advert text, because pages disappear.",
            "Employer and city.",
            "Date sent and channel.",
            "CV version used.",
            "Next action and its date: follow up, prepare, or close.",
          ],
          [
            "المسمى والرابط، مع حفظ نص الإعلان لأن الصفحات تختفي.",
            "جهة العمل والمدينة.",
            "تاريخ الإرسال والقناة.",
            "نسخة السيرة المستخدمة.",
            "الخطوة التالية وموعدها: متابعة أو استعداد أو إغلاق.",
          ]
        )
      ),
    ],
    faqs: [
      faq(
        t("What is the difference between this and applying for me?", "ما الفرق بين هذه الخدمة والتقديم نيابةً عني؟"),
        t(
          "Here we design the search and you run it. In the job application service we find vacancies, tailor your CV, and submit for you after you approve each one.",
          "هنا نصمم خطة البحث وأنت من ينفذها. أما في خدمة التقديم فنبحث عن الوظائف ونخصص سيرتك ونرسل الطلبات عنك بعد موافقتك على كل وظيفة."
        )
      ),
      faq(
        t("How many applications should I send each week?", "كم طلباً أرسل في الأسبوع؟"),
        t(
          "As many as you can tailor properly. For someone with a job that may be three to five. For a full-time seeker it may be more, but if every CV is identical, sending more rarely helps.",
          "بقدر ما تستطيع تخصيصه جيداً. قد يكون ذلك من ثلاثة إلى خمسة لمن يعمل، وأكثر لمن يتفرغ للبحث. لكن زيادة العدد بالسيرة نفسها نادراً ما تفيد."
        )
      ),
      faq(
        t("When should I follow up?", "متى أتابع بعد التقديم؟"),
        t(
          "If the advert gives a closing date, wait until a few days after it. Otherwise one polite message after about two weeks is reasonable. Mention the role, the date you applied, and one line about your fit.",
          "إذا ذكر الإعلان موعد إغلاق فانتظر بضعة أيام بعده، وإلا فرسالة مهذبة واحدة بعد أسبوعين تقريباً مناسبة. اذكر الوظيفة وتاريخ التقديم وسطراً عن ملاءمتك."
        )
      ),
      faq(
        t("Can you find me a guaranteed internship?", "هل يمكنكم ضمان فرصة تدريب لي؟"),
        t(
          "No. We do not hold places with employers. We help you start early, target suitable employers, and apply with better documents.",
          "لا، فليست لدينا مقاعد محجوزة عند جهات التدريب. نساعدك على البدء مبكراً واختيار جهات مناسبة والتقديم بمستندات أفضل."
        )
      ),
    ],
    sources: [
      {
        label: t("HRDF: Jadarat for individuals", "صندوق تنمية الموارد البشرية: جدارات للأفراد"),
        url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/",
      },
      {
        label: t("HRDF: Tamheer", "صندوق تنمية الموارد البشرية: تمهير"),
        url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/",
      },
    ],
    seo: {
      title: t(
        "Job and Internship Search Plan, Saudi Arabia | Wali Gran",
        "خطة البحث عن وظيفة أو تدريب في السعودية | واليجران"
      ),
      description: t(
        "Know which titles to search, where to look in Saudi Arabia, and what to do each week. Get a target list, channels, a weekly plan, and a tracker.",
        "اعرف المسميات المناسبة لك وأين تبحث في السعودية وماذا تفعل كل أسبوع. قائمة أهداف وقنوات بحث وخطة أسبوعية ونموذج لمتابعة طلباتك."
      ),
    },
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
  {
    id: "solution-career-consultation",
    slug: "career-consultation",
    status: "published",
    title: t("One-to-One Career Consultation", "استشارة مهنية فردية"),
    shortTitle: t("Career Consultation", "الاستشارة المهنية"),
    summary: t(
      "For current students and recent graduates. Bring the decision you are stuck on, compare your options with a real person, and leave with next steps.",
      "للطلاب الحاليين والخريجين الجدد. أحضر القرار الذي تتردد فيه، وقارن خياراتك مع شخص يستمع إليك، واخرج بخطوات واضحة."
    ),
    description: t(
      "The session is with Tutor Wali, in Arabic or English. It works best with one real question, such as \"specialise now or take the first job?\", rather than \"tell me about careers\".",
      "الجلسة مع Tutor Wali بالعربية أو الإنجليزية. وتكون أكثر فائدة مع سؤال حقيقي واحد مثل «أتخصص الآن أم أقبل أول وظيفة؟» بدلاً من «حدثني عن المسارات المهنية»."
    ),
    category: "career-strategy",
    categoryLabel: strategyLabel,
    audience: list(
      [
        "You are choosing between two or three directions and keep changing your mind",
        "Your degree is not the field you want to work in",
        "You have an offer or a training place and are not sure about it",
        "You graduated months ago and do not know what to do first",
      ],
      [
        "تختار بين مسارين أو ثلاثة وتغير رأيك باستمرار",
        "تخصصك ليس المجال الذي تريد العمل فيه",
        "لديك عرض أو فرصة تدريب ولست متأكداً منها",
        "تخرجت قبل أشهر ولا تعرف بماذا تبدأ",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-question",
        t("Write your question", "اكتب سؤالك"),
        t(
          "In the form, say what you need to decide, by when, and what you have already considered.",
          "اذكر في النموذج القرار المطلوب وموعده والخيارات التي فكرت فيها."
        )
      ),
      item(
        "process-prepare",
        t("We read your background", "نقرأ خلفيتك"),
        t(
          "We go through your degree, projects, and any work, and confirm the time with you.",
          "نطلع على تخصصك ومشاريعك وأي خبرة سابقة ونؤكد الموعد معك."
        )
      ),
      item(
        "process-session",
        t("The session", "الجلسة"),
        t(
          "We compare the options against your limits: time, money, city, family, and what you enjoy.",
          "نقارن الخيارات وفق ظروفك: الوقت والمال والمدينة والعائلة وما تستمتع به."
        )
      ),
      item(
        "process-summary",
        t("Next steps in writing", "خطوات مكتوبة"),
        t(
          "You get a short summary of the direction and actions, so the conversation is not forgotten.",
          "تستلم ملخصاً قصيراً للاتجاه والخطوات حتى لا يضيع ما ناقشناه."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-consultation",
        t("A one-to-one session", "جلسة فردية"),
        t("About your case, not a general talk.", "عن حالتك أنت وليست محاضرة عامة.")
      ),
      item(
        "deliverable-summary",
        t("A direction summary", "ملخص الاتجاه"),
        t(
          "The options compared, and the one you are leaning towards with reasons.",
          "مقارنة الخيارات والخيار الأقرب إليك وأسبابه."
        )
      ),
      item(
        "deliverable-action-plan",
        t("An action list", "قائمة خطوات"),
        t(
          "What to do, read, or test first before you commit.",
          "ما تفعله أو تقرؤه أو تجربه أولاً قبل أن تلتزم."
        )
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: true,
    displayOrder: 7,
    guide: [
      section(
        "good-question",
        t("Bring a question we can answer", "أحضر سؤالاً يمكن الإجابة عنه"),
        compare(
          t("What is the best field for the future?", "ما أفضل تخصص للمستقبل؟"),
          t(
            "I study information systems and have one year left. I like working with people more than coding. Should I aim for business analysis or IT support, and what should I do this semester?",
            "أدرس نظم المعلومات وبقيت لي سنة. أفضّل التعامل مع الناس على البرمجة. هل أتجه إلى تحليل الأعمال أم الدعم التقني، وماذا أفعل في هذا الفصل؟"
          )
        ),
        p(
          "The second question holds the facts needed for a useful answer: your stage, a preference, two options, and a deadline. If you cannot write yours yet, that is fine. Write what you are worried about.",
          "يحتوي السؤال الثاني على ما يلزم لإجابة مفيدة: مرحلتك وتفضيلك وخياران وموعد. وإذا لم تستطع صياغة سؤالك بعد فلا بأس، اكتب ما يقلقك."
        )
      ),
      section(
        "compare-options",
        t("How to compare two career options", "كيف تقارن بين خيارين مهنيين"),
        p(
          "Do not ask which option is better in general. Ask these five questions about each and write the answers side by side.",
          "لا تسأل أي الخيارين أفضل عموماً. اطرح هذه الأسئلة الخمسة عن كل منهما واكتب الإجابات جنباً إلى جنب."
        ),
        steps(
          [
            "What would I do on an ordinary Tuesday in this job?",
            "How many entry-level adverts can I find this week in cities where I can live?",
            "Which of their requirements do I already meet, and which would take months?",
            "What can I test cheaply in the next four weeks: a small project, a short course, a talk with someone who does it?",
            "If I change my mind in two years, what would I keep?",
          ],
          [
            "ماذا سأفعل في يوم عمل عادي في هذه الوظيفة؟",
            "كم إعلاناً للمبتدئين أجد هذا الأسبوع في مدن يمكنني العيش فيها؟",
            "أي متطلباتها أستوفيها الآن وأيها يحتاج إلى أشهر؟",
            "ما الذي يمكنني تجربته بتكلفة قليلة خلال أربعة أسابيع: مشروع صغير أو دورة قصيرة أو حديث مع شخص يعمل في المجال؟",
            "إذا غيرت رأيي بعد سنتين فما الذي سيبقى معي؟",
          ]
        )
      ),
      section(
        "common-decisions",
        t("Decisions students often bring", "قرارات يطرحها الطلاب كثيراً"),
        table(
          t("Common career decisions and where to start", "قرارات مهنية شائعة ومن أين تبدأ"),
          list(["The decision", "A useful first check"], ["القرار", "خطوة أولى مفيدة"]),
          list(
            [
              "Change major or finish",
              "Count what you would lose in credits and time, then check whether target jobs really require the other degree",
            ],
            [
              "تغيير التخصص أم إكماله",
              "احسب ما ستخسره من ساعات ووقت، ثم تأكد هل تشترط الوظائف المستهدفة التخصص الآخر فعلاً",
            ]
          ),
          list(
            [
              "First job outside my field",
              "Ask which skills it gives you and whether you can keep one project going in your field",
            ],
            [
              "أول وظيفة خارج تخصصي",
              "اسأل عن المهارات التي ستكسبها وهل تستطيع الاستمرار في مشروع واحد بمجالك",
            ]
          ),
          list(
            [
              "Master's degree or work",
              "Read ten adverts for the role you want and count how many ask for a master's",
            ],
            [
              "الماجستير أم العمل",
              "اقرأ عشرة إعلانات للوظيفة التي تريدها واحسب كم منها يطلب الماجستير",
            ]
          ),
          list(
            [
              "Which specialism",
              "Do one small task from each and notice which one you continued without being told",
            ],
            [
              "أي تخصص دقيق أختار",
              "نفذ مهمة صغيرة من كل منها ولاحظ أيها أكملته دون أن يطلب منك أحد",
            ]
          )
        )
      ),
      section(
        "not-in-session",
        t("What the session is not", "ما الذي لا تقدمه الجلسة"),
        p(
          "It is not a personality test, a therapy session, or a decision made for you. We cannot tell you which field will pay best in ten years, and nobody else can either. If the subject is outside what we know well, we say so.",
          "ليست اختباراً للشخصية ولا جلسة علاجية، ولا نتخذ القرار بدلاً عنك. لا يمكننا أن نخبرك أي مجال سيكون الأعلى دخلاً بعد عشر سنوات، ولا يستطيع ذلك أحد. وإذا كان الموضوع خارج ما نعرفه جيداً نقول لك ذلك."
        )
      ),
    ],
    faqs: [
      faq(
        t("I am an experienced professional. Can I book this?", "لدي خبرة عملية، هل يمكنني حجز الاستشارة؟"),
        t(
          "This consultation is designed for current students and recent graduates. Professionals usually get more from LinkedIn optimisation, CV writing, the career roadmap, or job applications.",
          "صُممت هذه الاستشارة للطلاب الحاليين والخريجين الجدد. أما أصحاب الخبرة فيستفيدون أكثر عادةً من تحسين لينكدإن أو كتابة السيرة أو خارطة الطريق أو خدمة التقديم."
        )
      ),
      faq(
        t("Does the form book and confirm my session?", "هل إرسال النموذج يؤكد الموعد؟"),
        t(
          "No. The form is a request. You can suggest a date and time, and the appointment is confirmed when we contact you.",
          "لا، النموذج طلب فقط. يمكنك اقتراح يوم ووقت، ويتأكد الموعد عند تواصلنا معك."
        )
      ),
      faq(
        t("Can a parent join?", "هل يمكن لأحد الوالدين الحضور؟"),
        t(
          "Mention it when you book. It helps if the student speaks first and the parent adds questions, because the plan has to suit the person who will follow it.",
          "اذكر ذلك عند الحجز. ومن الأفضل أن يبدأ الطالب بالحديث ثم يضيف الوالد أسئلته، لأن الخطة يجب أن تناسب من سينفذها."
        )
      ),
      faq(
        t("Consultation or career roadmap: which first?", "الاستشارة أم خارطة الطريق أولاً؟"),
        t(
          "If you have not chosen a direction, start here. If you already know the target role and need the order of skills, projects, and training, go to the roadmap.",
          "إذا لم تختر اتجاهك فابدأ بالاستشارة. وإذا كنت تعرف الوظيفة المستهدفة وتحتاج إلى ترتيب المهارات والمشاريع والتدريب فانتقل إلى خارطة الطريق."
        )
      ),
    ],
    seo: {
      title: t(
        "One-to-One Career Consultation in Saudi Arabia | Wali Gran",
        "استشارة مهنية للطلاب والخريجين في السعودية | واليجران"
      ),
      description: t(
        "Stuck between options? Students and recent graduates can talk one to one with Tutor Wali and leave with written next steps. See price and process.",
        "متردد بين أكثر من مسار؟ جلسة فردية للطلاب والخريجين الجدد مع Tutor Wali لمقارنة الخيارات والخروج بخطوات مكتوبة. تعرف على السعر والطريقة."
      ),
    },
    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "solution-career-roadmap",
    slug: "career-roadmap",
    status: "published",
    title: t("A 12 to 24 Month Career Roadmap", "خارطة طريق مهنية من 12 إلى 24 شهراً"),
    shortTitle: t("Career Roadmap", "خارطة الطريق المهنية"),
    summary: t(
      "You know the role you want. We work backwards from it and put the skills, projects, certificates, and training in the right order.",
      "تعرف الوظيفة التي تريدها. نبدأ منها ونرجع إلى الوراء لنرتب المهارات والمشاريع والشهادات والتدريب بالتسلسل الصحيح."
    ),
    description: t(
      "A roadmap is not a list of courses. Each stage ends with something you can show: a project, a certificate, a training place, or a finished CV. If a stage ends with nothing to show, we change it.",
      "خارطة الطريق ليست قائمة دورات. تنتهي كل مرحلة بشيء تستطيع عرضه: مشروع أو شهادة أو تدريب أو سيرة جاهزة. وإذا لم تنتهِ المرحلة بذلك نعيد تصميمها."
    ),
    category: "career-strategy",
    categoryLabel: strategyLabel,
    audience: list(
      [
        "You have one or two years left at university and want to use them well",
        "You graduated and your target role asks for skills you do not have yet",
        "You work in another field and are planning a move",
        "You started several courses and finished none of them",
      ],
      [
        "بقيت لك سنة أو سنتان في الجامعة وتريد استغلالهما",
        "تخرجت والوظيفة المستهدفة تطلب مهارات لا تملكها بعد",
        "تعمل في مجال آخر وتخطط للانتقال",
        "بدأت عدة دورات ولم تكمل أياً منها",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-position",
        t("Map where you are", "نحدد وضعك الحالي"),
        t(
          "Degree, skills, projects, hours you can give each week, and fixed dates such as graduation.",
          "التخصص والمهارات والمشاريع والساعات المتاحة أسبوعياً والمواعيد الثابتة مثل التخرج."
        )
      ),
      item(
        "process-target",
        t("Read the target", "نقرأ متطلبات الهدف"),
        t(
          "We take the requirements from real adverts for your role, not from a generic skills list.",
          "نستخرج المتطلبات من إعلانات حقيقية للوظيفة وليس من قائمة عامة."
        )
      ),
      item(
        "process-order",
        t("Put the gaps in order", "نرتب الفجوات"),
        t(
          "What other skills depend on comes first. What can be learned on the job is left out.",
          "نبدأ بما تعتمد عليه المهارات الأخرى، ونستبعد ما يمكن تعلمه أثناء العمل."
        )
      ),
      item(
        "process-timeline",
        t("Build the timeline", "نبني الجدول الزمني"),
        t(
          "Stages with an end result, a check point, and what to drop if you fall behind.",
          "مراحل لكل منها نتيجة ونقطة مراجعة وما تستغني عنه إذا تأخرت."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-roadmap",
        t("A roadmap for 12 to 24 months", "خارطة لمدة 12 إلى 24 شهراً"),
        t("The length depends on your gap and your free hours.", "تعتمد المدة على حجم الفجوة ووقتك المتاح.")
      ),
      item(
        "deliverable-skills-plan",
        t("Skills in priority order", "مهارات مرتبة حسب الأولوية"),
        t("With a reason for each, so you can say no to the rest.", "مع سبب كل مهارة لتعرف ما تتجاهله.")
      ),
      item(
        "deliverable-milestones",
        t("Project and portfolio milestones", "محطات المشاريع وملف الأعمال"),
        t("What to build, and what it should prove.", "ماذا تبني وما الذي يثبته.")
      ),
      item(
        "deliverable-readiness",
        t("A training and job timeline", "جدول التدريب والتوظيف"),
        t("When to write the CV, apply for training, and start applying for jobs.", "متى تكتب السيرة وتتقدم للتدريب وتبدأ التقديم على الوظائف.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 8,
    guide: [
      section(
        "how-long",
        t("12 months or 24?", "12 شهراً أم 24؟"),
        table(
          t("Choosing a roadmap length", "اختيار مدة خارطة الطريق"),
          list(["Your case", "Realistic length", "Why"], ["حالتك", "المدة الواقعية", "السبب"]),
          list(
            [
              "Final-year student, same field",
              "About 12 months",
              "Your graduation project and cooperative training can do much of the work",
            ],
            [
              "طالب سنة أخيرة في المجال نفسه",
              "نحو 12 شهراً",
              "يمكن لمشروع التخرج والتدريب التعاوني أن يغطيا جزءاً كبيراً",
            ]
          ),
          list(
            [
              "Graduate with a partial skills gap",
              "12 to 18 months",
              "You can study more hours, but you need time to build proof",
            ],
            [
              "خريج لديه نقص في بعض المهارات",
              "12 إلى 18 شهراً",
              "لديك وقت أكبر للدراسة لكنك تحتاج إلى وقت لبناء الأدلة",
            ]
          ),
          list(
            [
              "Employee changing field",
              "18 to 24 months",
              "Evenings and weekends give you fewer hours, and you are starting again on experience",
            ],
            [
              "موظف يغير مجاله",
              "18 إلى 24 شهراً",
              "أمسيات وعطل نهاية الأسبوع ساعات أقل، وتبدأ الخبرة من جديد",
            ]
          )
        ),
        p(
          "These are planning ranges, not promises about when you will be hired.",
          "هذه مدد للتخطيط وليست وعداً بموعد حصولك على وظيفة."
        )
      ),
      section(
        "work-backwards",
        t("How to work backwards from a job", "كيف تخطط بدءاً من الوظيفة"),
        steps(
          [
            "Save ten current adverts for the role in Saudi Arabia.",
            "Highlight each requirement and count how often it appears.",
            "Mark each one: have it, can prove it, or missing. \"Have it\" without proof still needs work.",
            "Start with what appears in most adverts and is missing.",
            "For each missing item, name the thing you will make to prove it.",
          ],
          [
            "احفظ عشرة إعلانات حالية للوظيفة في السعودية.",
            "حدد كل متطلب واحسب عدد مرات تكراره.",
            "صنف كل متطلب: لديك، أو يمكنك إثباته، أو ناقص. وما لديك دون إثبات ما زال يحتاج إلى عمل.",
            "ابدأ بما يتكرر في معظم الإعلانات وينقصك.",
            "اكتب لكل متطلب ناقص ما الذي ستنجزه لإثباته.",
          ]
        ),
        {
          type: "links",
          items: [
            {
              href: "/tools/skills-gap",
              label: t("Do a first pass with the free skills gap tool", "ابدأ بأداة فجوة المهارات المجانية"),
            },
          ],
        }
      ),
      section(
        "vague-to-real",
        t("A vague goal, rewritten", "هدف غامض بعد إعادة صياغته"),
        compare(
          t("Learn data analysis this year.", "أتعلم تحليل البيانات هذا العام."),
          t(
            "By the end of June, publish one report built from a public dataset: cleaned in Excel, queried in SQL, shown in Power BI, with a one-page explanation in Arabic.",
            "بنهاية يونيو أنشر تقريراً واحداً من بيانات مفتوحة: تنظيف في Excel واستعلامات SQL وعرض في Power BI مع شرح من صفحة واحدة بالعربية."
          )
        ),
        p(
          "The second version can be finished, checked, and put on a CV. Illustrative example.",
          "النسخة الثانية يمكن إكمالها ومراجعتها وإضافتها إلى السيرة. المثال توضيحي."
        )
      ),
      section(
        "falling-behind",
        t("What to do when you fall behind", "ماذا تفعل إذا تأخرت عن الخطة"),
        bullets(
          [
            "Cut scope before you move the date. A smaller finished project beats a large unfinished one.",
            "Keep the stage that gives you proof and drop the extra course.",
            "Protect training and application windows. A course can be taken any month; a programme may open once a year.",
            "If two stages slip in a row, the weekly hours were wrong. Re-plan with the real number.",
          ],
          [
            "قلّص حجم المهمة قبل تأجيل الموعد، فمشروع صغير مكتمل أفضل من كبير ناقص.",
            "احتفظ بالمرحلة التي تمنحك دليلاً واستغنِ عن الدورة الإضافية.",
            "حافظ على مواعيد التدريب والتقديم. يمكنك أخذ الدورة في أي شهر، أما البرنامج فقد يفتح مرة في السنة.",
            "إذا تأخرت مرحلتان متتاليتان فتقدير ساعاتك لم يكن دقيقاً. أعد التخطيط بالعدد الحقيقي.",
          ]
        )
      ),
    ],
    faqs: [
      faq(
        t("What if I am not sure about the target role?", "ماذا لو لم أكن متأكداً من الوظيفة المستهدفة؟"),
        t(
          "A roadmap to an uncertain target wastes time. Students and recent graduates can settle the direction in a consultation first, or start with the free career match tool.",
          "بناء خطة لهدف غير مؤكد يضيع الوقت. يمكن للطلاب والخريجين الجدد تحديد الاتجاه في استشارة أولاً، أو البدء بأداة مطابقة المسار المهني المجانية."
        )
      ),
      faq(
        t("How many hours a week do I need?", "كم ساعة أحتاج أسبوعياً؟"),
        t(
          "The plan is built on the hours you have, even if that is five. Tell us the number you managed last month, not the number you hope for.",
          "تُبنى الخطة على وقتك المتاح حتى لو كان خمس ساعات. أخبرنا بما التزمت به فعلاً في الشهر الماضي وليس بما تتمناه."
        )
      ),
      faq(
        t("Do you follow up during the year?", "هل تتابعون معي خلال السنة؟"),
        t(
          "The service is the roadmap itself. If you want check-ins later, ask before we start, so that it is clear what is included.",
          "الخدمة هي خارطة الطريق نفسها. إذا أردت جلسات متابعة لاحقاً فاسأل قبل البدء ليكون ما تشمله الخدمة واضحاً."
        )
      ),
      faq(
        t("Is it only for technology careers?", "هل هي للمجالات التقنية فقط؟"),
        t(
          "No, the method works from job adverts in any field. Tutor Wali's own background is software engineering, so tell us your field first and we will say honestly how much detail we can give.",
          "لا، فالطريقة تعتمد على إعلانات الوظائف في أي مجال. لكن خلفية Tutor Wali في هندسة البرمجيات، لذلك أخبرنا بمجالك أولاً وسنوضح بصراحة مستوى التفصيل الذي يمكننا تقديمه."
        )
      ),
    ],
    seo: {
      title: t(
        "Career Roadmap for 12 to 24 Months | Wali Gran",
        "خارطة طريق مهنية من 12 إلى 24 شهراً | واليجران"
      ),
      description: t(
        "Turn a target job into an ordered plan of skills, projects, certificates, and training. See an example timeline, how long to plan for, and the price.",
        "حوّل الوظيفة التي تريدها إلى خطة مرتبة من المهارات والمشاريع والشهادات والتدريب. شاهد مثالاً لجدول زمني والمدة المناسبة لحالتك والسعر."
      ),
    },
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  {
    id: "solution-course-selection-career-alignment",
    slug: "course-selection-career-alignment",
    status: "published",
    title: t("Choose Courses That Lead to the Job", "اختر الدورات التي تقربك من الوظيفة"),
    shortTitle: t("Course Guidance", "إرشاد اختيار الدورات"),
    summary: t(
      "For current students and recent graduates. We go through the courses you are considering and tell you which to take now, later, or not at all.",
      "للطلاب الحاليين والخريجين الجدد. نراجع الدورات التي تفكر فيها ونوضح لك ما تأخذه الآن وما تؤجله وما تتجاوزه."
    ),
    description: t(
      "A certificate helps when an employer asks for it or when it teaches something you can demonstrate. One-to-one guidance checks each course against your target job before you pay for it.",
      "الشهادة مفيدة عندما تطلبها جهة العمل أو عندما تعلمك ما تستطيع إثباته. في هذا الإرشاد الفردي نقارن كل دورة بوظيفتك المستهدفة قبل أن تدفع ثمنها."
    ),
    category: "career-strategy",
    categoryLabel: strategyLabel,
    audience: list(
      [
        "You have a long list of saved courses and no order",
        "A training centre is pressing you to register",
        "You hold several certificates and still get no interviews",
        "You must choose an elective or a track at university",
      ],
      [
        "لديك قائمة طويلة من الدورات المحفوظة دون ترتيب",
        "يضغط عليك مركز تدريب للتسجيل",
        "لديك عدة شهادات ولا تصلك مقابلات",
        "عليك اختيار مقرر اختياري أو مسار في الجامعة",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-goal",
        t("Name the job", "حدد الوظيفة"),
        t(
          "Tell us the role you are aiming for, or two if you are undecided, and list the courses you are considering.",
          "أخبرنا بالوظيفة المستهدفة، أو وظيفتين إن كنت متردداً، مع قائمة الدورات التي تفكر فيها."
        )
      ),
      item(
        "process-gaps",
        t("Check what is missing", "نحدد ما ينقصك"),
        t(
          "We compare your skills and university subjects with what adverts ask for. Some courses would repeat what you already know.",
          "نقارن مهاراتك ومقرراتك بما تطلبه الإعلانات، فبعض الدورات يكرر ما تعرفه."
        )
      ),
      item(
        "process-evaluate",
        t("Judge each course", "نقيّم كل دورة"),
        t(
          "Content, level, cost, hours, entry conditions, and whether employers mention it.",
          "المحتوى والمستوى والتكلفة والساعات وشروط الدخول وهل تذكرها جهات العمل."
        )
      ),
      item(
        "process-sequence",
        t("Set the order", "نرتب التسلسل"),
        t(
          "You leave with what to take first and what you will build with it.",
          "تخرج بما تبدأ به وما الذي ستنجزه من خلاله."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-course-list",
        t("A recommended course list", "قائمة الدورات المقترحة"),
        t("Short enough to finish.", "قصيرة بما يكفي لإكمالها.")
      ),
      item(
        "deliverable-sequence",
        t("The order to take them in", "ترتيب أخذها"),
        t("With what to learn before each.", "مع ما تحتاج إلى تعلمه قبل كل دورة.")
      ),
      item(
        "deliverable-certifications",
        t("Certificate advice", "توصيات الشهادات المهنية"),
        t("Which are worth it now, and which need experience first.", "ما يستحق الآن وما يحتاج إلى خبرة أولاً.")
      ),
      item(
        "deliverable-learning-plan",
        t("A learning plan tied to the job", "خطة تعلم مرتبطة بالوظيفة"),
        t("Including a project that proves each main skill.", "تتضمن مشروعاً يثبت كل مهارة أساسية.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: [],
    featured: false,
    displayOrder: 9,
    guide: [
      section(
        "before-you-pay",
        t("Six checks before you pay for a course", "ستة أمور تتحقق منها قبل دفع رسوم الدورة"),
        steps(
          [
            "Search the certificate's name in job adverts. If it never appears, the skill must justify the cost on its own.",
            "Read the syllabus, not the title. \"Advanced\" often covers the basics.",
            "Check who issues the certificate: the training centre, or the body that owns it.",
            "Ask whether the exam fee is included and what happens if you fail.",
            "Look for practical work. If you will produce nothing, you will have nothing to show.",
            "Check the free official learning material first. It may be enough.",
          ],
          [
            "ابحث عن اسم الشهادة في إعلانات الوظائف. إذا لم تظهر فيجب أن تبرر المهارة نفسها التكلفة.",
            "اقرأ المحتوى وليس العنوان، فكلمة «متقدم» قد تعني الأساسيات.",
            "تحقق ممن يصدر الشهادة: مركز التدريب أم الجهة المالكة لها.",
            "اسأل هل تشمل الرسوم الاختبار وماذا يحدث إذا لم تجتزه.",
            "ابحث عن التطبيق العملي. إذا لم تنتج شيئاً فلن يكون لديك ما تعرضه.",
            "اطلع على المواد الرسمية المجانية أولاً، فقد تكفيك.",
          ]
        )
      ),
      section(
        "experience-first",
        t("Some certificates need experience first", "بعض الشهادات يحتاج إلى خبرة أولاً"),
        p(
          "Project management is a clear example. The same institute offers two certificates, and only one of them is open to a new graduate.",
          "إدارة المشاريع مثال واضح. تقدم الجهة نفسها شهادتين، وواحدة منهما فقط متاحة للخريج الجديد."
        ),
        table(
          t("PMP and CAPM for graduates, December 2026", "مقارنة PMP وCAPM للخريجين، ديسمبر 2026"),
          list(["Certificate", "Experience needed", "For a new graduate"], ["الشهادة", "الخبرة المطلوبة", "للخريج الجديد"]),
          list(
            [
              "PMP",
              "For most bachelor's graduates, at least 36 months leading projects. School projects do not count",
              "Later",
            ],
            [
              "PMP",
              "لمعظم حملة البكالوريوس 36 شهراً على الأقل في قيادة المشاريع، ولا تُحتسب المشاريع الدراسية",
              "لاحقاً",
            ]
          ),
          list(
            [
              "CAPM",
              "None. A secondary diploma and 23 hours of project management education",
              "Possible now, if adverts in your field mention it",
            ],
            [
              "CAPM",
              "لا تشترط خبرة، بل شهادة ثانوية و23 ساعة تعليم في إدارة المشاريع",
              "ممكنة الآن إذا ذكرتها إعلانات مجالك",
            ]
          )
        ),
        p(
          "Requirements change, so check the institute's own page before you register for a preparation course.",
          "قد تتغير الشروط، فراجع موقع الجهة نفسها قبل التسجيل في دورة تحضيرية."
        )
      ),
      section(
        "course-project-both",
        t("Course, certificate, or project?", "دورة أم شهادة أم مشروع؟"),
        table(
          t("What to choose for each need", "ماذا تختار حسب حاجتك"),
          list(["You need", "Choose"], ["تحتاج إلى", "اختر"]),
          list(
            ["To learn something new from zero", "A structured course, then a small project straight after"],
            ["تعلم شيء جديد من الصفر", "دورة منظمة ثم مشروع صغير بعدها مباشرة"]
          ),
          list(
            ["To pass a filter in job adverts", "The certificate those adverts name"],
            ["تجاوز شرط في إعلانات الوظائف", "الشهادة التي تذكرها تلك الإعلانات"]
          ),
          list(
            ["To prove a skill you already have", "A project or work sample, not another course"],
            ["إثبات مهارة لديك", "مشروع أو نموذج عمل وليس دورة أخرى"]
          ),
          list(
            ["To find out whether you like a field", "A free introduction of a few hours"],
            ["معرفة هل يعجبك المجال", "مقدمة مجانية من بضع ساعات"]
          )
        )
      ),
      section(
        "too-many",
        t("When the problem is too many certificates", "عندما تكون المشكلة كثرة الشهادات"),
        compare(
          t(
            "Certificates: Python, digital marketing, first aid, AutoCAD, leadership, Excel, photography.",
            "الشهادات: Python، التسويق الرقمي، الإسعافات الأولية، AutoCAD، القيادة، Excel، التصوير."
          ),
          t(
            "For a data role: Python and Excel, each next to the project where it was used. The rest stays off this CV.",
            "لوظيفة في البيانات: Python وExcel، وبجانب كل منهما المشروع الذي استُخدمت فيه. ولا تُذكر البقية في هذه السيرة."
          )
        ),
        p(
          "A long mixed list makes it hard to see what you want to do. Choosing a direction often helps more than an eighth certificate.",
          "القائمة الطويلة المتفرقة تصعّب فهم ما تريده. وغالباً ما يفيدك تحديد الاتجاه أكثر من الشهادة الثامنة."
        )
      ),
    ],
    faqs: [
      faq(
        t("Do you sell courses or earn commission on them?", "هل تبيعون الدورات أو تحصلون على عمولة منها؟"),
        t(
          "This service is guidance on what to choose. You register and pay the provider directly, and the final choice is yours.",
          "هذه الخدمة إرشاد لما تختاره. تسجل أنت وتدفع للجهة المقدمة مباشرة، والقرار النهائي لك."
        )
      ),
      faq(
        t("Will a certificate get me a job?", "هل ستوظفني الشهادة؟"),
        t(
          "Not by itself. It can help you pass a requirement and gives you a reason to talk about a skill. Employers still ask what you did with it.",
          "ليس وحدها. قد تساعدك على استيفاء شرط وتفتح باب الحديث عن المهارة، لكن جهة العمل ستسألك ماذا أنجزت بها."
        )
      ),
      faq(
        t("Can you help me choose university electives?", "هل تساعدونني في اختيار المقررات الاختيارية؟"),
        t(
          "Yes, from the career side. Send the list of electives and your study plan. Rules about prerequisites and credit hours come from your academic adviser.",
          "نعم من الجانب المهني. أرسل قائمة المقررات وخطتك الدراسية. أما شروط المتطلبات السابقة والساعات فمرجعها مرشدك الأكاديمي."
        )
      ),
      faq(
        t("How is this different from the career roadmap?", "ما الفرق بينها وبين خارطة الطريق؟"),
        t(
          "This answers one question: what should I learn, and in what order? The roadmap covers learning too, and adds projects, training, and job applications across 12 to 24 months.",
          "تجيب هذه الخدمة عن سؤال واحد: ماذا أتعلم وبأي ترتيب؟ أما خارطة الطريق فتشمل التعلم وتضيف المشاريع والتدريب والتقديم على مدى 12 إلى 24 شهراً."
        )
      ),
    ],
    sources: [
      {
        label: t("PMI: PMP certification", "معهد إدارة المشاريع: شهادة PMP"),
        url: "https://www.pmi.org/certifications/project-management-pmp",
      },
      {
        label: t("PMI: CAPM certification", "معهد إدارة المشاريع: شهادة CAPM"),
        url: "https://www.pmi.org/certifications/certified-associate-capm/",
      },
    ],
    seo: {
      title: t(
        "Which Courses Should I Take? Course Guidance | Wali Gran",
        "اختيار الدورات والشهادات المناسبة لتخصصك | واليجران"
      ),
      description: t(
        "One-to-one help for students and recent graduates choosing courses and certificates. Check a course before you pay, see an example plan and the price.",
        "إرشاد فردي للطلاب والخريجين الجدد لاختيار الدورات والشهادات. تعلم كيف تفحص الدورة قبل الدفع وشاهد مثالاً لخطة تعلم واطلع على السعر."
      ),
    },
    publishedAt: "2026-08-08T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-08T00:00:00.000Z",
  },
  {
    id: "solution-interview-preparation",
    slug: "interview-preparation",
    status: "published",
    title: t("Mock Interviews for Recent Graduates", "مقابلات تجريبية للخريجين الجدد"),
    shortTitle: t("Mock Interviews", "المقابلات التجريبية"),
    summary: t(
      "Practise one to one before the real interview, with HR and role-related questions, and hear exactly what to improve.",
      "تدرب في جلسة فردية قبل المقابلة الحقيقية على أسئلة الموارد البشرية وأسئلة الوظيفة، واعرف بالضبط ما الذي تحسّنه."
    ),
    description: t(
      "Your first interviews are hard because you have little work history to talk about. We practise turning a graduation project, training, or volunteering into answers an interviewer can follow.",
      "المقابلات الأولى صعبة لأن خبرتك العملية قليلة. نتدرب على تحويل مشروع التخرج أو التدريب أو التطوع إلى إجابات يسهل على المحاور متابعتها."
    ),
    category: "interview-preparation",
    categoryLabel: t("Interview Preparation", "الاستعداد للمقابلات"),
    audience: list(
      [
        "You graduated recently and have a first interview coming",
        "You apply for graduate or entry-level programmes",
        "You know the answer but lose the thread when you speak",
        "You have had interviews and do not know why they ended there",
      ],
      [
        "تخرجت حديثاً ولديك مقابلة أولى قريبة",
        "تتقدم إلى برامج الخريجين أو الوظائف المبتدئة",
        "تعرف الإجابة لكنك تفقد تسلسل أفكارك عند الحديث",
        "أجريت مقابلات ولا تعرف لماذا توقفت عندها",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-role-review",
        t("Send the role", "أرسل الوظيفة"),
        t(
          "The advert, the CV you used, and the interview date if you have one.",
          "الإعلان والسيرة التي قدمت بها وموعد المقابلة إن وُجد."
        )
      ),
      item(
        "process-questions",
        t("We prepare questions", "نجهز الأسئلة"),
        t(
          "General HR questions, questions from the advert, and questions your CV invites.",
          "أسئلة عامة من الموارد البشرية وأسئلة من الإعلان وأسئلة تثيرها سيرتك."
        )
      ),
      item(
        "process-practice",
        t("The mock interview", "المقابلة التجريبية"),
        t(
          "You answer as if it were real, in Arabic or English. We do not stop you for every mistake.",
          "تجيب كأنها مقابلة حقيقية بالعربية أو الإنجليزية، ولا نقاطعك عند كل خطأ."
        )
      ),
      item(
        "process-feedback",
        t("Feedback and second try", "ملاحظات ومحاولة ثانية"),
        t(
          "We go back to the weakest answers and rebuild them with you.",
          "نعود إلى أضعف الإجابات ونعيد بناءها معك."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-preparation-session",
        t("A one-to-one mock interview", "مقابلة تجريبية فردية"),
        t("Built around the role you are applying for.", "مبنية على الوظيفة التي تتقدم لها.")
      ),
      item(
        "deliverable-question-set",
        t("A question set for your role", "مجموعة أسئلة لوظيفتك"),
        t("To keep practising on your own.", "لتواصل التدريب بنفسك.")
      ),
      item(
        "deliverable-feedback",
        t("Feedback notes", "ملاحظات مكتوبة"),
        t("What worked, what to change, and which example to prepare.", "ما نجح وما تغيّره وأي مثال تجهزه.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: allIndustries,
    resourceIds: ["resource-interview-guide"],
    featured: true,
    displayOrder: 10,
    guide: [
      section(
        "star",
        t("How to structure an answer with STAR", "كيف تنظم إجابتك بطريقة STAR"),
        p(
          "STAR means Situation, Task, Action, Result. It suits questions that begin \"Tell me about a time when\". MIT's career office suggests spending most of the answer, roughly 60 percent, on your actions. Graduates often do the opposite and spend it describing the project.",
          "تعني STAR الموقف ثم المهمة ثم الإجراء ثم النتيجة، وتناسب أسئلة مثل «حدثني عن موقف...». يقترح مكتب الإرشاد المهني في MIT تخصيص معظم الإجابة، نحو 60 بالمئة، لما فعلته أنت. وكثير من الخريجين يفعل العكس فيقضي الوقت في وصف المشروع."
        ),
        compare(
          t(
            "Our project was a delivery app. There were four of us and we had problems, but we worked as a team and got a good grade.",
            "كان مشروعنا تطبيق توصيل وكنا أربعة. واجهتنا مشكلات لكننا عملنا كفريق وحصلنا على درجة جيدة."
          ),
          t(
            "Two weeks before the demo, our map screen kept crashing and it was my part. I removed features until I found the cause, a list we loaded twice. I fixed it, wrote three tests, and showed the team how to check it. The demo ran without a crash.",
            "قبل العرض بأسبوعين كانت شاشة الخريطة تتوقف باستمرار وكانت مسؤوليتي. عطلت المزايا واحدة تلو الأخرى حتى وجدت السبب، وهو تحميل القائمة مرتين. أصلحته وكتبت ثلاثة اختبارات وشرحت للفريق طريقة التحقق. وتم العرض دون توقف."
          )
        )
      ),
      section(
        "common-questions",
        t("Questions to prepare first", "أسئلة استعد لها أولاً"),
        table(
          t("Common interview questions for graduates", "أسئلة شائعة في مقابلات الخريجين"),
          list(["Question", "What they want to know", "Prepare"], ["السؤال", "ماذا يريد المحاور أن يعرف", "جهّز"]),
          list(
            [
              "Tell me about yourself",
              "Can you summarise, and why this role?",
              "One minute: degree, best project, why you applied",
            ],
            ["عرّف بنفسك", "هل تستطيع التلخيص ولماذا هذه الوظيفة؟", "دقيقة واحدة: التخصص وأفضل مشروع وسبب التقديم"]
          ),
          list(
            [
              "Why us?",
              "Did you read about the company?",
              "One fact about their work that connects to yours",
            ],
            ["لماذا اخترت شركتنا؟", "هل قرأت عن الشركة؟", "معلومة واحدة عن عملهم ترتبط بخبرتك"]
          ),
          list(
            [
              "You have no experience. Why should we choose you?",
              "How you learn",
              "Something you learned quickly, and what you made with it",
            ],
            ["ليست لديك خبرة، لماذا نختارك؟", "كيف تتعلم", "شيء تعلمته بسرعة وما أنجزته به"]
          ),
          list(
            [
              "What salary do you expect?",
              "Whether expectations match",
              "A researched range and what it depends on",
            ],
            ["كم الراتب المتوقع؟", "هل التوقعات متوافقة", "نطاق مبني على بحث وما الذي يعتمد عليه"]
          ),
          list(
            [
              "Do you have questions for us?",
              "Real interest",
              "Two questions about the work, for example what the first three months look like",
            ],
            ["هل لديك أسئلة؟", "مدى اهتمامك", "سؤالان عن العمل مثل: كيف تبدو الأشهر الثلاثة الأولى؟"]
          )
        )
      ),
      section(
        "language",
        t("Arabic or English in the interview?", "المقابلة بالعربية أم الإنجليزية؟"),
        p(
          "Prepare your introduction and your two best stories in both. Interviewers may switch language to see how you manage. If you need a moment, say so. A short pause sounds better than a memorised paragraph that does not answer the question.",
          "جهز تعريفك بنفسك وأفضل قصتين لديك باللغتين، فقد يغير المحاور اللغة ليرى كيف تتصرف. وإذا احتجت إلى لحظة للتفكير فاطلبها، فصمت قصير أفضل من فقرة محفوظة لا تجيب عن السؤال."
        )
      ),
      section(
        "day-before",
        t("The day before", "قبل المقابلة بيوم"),
        bullets(
          [
            "Reread the exact CV and advert. Interviewers ask about what you wrote.",
            "Test the link, camera, and sound, or check the route and parking.",
            "Write three stories on one page, in key words only.",
            "Choose clothes one level smarter than the daily dress at that workplace.",
            "Keep the interviewer's name and phone number somewhere you can reach.",
          ],
          [
            "أعد قراءة السيرة والإعلان نفسيهما، فالمحاور يسأل عما كتبته.",
            "جرّب الرابط والكاميرا والصوت، أو تأكد من الطريق والمواقف.",
            "اكتب ثلاث قصص في صفحة واحدة بكلمات مفتاحية فقط.",
            "اختر ملابس أكثر رسمية بدرجة من اللباس اليومي في تلك الجهة.",
            "احتفظ باسم المحاور ورقم جواله في مكان تصل إليه بسهولة.",
          ]
        )
      ),
    ],
    faqs: [
      faq(
        t("I have five years of experience. Can I book a mock interview?", "لدي خبرة خمس سنوات، هل يمكنني حجز مقابلة تجريبية؟"),
        t(
          "Mock interviews are only for recent graduates. With experience, the interview coach tool and our interview guide are free, and we can help with your CV, LinkedIn, and applications.",
          "المقابلات التجريبية للخريجين الجدد فقط. إذا كانت لديك خبرة فيمكنك استخدام أداة التدريب على المقابلات ودليل المقابلات مجاناً، ويمكننا مساعدتك في السيرة ولينكدإن والتقديم."
        )
      ),
      faq(
        t("Can you get the real questions from the company?", "هل يمكنكم معرفة أسئلة الشركة الحقيقية؟"),
        t(
          "No, and be careful with anyone who says they can. We prepare likely questions from the advert and your CV.",
          "لا، واحذر ممن يدّعي ذلك. نحن نجهز الأسئلة المتوقعة من الإعلان ومن سيرتك."
        )
      ),
      faq(
        t("Do you cover technical questions?", "هل تشمل الجلسة الأسئلة التقنية؟"),
        t(
          "We cover role-related questions. Send the advert when you book. Tutor Wali is a software engineer, so technical depth is greatest there. For other fields we agree what is useful first.",
          "نعم، نغطي الأسئلة المرتبطة بالوظيفة. أرسل الإعلان عند الحجز. Tutor Wali مهندس برمجيات، لذلك يكون العمق التقني أكبر في هذا المجال، ونتفق أولاً على ما يفيدك في المجالات الأخرى."
        )
      ),
      faq(
        t("My interview is in two days. Is it too late?", "مقابلتي بعد يومين، هل فات الأوان؟"),
        t(
          "Ask on WhatsApp whether a time is available. Meanwhile prepare your one-minute introduction and three stories. They help with most questions.",
          "اسأل عبر واتساب عن توفر موعد. وفي هذه الأثناء جهز تعريفك في دقيقة وثلاث قصص، فهي تساعدك في معظم الأسئلة."
        )
      ),
    ],
    sources: [
      {
        label: t(
          "MIT Career Advising: the STAR method for behavioural interviews",
          "الإرشاد المهني في جامعة MIT: طريقة STAR للمقابلات السلوكية"
        ),
        url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
      },
    ],
    seo: {
      title: t(
        "Mock Interviews for Graduates in Saudi Arabia | Wali Gran",
        "مقابلة تجريبية للخريجين الجدد في السعودية | واليجران"
      ),
      description: t(
        "Recent graduate with an interview coming? Practise one to one, get written feedback, and see common questions with a sample answer and the price.",
        "خريج جديد ولديك مقابلة قريبة؟ تدرب في جلسة فردية واحصل على ملاحظات مكتوبة، واطلع على الأسئلة الشائعة مع مثال لإجابة قوية والسعر."
      ),
    },
    publishedAt: "2026-08-01T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-01T00:00:00.000Z",
  },
  {
    id: "solution-final-year-project-guidance",
    slug: "final-year-project-guidance",
    status: "published",
    title: t("Graduation Project Guidance", "إرشاد مشروع التخرج"),
    shortTitle: t("Graduation Project Guidance", "إرشاد مشروع التخرج"),
    summary: t(
      "Choose an idea you can finish, agree its limits, and plan a project you will be proud to explain to an employer. The work stays yours.",
      "اختر فكرة يمكنك إنجازها، وحدد نطاقها، وخطط لمشروع تفخر بشرحه لجهة العمل. ويبقى العمل عملك أنت."
    ),
    description: t(
      "Two levels: direction and planning at the start, or mentoring through reviews, documentation feedback, testing guidance, and presentation practice. We guide and question. You and your team build, write, and submit.",
      "مستويان: توجيه وتخطيط في البداية، أو متابعة تشمل مراجعات التنفيذ وملاحظات التوثيق وإرشادات الاختبار والاستعداد للعرض. نحن نرشد ونسأل، وأنت وفريقك تنفذون وتكتبون وتسلمون."
    ),
    category: "academic-support",
    categoryLabel: t("Academic and Career Support", "الدعم الأكاديمي والمهني"),
    audience: list(
      [
        "Your team has three ideas and cannot choose",
        "Your supervisor says the idea is too big or too common",
        "You want a project that helps you get a job, not only a grade",
        "You have started and the plan is slipping",
      ],
      [
        "لدى فريقك ثلاث أفكار ولا تستطيعون الاختيار",
        "يرى المشرف أن الفكرة كبيرة جداً أو مكررة",
        "تريد مشروعاً يفيدك في الوظيفة وليس في الدرجة فقط",
        "بدأتم والخطة تتأخر",
      ]
    ),
    ...unused,
    process: [
      item(
        "process-understand",
        t("Share the rules and your ideas", "أرسل الشروط والأفكار"),
        t(
          "Department guidelines, deadlines, team skills, and every idea you have, including weak ones.",
          "دليل القسم والمواعيد ومهارات الفريق وكل أفكاركم حتى الضعيفة منها."
        )
      ),
      item(
        "process-evaluate",
        t("Test the ideas", "نختبر الأفكار"),
        t(
          "We ask who would use it, where the data comes from, and what could stop you.",
          "نسأل من سيستخدم المشروع ومن أين تأتي البيانات وما الذي قد يوقفكم."
        )
      ),
      item(
        "process-scope",
        t("Draw the boundary", "نحدد النطاق"),
        t(
          "Together we write what is in, what is out, and how you will know it works.",
          "نكتب معاً ما يدخل في المشروع وما يخرج منه وكيف تتأكدون أنه يعمل."
        )
      ),
      item(
        "process-plan",
        t("Plan the stages", "نخطط المراحل"),
        t(
          "Milestones by semester week, with the risky part first. Your supervisor approves the final plan.",
          "محطات حسب أسابيع الفصل تبدأ بالجزء الأصعب، ويعتمد المشرف الخطة النهائية."
        )
      ),
      item(
        "process-mentor",
        t("Reviews, if you choose mentoring", "المراجعات عند اختيار المتابعة"),
        t(
          "You show progress, we give feedback, and you make the changes.",
          "تعرضون ما أنجزتموه فنقدم الملاحظات وتنفذون التعديلات."
        )
      ),
    ],
    deliverables: [
      item(
        "deliverable-direction",
        t("A recommended direction", "توصية باتجاه المشروع"),
        t("With the reasons and the main risk.", "مع الأسباب وأهم المخاطر.")
      ),
      item(
        "deliverable-scope",
        t("A scope outline", "مخطط نطاق المشروع"),
        t("In, out, and success measures, ready to discuss with your supervisor.", "ما يشمله وما لا يشمله ومعايير النجاح، جاهز للنقاش مع المشرف.")
      ),
      item(
        "deliverable-roadmap",
        t("A skills and technology plan", "خطة المهارات والتقنيات"),
        t("What each member needs to learn, and when.", "ما يحتاج كل عضو إلى تعلمه ومتى.")
      ),
      item(
        "deliverable-positioning",
        t("A career use plan", "خطة الاستفادة المهنية"),
        t("How to show the project on a CV, LinkedIn, and in interviews.", "كيف تعرض المشروع في السيرة ولينكدإن والمقابلات.")
      ),
    ],
    careerPathIds: techPaths,
    industryIds: ["industry-technology"],
    resourceIds: [],
    featured: false,
    displayOrder: 11,
    guide: [
      section(
        "choose-idea",
        t("How to choose a graduation project idea", "كيف تختار فكرة مشروع التخرج"),
        p(
          "Score each idea from 0 to 2 on these questions. An idea with a zero on data or users needs to change before you go further.",
          "قيّم كل فكرة من 0 إلى 2 في هذه الأسئلة. وأي فكرة تحصل على صفر في البيانات أو المستخدمين يجب تعديلها قبل المتابعة."
        ),
        table(
          t("Idea scoring questions", "أسئلة تقييم الفكرة"),
          list(["Question", "0 points", "2 points"], ["السؤال", "صفر", "نقطتان"]),
          list(
            ["Who has this problem?", "\"Everyone\"", "Someone you can interview this week"],
            ["من يعاني من هذه المشكلة؟", "«الجميع»", "شخص يمكنك مقابلته هذا الأسبوع"]
          ),
          list(
            ["Where does the data come from?", "A company you hope will help", "Public data, or data you can create"],
            ["من أين تأتي البيانات؟", "شركة تأمل أن تساعدك", "بيانات مفتوحة أو بيانات تستطيع إنشاءها"]
          ),
          list(
            ["Can you show it in five minutes?", "Only with a long explanation", "Yes, with one clear scenario"],
            ["هل يمكن عرضه في خمس دقائق؟", "فقط مع شرح طويل", "نعم بسيناريو واحد واضح"]
          ),
          list(
            ["Does the team have the skills?", "Nobody has tried the main technology", "At least one person has built something small with it"],
            ["هل يملك الفريق المهارات؟", "لم يجرب أحد التقنية الرئيسية", "بنى أحدكم بها شيئاً صغيراً على الأقل"]
          ),
          list(
            ["Does it match a job you want?", "No link", "The same tools appear in adverts"],
            ["هل يرتبط بوظيفة تريدها؟", "لا علاقة", "تظهر الأدوات نفسها في الإعلانات"]
          )
        )
      ),
      section(
        "scope-example",
        t("Making an idea small enough", "كيف تجعل الفكرة قابلة للإنجاز"),
        compare(
          t("A smart platform for all healthcare services in the Kingdom.", "منصة ذكية لجميع الخدمات الصحية في المملكة."),
          t(
            "A booking app for one dental clinic that sends reminders and shows the receptionist which patients confirmed. Tested with sample data and five users.",
            "تطبيق حجز لعيادة أسنان واحدة يرسل التذكيرات ويوضح لموظف الاستقبال من أكد حضوره. يُختبر ببيانات تجريبية وخمسة مستخدمين."
          )
        ),
        p(
          "The smaller idea gives you more to discuss: real users, a test, and a result. You can list the big version under future work. Illustrative example.",
          "تعطيك الفكرة الأصغر ما تناقشه أكثر: مستخدمون حقيقيون واختبار ونتيجة. ويمكنك ذكر النسخة الكبيرة ضمن الأعمال المستقبلية. المثال توضيحي."
        )
      ),
      section(
        "honest-help",
        t("What help is allowed?", "ما المساعدة المسموح بها؟"),
        p(
          "Your project is assessed work, so the rules of your university come first. We do not write code or chapters for you to submit, and we do not sell ready projects.",
          "مشروعك عمل يخضع للتقييم، لذلك فأنظمة جامعتك أولاً. لا نكتب لك كوداً أو فصولاً لتسلمها، ولا نبيع مشاريع جاهزة."
        ),
        table(
          t("What we do and do not do", "ما نفعله وما لا نفعله"),
          list(["We do", "We do not"], ["نفعل", "لا نفعل"]),
          list(["Question the idea and the plan", "Choose for you and hide the risk"], ["نناقش الفكرة والخطة", "نختار عنك ونخفي المخاطر"]),
          list(["Explain a concept and review your attempt", "Write the solution you submit"], ["نشرح المفهوم ونراجع محاولتك", "نكتب الحل الذي تسلمه"]),
          list(["Comment on your documentation", "Write your chapters"], ["نعلق على التوثيق الذي كتبته", "نكتب فصولك"]),
          list(["Rehearse the presentation with you", "Promise a grade"], ["نتدرب معك على العرض", "نضمن درجة"])
        ),
        p(
          "If your department asks you to declare outside help, declare it. Ask your supervisor when you are unsure.",
          "إذا طلب قسمك الإفصاح عن المساعدة الخارجية فأفصح عنها، واسأل مشرفك عند الشك."
        )
      ),
      section(
        "project-to-job",
        t("From project to job interview", "من المشروع إلى مقابلة العمل"),
        steps(
          [
            "Keep a weekly log of decisions. You will forget why you chose that database.",
            "Save screenshots and a two-minute demo video before the server is switched off.",
            "Write down your own part, separate from the team's.",
            "Turn one problem you solved into an interview story.",
            "Publish the code only if your university and team agree.",
          ],
          [
            "احتفظ بسجل أسبوعي للقرارات، فستنسى لماذا اخترت قاعدة البيانات.",
            "احفظ صوراً وفيديو عرض من دقيقتين قبل إيقاف الخادم.",
            "اكتب دورك الشخصي بشكل منفصل عن دور الفريق.",
            "حوّل مشكلة واحدة حللتها إلى قصة للمقابلة.",
            "انشر الكود فقط إذا وافقت جامعتك وفريقك.",
          ]
        )
      ),
    ],
    faqs: [
      faq(
        t("Why is mentoring a price range?", "لماذا سعر المتابعة نطاق وليس رقماً ثابتاً؟"),
        t(
          "Projects differ in scope, technology, and how much review they need. You send the details, and we agree the exact price before the mentoring starts.",
          "تختلف المشاريع في نطاقها وتقنياتها وحجم المراجعة المطلوبة. ترسل التفاصيل ونتفق على السعر المحدد قبل بدء المتابعة."
        )
      ),
      faq(
        t("Can the whole team attend?", "هل يمكن للفريق كله الحضور؟"),
        t(
          "Tell us the size of the team when you ask, so that it is part of the agreed scope. It is better when everyone hears the same decisions.",
          "أخبرنا بعدد أعضاء الفريق عند الاستفسار ليدخل ضمن النطاق المتفق عليه. والأفضل أن يسمع الجميع القرارات نفسها."
        )
      ),
      faq(
        t("Which majors do you support?", "ما التخصصات التي تدعمونها؟"),
        t(
          "Computing and software projects are the closest match to Tutor Wali's background. For another major, send the title and guidelines first and we will tell you whether we can help.",
          "مشاريع الحاسب والبرمجيات هي الأقرب إلى خلفية Tutor Wali. وإذا كان تخصصك مختلفاً فأرسل العنوان ودليل القسم أولاً لنخبرك هل نستطيع المساعدة."
        )
      ),
      faq(
        t("When should we start?", "متى نبدأ؟"),
        t(
          "Before you submit the proposal, if possible. Changing an idea at that point is cheap. After the first semester we can still help you cut the scope to what is achievable.",
          "قبل تسليم المقترح إن أمكن، فتغيير الفكرة حينها سهل. وبعد الفصل الأول يمكننا مساعدتكم في تقليص النطاق إلى ما يمكن إنجازه."
        )
      ),
    ],
    seo: {
      title: t(
        "Graduation Project Guidance for Students | Wali Gran",
        "إرشاد مشروع التخرج: اختيار الفكرة والخطة | واليجران"
      ),
      description: t(
        "Choose and scope a graduation project you can finish and show to employers. See an idea scoring table, a scope example, what help is allowed, and prices.",
        "اختر فكرة مشروع تخرج يمكنك إنجازها وعرضها على جهات العمل. جدول لتقييم الأفكار ومثال لتحديد النطاق وحدود المساعدة المسموح بها والأسعار."
      ),
    },
    publishedAt: "2026-08-07T00:00:00.000Z",
    updatedAt: "2026-12-15T00:00:00.000Z",
    reviewedAt: "2026-08-07T00:00:00.000Z",
  },
];

const links = {
  apply: {
    href: "/solutions/job-application-support",
    title: t("We apply for jobs for you", "نقدّم على الوظائف نيابةً عنك"),
  },
  linkedin: {
    href: "/solutions/linkedin-profile-optimization",
    title: t("LinkedIn optimisation", "تحسين لينكدإن"),
  },
  cv: { href: "/solutions/cv-writing", title: t("CV writing", "كتابة السيرة الذاتية") },
  letter: {
    href: "/solutions/cover-letter-writing",
    title: t("Cover letter writing", "كتابة خطاب التغطية"),
  },
  github: {
    href: "/solutions/portfolio-github-review",
    title: t("GitHub and portfolio review", "مراجعة GitHub وملف الأعمال"),
  },
  search: {
    href: "/solutions/job-internship-search",
    title: t("Job and internship search plan", "خطة البحث عن وظيفة أو تدريب"),
  },
  consult: {
    href: "/solutions/career-consultation",
    title: t("Career consultation", "الاستشارة المهنية"),
  },
  roadmap: { href: "/solutions/career-roadmap", title: t("Career roadmap", "خارطة الطريق المهنية") },
  courses: {
    href: "/solutions/course-selection-career-alignment",
    title: t("Course guidance", "إرشاد اختيار الدورات"),
  },
  interview: {
    href: "/solutions/interview-preparation",
    title: t("Mock interviews for recent graduates", "مقابلات تجريبية للخريجين الجدد"),
  },
  project: {
    href: "/solutions/final-year-project-guidance",
    title: t("Graduation project guidance", "إرشاد مشروع التخرج"),
  },
  cvGuide: {
    href: "/resources/professional-cv-guide",
    title: t("Guide: writing a professional CV", "دليل: كتابة سيرة ذاتية احترافية"),
  },
  interviewGuide: {
    href: "/resources/job-interview-preparation-guide",
    title: t("Guide: preparing for an interview", "دليل: الاستعداد للمقابلة"),
  },
  linkedinGuide: {
    href: "/resources/linkedin-profile-guide",
    title: t("Guide: your LinkedIn profile", "دليل: ملفك في لينكدإن"),
  },
  cvTool: { href: "/tools/cv-analyzer", title: t("Free CV analyzer", "أداة تحليل السيرة المجانية") },
  atsTool: { href: "/tools/ats-scanner", title: t("Free ATS scanner", "أداة فحص ATS المجانية") },
  letterTool: {
    href: "/tools/cover-letter",
    title: t("Free cover letter tool", "أداة خطاب التغطية المجانية"),
  },
  coachTool: {
    href: "/tools/interview-coach",
    title: t("Free interview coach", "أداة التدريب على المقابلات المجانية"),
  },
  matchTool: {
    href: "/tools/career-match",
    title: t("Free career match", "أداة مطابقة المسار المهني المجانية"),
  },
  gapTool: { href: "/tools/skills-gap", title: t("Free skills gap tool", "أداة فجوة المهارات المجانية") },
} as const;

const rel = (link: keyof typeof links, en: string, ar: string) => ({
  ...links[link],
  description: t(en, ar),
});
const not = (link: keyof typeof links, en: string, ar: string) => ({
  href: links[link].href,
  label: links[link].title,
  text: t(en, ar),
});

export const solutionBriefs: Readonly<Record<string, SolutionBrief>> = {
  "job-application-support": {
    pricingKeys: ["applications5", "applications10", "applications20"],
    tone: "navy",
    stepOwners: ["both", "us", "you", "us", "us"],
    sendUs: list(
      [
        "Your current CV, in an editable file if you have one",
        "Target job titles, cities, and the salary range you would accept",
        "Your notice period or earliest start date",
        "Employers to avoid, including your own",
        "Documents that adverts often ask for, only when a job needs them",
      ],
      [
        "سيرتك الحالية، ويفضل أن تكون بملف قابل للتعديل",
        "المسميات والمدن المستهدفة ونطاق الراتب المقبول",
        "مدة الإشعار أو أقرب تاريخ للمباشرة",
        "الجهات التي تريد استبعادها ومنها جهة عملك",
        "المستندات التي تطلبها الإعلانات، فقط عندما تحتاج إليها وظيفة محددة",
      ]
    ),
    notFor: [
      not("cv", "You do not have a usable CV yet", "ليست لديك سيرة ذاتية جاهزة بعد"),
      not("search", "You want to apply yourself but need a plan", "تريد التقديم بنفسك وتحتاج إلى خطة"),
      not("consult", "You are a student or graduate and have not chosen a field", "طالب أو خريج ولم تحدد مجالك بعد"),
    ],
    related: [
      rel("cv", "A solid base CV, before we tailor it to each job.", "سيرة أساسية قوية قبل تخصيصها لكل وظيفة."),
      rel("linkedin", "Recruiters may look you up after you apply. Make the two match.", "قد يبحث عنك مسؤول التوظيف بعد التقديم، فاجعل ملفك متوافقاً مع سيرتك."),
      rel("interviewGuide", "What to prepare once someone replies.", "ما تجهزه عندما يصلك رد."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I would like you to apply for jobs on my behalf. My target role is: ",
      "السلام عليكم Tutor Wali، أرغب في خدمة التقديم على الوظائف نيابةً عني. الوظيفة المستهدفة: "
    ),
    cta: {
      title: t("Tell us the job you want", "أخبرنا بالوظيفة التي تريدها"),
      description: t(
        "Send your target role and city. We reply with whether the service suits you and what we need to begin.",
        "أرسل المسمى والمدينة، وسنخبرك هل تناسبك الخدمة وما الذي نحتاج إليه للبدء."
      ),
    },
  },
  "linkedin-profile-optimization": {
    pricingKeys: ["linkedinCreation", "linkedinReview"],
    tone: "amber",
    stepOwners: ["both", "both", "us", "you"],
    sendUs: list(
      [
        "Your profile link, or tell us you have no account",
        "Your CV, even an old one",
        "Two or three adverts you would apply to",
        "Anything that must stay off the profile",
      ],
      [
        "رابط ملفك، أو أخبرنا أنه ليس لديك حساب",
        "سيرتك الذاتية حتى لو كانت قديمة",
        "إعلانان أو ثلاثة ترغب في التقديم عليها",
        "أي معلومة لا تريد ظهورها",
      ]
    ),
    notFor: [
      not("cv", "An employer has asked for your CV this week", "طلبت منك جهة عمل سيرتك هذا الأسبوع"),
      not("github", "You are a developer and your code needs attention first", "مطور ومشاريعك البرمجية تحتاج إلى ترتيب أولاً"),
      not("linkedinGuide", "You have time and prefer to do it alone", "لديك وقت وتفضل العمل بنفسك"),
    ],
    related: [
      rel("cv", "Keep the same dates, titles, and story in both places.", "لتتطابق التواريخ والمسميات في المكانين."),
      rel("apply", "Let us use the stronger profile in real applications.", "دعنا نستفيد من ملفك المحسّن في طلبات فعلية."),
      rel("linkedinGuide", "Section by section, if you want to start today.", "شرح لكل قسم إذا أردت أن تبدأ اليوم."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I would like help with my LinkedIn profile. My link is: ",
      "السلام عليكم Tutor Wali، أرغب في تحسين ملفي على لينكدإن. رابط الملف: "
    ),
    cta: {
      title: t("Send your profile link", "أرسل رابط ملفك"),
      description: t(
        "Tell us the job you want next, and we will suggest the full rewrite or the review.",
        "أخبرنا بالوظيفة التي تريدها، وسنقترح عليك الخدمة الكاملة أو المراجعة."
      ),
    },
  },
  "cv-writing": {
    pricingKeys: ["cvWriting", "cvCustomization"],
    tone: "amber",
    stepOwners: ["you", "both", "us", "you"],
    sendUs: list(
      [
        "Your old CV or a list of jobs, dates, and studies",
        "The job title you want, with one advert as an example",
        "Projects, training, and numbers you remember",
        "Language: Arabic or English",
      ],
      [
        "سيرتك القديمة أو قائمة بالوظائف والتواريخ والدراسة",
        "المسمى الذي تريده مع إعلان واحد كمثال",
        "المشاريع والتدريب والأرقام التي تتذكرها",
        "لغة السيرة: العربية أو الإنجليزية",
      ]
    ),
    notFor: [
      not("cvTool", "You want a quick check before you pay anyone", "تريد فحصاً سريعاً قبل أن تدفع لأي جهة"),
      not("apply", "Your CV is good and time is the problem", "سيرتك جيدة ومشكلتك في الوقت"),
      not("consult", "You are a student or graduate and unsure which job to write for", "طالب أو خريج ولا تعرف لأي وظيفة تكتب سيرتك"),
    ],
    related: [
      rel("letter", "When the advert also asks for a letter.", "عندما يطلب الإعلان خطاباً أيضاً."),
      rel("linkedin", "The online version of the same story.", "النسخة الإلكترونية من القصة نفسها."),
      rel("cvGuide", "Write or fix it yourself, step by step.", "اكتب سيرتك أو حسّنها بنفسك خطوة بخطوة."),
      rel("atsTool", "Compare your CV with a job description.", "قارن سيرتك بوصف وظيفة."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I need help with my CV. The job I want is: ",
      "السلام عليكم Tutor Wali، أحتاج إلى مساعدة في سيرتي الذاتية. الوظيفة التي أريدها: "
    ),
    cta: {
      title: t("Send the CV you have, even if it is bad", "أرسل سيرتك الحالية حتى لو كانت ضعيفة"),
      description: t(
        "We will tell you whether it needs a rewrite or only tailoring.",
        "سنخبرك هل تحتاج إلى إعادة كتابة أم إلى تخصيص فقط."
      ),
    },
  },
  "cover-letter-writing": {
    pricingKeys: ["coverLetterWriting"],
    tone: "amber",
    stepOwners: ["you", "both", "us", "you"],
    sendUs: list(
      [
        "The advert link or full text",
        "The CV you will send with it",
        "Why this employer interests you, in your own words",
        "The closing date and any word limit",
      ],
      [
        "رابط الإعلان أو نصه الكامل",
        "السيرة التي سترسلها معه",
        "سبب اهتمامك بهذه الجهة بكلماتك",
        "موعد الإغلاق وأي حد لعدد الكلمات",
      ]
    ),
    notFor: [
      not("letterTool", "You want a free first draft to edit", "تريد مسودة أولى مجانية لتعدلها"),
      not("cv", "Your CV is still general or out of date", "سيرتك ما زالت عامة أو قديمة"),
      not("apply", "You have many jobs to apply to and little time", "لديك وظائف كثيرة ووقت قليل"),
    ],
    related: [
      rel("cv", "The letter opens the door to the CV. Check that it is ready.", "الخطاب يقود القارئ إلى السيرة، فتأكد من جاهزيتها."),
      rel("letterTool", "Type your details and get a draft to edit.", "اكتب بياناتك واحصل على مسودة لتعدلها."),
      rel("apply", "We find the jobs and submit after you approve.", "نبحث عن الوظائف ونقدّم بعد موافقتك."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I need a cover letter for this job: ",
      "السلام عليكم Tutor Wali، أحتاج إلى خطاب تغطية لهذه الوظيفة: "
    ),
    cta: {
      title: t("Have an advert open now?", "هل لديك إعلان وظيفة الآن؟"),
      description: t(
        "Send it with the closing date, and we will tell you whether the timing works.",
        "أرسله مع موعد الإغلاق وسنخبرك هل الوقت مناسب."
      ),
    },
  },
  "portfolio-github-review": {
    pricingKeys: ["portfolioReview"],
    tone: "amber",
    stepOwners: ["you", "us", "us", "both"],
    sendUs: list(
      [
        "Your GitHub username and portfolio link",
        "The role you are applying for",
        "The two projects you are proudest of",
        "Your part in each team project",
      ],
      [
        "اسم المستخدم في GitHub ورابط أعمالك",
        "الوظيفة التي تتقدم لها",
        "المشروعان اللذان تفخر بهما أكثر",
        "دورك في كل مشروع جماعي",
      ]
    ),
    notFor: [
      not("project", "You are still planning your graduation project", "ما زلت تخطط لمشروع التخرج"),
      not("roadmap", "You have no projects and need to know what to build", "ليست لديك مشاريع وتريد معرفة ما تبنيه"),
    ],
    related: [
      rel("cv", "Put the project evidence where recruiters look first.", "ضع أدلة مشاريعك حيث ينظر مسؤول التوظيف أولاً."),
      rel("linkedin", "Explain the same projects to people who do not read code.", "اشرح المشاريع نفسها لمن لا يقرأ الكود."),
      { href: "/career-paths/software-engineer", title: t("Software engineer career path", "مسار مهندس البرمجيات"), description: t("The skills your projects should show.", "المهارات التي يجب أن تثبتها مشاريعك.") },
    ],
    whatsapp: t(
      "Hello Tutor Wali, I would like a review of my GitHub and portfolio. My link is: ",
      "السلام عليكم Tutor Wali، أرغب في مراجعة حسابي في GitHub وملف أعمالي. الرابط: "
    ),
    cta: {
      title: t("Let someone read your code before a recruiter does", "دع شخصاً يراجع مشاريعك قبل مسؤول التوظيف"),
      description: t("Send your GitHub link and the role you want.", "أرسل رابط GitHub والوظيفة التي تريدها."),
    },
  },
  "job-internship-search": {
    pricingKeys: ["jobSearchStrategy"],
    tone: "navy",
    stepOwners: ["you", "both", "us", "both"],
    sendUs: list(
      [
        "Your CV and city, and whether you can move",
        "Hours per week you can give to the search",
        "Job titles you have tried and any replies",
        "For students: training dates and college rules",
      ],
      [
        "سيرتك ومدينتك وهل يمكنك الانتقال",
        "الساعات التي تستطيع تخصيصها أسبوعياً",
        "المسميات التي جربتها وأي ردود وصلتك",
        "للطلاب: فترة التدريب وشروط الكلية",
      ]
    ),
    notFor: [
      not("apply", "You would rather have someone apply for you", "تفضل أن يقدّم شخص نيابةً عنك"),
      not("cv", "You already know the jobs, but your CV is weak", "تعرف الوظائف لكن سيرتك ضعيفة"),
      not("interview", "You recently graduated, get interviews, and stop there", "خريج جديد تصلك مقابلات وتتوقف عندها"),
    ],
    related: [
      rel("apply", "When you want the applying done for you as well.", "عندما تريد أن نتولى التقديم أيضاً."),
      { href: "/companies", title: t("Company guides", "أدلة الشركات"), description: t("Read about employers before you add them to your list.", "اقرأ عن جهات العمل قبل إضافتها إلى قائمتك.") },
      { href: "/cities", title: t("Jobs by city", "العمل حسب المدينة"), description: t("Compare Riyadh, Jeddah, and Dammam.", "قارن بين الرياض وجدة والدمام.") },
    ],
    whatsapp: t(
      "Hello Tutor Wali, I need a plan for my job or internship search. My field is: ",
      "السلام عليكم Tutor Wali، أحتاج إلى خطة للبحث عن وظيفة أو تدريب. تخصصي: "
    ),
    cta: {
      title: t("Stop guessing where to apply", "توقف عن التخمين في التقديم"),
      description: t(
        "Tell us your field, city, and what you have tried. We will suggest the next step.",
        "أخبرنا بتخصصك ومدينتك وما جربته، وسنقترح عليك الخطوة التالية."
      ),
    },
  },
  "career-consultation": {
    pricingKeys: ["careerConsultation"],
    tone: "blue",
    stepOwners: ["you", "us", "both", "us"],
    sendUs: list(
      [
        "The decision you face and its deadline",
        "Your major, year, or graduation date",
        "A CV or a short list of projects and training",
        "Limits that matter: city, budget, family",
      ],
      [
        "القرار الذي تواجهه وموعده",
        "تخصصك وسنتك الدراسية أو تاريخ تخرجك",
        "سيرة ذاتية أو قائمة قصيرة بالمشاريع والتدريب",
        "الظروف المؤثرة: المدينة والميزانية والعائلة",
      ]
    ),
    notFor: [
      not("roadmap", "You know the target and need an ordered plan", "تعرف هدفك وتحتاج إلى خطة مرتبة"),
      not("courses", "Your only question is which course to take", "سؤالك الوحيد هو أي دورة تأخذ"),
      not("linkedin", "You already have experience and want to move on", "لديك خبرة وتريد الانتقال إلى وظيفة أخرى"),
    ],
    related: [
      rel("matchTool", "Compare your interests with career paths before we talk.", "قارن اهتماماتك بالمسارات المهنية قبل حديثنا."),
      { href: "/career-paths", title: t("Career paths", "المسارات المهنية"), description: t("Read what each job involves.", "اقرأ ما تتضمنه كل وظيفة.") },
      rel("roadmap", "The next step once the direction is clear.", "الخطوة التالية بعد وضوح الاتجاه."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I would like a career consultation. I need to decide: ",
      "السلام عليكم Tutor Wali، أرغب في استشارة مهنية. القرار الذي أفكر فيه: "
    ),
    cta: {
      title: t("What are you trying to decide?", "ما القرار الذي تفكر فيه؟"),
      description: t(
        "Write it in two lines. If a consultation is not what you need, we will say so.",
        "اكتبه في سطرين. وإذا لم تكن الاستشارة ما تحتاج إليه فسنخبرك."
      ),
    },
  },
  "career-roadmap": {
    pricingKeys: ["careerRoadmap"],
    tone: "blue",
    stepOwners: ["both", "us", "us", "both"],
    sendUs: list(
      [
        "The target role, with two adverts if possible",
        "Your skills, courses, and projects so far",
        "Honest weekly hours",
        "Fixed dates: exams, graduation, training",
      ],
      [
        "الوظيفة المستهدفة مع إعلانين إن أمكن",
        "مهاراتك ودوراتك ومشاريعك حتى الآن",
        "ساعاتك الأسبوعية الفعلية",
        "المواعيد الثابتة: الاختبارات والتخرج والتدريب",
      ]
    ),
    notFor: [
      not("consult", "You are a student or graduate and have not settled on a role", "طالب أو خريج ولم تستقر على وظيفة"),
      not("courses", "You only need help choosing courses", "تحتاج فقط إلى اختيار الدورات"),
      not("apply", "You are ready now and want to start applying", "أنت جاهز الآن وتريد بدء التقديم"),
    ],
    related: [
      rel("gapTool", "List what you have and what the role asks for.", "قارن ما لديك بما تطلبه الوظيفة."),
      rel("project", "Use your graduation project as a main milestone.", "اجعل مشروع تخرجك محطة رئيسية في الخطة."),
      { href: "/career-paths/data-analyst", title: t("Data analyst career path", "مسار محلل البيانات"), description: t("One role, with its skills and entry routes.", "وظيفة واحدة بمهاراتها وطرق دخولها.") },
    ],
    whatsapp: t(
      "Hello Tutor Wali, I would like a career roadmap. My target role is: ",
      "السلام عليكم Tutor Wali، أرغب في خارطة طريق مهنية. الوظيفة المستهدفة: "
    ),
    cta: {
      title: t("Where do you want to be in a year?", "أين تريد أن تكون بعد سنة؟"),
      description: t(
        "Tell us the role and the hours you have each week.",
        "أخبرنا بالوظيفة والساعات المتاحة لديك أسبوعياً."
      ),
    },
  },
  "course-selection-career-alignment": {
    pricingKeys: ["courseSelection"],
    tone: "blue",
    stepOwners: ["you", "us", "us", "both"],
    sendUs: list(
      [
        "The job you are aiming for",
        "Links to the courses you are considering",
        "Certificates and subjects you have completed",
        "Your budget and weekly hours",
      ],
      [
        "الوظيفة التي تستهدفها",
        "روابط الدورات التي تفكر فيها",
        "الشهادات والمقررات التي أكملتها",
        "ميزانيتك وساعاتك الأسبوعية",
      ]
    ),
    notFor: [
      not("consult", "You do not know which job you want", "لا تعرف الوظيفة التي تريدها"),
      not("roadmap", "You want projects, training, and applications planned too", "تريد تخطيط المشاريع والتدريب والتقديم أيضاً"),
    ],
    related: [
      rel("gapTool", "See which skills are missing before you look for a course.", "اعرف المهارات الناقصة قبل البحث عن دورة."),
      rel("roadmap", "The same learning plan inside a wider timeline.", "خطة التعلم نفسها ضمن جدول زمني أوسع."),
      { href: "/career-paths", title: t("Career paths", "المسارات المهنية"), description: t("Skills employers look for, by role.", "المهارات المطلوبة في كل وظيفة.") },
    ],
    whatsapp: t(
      "Hello Tutor Wali, I need help choosing courses. The job I want is: ",
      "السلام عليكم Tutor Wali، أحتاج إلى مساعدة في اختيار الدورات. الوظيفة التي أريدها: "
    ),
    cta: {
      title: t("Ask before you pay for the course", "اسأل قبل أن تدفع رسوم الدورة"),
      description: t(
        "Send the course link and the job you want.",
        "أرسل رابط الدورة والوظيفة التي تريدها."
      ),
    },
  },
  "interview-preparation": {
    pricingKeys: ["mockInterview"],
    tone: "green",
    stepOwners: ["you", "us", "both", "both"],
    sendUs: list(
      [
        "The job advert and the CV you sent",
        "The interview date and format, if known",
        "The language you expect",
        "One question you are afraid of",
      ],
      [
        "إعلان الوظيفة والسيرة التي أرسلتها",
        "موعد المقابلة وطريقتها إن عرفتهما",
        "اللغة المتوقعة",
        "سؤال واحد تخشاه",
      ]
    ),
    notFor: [
      not("coachTool", "You have work experience, or want to practise alone first", "لديك خبرة عملية أو تريد التدرب وحدك أولاً"),
      not("project", "You are still studying and planning your project", "ما زلت تدرس وتخطط لمشروعك"),
      not("cv", "You are not getting interviews yet", "لا تصلك مقابلات بعد"),
    ],
    related: [
      rel("interviewGuide", "Longer reading on questions, research, and follow-up.", "قراءة أوسع عن الأسئلة والبحث والمتابعة."),
      rel("coachTool", "Type answers and check their structure.", "اكتب إجاباتك وافحص تنظيمها."),
      rel("apply", "Get more suitable applications out.", "أرسل المزيد من الطلبات المناسبة."),
    ],
    whatsapp: t(
      "Hello Tutor Wali, I recently graduated and would like a mock interview. The role is: ",
      "السلام عليكم Tutor Wali، أنا خريج جديد وأرغب في مقابلة تجريبية. الوظيفة: "
    ),
    cta: {
      title: t("Make your first mistake with us", "ارتكب أول خطأ معنا وليس في المقابلة"),
      description: t(
        "Tell us the role and the interview date.",
        "أخبرنا بالوظيفة وموعد المقابلة."
      ),
    },
  },
  "final-year-project-guidance": {
    pricingKeys: ["fypDirection", "fypEndToEnd"],
    tone: "green",
    stepOwners: ["you", "both", "both", "both", "you"],
    sendUs: list(
      [
        "Your department's project guidelines",
        "All your ideas, one line each",
        "Team size and what each person can do",
        "Proposal and final deadlines",
        "Supervisor comments, if you have any",
      ],
      [
        "دليل مشاريع التخرج في قسمك",
        "كل أفكاركم، سطر لكل فكرة",
        "عدد الفريق ومهارات كل عضو",
        "موعد المقترح وموعد التسليم النهائي",
        "ملاحظات المشرف إن وُجدت",
      ]
    ),
    notFor: [
      not("github", "The project is finished and you want to present it better", "أنهيت المشروع وتريد عرضه بشكل أفضل"),
      not("interview", "You have graduated and need interview practice", "تخرجت وتحتاج إلى التدرب على المقابلات"),
    ],
    related: [
      rel("github", "Turn the finished repository into proof.", "حوّل المستودع المكتمل إلى دليل على مهاراتك."),
      rel("roadmap", "Place the project inside a plan for your first job.", "اجعل المشروع جزءاً من خطتك للوظيفة الأولى."),
      { href: "/universities", title: t("University guides", "أدلة الجامعات"), description: t("Find information about your university.", "اطلع على معلومات عن جامعتك.") },
    ],
    whatsapp: t(
      "Hello Tutor Wali, I need guidance on my graduation project. My major and idea: ",
      "السلام عليكم Tutor Wali، أحتاج إلى إرشاد في مشروع التخرج. تخصصي والفكرة: "
    ),
    cta: {
      title: t("Not sure the idea will work?", "لست متأكداً من فكرة المشروع؟"),
      description: t(
        "Send it in two lines with your deadline.",
        "أرسلها في سطرين مع موعد التسليم."
      ),
    },
  },
};
