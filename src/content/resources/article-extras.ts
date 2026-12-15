import { t } from "@/content/resources/content-builders";
import type { LocalizedText } from "@/types/common";

export interface ArticleExtras {
  /** One real edit from the article, drawn as a marked-up page in the hero. */
  sheet: {
    document: LocalizedText;
    before: LocalizedText;
    after: LocalizedText;
    note: LocalizedText;
  };
  /** The one service link inside the article. */
  service: {
    title: LocalizedText;
    text: LocalizedText;
    href: string;
    label: LocalizedText;
  };
  cta: {
    title: LocalizedText;
    description: LocalizedText;
    whatsapp: LocalizedText;
  };
}

/** Page furniture for each article, keyed by slug. */
export const articleExtras: Record<string, ArticleExtras> = {
  "professional-cv-guide": {
    sheet: {
      document: t("CV, experience section", "سيرة ذاتية، قسم الخبرات"),
      before: t("Responsible for preparing reports.", "مسؤول عن إعداد التقارير."),
      after: t(
        "Rebuilt the weekly report for 120 employees: one hour instead of half a day.",
        "أعدت بناء التقرير الأسبوعي لـ 120 موظفاً: ساعة بدلاً من نصف يوم."
      ),
      note: t("What changed because of you?", "ما الذي تغيّر بسببك؟"),
    },
    service: {
      title: t("Would you rather have it written with you?", "هل تفضّل أن نكتبها معك؟"),
      text: t(
        "Send us your current CV and the job you want. We ask about your real work, then write the page around what you can prove.",
        "أرسل سيرتك الحالية والوظيفة التي تريدها، وسنسألك عن عملك الفعلي ثم نبني الصفحة على ما تستطيع إثباته."
      ),
      href: "/solutions/cv-writing",
      label: t("See the CV writing service", "اطلع على خدمة كتابة السيرة الذاتية"),
    },
    cta: {
      title: t("Not sure what to keep in your CV?", "لا تعرف ماذا تُبقي في سيرتك؟"),
      description: t(
        "Tell us the job you are aiming for and where you are stuck, and ask how we can help with the CV.",
        "أخبرنا بالوظيفة التي تستهدفها وأين توقفت، واسألنا كيف نساعدك في السيرة."
      ),
      whatsapp: t(
        "Hello, I read your CV guide and I would like help with my CV.",
        "مرحباً، قرأت دليل كتابة السيرة الذاتية وأرغب في المساعدة في سيرتي."
      ),
    },
  },
  "job-interview-preparation-guide": {
    sheet: {
      document: t("Interview notes", "ملاحظات المقابلة"),
      before: t("We solved the problem as a team.", "حللنا المشكلة كفريق."),
      after: t(
        "I called him, found out why he was late, and moved his tasks to the evening.",
        "اتصلت به وعرفت سبب تأخره، ثم نقلت مهامه إلى المساء."
      ),
      note: t("They are hiring you, not the team", "هم يوظفونك أنت لا الفريق"),
    },
    service: {
      title: t("Graduated recently? Rehearse with a person", "تخرجت حديثاً؟ تدرّب مع شخص حقيقي"),
      text: t(
        "Our mock interviews are for recent graduates. We use your target job for the questions and give you direct feedback on your answers.",
        "المقابلات التجريبية لدينا مخصصة للخريجين الجدد. نبني الأسئلة على الوظيفة التي تستهدفها ونعطيك ملاحظات مباشرة على إجاباتك."
      ),
      href: "/solutions/interview-preparation",
      label: t("See mock interviews", "اطلع على المقابلات التجريبية"),
    },
    cta: {
      title: t("Interview coming up?", "لديك مقابلة قريبة؟"),
      description: t(
        "Tell us the job and the date. We will say whether we can help in the time you have.",
        "أخبرنا بالوظيفة والموعد، وسنوضح لك هل يمكننا مساعدتك في الوقت المتاح."
      ),
      whatsapp: t(
        "Hello, I have an interview coming up and I would like to prepare.",
        "مرحباً، لدي مقابلة وظيفية قريبة وأرغب في الاستعداد لها."
      ),
    },
  },
  "linkedin-profile-guide": {
    sheet: {
      document: t("LinkedIn, headline", "لينكدإن، العنوان المهني"),
      before: t("Student | Looking for opportunities", "طالب | أبحث عن فرصة"),
      after: t(
        "Aspiring data analyst, statistics student, SQL and Power BI",
        "أستهدف تحليل البيانات، طالب إحصاء، أستخدم SQL وPower BI"
      ),
      note: t("Write what recruiters search for", "اكتب ما يبحث عنه مسؤول التوظيف"),
    },
    service: {
      title: t("Want the whole profile rewritten?", "تريد إعادة كتابة الملف كاملاً؟"),
      text: t(
        "We write the headline, About and experience sections from your real background and match them to the jobs you are targeting.",
        "نكتب العنوان والنبذة والخبرات من خلفيتك الحقيقية ونوائمها مع الوظائف التي تستهدفها."
      ),
      href: "/solutions/linkedin-profile-optimization",
      label: t("See the LinkedIn service", "اطلع على خدمة لينكدإن"),
    },
    cta: {
      title: t("Is your profile saying the right thing?", "هل يقول ملفك ما تريد قوله؟"),
      description: t(
        "Tell us the job title you want and ask how we would rewrite your profile for it.",
        "أخبرنا بالمسمى الذي تريده، واسألنا كيف نعيد كتابة ملفك ليناسبه."
      ),
      whatsapp: t(
        "Hello, I would like help improving my LinkedIn profile.",
        "مرحباً، أرغب في المساعدة في تحسين ملفي على لينكدإن."
      ),
    },
  },
  "apply-for-jobs-in-saudi-arabia": {
    sheet: {
      document: t("Application tracker", "جدول متابعة الطلبات"),
      before: t("50 applications, the same CV", "50 طلباً بالسيرة نفسها"),
      after: t(
        "Junior accountant, 3 May, careers page, accounting CV, follow up on 17 May",
        "محاسب مبتدئ، 3 مايو، موقع الشركة، سيرة المحاسبة، متابعة في 17 مايو"
      ),
      note: t("Know what you sent, and where", "اعرف ماذا أرسلت وإلى أين"),
    },
    service: {
      title: t("No time to search and apply every week?", "لا وقت لديك للبحث والتقديم كل أسبوع؟"),
      text: t(
        "We find suitable jobs, adjust your CV to each one and submit the applications for you. Nothing is sent before you approve the job.",
        "نبحث لك عن الوظائف المناسبة، ونعدّل سيرتك لكل وظيفة، ونقدّم الطلبات نيابة عنك. ولا يُرسل أي طلب قبل موافقتك على الوظيفة."
      ),
      href: "/solutions/job-application-support",
      label: t("See how we apply for you", "تعرّف على خدمة التقديم نيابة عنك"),
    },
    cta: {
      title: t("Want someone to handle the applications?", "تريد من يتولى التقديم عنك؟"),
      description: t(
        "Tell us your field, city and target job. We will explain how it works before you decide.",
        "أخبرنا بتخصصك ومدينتك والوظيفة المستهدفة، وسنشرح لك طريقة العمل قبل أن تقرر."
      ),
      whatsapp: t(
        "Hello, I would like to know how you apply for jobs on my behalf.",
        "مرحباً، أرغب في معرفة كيف تقدّمون على الوظائف نيابة عني."
      ),
    },
  },
  "fresh-graduate-cv-no-experience": {
    sheet: {
      document: t("CV, summary", "سيرة ذاتية، الملخص"),
      before: t("No experience. Looking for any opportunity.", "بدون خبرة، أبحث عن أي فرصة."),
      after: t(
        "Built a clinic appointment system and tested it with 12 users.",
        "طوّرت نظام مواعيد لعيادة واختبرته مع 12 مستخدماً."
      ),
      note: t("Your graduation project is proof", "مشروع تخرجك دليل"),
    },
    service: {
      title: t("Stuck on a blank page?", "أمامك صفحة فارغة؟"),
      text: t(
        "We go through your courses, projects and training with you, find the parts an employer cares about and write your first CV from them.",
        "نراجع معك مقرراتك ومشاريعك وتدريبك، ونستخرج ما يهم جهة العمل، ونكتب منه سيرتك الأولى."
      ),
      href: "/solutions/cv-writing",
      label: t("See the CV writing service", "اطلع على خدمة كتابة السيرة الذاتية"),
    },
    cta: {
      title: t("Writing your first CV?", "تكتب سيرتك الأولى؟"),
      description: t(
        "Tell us your major and what you did at university. There is usually more to use than you think.",
        "أخبرنا بتخصصك وما أنجزته في الجامعة، فغالباً لديك ما يُكتب أكثر مما تظن."
      ),
      whatsapp: t(
        "Hello, I am a fresh graduate and I need help with my first CV.",
        "مرحباً، أنا خريج جديد وأحتاج إلى مساعدة في كتابة سيرتي الأولى."
      ),
    },
  },
  "ats-friendly-cv": {
    sheet: {
      document: t("What the system reads", "ما يقرؤه النظام"),
      before: t("Acc ount ant Excel 2023 Sara ■■■ Riyadh", "محا سب إكسل 2023 ■■■ سارة الرياض"),
      after: t(
        "Accountant, Riyadh, Mar 2023 to Jun 2025, Excel, SAP",
        "محاسبة، الرياض، مارس 2023 إلى يونيو 2025، إكسل، SAP"
      ),
      note: t("Same person, one column", "الشخص نفسه، بعمود واحد"),
    },
    service: {
      title: t("Your template breaks when you paste it?", "يختلط النص عند نسخ سيرتك؟"),
      text: t(
        "We rebuild the file in a clean layout, keep your facts and use the terms that appear in your target adverts.",
        "نعيد بناء الملف بتنسيق نظيف مع الحفاظ على معلوماتك، ونستخدم المصطلحات التي تظهر في إعلانات وظيفتك المستهدفة."
      ),
      href: "/solutions/cv-writing",
      label: t("See the CV writing service", "اطلع على خدمة كتابة السيرة الذاتية"),
    },
    cta: {
      title: t("Want a second pair of eyes on your file?", "تريد رأياً آخر في ملف سيرتك؟"),
      description: t(
        "Tell us the job you are applying for and what happens when you upload your CV, and ask how we can help.",
        "أخبرنا بالوظيفة التي تتقدم لها وما يحدث عند رفع سيرتك، واسألنا كيف نساعدك."
      ),
      whatsapp: t(
        "Hello, I would like to check whether my CV is ATS friendly.",
        "مرحباً، أرغب في التأكد من توافق سيرتي مع أنظمة ATS."
      ),
    },
  },
  "fresh-graduate-interview-questions": {
    sheet: {
      document: t("Question 1: introduce yourself", "السؤال الأول: عرّف بنفسك"),
      before: t("My name is Khalid, I am 23, I like football.", "اسمي خالد، عمري 23، أحب كرة القدم."),
      after: t(
        "I reconciled supplier accounts in my training, and this job is mostly that.",
        "طابقت حسابات الموردين في تدريبي، ومعظم هذه الوظيفة مطابقة."
      ),
      note: t("Link yourself to the job", "اربط نفسك بالوظيفة"),
    },
    service: {
      title: t("Try these questions before the real day", "جرّب هذه الأسئلة قبل يوم المقابلة"),
      text: t(
        "In a mock interview for recent graduates you answer aloud, we ask the follow-up questions, and you leave with notes on what to change.",
        "في المقابلة التجريبية للخريجين الجدد تجيب بصوتك، ونطرح عليك الأسئلة التالية كما يحدث في الواقع، وتخرج بملاحظات واضحة عما تغيّره."
      ),
      href: "/solutions/interview-preparation",
      label: t("See mock interviews", "اطلع على المقابلات التجريبية"),
    },
    cta: {
      title: t("First interview ahead?", "أول مقابلة في طريقك؟"),
      description: t(
        "Tell us the job and the interview date, and ask how a mock interview works.",
        "أخبرنا بالوظيفة وموعد المقابلة، واسألنا كيف تتم المقابلة التجريبية."
      ),
      whatsapp: t(
        "Hello, I am a fresh graduate and I want to practise for an interview.",
        "مرحباً، أنا خريج جديد وأرغب في التدرب على المقابلة الوظيفية."
      ),
    },
  },
  "job-application-email-cover-letter": {
    sheet: {
      document: t("New message, subject line", "رسالة جديدة، خانة العنوان"),
      before: t("CV, please help", "سيرة ذاتية، أرجو المساعدة"),
      after: t("Application: Junior Accountant, ref. 1042", "تقديم على وظيفة محاسب مبتدئ، رقم 1042"),
      note: t("They may be filling six jobs", "قد يوظفون لست وظائف معاً"),
    },
    service: {
      title: t("Need a letter for one important job?", "تحتاج إلى خطاب لوظيفة مهمة؟"),
      text: t(
        "Send the advert and your CV. We write a letter in Arabic or English that uses your real examples.",
        "أرسل الإعلان وسيرتك، ونكتب لك خطاباً بالعربية أو الإنجليزية مبنياً على أمثلتك الحقيقية."
      ),
      href: "/solutions/cover-letter-writing",
      label: t("See the cover letter service", "اطلع على خدمة خطاب التقديم"),
    },
    cta: {
      title: t("Rewriting the same email again?", "تعيد كتابة الرسالة نفسها مرة أخرى؟"),
      description: t(
        "Show us your draft. We can fix the letter, or handle the application after you approve the job.",
        "أرسل لنا مسودتك. يمكننا تحسين الخطاب، أو تولي التقديم بعد موافقتك على الوظيفة."
      ),
      whatsapp: t(
        "Hello, I would like help with a cover letter for a job.",
        "مرحباً، أرغب في المساعدة في كتابة خطاب تقديم على وظيفة."
      ),
    },
  },
  "coop-training-guide": {
    sheet: {
      document: t("COOP request email", "رسالة طلب تدريب تعاوني"),
      before: t("I need a training place urgently, any department.", "أحتاج جهة تدريب ضروري، في أي قسم."),
      after: t(
        "16 weeks from 19 January. I can check data and build Excel reports.",
        "16 أسبوعاً من 19 يناير. أستطيع مراجعة البيانات وإعداد تقارير إكسل."
      ),
      note: t("Dates first, then your use", "التواريخ أولاً ثم فائدتك"),
    },
    service: {
      title: t("Not sure which entities fit your major?", "لا تعرف أي الجهات تناسب تخصصك؟"),
      text: t(
        "We help you choose target organisations, prepare the CV and write the request, so you contact the right places early.",
        "نساعدك في اختيار الجهات المستهدفة وتجهيز السيرة وكتابة الطلب، لتتواصل مع الجهات المناسبة في وقت مبكر."
      ),
      href: "/solutions/job-internship-search",
      label: t("See job and training search support", "اطلع على دعم البحث عن وظيفة أو تدريب"),
    },
    cta: {
      title: t("Is your training term getting close?", "اقترب فصل التدريب؟"),
      description: t(
        "Tell us your major, city and dates, and we will suggest where to start.",
        "أخبرنا بتخصصك ومدينتك وتواريخ التدريب، وسنقترح عليك من أين تبدأ."
      ),
      whatsapp: t(
        "Hello, I am a student looking for a cooperative training place.",
        "مرحباً، أنا طالب أبحث عن جهة تدريب تعاوني."
      ),
    },
  },
  "tamheer-program-guide": {
    sheet: {
      document: t("Before you apply for Tamheer", "قبل التقديم على تمهير"),
      before: t("Any place will do, as long as I start.", "أي فرصة تكفي، المهم أن أبدأ."),
      after: t(
        "4 months in accounts. It fits my major and keeps 2 months of balance.",
        "4 أشهر في الحسابات، تناسب تخصصي وتُبقي لي شهرين من الرصيد."
      ),
      note: t("Two opportunities, six months in all", "فرصتان وستة أشهر فقط"),
    },
    service: {
      title: t("The host organisation will read your CV", "الجهة ستقرأ سيرتك قبل أن تقبلك"),
      text: t(
        "You register yourself through Nafath. We can prepare the CV you attach, so your degree, projects and training are clear to the host.",
        "التسجيل تنفذه بنفسك عبر النفاذ الوطني. ويمكننا تجهيز السيرة التي ترفقها ليتضح للجهة مؤهلك ومشاريعك وتدريبك."
      ),
      href: "/solutions/cv-writing",
      label: t("See the CV writing service", "اطلع على خدمة كتابة السيرة الذاتية"),
    },
    cta: {
      title: t("Choosing between Tamheer and a job?", "محتار بين تمهير ووظيفة؟"),
      description: t(
        "Tell us your major and what you have been offered. We will go through the options with you.",
        "أخبرنا بتخصصك وما عُرض عليك، وسنراجع الخيارات معك."
      ),
      whatsapp: t(
        "Hello, I am a recent graduate thinking about Tamheer and I would like advice.",
        "مرحباً، أنا خريج حديث أفكر في تمهير وأرغب في استشارة."
      ),
    },
  },
};
