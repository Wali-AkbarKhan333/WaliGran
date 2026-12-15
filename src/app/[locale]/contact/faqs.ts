import type { FaqItem } from "@/types/common";

export const contactFaqs: readonly FaqItem[] = [
  {
    question: {
      en: "How do I send you my CV?",
      ar: "كيف أرسل لكم سيرتي الذاتية؟",
    },
    answer: {
      en: "The form on this page takes text only. Attach your CV in a WhatsApp message, or send the form first and share the file when we reply.",
      ar: "النموذج في هذه الصفحة يقبل النص فقط. أرفق سيرتك في رسالة واتساب، أو أرسل النموذج أولاً ثم شاركنا الملف عندما نرد عليك.",
    },
  },
  {
    question: {
      en: "I am an employer. Can I post a vacancy with you?",
      ar: "أنا جهة توظيف، فهل يمكنني نشر وظيفة لديكم؟",
    },
    answer: {
      en: "No. Wali Gran does not publish vacancies. We work for the person applying: we look for suitable published jobs and submit applications they approve.",
      ar: "لا، فواليجران لا تنشر وظائف. نحن نعمل لصالح المتقدم: نبحث عن الوظائف المعلنة المناسبة له ونرسل الطلبات التي يوافق عليها.",
    },
  },
  {
    question: {
      en: "How do I report a mistake on a page?",
      ar: "كيف أبلغ عن خطأ في إحدى الصفحات؟",
    },
    answer: {
      en: "Choose “A problem on the website” in the form and copy the page address into your message. If something did not work, add the phone or browser you were using.",
      ar: "اختر «مشكلة في الموقع» في النموذج وانسخ رابط الصفحة في رسالتك. وإذا لم يعمل شيء ما فاذكر نوع الجهاز أو المتصفح الذي تستخدمه.",
    },
  },
  {
    question: {
      en: "How do I ask you to delete my details?",
      ar: "كيف أطلب حذف بياناتي؟",
    },
    answer: {
      en: "Choose “My data or privacy” and write from the same email or phone number you used before, so we can find the right record.",
      ar: "اختر «بياناتي أو الخصوصية» واكتب البريد أو رقم الجوال نفسه الذي استخدمته سابقاً، لنجد السجل الصحيح.",
    },
  },
];
