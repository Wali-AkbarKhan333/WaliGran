import {
  article,
  compare,
  faq,
  links,
  list,
  note,
  p,
  section,
  source,
  steps,
  t,
  table,
} from "@/content/resources/content-builders";

/** Keep a template in its own direction when the page runs the other way. */
const rtl = (text: string) => `\u2067${text}\u2069`;
const ltr = (text: string) => `\u2066${text}\u2069`;

const emailEnglish = [
  "Dear [Ms Reem / Hiring Team],",
  "I am applying for the [junior accountant] position advertised on [your website].",
  "I graduated in [accounting] in [2026] and completed [16 weeks] of cooperative training at [a contracting company], where I [reconciled 45 supplier accounts every month].",
  "My CV is attached. I am based in [Dammam] and can start [on 1 February].",
  "Thank you for your time. You can reach me on [05X XXX XXXX].",
  "Kind regards, [Full name] [LinkedIn link]",
];

const emailArabic = [
  "الأستاذة [ريم] المحترمة / فريق التوظيف المحترمون،",
  "السلام عليكم ورحمة الله وبركاته، أتقدم إلى وظيفة [محاسب مبتدئ] المعلنة في [موقعكم].",
  "تخرجت في تخصص [المحاسبة] عام [2026]، وأتممت [16 أسبوعاً] من التدريب التعاوني لدى [شركة مقاولات]، حيث [طابقت حسابات 45 مورداً شهرياً].",
  "أرفقت سيرتي الذاتية. أقيم في [الدمام] ويمكنني مباشرة العمل في [1 فبراير].",
  "شكراً لوقتكم، ويمكن التواصل معي على الرقم [05XXXXXXXX].",
  "مع التقدير، [الاسم الكامل] [رابط لينكدإن]",
];

const letterEnglish = [
  "Dear Hiring Team, I am writing to apply for the customer service officer role on your careers page. You ask for someone who stays patient with a high number of requests, and that has been my daily work for the past year.",
  "At a home appliances shop I answer around 50 customers a day by phone and WhatsApp. In the summer, delivery complaints doubled. I started sending customers a message the evening before delivery with the expected time, and the repeated calls about delays fell clearly within a month.",
  "I have used your service as a customer and noticed that you confirm every order by message. I would like to work in a team that already thinks this way, and I can bring experience in handling the cases that go wrong.",
  "I can start after a notice period of 30 days. My CV and experience certificate are attached. Thank you for reading, and I look forward to speaking with you. Maha Example.",
];

const letterArabic = [
  "فريق التوظيف المحترمون، أتقدم إلى وظيفة مسؤولة خدمة عملاء المعلنة في صفحة التوظيف لديكم. تطلبون شخصاً يحافظ على هدوئه مع عدد كبير من الطلبات، وهذا ما أقوم به يومياً منذ عام.",
  "أجيب في متجر أجهزة منزلية عن نحو 50 عميلاً يومياً عبر الهاتف وواتساب. وفي الصيف تضاعفت شكاوى التوصيل، فبدأت أرسل للعملاء مساء اليوم السابق رسالة بالوقت المتوقع، وانخفضت المكالمات المتكررة عن التأخير بوضوح خلال شهر.",
  "استخدمت خدمتكم كعميلة ولاحظت أنكم تؤكدون كل طلب برسالة. أود العمل مع فريق يفكر بهذه الطريقة، ويمكنني أن أضيف خبرتي في معالجة الحالات التي يحدث فيها خطأ.",
  "يمكنني المباشرة بعد فترة إشعار مدتها 30 يوماً. أرفقت سيرتي الذاتية وشهادة الخبرة. شكراً لقراءتكم وأتطلع إلى الحديث معكم. مها (اسم افتراضي).",
];

export const applicationEmailAndCoverLetter = article({
  id: "resource-cover-letter-email",
  slug: "job-application-email-cover-letter",
  title: t("Job Application Email and Cover Letter: Templates", "رسالة التقديم على وظيفة: نماذج جاهزة للتعديل"),
  summary: t(
    "The subject line, the five-line email, a full cover letter in Arabic and English, a message when no job is advertised, and the follow-up that gets read.",
    "عنوان الرسالة، ورسالة من خمسة أسطر، وخطاب تقديم كامل بالعربية والإنجليزية، ورسالة عند عدم وجود إعلان، ورسالة متابعة تُقرأ."
  ),
  introduction: t(
    "When you apply by email, write the job title and your name in the subject line, then five short lines: which job, who you are, your best matching proof, what is attached, and how to reach you. Attach the CV as a PDF. Add a separate cover letter only when the advert asks for one or when something needs explaining, such as a change of field. Templates for each case are below.",
    "عند التقديم بالبريد الإلكتروني اكتب المسمى الوظيفي واسمك في عنوان الرسالة، ثم خمسة أسطر قصيرة: أي وظيفة، ومن أنت، وأقوى دليل يطابق الإعلان، وما المرفق، وكيف يتواصلون معك. أرفق السيرة بصيغة PDF. ولا تضف خطاب تقديم منفصلاً إلا إذا طلبه الإعلان أو كان لديك ما يحتاج إلى توضيح مثل تغيير المجال. وستجد نموذجاً لكل حالة في الأسفل."
  ),
  category: "cv-and-applications",
  format: "guide",
  guide: [
    section(
      "which-one",
      "Email, cover letter or form message: which do you need?",
      "رسالة بريد أم خطاب تقديم أم نص في النموذج؟",
      table(
        t("Which application message to write", "أي رسالة تكتب عند التقديم؟"),
        [
          ["Situation", "What to send", "Length"],
          ["الحالة", "ماذا ترسل", "الطول"],
        ],
        [
          ["The advert says send your CV to this email", "Short email with the CV attached", "60 to 100 words"],
          ["الإعلان يطلب إرسال السيرة إلى بريد", "رسالة قصيرة مع إرفاق السيرة", "60 إلى 100 كلمة"],
        ],
        [
          ["The advert asks for a cover letter", "Cover letter as a PDF, and a two-line email", "200 to 300 words"],
          ["الإعلان يطلب خطاب تقديم", "خطاب بصيغة PDF مع رسالة من سطرين", "200 إلى 300 كلمة"],
        ],
        [
          ["A careers form with a message or additional information box", "The middle paragraph of the letter", "80 to 120 words"],
          ["نموذج توظيف فيه خانة رسالة أو معلومات إضافية", "الفقرة الوسطى من الخطاب", "80 إلى 120 كلمة"],
        ],
        [
          ["No vacancy, but you want to work there", "Enquiry to a named person", "70 to 100 words"],
          ["لا يوجد إعلان لكنك ترغب في العمل لديهم", "رسالة استفسار إلى شخص محدد", "70 إلى 100 كلمة"],
        ]
      )
    ),
    section(
      "subject-line",
      "The subject line",
      "عنوان الرسالة",
      p(
        "The person sorting the inbox may be hiring for six jobs at once. Give them the job title, the reference number if there is one, and your name. Nothing else. Example:",
        "قد يكون من يفرز البريد يوظّف لست وظائف في وقت واحد. أعطه المسمى الوظيفي والرقم المرجعي إن وُجد واسمك فقط. مثال:"
      ),
      compare(
        t("CV, please help", "سيرة ذاتية / أرجو المساعدة"),
        t("Application: Junior Accountant, ref. 1042, Faisal Example", "تقديم على وظيفة محاسب مبتدئ، رقم 1042، فيصل (اسم افتراضي)")
      )
    ),
    section(
      "short-email",
      "Short application email, Arabic and English",
      "نموذج رسالة تقديم قصيرة بالعربية والإنجليزية",
      p(
        "Copy the structure and replace everything in square brackets. English version:",
        "انسخ البنية واستبدل كل ما بين القوسين المربعين. النسخة العربية:"
      ),
      list(emailEnglish, emailArabic),
      p("The same email in Arabic:", "الرسالة نفسها بالإنجليزية:"),
      list(emailArabic.map(rtl), emailEnglish.map(ltr)),
      p(
        "The third line decides whether the CV gets opened. It should hold one fact that answers the first requirement in the advert.",
        "السطر الثالث هو الذي يحدد هل ستُفتح السيرة أم لا. ضع فيه حقيقة واحدة تجيب عن أول متطلب في الإعلان."
      )
    ),
    section(
      "cover-letter",
      "Full cover letter in four paragraphs",
      "خطاب تقديم كامل في أربع فقرات",
      steps(
        [
          "Opening: the job, where you saw it, and the one reason you are a match.",
          "Proof: one example that shows the main skill, told with a result.",
          "Fit: something specific about this employer and how you would contribute.",
          "Close: availability, attached documents and thanks.",
        ],
        [
          "الافتتاح: الوظيفة، وأين رأيتها، والسبب الأهم الذي يجعلك مناسباً لها.",
          "الدليل: مثال واحد يثبت المهارة الأساسية مع نتيجته.",
          "الملاءمة: أمر محدد يخص هذه الجهة وكيف ستسهم فيه.",
          "الختام: موعد جاهزيتك والمرفقات والشكر.",
        ]
      ),
      p(
        "Example of the whole letter for a customer service role, written by an invented applicant:",
        "مثال لخطاب كامل لوظيفة خدمة عملاء كتبته متقدمة افتراضية:"
      ),
      ...letterEnglish.map((text, index) => p(text, letterArabic[index])),
      p("The same letter in Arabic:", "الخطاب نفسه بالإنجليزية:"),
      ...letterArabic.map((text, index) => p(rtl(text), ltr(letterEnglish[index]))),
      links(
        ["/tools/cover-letter", "Draft your own with the free letter tool", "أنشئ مسودتك بأداة خطاب التقديم المجانية"],
        ["/resources/professional-cv-guide", "Make sure the CV matches it", "تأكد من توافق السيرة معه"]
      )
    ),
    section(
      "no-vacancy",
      "Writing when no job is advertised",
      "كيف تراسل جهة لم تعلن عن وظيفة؟",
      p(
        "Send it to a person, not to info@. Find the head of the department on LinkedIn or the company site. Ask for something small: whether they expect openings, or who is the right person to write to.",
        "أرسلها إلى شخص لا إلى بريد عام. ابحث عن رئيس القسم في لينكدإن أو موقع الشركة، واطلب أمراً صغيراً: هل يتوقعون شواغر قريبة، أو من الشخص المناسب للمراسلة."
      ),
      p(
        "Template: Hello [Mr Saad], I am a [mechanical engineer] with [two years] in [HVAC maintenance]. I saw that your company has taken on [the new hospital project in Tabuk]. Do you expect to need site engineers in the coming months? If someone else handles this, I would be grateful for the name. My CV is attached in case it is useful.",
        "نموذج: «مرحباً أستاذ [سعد]، أنا [مهندس ميكانيكي] بخبرة [سنتين] في [صيانة أنظمة التكييف]. اطلعت على توليكم [مشروع المستشفى الجديد في تبوك]. هل تتوقعون حاجة إلى مهندسي موقع خلال الأشهر القادمة؟ وإن كان هذا من اختصاص شخص آخر فأكون ممتناً لو أرشدتني إليه. أرفقت سيرتي للاطلاع»."
      )
    ),
    section(
      "follow-up",
      "The follow-up message",
      "رسالة المتابعة",
      p(
        "Wait about two weeks from the date you applied or the closing date, whichever is later. Reply on the same email thread so they can see the original. Three lines are enough.",
        "انتظر نحو أسبوعين من تاريخ التقديم أو تاريخ الإغلاق أيهما أبعد، ورد على الرسالة نفسها ليظهر الطلب الأصلي. ثلاثة أسطر تكفي."
      ),
      p(
        "Template: Dear [Ms Reem], I applied for the [junior accountant] role on [3 May] and I am still interested. Has the shortlist been completed? I have since [passed the first SOCPA paper], and I am happy to send any further document you need.",
        "نموذج: «الأستاذة [ريم] المحترمة، تقدمت إلى وظيفة [محاسب مبتدئ] في [3 مايو] وما زلت مهتماً بها. هل اكتملت قائمة المرشحين؟ اجتزت منذ ذلك الوقت [الورقة الأولى من اختبار الهيئة]، ويسعدني إرسال أي مستند إضافي»."
      ),
      note(
        "Follow up once. A second message every few days moves you from interested to difficult. If there is no reply after the follow-up, close the row in your tracker and move on.",
        "تابع مرة واحدة فقط. الرسائل المتكررة كل بضعة أيام تنقلك من مهتم إلى مزعج. وإذا لم يصلك رد بعد المتابعة فأغلق الطلب في جدولك وانتقل إلى غيره."
      )
    ),
    section(
      "before-send",
      "Check before you press send",
      "راجع قبل أن تضغط إرسال",
      list(
        [
          "The company name is right everywhere. A letter that names a competitor ends the application.",
          "The attachment is there, opens on a phone and has your name in the file name.",
          "Your own email address looks professional, and your signature has your number.",
          "You wrote to one employer, not to twenty in the CC line.",
          "You sent it to yourself first and read it once on a phone screen.",
          "Gender and titles are correct in the Arabic version: الأستاذ or الأستاذة.",
        ],
        [
          "اسم الشركة صحيح في كل موضع. خطاب يذكر اسم شركة منافسة ينهي الطلب.",
          "المرفق موجود ويفتح على الجوال واسمك ظاهر في اسم الملف.",
          "بريدك الإلكتروني لائق مهنياً وتوقيعك يتضمن رقم جوالك.",
          "الرسالة موجهة إلى جهة واحدة، لا إلى عشرين جهة في خانة النسخة.",
          "أرسلتها إلى نفسك أولاً وقرأتها مرة على شاشة الجوال.",
          "صيغة المخاطبة صحيحة: الأستاذ أو الأستاذة. وإن لم تعرف الاسم فاكتب «فريق التوظيف المحترمون».",
        ]
      )
    ),
  ],
  keyTakeaways: {
    en: [
      "Subject line: job title, reference number, your name.",
      "Five lines are enough for an email application.",
      "One proof that answers the first requirement beats five adjectives.",
      "Write a full letter when asked or when something needs explaining.",
      "Follow up once, after about two weeks, on the same thread.",
    ],
    ar: [
      "عنوان الرسالة: المسمى، والرقم المرجعي، واسمك.",
      "خمسة أسطر تكفي للتقديم بالبريد.",
      "دليل واحد يجيب عن أول متطلب أقوى من خمس صفات.",
      "اكتب خطاباً كاملاً عند الطلب أو عند الحاجة إلى توضيح.",
      "تابع مرة واحدة بعد نحو أسبوعين وعلى الرسالة نفسها.",
    ],
  },
  faqs: [
    faq(
      t("Do employers in Saudi Arabia read cover letters?", "هل تقرأ جهات العمل في السعودية خطاب التقديم؟"),
      t(
        "Some do and some do not, and you cannot know in advance. That is why the strongest fact must also be in the first lines of your CV. Write the letter carefully when it is requested, and do not let a missing letter stop you when it is not.",
        "بعضها يقرؤه وبعضها لا، ولا يمكنك معرفة ذلك مسبقاً. لذلك يجب أن تظهر أقوى معلومة أيضاً في أول أسطر سيرتك. اكتب الخطاب بعناية عندما يُطلب، ولا تؤجل التقديم بسببه عندما لا يُطلب."
      )
    ),
    faq(
      t("Should I paste the letter in the email or attach it?", "هل ألصق الخطاب في الرسالة أم أرفقه؟"),
      t(
        "Attach it if the advert asks for a cover letter as a document, and keep the email to two lines. Otherwise put the short version in the email itself, where it will be seen.",
        "أرفقه إذا طلب الإعلان خطاباً كمستند، واكتف بسطرين في الرسالة. وفي غير ذلك ضع النسخة القصيرة في نص الرسالة نفسها حيث ستُرى."
      )
    ),
    faq(
      t("Can I use the same letter for several jobs?", "هل أستخدم الخطاب نفسه لعدة وظائف؟"),
      t(
        "Keep the proof paragraph when the jobs need the same skill. Rewrite the opening and the paragraph about the employer every time, because those are the parts that show you read the advert.",
        "يمكنك إبقاء فقرة الدليل إذا كانت الوظائف تحتاج إلى المهارة نفسها. أما الافتتاح والفقرة الخاصة بالجهة فأعد كتابتهما في كل مرة، لأنهما ما يُظهر أنك قرأت الإعلان."
      )
    ),
    faq(
      t("May I apply by WhatsApp?", "هل يمكنني التقديم عبر واتساب؟"),
      t(
        "Only if the advert gives a WhatsApp number and you have confirmed that it belongs to the employer. Use the same five lines, send the PDF in the same message, and avoid voice notes.",
        "فقط إذا ذكر الإعلان رقم واتساب وتأكدت من أنه يخص الجهة فعلاً. استخدم الأسطر الخمسة نفسها، وأرسل ملف PDF معها، وتجنب الرسائل الصوتية."
      )
    ),
  ],
  sources: [
    source("https://nationalcareers.service.gov.uk/careers-advice/covering-letter", "UK National Careers Service: how to write a cover letter", "خدمة المهن الوطنية البريطانية: كتابة خطاب التقديم"),
    source("https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method", "UK National Careers Service: using STAR in letters", "خدمة المهن الوطنية البريطانية: استخدام STAR في الخطابات"),
  ],
  tags: {
    en: ["job application email", "cover letter template", "cover letter in Arabic", "follow-up email"],
    ar: ["رسالة تقديم على وظيفة", "خطاب تقديم", "إيميل تقديم على وظيفة", "نموذج خطاب تقديم", "رسالة متابعة"],
  },
  careerPathIds: ["career-software-engineer", "career-data-analyst", "career-cybersecurity-specialist"],
  solutionIds: ["solution-cover-letter-writing", "solution-job-application-support"],
  relatedResourceIds: ["resource-apply-jobs-saudi", "resource-resume-guide", "resource-linkedin-guide"],
  featured: false,
  displayOrder: 8,
  seo: {
    title: t("Job Application Email & Cover Letter | Wali Gran", "رسالة تقديم على وظيفة: نماذج عربي وإنجليزي | واليجران"),
    description: t(
      "Templates for a job application email and cover letter in Arabic and English: subject line, short email, full letter, no-vacancy enquiry and follow-up.",
      "نماذج رسالة تقديم على وظيفة بالعربية والإنجليزية: عنوان الإيميل، ورسالة قصيرة، وخطاب تقديم كامل، ومراسلة جهة لم تعلن عن وظيفة، ورسالة المتابعة."
    ),
    keywords: {
      en: ["job application email template", "cover letter example", "cover letter Arabic and English"],
      ar: ["رسالة تقديم على وظيفة", "إيميل تقديم على وظيفة", "نموذج خطاب تقديم على وظيفة", "cover letter بالعربي"],
    },
  },
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
});
