import type { ContentSection } from "@/types/common";

export const accessibilitySections: readonly ContentSection[] = [
  {
    id: "what-we-do",
    heading: { en: "What we build for", ar: "ما نراعيه في الموقع" },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "Keyboard: you can reach links, menus and form fields with the Tab key, and the selected item has a visible outline.",
            "Screen readers: pages use real headings, lists and tables, and form fields have written labels.",
            "Forms: mistakes are explained in words next to the field, not by colour alone, and the cursor moves to the first one.",
            "Zoom and small screens: text grows with your browser settings, and pages rearrange to fit a phone.",
            "Contrast: we choose text and background colours that are easy to tell apart.",
            "Movement: if your device is set to reduce motion, decorative animations stop.",
            "Language: every page exists in Arabic, laid out from right to left, and in English.",
          ],
          ar: [
            "لوحة المفاتيح: يمكنك الوصول إلى الروابط والقوائم وحقول النماذج بمفتاح Tab، ويظهر إطار واضح حول العنصر المحدد.",
            "قارئات الشاشة: تستخدم الصفحات عناوين وقوائم وجداول حقيقية، ولحقول النماذج تسميات مكتوبة.",
            "النماذج: نشرح الخطأ بالكلمات بجانب الحقل لا باللون وحده، وينتقل المؤشر إلى أول خطأ.",
            "التكبير والشاشات الصغيرة: يكبر النص مع إعدادات متصفحك، وتعيد الصفحات ترتيب نفسها لتناسب الجوال.",
            "التباين: نختار ألواناً للنص والخلفية يسهل التمييز بينها.",
            "الحركة: إذا كان جهازك مضبوطاً على تقليل الحركة فتتوقف الرسوم المتحركة الزخرفية.",
            "اللغة: كل صفحة متوفرة بالعربية من اليمين إلى اليسار، وبالإنجليزية.",
          ],
        },
      },
    ],
  },
  {
    id: "known-limits",
    heading: { en: "What may still be difficult", ar: "ما قد يبقى صعباً" },
    blocks: [
      {
        type: "list",
        items: {
          en: [
            "Uploaded CVs: the tools can only read real text. A scanned page or a photo of a CV will not work, so paste the text instead.",
            "Wide tables: on a phone, some tables need to be scrolled sideways.",
            "The 3D model on the homepage is decorative. Everything it shows is also written as text beside it.",
            "Other websites: we link to employers, universities and WhatsApp, and we do not control how accessible they are.",
          ],
          ar: [
            "السير المرفوعة: تقرأ الأدوات النص الحقيقي فقط، فلا تعمل الصفحة الممسوحة ضوئياً أو صورة السيرة. الصق النص بدلاً من ذلك.",
            "الجداول العريضة: تحتاج بعض الجداول إلى التمرير جانبياً على الجوال.",
            "المجسم ثلاثي الأبعاد في الصفحة الرئيسية للزينة، وكل ما يعرضه مكتوب نصاً بجانبه.",
            "المواقع الأخرى: نضع روابط لجهات توظيف وجامعات وواتساب، ولا نتحكم في سهولة استخدامها.",
          ],
        },
      },
      {
        type: "paragraph",
        text: {
          en: "This page describes what we aim for. It is not a certificate, and we may have missed something.",
          ar: "تصف هذه الصفحة ما نسعى إليه. وهي ليست شهادة اعتماد، وقد يكون فاتنا شيء.",
        },
      },
    ],
  },
  {
    id: "report",
    heading: { en: "Tell us about a problem", ar: "أبلغنا عن مشكلة" },
    blocks: [
      {
        type: "paragraph",
        text: {
          en: "If something blocks you, tell us which page it is, what you were trying to do, and the device, browser or assistive technology you use. If the form itself is the problem, use the WhatsApp button. We can also take your service request in the chat.",
          ar: "إذا منعك شيء من إتمام ما تريد، فأخبرنا باسم الصفحة وما كنت تحاول فعله والجهاز أو المتصفح أو التقنية المساعدة التي تستخدمها. وإذا كانت المشكلة في النموذج نفسه فاستخدم زر واتساب، ويمكننا استقبال طلبك في المحادثة أيضاً.",
        },
      },
      {
        type: "links",
        items: [
          {
            href: "/contact",
            label: { en: "Report a problem", ar: "الإبلاغ عن مشكلة" },
          },
        ],
      },
    ],
  },
];
