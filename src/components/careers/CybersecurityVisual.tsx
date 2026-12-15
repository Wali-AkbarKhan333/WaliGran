import type { Locale } from "@/types/common";
import { cn } from "@/lib/utils";

/*
 * First and last level of each role, from the career progression document of
 * the Saudi Cybersecurity Workforce Framework (SCyWF 2026).
 */
const roles = [
  { en: "Defense analyst (SOC)", ar: "محلل دفاع سيبراني (SOC)", from: 1, to: 4 },
  { en: "Vulnerability assessment", ar: "تقييم الثغرات", from: 1, to: 3 },
  { en: "Risk officer", ar: "مسؤول مخاطر", from: 1, to: 4 },
  { en: "Compliance officer", ar: "مسؤول التزام", from: 1, to: 4 },
  { en: "Incident responder", ar: "الاستجابة للحوادث", from: 2, to: 4 },
  { en: "Auditor", ar: "مدقق أمن سيبراني", from: 2, to: 4 },
  { en: "Penetration tester", ar: "مختبر اختراق", from: 3, to: 4 },
] as const;

const levels = [1, 2, 3, 4] as const;
/** Minimum years in cybersecurity roles for each level, from the same document. */
const years = { 1: "0", 2: "1", 3: "4", 4: "10" } as const;

/** Which roles open at which level of the national framework. */
export function CybersecurityVisual({ locale }: Readonly<{ locale: Locale }>) {
  const ar = locale === "ar";

  return (
    <figure className="mx-auto max-w-xl">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .lane { animation: lane 800ms cubic-bezier(.2,.7,.2,1) both; transform-origin: left center; }
          [dir="rtl"] .lane { transform-origin: right center; }
          @keyframes lane { from { transform: scaleX(.1); } }
        }
      `}</style>

      <div className="rounded-[2rem] bg-white p-4 text-[#14283c] sm:p-7">
        <table className="w-full table-fixed border-collapse">
          <caption className="pb-4 text-start text-lg font-bold">
            {ar
              ? "أين يبدأ كل دور في الإطار السعودي؟"
              : "Where each role starts in the Saudi framework"}
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-[42%] text-start font-normal">
                <span className="sr-only">{ar ? "الدور" : "Role"}</span>
              </th>
              {levels.map((level) => (
                <th
                  key={level}
                  scope="col"
                  className={cn(
                    "rounded-t-[var(--radius-md)] pb-2 pt-2 text-center font-semibold",
                    level === 1 && "bg-[#ffdc94]"
                  )}
                >
                  <span className="sr-only">{ar ? "المستوى" : "Level"} </span>
                  <span aria-hidden="true">{ar ? "م" : "L"}</span>
                  {level}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.en}>
                <th
                  scope="row"
                  className="h-11 border-t border-[#c8dbea] pe-2 text-start text-base font-medium leading-5"
                >
                  {role[locale]}
                </th>
                {levels.map((level) => {
                  const open = level >= role.from && level <= role.to;

                  return (
                    <td
                      key={level}
                      className={cn(
                        "h-11 border-t border-[#c8dbea] p-0",
                        level === 1 && "bg-[#ffdc94]"
                      )}
                    >
                      {open ? (
                        <span
                          className={cn(
                            "lane block h-4",
                            role.from === 1
                              ? "bg-[#2f855a]"
                              : "bg-[var(--color-primary)]",
                            level === role.from && "ms-1.5 rounded-s-full",
                            level === role.to && "me-1.5 rounded-e-full"
                          )}
                        >
                          <span className="sr-only">{ar ? "نعم" : "Yes"}</span>
                        </span>
                      ) : (
                        <span className="sr-only">{ar ? "لا" : "No"}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <th
                scope="row"
                className="border-t border-[#c8dbea] py-3 pe-2 text-start text-base font-medium leading-5"
              >
                {ar ? "الحد الأدنى لسنوات الخبرة" : "Minimum years in the field"}
              </th>
              {levels.map((level) => (
                <td
                  key={level}
                  className={cn(
                    "border-t border-[#c8dbea] py-3 text-center text-lg font-bold",
                    level === 1 && "rounded-b-[var(--radius-md)] bg-[#ffdc94]"
                  )}
                >
                  {years[level]}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[#a9c6e0]">
        {ar
          ? "المصدر: الهيئة الوطنية للأمن السيبراني، وثيقة التدرج المهني في سيوف. عرض مبسّط لسبعة أدوار."
          : "Source: National Cybersecurity Authority, SCyWF career progression. Seven roles shown, simplified."}
      </figcaption>
    </figure>
  );
}
