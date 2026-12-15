import type { Locale } from "@/types/common";

const copy = {
  en: {
    title: "clinic-booking",
    caption: "Example project history. Read it from the bottom up.",
    commits: [
      ["Version 1.0 goes live", "Deployment, logs"],
      ["Run the tests on every change", "Testing"],
      ["Patients see only their bookings", "Security"],
      ["Booking page in two languages", "Web"],
      ["Save appointments in a database", "SQL"],
      ["Book from the terminal", "Programming, Git"],
    ],
  },
  ar: {
    title: "clinic-booking",
    caption: "سجل مشروع افتراضي. اقرأه من الأسفل إلى الأعلى.",
    commits: [
      ["الإصدار 1.0: متاح عبر رابط عام", "النشر والسجلات"],
      ["تشغيل الاختبارات مع كل تعديل", "الاختبار"],
      ["كل مريض يرى حجوزاته فقط", "الأمان"],
      ["صفحة حجز بلغتين", "الويب"],
      ["حفظ المواعيد في قاعدة بيانات", "SQL"],
      ["حجز موعد واحد من الطرفية", "البرمجة وGit"],
    ],
  },
} as const;

/* Rows are 84px tall. The side branch leaves at row 5 and merges at row 2. */
const rowHeight = 84;
const centre = (row: number) => row * rowHeight + rowHeight / 2;

/** The learning path drawn as the commit history of one growing project. */
export function SoftwareEngineerVisual({
  locale,
}: Readonly<{ locale: Locale }>) {
  const t = copy[locale];
  const branchRows = new Set([2, 3]);

  return (
    <figure className="mx-auto max-w-xl">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .history-line { stroke-dasharray: 1; animation: history-line 1.6s ease-out both; }
          @keyframes history-line { from { stroke-dashoffset: 1; } }
        }
      `}</style>

      <div className="rounded-[2rem] bg-white p-5 text-[#14283c] sm:p-7">
        <p dir="ltr" className="font-mono text-lg font-bold rtl:text-end">
          {t.title}
        </p>

        <div className="relative mt-4">
          <svg
            aria-hidden="true"
            width="64"
            height={rowHeight * 6}
            viewBox={`0 0 64 ${rowHeight * 6}`}
            fill="none"
            className="absolute start-0 top-0 rtl:-scale-x-100"
          >
            <path
              className="history-line"
              pathLength="1"
              d={`M16 ${centre(5)} V ${centre(0)}`}
              stroke="#0f4c81"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              className="history-line"
              pathLength="1"
              d={`M16 ${centre(4)} C 16 ${centre(3) + 30} 46 ${centre(4) - 24} 46 ${centre(3)} V ${centre(2)} C 46 ${centre(1) + 24} 16 ${centre(2) - 30} 16 ${centre(1)}`}
              stroke="#f59e0b"
              strokeWidth="5"
            />
            {t.commits.map(([message], row) => (
              <circle
                key={message}
                cx={branchRows.has(row) ? 46 : 16}
                cy={centre(row)}
                r={row === 0 ? 13 : 9}
                fill={
                  row === 0
                    ? "#2f855a"
                    : branchRows.has(row)
                      ? "#f59e0b"
                      : "#0f4c81"
                }
                stroke="#fff"
                strokeWidth="4"
              />
            ))}
          </svg>

          <ol reversed>
            {t.commits.map(([message, skill]) => (
              <li
                key={message}
                className="flex h-[84px] flex-col justify-center ps-[4.75rem]"
              >
                <span className="font-semibold leading-6">{message}</span>
                <span className="text-[#4b5f72]">{skill}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 text-[#a9c6e0]">{t.caption}</figcaption>
    </figure>
  );
}
