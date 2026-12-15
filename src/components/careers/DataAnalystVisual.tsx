import type { Locale } from "@/types/common";

const rows = [
  { city: "riyadh", amount: "1,200", group: "riyadh" },
  { city: "الرياض", amount: "800", group: "riyadh" },
  { city: "jedah", amount: "700", group: "jeddah" },
  { city: "Riyadh ", amount: "1,000", group: "riyadh" },
  { city: "Jeddah", amount: "900", group: "jeddah" },
] as const;

const copy = {
  en: {
    note: "Example with invented numbers",
    raw: "1. The data you are given",
    clean: "2. Cleaned and counted",
    finding: "3. What you tell the manager",
    riyadh: "Riyadh",
    jeddah: "Jeddah",
    message:
      "Riyadh brings in 65% of sales. The old report missed it because the city was spelled three ways.",
  },
  ar: {
    note: "مثال بأرقام افتراضية",
    raw: "1. البيانات كما تصلك",
    clean: "2. بعد التنظيف والجمع",
    finding: "3. ما تقوله للمدير",
    riyadh: "الرياض",
    jeddah: "جدة",
    message:
      "تمثل الرياض 65% من المبيعات. لم يُظهر التقرير القديم ذلك لأن اسم المدينة كُتب بثلاث طرق.",
  },
} as const;

/** The analyst's job in one picture: messy rows, clean totals, one sentence. */
export function DataAnalystVisual({ locale }: Readonly<{ locale: Locale }>) {
  const t = copy[locale];

  return (
    <figure className="mx-auto max-w-xl">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .analyst-bar { animation: analyst-bar 900ms 300ms cubic-bezier(.2,.7,.2,1) both; transform-origin: left center; }
          [dir="rtl"] .analyst-bar { transform-origin: right center; }
          @keyframes analyst-bar { from { transform: scaleX(.05); } }
        }
      `}</style>

      <div className="rounded-t-[2rem] bg-white p-5 text-[#14283c] sm:p-6">
        <p className="font-semibold">{t.raw}</p>
        <ul dir="ltr" className="mt-3 font-mono text-base">
          {rows.map((row) => (
            <li
              key={row.city}
              className="flex justify-between border-b border-[#c8dbea] py-1.5 last:border-0"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={
                    row.group === "riyadh"
                      ? "h-3 w-3 rounded-full bg-[var(--color-accent)]"
                      : "h-3 w-3 rounded-full bg-[#2f78b7]"
                  }
                />
                {row.city}
              </span>
              <span>{row.amount}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#cfe5f6] p-5 text-[#0b2740] sm:p-6">
        <p className="font-semibold">{t.clean}</p>
        <dl className="mt-3 space-y-2.5">
          {(
            [
              [t.riyadh, "3,000", "100%", "bg-[var(--color-accent)]"],
              [t.jeddah, "1,600", "53%", "bg-[#2f78b7]"],
            ] as const
          ).map(([label, value, width, colour]) => (
            <div
              key={label}
              className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-3"
            >
              <dt>{label}</dt>
              <dd aria-hidden="true">
                <span
                  className={`analyst-bar block h-7 rounded-[var(--radius-sm)] ${colour}`}
                  style={{ width }}
                />
              </dd>
              <dd className="text-end font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-b-[2rem] bg-[#ffdc94] p-5 text-[#1b1304] sm:p-6">
        <p className="font-semibold">{t.finding}</p>
        <p className="mt-2 text-xl font-bold leading-8">{t.message}</p>
      </div>

      <figcaption className="mt-3 text-[#a9c6e0]">{t.note}</figcaption>
    </figure>
  );
}
