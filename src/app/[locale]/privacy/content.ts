import type { ContentSection } from "@/types/common";

/*
 * This text describes what the code does. When a form, a tool, the analytics
 * setup or the lead alerts change, change it here too and update the date.
 */
export const privacySections: readonly ContentSection[] = [
  {
    id: "short-version",
    heading: { en: "The short version", ar: "باختصار" },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "We save what you type into our request form and contact form.",
            "We do not save the CVs you upload to our career tools, or the text you paste into them.",
            "We use your details to reply to you and to do the work you ask for.",
            "We count visits to understand which pages help. The site does not show advertising.",
          ],
          ar: [
            "نحفظ ما تكتبه في نموذج طلب الخدمة ونموذج التواصل.",
            "لا نحفظ السير الذاتية التي ترفعها إلى أدواتنا المهنية، ولا النصوص التي تلصقها فيها.",
            "نستخدم بياناتك للرد عليك ولتنفيذ العمل الذي تطلبه.",
            "نحصي الزيارات لنعرف الصفحات المفيدة. ولا يعرض الموقع إعلانات.",
          ],
        },
      },
    ],
  },
  {
    id: "what-we-collect",
    heading: { en: "What we collect, and where", ar: "ما الذي نجمعه ومن أين" },
    blocks: [
      {
        type: "table",
        caption: {
          en: "Information collected by each part of the site",
          ar: "المعلومات التي يجمعها كل جزء من الموقع",
        },
        head: {
          en: ["Where", "What we receive", "Saved in our database?"],
          ar: ["المكان", "ما يصلنا", "هل يُحفظ في قاعدة بياناتنا؟"],
        },
        rows: [
          {
            en: [
              "Service request form",
              "Your name, a phone number or email address, the service you chose and what you want to achieve. If you add them: your background, target job, university or company, and preferred language, date and time.",
              "Yes",
            ],
            ar: [
              "نموذج طلب الخدمة",
              "اسمك ورقم جوالك أو بريدك والخدمة التي اخترتها وما تريد الوصول إليه. وإن أضفتها: خلفيتك والوظيفة المستهدفة وجامعتك أو جهة عملك واللغة والتاريخ والوقت المفضلة.",
              "نعم",
            ],
          },
          {
            en: [
              "Contact form",
              "Your name, a phone number or email address, the topic and your message.",
              "Yes",
            ],
            ar: [
              "نموذج التواصل",
              "اسمك ورقم جوالك أو بريدك وموضوع الرسالة ونصها.",
              "نعم",
            ],
          },
          {
            en: [
              "Newsletter (sign-up is closed)",
              "Your email address, the site language and the date you joined.",
              "Yes",
            ],
            ar: [
              "النشرة البريدية (التسجيل مغلق حالياً)",
              "بريدك الإلكتروني ولغة الموقع وتاريخ اشتراكك.",
              "نعم",
            ],
          },
          {
            en: [
              "Career tools",
              "The answers, CV text or job advert you enter.",
              "No",
            ],
            ar: [
              "الأدوات المهنية",
              "الإجابات أو نص السيرة الذاتية أو إعلان الوظيفة الذي تدخله.",
              "لا",
            ],
          },
          {
            en: [
              "Site search",
              "The words you search for, which appear in the page address.",
              "No",
            ],
            ar: [
              "البحث في الموقع",
              "الكلمات التي تبحث عنها، وتظهر في رابط الصفحة.",
              "لا",
            ],
          },
          {
            en: [
              "WhatsApp",
              "Your number and anything you choose to send us in the chat.",
              "No. It stays in WhatsApp",
            ],
            ar: [
              "واتساب",
              "رقمك وكل ما تختار إرساله في المحادثة.",
              "لا، يبقى في واتساب",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "uploaded-cvs",
    heading: {
      en: "CVs and documents you upload",
      ar: "السير الذاتية والملفات التي ترفعها",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Some career tools let you upload a PDF, DOCX or TXT file. The file is sent to our server, which reads the text and sends it back to your screen. The server does not save the file or the text. The analysis follows fixed rules written into the site, and your text is not sent to another company to be analysed.",
          ar: "تسمح بعض الأدوات المهنية برفع ملف PDF أو DOCX أو TXT. يُرسل الملف إلى خادمنا ليقرأ النص ويعيده إلى شاشتك، ولا يحفظ الخادم الملف ولا النص. يجري التحليل وفق قواعد ثابتة مكتوبة في الموقع، ولا يُرسل نصك إلى شركة أخرى لتحليله.",
        },
      },
      {
        type: "paragraph",
        text: {
          en: "You can remove anything you would rather not share before uploading, such as your address, date of birth or ID number. The tools do not need them.",
          ar: "يمكنك قبل الرفع حذف ما لا تريد مشاركته، مثل عنوانك أو تاريخ ميلادك أو رقم هويتك، فالأدوات لا تحتاج إليها.",
        },
      },
    ],
  },
  {
    id: "how-we-use-it",
    heading: { en: "How we use it", ar: "كيف نستخدمها" },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "To reply to your request or message.",
            "To do the service you order. For job applications, this includes sending your CV and details to the employers or job sites you approve.",
            "To send you the newsletter, if you joined it.",
            "To find and fix problems on the site, and to see which pages are useful.",
          ],
          ar: [
            "للرد على طلبك أو رسالتك.",
            "لتنفيذ الخدمة التي تطلبها. وفي خدمة التقديم يشمل ذلك إرسال سيرتك وبياناتك إلى جهات التوظيف أو مواقع الوظائف التي توافق عليها.",
            "لإرسال النشرة البريدية إذا اشتركت فيها.",
            "لاكتشاف مشكلات الموقع وإصلاحها، ومعرفة الصفحات المفيدة.",
          ],
        },
      },
    ],
  },
  {
    id: "who-handles-it",
    heading: {
      en: "Other companies involved",
      ar: "الشركات الأخرى التي نعتمد عليها",
    },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "We use outside services to run the site. Each one handles only what it needs for its job:",
          ar: "نستخدم خدمات خارجية لتشغيل الموقع، وتتعامل كل منها مع ما تحتاجه لعملها فقط:",
        },
      },
      {
        type: "list",
        items: {
          en: [
            "Vercel hosts the site and counts visits for us. Like any web host, it receives technical details such as your IP address and browser type.",
            "A database service stores the form and newsletter entries listed above.",
            "Telegram or Resend, an email service, may carry an alert to us when you send a form, so we see it quickly. The alert includes what you wrote in the form.",
            "WhatsApp carries the conversation if you choose to message us there. Its own privacy policy applies.",
            "Google Analytics is used only if we switch it on. It would then set its own cookies to count visits.",
          ],
          ar: [
            "تستضيف Vercel الموقع وتحصي الزيارات لنا. ومثل أي خدمة استضافة، تصلها بيانات تقنية مثل عنوان IP ونوع المتصفح.",
            "تحفظ خدمة قواعد بيانات ما يصلنا من النماذج والنشرة كما في الجدول أعلاه.",
            "قد ينقل Telegram أو خدمة البريد Resend تنبيهاً إلينا عند إرسال نموذج لنراه بسرعة، ويتضمن التنبيه ما كتبته في النموذج.",
            "ينقل واتساب المحادثة إذا اخترت مراسلتنا عبره، وتنطبق عليها سياسة الخصوصية الخاصة به.",
            "لا تُستخدم Google Analytics إلا إذا فعّلناها، وعندها تضع ملفات تعريف ارتباط خاصة بها لإحصاء الزيارات.",
          ],
        },
      },
    ],
  },
  {
    id: "cookies",
    heading: {
      en: "Cookies and browser storage",
      ar: "ملفات تعريف الارتباط والتخزين في المتصفح",
    },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "Language: a cookie named NEXT_LOCALE may remember whether you chose Arabic or English. It ends when you close the browser.",
            "WhatsApp button: after you tap it, a short note in your browser hides the red badge until you close the tab.",
            "Visit counts: Vercel Web Analytics works without cookies. It records page views, and whether a form was sent or the WhatsApp button was used. For service requests it also records which service was chosen. It does not receive your name, contact details or message.",
          ],
          ar: [
            "اللغة: قد يتذكر ملف تعريف ارتباط اسمه NEXT_LOCALE هل اخترت العربية أو الإنجليزية، وينتهي عند إغلاق المتصفح.",
            "زر واتساب: بعد الضغط عليه تُحفظ ملاحظة قصيرة في متصفحك تخفي العلامة الحمراء حتى تغلق الصفحة.",
            "إحصاء الزيارات: تعمل Vercel Web Analytics دون ملفات تعريف ارتباط. تسجل مشاهدات الصفحات، وهل أُرسل نموذج أو استُخدم زر واتساب، والخدمة المختارة عند إرسال طلب. ولا يصلها اسمك أو بيانات تواصلك أو نص رسالتك.",
          ],
        },
      },
    ],
  },
  {
    id: "how-long",
    heading: { en: "How long we keep it", ar: "مدة الاحتفاظ بالبيانات" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "Form and newsletter entries are not deleted automatically. They stay in our database until we remove them, for example because you asked us to. We do not need them to be kept forever, so tell us when you want yours gone.",
          ar: "لا تُحذف بيانات النماذج والنشرة تلقائياً، بل تبقى في قاعدة بياناتنا إلى أن نحذفها، مثلاً عندما تطلب ذلك. ولا نحتاج إلى بقائها للأبد، فأخبرنا متى أردت حذف بياناتك.",
        },
      },
    ],
  },
  {
    id: "your-choices",
    heading: { en: "Your choices", ar: "خياراتك" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "You can ask us what we hold about you, ask us to correct it or delete it, or ask us to stop sending the newsletter. Write from the same email or phone number you used before, so we can find your record. Sometimes we may have to keep part of it, for example where the law requires that.",
          ar: "يمكنك أن تسألنا عما نحتفظ به عنك، أو تطلب تصحيحه أو حذفه، أو إيقاف النشرة البريدية. راسلنا من البريد أو الرقم نفسه الذي استخدمته سابقاً لنجد سجلك. وقد نضطر أحياناً إلى الاحتفاظ بجزء منه، كأن يتطلب النظام ذلك.",
        },
      },
      {
        type: "links",
        items: [
          {
            href: "/contact",
            label: {
              en: "Send a privacy request",
              ar: "أرسل طلباً يخص الخصوصية",
            },
          },
        ],
      },
    ],
  },
  {
    id: "security",
    heading: { en: "Keeping it safe", ar: "حماية البيانات" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "The site uses an encrypted connection (HTTPS). No website can promise complete security, so please do not send us passwords, national ID or Iqama numbers, bank details or card numbers. We do not need them to reply to you.",
          ar: "يستخدم الموقع اتصالاً مشفراً (HTTPS). ولا يمكن لأي موقع أن يعد بحماية كاملة، لذلك لا ترسل إلينا كلمات مرور أو أرقام هوية أو إقامة أو بيانات بنكية أو أرقام بطاقات، فنحن لا نحتاج إليها للرد عليك.",
        },
      },
    ],
  },
  {
    id: "changes",
    heading: { en: "Changes to this page", ar: "التغييرات على هذه الصفحة" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "When the way we handle information changes, we update this page and the date at the top.",
          ar: "عندما تتغير طريقة تعاملنا مع المعلومات، نحدّث هذه الصفحة والتاريخ في أعلاها.",
        },
      },
    ],
  },
];
