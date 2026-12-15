import { Check, X } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Locale } from "@/types/common";

/*
 * One example of the real work per service. Every sheet is readable text, is
 * labelled as an example, and shows invented people and employers only.
 */

type Say = (en: string, ar: string) => string;

const ink = "text-[#14283c]";
const soft = "text-[#4a6076]";
const markCss = `
@media (prefers-reduced-motion: no-preference) {
  .sheet-mark { background-size: 0% 100%; animation: sheet-mark .7s .5s ease-out forwards; }
  @keyframes sheet-mark { to { background-size: 100% 100%; } }
}`;

/** Highlighter stroke. It sweeps once when the page opens. */
function Mark({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <mark className="sheet-mark bg-transparent bg-[linear-gradient(#ffdc94,#ffdc94)] bg-[length:100%_100%] bg-no-repeat px-0.5 text-inherit rtl:bg-right">
      {children}
    </mark>
  );
}

function Paper({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-5 text-base leading-7 shadow-[0_30px_60px_-30px_#000] sm:p-7",
        ink,
        className
      )}
    >
      {children}
    </div>
  );
}

function ApplicationRecord({ say }: Readonly<{ say: Say }>) {
  const rows = [
    {
      job: say("Accountant, retail group", "محاسب، مجموعة تجزئة"),
      place: say("Jeddah, company careers page", "جدة، موقع الشركة"),
      state: "sent",
      status: say("Sent 3 March", "أُرسل 3 مارس"),
      detail: say("CV version 2", "النسخة 2 من السيرة"),
    },
    {
      job: say("Senior accountant, contractor", "محاسب أول، شركة مقاولات"),
      place: say("Riyadh, email to HR", "الرياض، بريد الموارد البشرية"),
      state: "sent",
      status: say("Sent 5 March", "أُرسل 5 مارس"),
      detail: say("CV version 3", "النسخة 3 من السيرة"),
    },
    {
      job: say("Auditor, accounting firm", "مراجع حسابات، مكتب محاسبة"),
      place: say("Dammam", "الدمام"),
      state: "no",
      status: say("You said no", "رفضتها"),
      detail: say("Too much travel", "سفر كثير"),
    },
    {
      job: say("Accounts payable lead", "مسؤول حسابات دائنة"),
      place: say("Jeddah", "جدة"),
      state: "wait",
      status: say("Your decision", "بانتظار قرارك"),
      detail: say("Not sent yet", "لم يُرسل بعد"),
    },
  ] as const;

  return (
    <Paper>
      <p className="flex items-baseline justify-between gap-4 border-b-2 border-[#14283c] pb-3 text-xl font-bold">
        {say("Application record", "سجل الطلبات")}
        <span className={cn("text-base font-normal", soft)}>
          {say("2 of 5 sent", "أُرسل 2 من 5")}
        </span>
      </p>
      <ul>
        {rows.map((row) => (
          <li
            key={row.job}
            className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-[#d7e3ec] py-3.5 last:border-0 last:pb-0"
          >
            <span className={cn("font-bold", row.state === "no" && "line-through decoration-2")}>
              {row.job}
            </span>
            <span
              className={cn(
                "flex items-center gap-1.5 font-semibold",
                row.state === "sent" && "text-[#1f6b48]",
                row.state === "no" && "text-[#9b2c2c]",
                row.state === "wait" && "text-[#8a4b00]"
              )}
            >
              {row.state === "sent" ? (
                <Check aria-hidden="true" className="h-5 w-5" strokeWidth={3} />
              ) : null}
              {row.state === "no" ? (
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={3} />
              ) : null}
              {row.state === "wait" ? <Mark>{row.status}</Mark> : row.status}
            </span>
            <span className={soft}>{row.place}</span>
            <span className={cn("text-end", soft)}>{row.detail}</span>
          </li>
        ))}
      </ul>
    </Paper>
  );
}

function LinkedInProfile({ say }: Readonly<{ say: Say }>) {
  return (
    <Paper className="overflow-hidden p-0 sm:p-0">
      <svg aria-hidden="true" viewBox="0 0 480 96" className="block w-full rtl:-scale-x-100">
        <rect width="480" height="96" fill="#2f78b7" />
        <path d="M250 96 340 24 480 96Z" fill="#8db5d3" />
        <path d="M150 96 226 52 300 96Z" fill="#0f4c81" />
      </svg>
      <div className="px-5 pb-6 sm:px-7">
        <svg
          aria-hidden="true"
          viewBox="0 0 88 88"
          className="relative -mt-11 h-[5.5rem] w-[5.5rem] rounded-full border-4 border-white"
        >
          <rect width="88" height="88" fill="#ffdc94" />
          <circle cx="44" cy="35" r="15" fill="#14283c" />
          <path d="M14 88a30 32 0 0 1 60 0Z" fill="#14283c" />
        </svg>
        <p className="mt-3 text-2xl font-bold">{say("Noura A.", "نورة أ.")}</p>
        <p className={cn("mt-1 line-through decoration-2", soft)}>
          {say("HR employee", "موظفة موارد بشرية")}
        </p>
        <p className="text-lg font-semibold leading-7">
          <Mark>
            {say(
              "HR operations specialist | Payroll and attendance | Contracting",
              "أخصائية عمليات موارد بشرية | الرواتب والحضور | قطاع المقاولات"
            )}
          </Mark>
        </p>
        <p className="mt-4 border-t border-[#d7e3ec] pt-4 font-bold">
          {say("About", "نبذة")}
        </p>
        <p className={cn("mt-1 line-through decoration-2", soft)}>
          {say("Motivated team player with a passion for people.", "طموحة وأحب العمل ضمن فريق.")}
        </p>
        <p className="mt-1">
          {say(
            "I run payroll for a contracting company of 300 people and moved our leave requests online last year.",
            "أدير رواتب 300 شخص في شركة مقاولات، ونقلت طلبات الإجازة إلى نظام إلكتروني العام الماضي."
          )}
        </p>
      </div>
    </Paper>
  );
}

function MarkedCv({ say }: Readonly<{ say: Say }>) {
  return (
    <Paper>
      <p className="text-2xl font-bold">{say("Khalid M.", "خالد م.")}</p>
      <p className={soft}>
        {say("Maintenance technician, Dammam", "فني صيانة، الدمام")}
      </p>
      <p className="mt-4 border-b-2 border-[#14283c] pb-1 font-bold">
        {say("Experience", "الخبرات")}
      </p>
      <p className="mt-3 font-semibold">
        {say("Food factory, 2022 to now", "مصنع أغذية، 2022 حتى الآن")}
      </p>
      <p className={cn("mt-2 line-through decoration-2", soft)}>
        {say("Responsible for machine maintenance.", "مسؤول عن صيانة الآلات.")}
      </p>
      <p className="mt-1">
        {say("Maintain ", "أتولى صيانة ")}
        <Mark>{say("14 packing machines", "14 آلة تغليف")}</Mark>
        {say(" on two lines and introduced a ", " على خطي إنتاج، وأعددت ")}
        <Mark>{say("weekly checklist", "قائمة فحص أسبوعية")}</Mark>
        {say(" that the night shift now uses.", " تستخدمها الآن المناوبة الليلية.")}
      </p>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-[#eef5fa] p-4">
        <dt className="col-span-2 font-bold">
          {say("What we asked to get there", "الأسئلة التي أوصلتنا إلى ذلك")}
        </dt>
        <dd className="border-s-4 border-[#f59e0b] ps-3">
          {say("How many machines?", "كم عدد الآلات؟")}
        </dd>
        <dd className="border-s-4 border-[#f59e0b] ps-3">
          {say("What exists now because of you?", "ما الذي أضفته بنفسك؟")}
        </dd>
      </dl>
    </Paper>
  );
}

function LetterAndAdvert({ say }: Readonly<{ say: Say }>) {
  return (
    <div>
      <div className="me-8 rounded-t-2xl bg-[#cfe5f6] p-5 pb-10 text-base leading-7 text-[#0b2740] sm:me-16 sm:px-7">
        <p className="font-bold">{say("From the advert", "من الإعلان")}</p>
        <p>
          {say("The supervisor will run ", "يتولى المشرف ")}
          <Mark>{say("monthly stock counts", "الجرد الشهري")}</Mark>
          {say(" and ", " و")}
          <Mark>{say("train new staff", "تدريب الموظفين الجدد")}</Mark>.
        </p>
      </div>
      <Paper className="relative -mt-6 ms-4 sm:ms-10">
        <p>{say("Dear Hiring Manager,", "السادة فريق التوظيف المحترمين،")}</p>
        <p className="mt-3">
          {say("I have led ", "توليت ")}
          <Mark>{say("monthly stock counts", "الجرد الشهري")}</Mark>
          {say(
            " for two years in a spare-parts warehouse in Dammam. Last summer I ",
            " لمدة عامين في مستودع قطع غيار في الدمام. وفي الصيف الماضي "
          )}
          <Mark>
            {say("trained three new colleagues", "دربت ثلاثة زملاء جدد")}
          </Mark>
          {say(" on the scanning system.", " على نظام المسح الضوئي.")}
        </p>
        <p className="mt-3">
          {say(
            "Your new branch is close to the suppliers I already work with.",
            "فرعكم الجديد قريب من الموردين الذين أتعامل معهم."
          )}
        </p>
        <p className="mt-3 font-semibold">{say("Faisal S.", "فيصل س.")}</p>
      </Paper>
    </div>
  );
}

function InterviewAnswer({ say }: Readonly<{ say: Say }>) {
  const parts = [
    { key: "S", size: "20%", name: say("Situation", "الموقف"), color: "bg-[#8db5d3]" },
    { key: "T", size: "10%", name: say("Task", "المهمة"), color: "bg-[#cfe5f6]" },
    { key: "A", size: "60%", name: say("Action", "الإجراء"), color: "bg-[#f59e0b]" },
    { key: "R", size: "10%", name: say("Result", "النتيجة"), color: "bg-[#c5e8d5]" },
  ];

  return (
    <div className="space-y-4 text-base leading-7">
      <p className="me-10 rounded-2xl rounded-es-none bg-white p-5 text-xl font-bold leading-8 text-[#14283c] sm:me-20">
        {say(
          "Tell me about a problem you solved in your project.",
          "حدثني عن مشكلة حللتها في مشروعك."
        )}
      </p>
      <div className="ms-4 rounded-2xl rounded-ee-none bg-[#c5e8d5] p-5 text-[#0c2b1d] sm:ms-10">
        <p>
          {say(
            "Two weeks before the demo our map screen kept crashing. It was my part. I switched features off one by one until I found a list we loaded twice...",
            "قبل العرض بأسبوعين كانت شاشة الخريطة تتوقف وكانت مسؤوليتي. عطلت المزايا واحدة تلو الأخرى حتى وجدت قائمة تُحمّل مرتين..."
          )}
        </p>
      </div>
      <div className="rounded-2xl bg-white p-5 text-[#14283c]">
        <p className="font-bold">
          {say("How to divide your answer", "كيف توزع إجابتك")}
        </p>
        <div aria-hidden="true" className="mt-3 flex h-12 overflow-hidden rounded-lg">
          {parts.map((part) => (
            <span
              key={part.key}
              style={{ width: part.size }}
              className={cn("grid place-items-center font-bold text-[#1b1304]", part.color)}
            >
              {part.key}
            </span>
          ))}
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-4">
          {parts.map((part) => (
            <li key={part.key}>
              <strong>{part.key}</strong> {part.name}{" "}
              <span className={soft}>{part.size}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectScope({ say }: Readonly<{ say: Say }>) {
  const outside = [
    say("Every clinic in the city", "كل عيادات المدينة"),
    say("Online payment", "الدفع الإلكتروني"),
    say("Diagnosis by photo", "التشخيص بالصور"),
  ];
  const inside = [
    say("Book and cancel a visit", "حجز الموعد وإلغاؤه"),
    say("Reminder the day before", "تذكير قبل الموعد بيوم"),
    say("List of confirmed patients", "قائمة من أكدوا الحضور"),
  ];

  return (
    <div className="rounded-[2rem] border-2 border-dashed border-white/60 p-5 text-base leading-7 sm:p-8">
      <p className="text-lg font-bold text-white">
        {say("The first idea: a platform for all healthcare", "الفكرة الأولى: منصة لكل الخدمات الصحية")}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-6 text-[#a9c6e0]">
        {outside.map((entry) => (
          <li key={entry} className="line-through decoration-2">
            {entry}
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-2xl bg-[#c5e8d5] p-5 text-[#0c2b1d] sm:ms-10 sm:p-7">
        <p className="text-xl font-bold">
          {say("What the team builds: one dental clinic", "ما يبنيه الفريق: عيادة أسنان واحدة")}
        </p>
        <ul className="mt-3 space-y-1.5">
          {inside.map((entry) => (
            <li key={entry} className="flex gap-2">
              <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
              {entry}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-[#0c2b1d]/25 pt-3">
          <strong>{say("It works if: ", "ينجح المشروع إذا: ")}</strong>
          {say(
            "five people can book without help.",
            "استطاع خمسة أشخاص الحجز دون مساعدة."
          )}
        </p>
      </div>
    </div>
  );
}

function CourseChoices({ say }: Readonly<{ say: Say }>) {
  const groups = [
    {
      verdict: say("Take now", "الآن"),
      panel: "bg-[#c5e8d5] text-[#0c2b1d]",
      course: say("SQL for beginners", "SQL للمبتدئين"),
      why: say("Named in most of the adverts you saved.", "يظهر في معظم الإعلانات التي حفظتها."),
    },
    {
      verdict: say("After that", "بعدها"),
      panel: "bg-[#ffdc94] text-[#1b1304]",
      course: "Power BI",
      why: say("Easier once you can query the data.", "أسهل عندما تستطيع الاستعلام عن البيانات."),
    },
    {
      verdict: say("Later", "لاحقاً"),
      panel: "bg-[#cfe5f6] text-[#0b2740]",
      course: "PMP",
      why: say("Needs years of leading projects first.", "تحتاج أولاً إلى سنوات في قيادة المشاريع."),
    },
    {
      verdict: say("Skip", "تجاوزها"),
      panel: "bg-white/10 text-white",
      course: say("General leadership diploma", "دبلوم عام في القيادة"),
      why: say("No advert for this role asks for it.", "لا يطلبها أي إعلان لهذه الوظيفة."),
    },
  ];

  return (
    <div className="text-base leading-7">
      <p className="text-lg font-bold">
        {say("Goal: junior data analyst", "الهدف: محلل بيانات مبتدئ")}
      </p>
      <ol className="mt-4 space-y-2">
        {groups.map((group, index) => (
          <li
            key={group.course}
            className={cn(
              "grid grid-cols-[5.5rem_1fr] gap-4 rounded-2xl p-4 sm:grid-cols-[7rem_1fr] sm:px-6",
              ["", "sm:ms-6", "sm:ms-12", "sm:ms-[4.5rem]"][index],
              group.panel
            )}
          >
            <span className="text-lg font-bold">{group.verdict}</span>
            <span>
              <strong className={cn("block text-lg", index === 3 && "line-through")}>
                {group.course}
              </strong>
              {group.why}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function RoadmapTimeline({ say }: Readonly<{ say: Say }>) {
  const stages = [
    [say("Months 1 to 4", "الأشهر 1 إلى 4"), say("SQL and Excel", "SQL وExcel"), say("One published report", "تقرير واحد منشور")],
    [say("Months 5 to 8", "الأشهر 5 إلى 8"), say("Graduation project with real data", "مشروع التخرج ببيانات حقيقية"), say("A demo and a README", "عرض وملف README")],
    [say("Months 9 to 12", "الأشهر 9 إلى 12"), say("Cooperative training", "التدريب التعاوني"), say("A work example you may share", "نموذج عمل يُسمح بمشاركته")],
    [say("Months 13 to 15", "الأشهر 13 إلى 15"), say("CV, LinkedIn, applications", "السيرة ولينكدإن والتقديم"), say("Applications for one clear role", "طلبات لوظيفة واحدة واضحة")],
  ];

  return (
    <div className="relative text-base leading-7">
      <svg
        aria-hidden="true"
        viewBox="0 0 60 400"
        preserveAspectRatio="none"
        className="absolute inset-y-4 start-0 h-[calc(100%-2rem)] w-12 rtl:-scale-x-100"
        fill="none"
      >
        <path
          d="M30 400C-5 350 65 300 30 250S-5 170 30 130 60 40 30 0"
          stroke="#f59e0b"
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="relative space-y-3 ps-16">
        {[...stages].reverse().map(([time, work, proof], index) => (
          <li
            key={time}
            className={cn(
              "rounded-2xl p-4 sm:px-6",
              index === 0 ? "bg-[#ffdc94] text-[#1b1304]" : "bg-white/10 text-white"
            )}
          >
            <p className={index === 0 ? "" : "text-[#a9c6e0]"}>{time}</p>
            <p className="text-lg font-bold">{work}</p>
            <p>
              <span className="font-semibold">{say("Proof: ", "الدليل: ")}</span>
              {proof}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OptionNotes({ say }: Readonly<{ say: Say }>) {
  const rows = [
    [say("An ordinary day", "يوم عمل عادي"), say("Talking to users, writing requirements", "حديث مع المستخدمين وكتابة المتطلبات"), say("Solving tickets, fixing devices", "حل البلاغات وإصلاح الأجهزة")],
    [say("You already have", "لديك الآن"), say("Systems analysis course", "مقرر تحليل النظم"), say("Summer job in a computer shop", "عمل صيفي في محل حاسوب")],
    [say("Test it this month", "جرّبه هذا الشهر"), say("Document one process at your college", "وثّق إجراءً واحداً في كليتك"), say("Help the college lab for a week", "ساعد معمل الكلية لمدة أسبوع")],
  ];

  return (
    <Paper>
      <p className="text-xl font-bold">
        {say("Notes: which of the two?", "ملاحظات: أي الخيارين؟")}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-x-3 sm:gap-x-5">
        <p className="rounded-t-xl bg-[#ffdc94] px-3 pt-3 text-lg font-bold leading-6 sm:px-4">
          {say("Business analysis", "تحليل الأعمال")}
        </p>
        <p className="px-3 pt-3 text-lg font-bold leading-6 sm:px-4">
          {say("IT support", "الدعم التقني")}
        </p>
        {rows.map(([label, first, second], index) => (
          <div key={label} className="contents">
            <p
              className={cn(
                "bg-[#ffdc94] px-3 py-3 sm:px-4",
                index === rows.length - 1 && "rounded-b-xl"
              )}
            >
              <span className="block text-sm font-semibold">{label}</span>
              {first}
            </p>
            <p className="px-3 py-3 sm:px-4">
              <span className={cn("block text-sm font-semibold", soft)}>{label}</span>
              {second}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-[#d7e3ec] pt-4">
        <strong>{say("For now: ", "حالياً: ")}</strong>
        {say(
          "try business analysis first. Decide again after the test.",
          "جرّب تحليل الأعمال أولاً، ثم أعد القرار بعد التجربة."
        )}
      </p>
    </Paper>
  );
}

function SearchWeek({ say }: Readonly<{ say: Say }>) {
  const days = [
    { day: say("Sunday", "الأحد"), width: "w-1/2", time: say("1 hour", "ساعة"), task: say("Check 3 sites, save 5 jobs", "راجع 3 مواقع واحفظ 5 وظائف"), color: "bg-[#8db5d3]" },
    { day: say("Tuesday", "الثلاثاء"), width: "w-full", time: say("2 hours", "ساعتان"), task: say("Tailor the CV, send 2", "خصص السيرة وأرسل طلبين"), color: "bg-[#f59e0b]" },
    { day: say("Thursday", "الخميس"), width: "w-3/4", time: say("1.5 hours", "ساعة ونصف"), task: say("Send 1, message 2 people", "أرسل طلباً وراسل شخصين"), color: "bg-[#f59e0b]" },
    { day: say("Saturday", "السبت"), width: "w-1/4", time: say("30 minutes", "30 دقيقة"), task: say("Update the tracker, follow up", "حدّث الجدول وتابع الطلبات"), color: "bg-[#c5e8d5]" },
  ];

  return (
    <Paper>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-xl font-bold">
        {say("A week with 5 hours to spare", "أسبوع فيه 5 ساعات متاحة")}
      </p>
      <ul className="mt-4 space-y-4">
        {days.map((entry) => (
          <li key={entry.day}>
            <p className="flex justify-between gap-4">
              <strong>{entry.day}</strong>
              <span className={soft}>{entry.time}</span>
            </p>
            <span aria-hidden="true" className="mt-1 block h-4 rounded-full bg-[#eef5fa]">
              <span className={cn("block h-full rounded-full", entry.width, entry.color)} />
            </span>
            <p className="mt-1">{entry.task}</p>
          </li>
        ))}
      </ul>
    </Paper>
  );
}

function ReadmeReview({ say }: Readonly<{ say: Say }>) {
  const lines = [
    { code: "# clinic-booking", note: "" },
    { code: say("Booking app for patients and reception staff.", "تطبيق حجز للمرضى وموظفي الاستقبال."), note: say("Added: who it is for", "أضفنا: لمن هذا المشروع") },
    { code: "## " + say("My part", "مساهمتي"), note: "" },
    { code: say("API and the double-booking check.", "الواجهة البرمجية ومنع تكرار الحجز."), note: say("Added: your own work in the team", "أضفنا: عملك أنت ضمن الفريق") },
    { code: "## " + say("Run it", "التشغيل"), note: "" },
    { code: "npm install && npm run dev", note: say("Tested from a clean copy", "اختُبر من نسخة جديدة"), ltr: true },
  ];

  return (
    <div className="overflow-hidden rounded-2xl bg-[#0b1a29] text-base leading-7 text-[#e6eff7] shadow-[0_30px_60px_-30px_#000]">
      <p dir="ltr" className="border-b border-white/15 px-5 py-3 text-start font-mono font-semibold sm:px-7">
        README.md
      </p>
      <ol className="space-y-2 p-5 sm:p-7">
        {lines.map((line) => (
          <li key={line.code} className="grid gap-x-4">
            <span
              dir={line.ltr || line.code.startsWith("# ") ? "ltr" : undefined}
              className={cn(
                line.ltr && "font-mono",
                line.code.startsWith("#") && "text-lg font-bold text-white"
              )}
            >
              {line.code}
            </span>
            {line.note ? (
              <span className="mb-2 mt-1 w-fit rounded-lg bg-[#ffdc94] px-3 py-0.5 font-semibold text-[#1b1304]">
                {line.note}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="border-t border-white/15 px-5 py-4 sm:px-7">
        {say("Was one line: \"My final project, React and Node.\"", "كان سطراً واحداً: «مشروعي النهائي، React وNode»")}
      </p>
    </div>
  );
}

const visuals: Record<string, (props: { say: Say }) => ReactNode> = {
  "job-application-support": ApplicationRecord,
  "linkedin-profile-optimization": LinkedInProfile,
  "cv-writing": MarkedCv,
  "cover-letter-writing": LetterAndAdvert,
  "portfolio-github-review": ReadmeReview,
  "job-internship-search": SearchWeek,
  "career-consultation": OptionNotes,
  "career-roadmap": RoadmapTimeline,
  "course-selection-career-alignment": CourseChoices,
  "interview-preparation": InterviewAnswer,
  "final-year-project-guidance": ProjectScope,
};

interface SolutionHeroVisualProps {
  slug: string;
  locale: Locale;
}

export function SolutionHeroVisual({
  slug,
  locale,
}: Readonly<SolutionHeroVisualProps>) {
  const Visual = visuals[slug];

  if (!Visual) {
    return null;
  }

  const say: Say = (en, ar) => (locale === "ar" ? ar : en);

  return (
    <figure className="mx-auto w-full max-w-xl">
      <style>{markCss}</style>
      <Visual say={say} />
      <figcaption className="mt-4 text-[#a9c6e0]">
        {say(
          "Illustrative example, not a real client.",
          "مثال توضيحي وليس لعميل حقيقي."
        )}
      </figcaption>
    </figure>
  );
}
