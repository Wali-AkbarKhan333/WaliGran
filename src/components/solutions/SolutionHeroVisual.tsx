"use client";

import {
    BriefcaseBusiness,
    CheckCircle2,
    ClipboardCheck,
    FileCheck2,
    FileText,
    GraduationCap,
    Linkedin,
    Map,
    MessageCircle,
    PenLine,
    ScanSearch,
    Search,
    Send,
    Sparkles,
    Target,
    UserCheck,
    Waypoints,
    Compass,
} from "lucide-react";
import {
  useEffect,
  useState,
} from "react";

import { cn } from "@/lib/utils";

interface SolutionHeroVisualProps {
  slug: string;
  locale: "en" | "ar";
}

export function SolutionHeroVisual({
    slug,
    locale,
  }: Readonly<SolutionHeroVisualProps>) {
    if (slug === "cv-writing") {
      return (
        <CvWritingVisual
          locale={locale}
        />
      );
    }
  
    const config =
      getServiceVisualConfig(
        slug,
        locale
      );
  
    if (!config) {
      return null;
    }
  
    return (
      <ServiceFlowVisual
        config={config}
      />
    );
  }

interface CvWritingVisualProps {
  locale: "en" | "ar";
}

const cvSteps = [
  {
    key: "raw",
    icon: FileText,
  },
  {
    key: "analysis",
    icon: ScanSearch,
  },
  {
    key: "optimization",
    icon: Sparkles,
  },
  {
    key: "professional",
    icon: FileCheck2,
  },
  {
    key: "ready",
    icon: Target,
  },
] as const;

export function CvWritingVisual({
  locale,
}: Readonly<CvWritingVisualProps>) {
  const [activeStep, setActiveStep] =
    useState(0);

  useEffect(() => {
    const timer =
      window.setInterval(() => {
        setActiveStep((current) =>
          current ===
          cvSteps.length - 1
            ? 0
            : current + 1
        );
      }, 1400);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const labels =
    locale === "ar"
      ? {
          title:
            "من سيرة عادية إلى سيرة جاهزة للتقديم",
          raw: "السيرة الحالية",
          analysis: "تحليل ATS",
          optimization: "التحسين",
          professional:
            "سيرة احترافية",
          ready: "جاهزة للتقديم",
          score: "درجة ATS",
          before: "قبل",
          after: "بعد",
        }
      : {
          title:
            "From raw CV to application-ready",
          raw: "Current CV",
          analysis: "ATS Analysis",
          optimization: "Optimization",
          professional:
            "Professional CV",
          ready: "Ready to Apply",
          score: "ATS Score",
          before: "Before",
          after: "After",
        };

  const atsScore =
    getAnimatedScore(activeStep);

  return (
    <div
      className={cn(
        "relative mx-auto w-full",
        "max-w-[520px]",
        "overflow-visible"
      )}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute",
          "inset-[12%]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-70 blur-3xl"
        )}
      />

      <div className="relative py-5">
        {/* Heading */}
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold text-[var(--color-primary)]">
            {labels.title}
          </p>
        </div>

        {/* CV preview */}
        <div
          className={cn(
            "relative mx-auto",
            "w-[78%]",
            "rounded-2xl",
            "bg-white",
            "p-5",
            "shadow-[var(--shadow-lg)]",
            "transition-all duration-700",
            activeStep >= 3
              ? "-translate-y-1 scale-[1.02]"
              : ""
          )}
        >
          {/* CV header */}
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-12 w-12",
                "items-center justify-center",
                "rounded-full",
                "bg-[var(--color-primary-light)]",
                "text-[var(--color-primary)]"
              )}
            >
              <FileText className="h-6 w-6" />
            </div>

            <div className="flex-1">
              <div className="h-3 w-32 rounded-full bg-[var(--text-primary)]/80" />
              <div className="mt-2 h-2 w-24 rounded-full bg-[var(--text-muted)]/30" />
            </div>
          </div>

          {/* CV lines */}
          <div className="mt-6 space-y-3">
            {[
              "90%",
              "74%",
              "84%",
              "66%",
              "80%",
            ].map(
              (width, index) => (
                <div
                  key={index}
                  className={cn(
                    "h-2 rounded-full",
                    "transition-all duration-700",
                    activeStep >= 2
                      ? "bg-[var(--color-primary)]/20"
                      : "bg-[var(--text-muted)]/20"
                  )}
                  style={{
                    width,
                  }}
                />
              )
            )}
          </div>

          {/* Improvements */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map(
              (item) => (
                <div
                  key={item}
                  className={cn(
                    "flex items-center gap-2",
                    "rounded-lg",
                    "px-2 py-2",
                    "text-xs",
                    "transition-all duration-500",

                    activeStep >= 2
                      ? [
                          "bg-[var(--color-primary-light)]",
                          "text-[var(--color-primary)]",
                        ].join(" ")
                      : [
                          "bg-[var(--background-section)]",
                          "text-[var(--text-muted)]",
                        ].join(" ")
                  )}
                >
                  <CheckCircle2
                    className={cn(
                      "h-4 w-4",
                      activeStep >= 2
                        ? "opacity-100"
                        : "opacity-30"
                    )}
                  />

                  <span className="h-1.5 flex-1 rounded-full bg-current opacity-20" />
                </div>
              )
            )}
          </div>

          {/* Ready badge */}
          <div
            className={cn(
              "absolute -end-4 -top-4",
              "flex items-center gap-2",
              "rounded-full",
              "bg-[var(--color-success)]",
              "px-3 py-2",
              "text-xs font-bold",
              "text-white",
              "shadow-md",
              "transition-all duration-500",

              activeStep === 4
                ? "scale-100 opacity-100"
                : "scale-75 opacity-0"
            )}
          >
            <CheckCircle2 className="h-4 w-4" />

            {labels.ready}
          </div>
        </div>

        {/* ATS score */}
        <div
          className={cn(
            "absolute",
            "end-0 top-[30%]",
            "rounded-2xl",
            "bg-white",
            "px-4 py-3",
            "shadow-[var(--shadow-md)]",
            "transition-all duration-500",

            activeStep >= 1
              ? "translate-x-0 opacity-100"
              : "translate-x-4 opacity-0"
          )}
        >
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            {labels.score}
          </div>

          <div className="mt-1 flex items-end gap-1">
            <span className="text-3xl font-bold text-[var(--color-primary)]">
              {atsScore}
            </span>

            <span className="pb-1 text-xs text-[var(--text-muted)]">
              /100
            </span>
          </div>
        </div>

        {/* Before / After */}
        <div
          className={cn(
            "absolute",
            "start-0 bottom-[28%]",
            "rounded-xl",
            "bg-white",
            "px-4 py-3",
            "shadow-[var(--shadow-md)]",
            "transition-all duration-500",

            activeStep >= 2
              ? "translate-x-0 opacity-100"
              : "-translate-x-4 opacity-0"
          )}
        >
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-[var(--text-muted)]">
              {labels.before}
            </span>

            <span className="text-[var(--color-primary)]">
              →
            </span>

            <span className="text-[var(--color-success)]">
              {labels.after}
            </span>
          </div>
        </div>

        {/* Process timeline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className={cn(
              "absolute start-[6%] end-[6%]",
              "top-5 h-[2px]",
              "bg-[var(--border-color)]"
            )}
          />

          <div
            aria-hidden="true"
            className={cn(
              "absolute start-[6%]",
              "top-5 h-[2px]",
              "bg-[var(--color-primary)]",
              "transition-all duration-700"
            )}
            style={{
              width:
                `${(activeStep /
                  (cvSteps.length - 1)) *
                  88}%`,
            }}
          />

          <div className="relative grid grid-cols-5 gap-1">
            {cvSteps.map(
              (
                step,
                index
              ) => {
                const Icon =
                  step.icon;

                const isActive =
                  activeStep ===
                  index;

                const isComplete =
                  index <
                  activeStep;

                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() =>
                      setActiveStep(
                        index
                      )
                    }
                    className="group flex min-w-0 flex-col items-center text-center"
                  >
                    <span
                      className={cn(
                        "relative z-10",
                        "flex h-10 w-10",
                        "items-center justify-center",
                        "rounded-full",
                        "transition-all duration-500",

                        isActive
                          ? [
                              "scale-115",
                              "bg-[var(--color-primary)]",
                              "text-white",
                              "shadow-md",
                            ].join(
                              " "
                            )
                          : isComplete
                            ? [
                                "bg-[var(--color-primary-light)]",
                                "text-[var(--color-primary)]",
                              ].join(
                                " "
                              )
                            : [
                                "bg-white",
                                "text-[var(--text-muted)]",
                                "shadow-sm",
                              ].join(
                                " "
                              )
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span
                      className={cn(
                        "mt-2 hidden",
                        "text-[10px]",
                        "font-semibold",
                        "leading-4",
                        "sm:block",

                        isActive
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--text-muted)]"
                      )}
                    >
                      {
                        labels[
                          step.key
                        ]
                      }
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function getAnimatedScore(
  activeStep: number
): number {
  const scores = [
    42,
    56,
    71,
    88,
    94,
  ];

  return (
    scores[activeStep] ??
    42
  );
}
type FlowIcon =
  typeof Target;

interface ServiceFlowStep {
  label: string;
  icon: FlowIcon;
}

interface ServiceFlowConfig {
  title: string;
  result: string;
  steps: readonly ServiceFlowStep[];
}

function ServiceFlowVisual({
  config,
}: Readonly<{
  config: ServiceFlowConfig;
}>) {
  const [activeStep, setActiveStep] =
    useState(0);

  useEffect(() => {
    const timer =
      window.setInterval(() => {
        setActiveStep(
          (current) =>
            (current + 1) %
            config.steps.length
        );
      }, 1500);

    return () => {
      window.clearInterval(timer);
    };
  }, [config.steps.length]);

  const ActiveIcon =
    config.steps[
      activeStep
    ].icon;

  return (
    <div className="relative mx-auto w-full max-w-[520px] py-4">
      {/* soft background */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[12%]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-70 blur-3xl"
        )}
      />

      <div className="relative">
        <p className="mb-6 text-center text-sm font-semibold text-[var(--color-primary)]">
          {config.title}
        </p>

        {/* central active card */}
        <div
          className={cn(
            "relative mx-auto",
            "flex min-h-[280px]",
            "w-[78%]",
            "flex-col",
            "items-center",
            "justify-center",
            "rounded-[2rem]",
            "bg-white",
            "px-8 py-8",
            "text-center",
            "shadow-[var(--shadow-lg)]"
          )}
        >
          <div
            className={cn(
              "flex h-20 w-20",
              "items-center justify-center",
              "rounded-2xl",
              "bg-[var(--color-primary)]",
              "text-white",
              "shadow-md",
              "transition-all duration-500"
            )}
          >
            <ActiveIcon
              className="h-9 w-9"
              strokeWidth={1.7}
            />
          </div>

          <div
            key={activeStep}
            className={cn(
              "mt-6",
              "animate-[fadeIn_0.45s_ease-out]"
            )}
          >
            <p className="text-xl font-bold text-[var(--text-primary)]">
              {
                config.steps[
                  activeStep
                ].label
              }
            </p>

            <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
              {activeStep + 1} /{" "}
              {config.steps.length}
            </p>
          </div>

          {/* progress bar */}
          <div className="mt-7 h-2 w-full overflow-hidden rounded-full bg-[var(--background-section)]">
            <div
              className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-700"
              style={{
                width: `${
                  ((activeStep + 1) /
                    config.steps
                      .length) *
                  100
                }%`,
              }}
            />
          </div>

          {/* final result */}
          <div
            className={cn(
              "absolute -end-5 -bottom-5",
              "flex items-center gap-2",
              "rounded-2xl",
              "bg-[var(--color-success)]",
              "px-4 py-3",
              "text-sm font-bold",
              "text-white",
              "shadow-[var(--shadow-md)]",
              "transition-all duration-500",

              activeStep ===
                config.steps.length - 1
                ? "scale-100 opacity-100"
                : "scale-90 opacity-50"
            )}
          >
            <CheckCircle2 className="h-5 w-5" />

            {config.result}
          </div>
        </div>

        {/* timeline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute start-[7%] end-[7%] top-5 h-[2px] bg-[var(--border-color)]"
          />

          <div
            aria-hidden="true"
            className="absolute start-[7%] top-5 h-[2px] bg-[var(--color-primary)] transition-all duration-700"
            style={{
              width: `${
                activeStep === 0
                  ? 0
                  : (activeStep /
                      (config.steps
                        .length -
                        1)) *
                    86
              }%`,
            }}
          />

          <div
            className="relative grid gap-1"
            style={{
              gridTemplateColumns:
                `repeat(${config.steps.length}, minmax(0, 1fr))`,
            }}
          >
            {config.steps.map(
              (
                step,
                index
              ) => {
                const Icon =
                  step.icon;

                const isActive =
                  activeStep ===
                  index;

                const isDone =
                  index <
                  activeStep;

                return (
                  <button
                    key={
                      step.label
                    }
                    type="button"
                    onClick={() =>
                      setActiveStep(
                        index
                      )
                    }
                    className="flex min-w-0 flex-col items-center text-center"
                  >
                    <span
                      className={cn(
                        "relative z-10",
                        "flex h-10 w-10",
                        "items-center justify-center",
                        "rounded-full",
                        "transition-all duration-400",

                        isActive
                          ? [
                              "scale-110",
                              "bg-[var(--color-primary)]",
                              "text-white",
                              "shadow-md",
                            ].join(
                              " "
                            )
                          : isDone
                            ? [
                                "bg-[var(--color-primary-light)]",
                                "text-[var(--color-primary)]",
                              ].join(
                                " "
                              )
                            : [
                                "bg-white",
                                "text-[var(--text-muted)]",
                                "shadow-sm",
                              ].join(
                                " "
                              )
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span
                      className={cn(
                        "mt-2 hidden",
                        "max-w-[95px]",
                        "text-[10px]",
                        "font-semibold",
                        "leading-4",
                        "sm:block",

                        isActive
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--text-muted)]"
                      )}
                    >
                      {
                        step.label
                      }
                    </span>
                  </button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function getServiceVisualConfig(
    slug: string,
    locale: "en" | "ar"
  ): ServiceFlowConfig | null {
    const ar =
      locale === "ar";
  
    const configs: Record<
      string,
      ServiceFlowConfig
    > = {
      "career-consultation": {
        title: ar
          ? "من الحيرة إلى اتجاه مهني واضح"
          : "From uncertainty to clear direction",
  
        result: ar
          ? "اتجاه مهني أوضح"
          : "Clear Career Direction",
  
        steps: [
          {
            label: ar
              ? "وضعك الحالي"
              : "Current Situation",
            icon: UserCheck,
          },
          {
            label: ar
              ? "فهم الأهداف"
              : "Understand Goals",
            icon: Target,
          },
          {
            label: ar
              ? "تحليل الخيارات"
              : "Explore Options",
            icon: Search,
          },
          {
            label: ar
              ? "اختيار الاتجاه"
              : "Choose Direction",
            icon: Compass,
          },
          {
            label: ar
              ? "خطة العمل"
              : "Action Plan",
            icon: Map,
          },
        ],
      },
  
      "linkedin-profile-optimization": {
        title: ar
          ? "حوّل ملفك إلى حضور مهني أقوى"
          : "Build a stronger professional presence",
  
        result: ar
          ? "ملف لينكدإن أقوى"
          : "Stronger LinkedIn Profile",
  
        steps: [
          {
            label: ar
              ? "مراجعة الملف"
              : "Profile Review",
            icon: Linkedin,
          },
          {
            label: ar
              ? "العنوان المهني"
              : "Headline",
            icon: PenLine,
          },
          {
            label: ar
              ? "النبذة"
              : "About Section",
            icon: FileText,
          },
          {
            label: ar
              ? "الخبرات والمهارات"
              : "Experience & Skills",
            icon: Sparkles,
          },
          {
            label: ar
              ? "تحسين الظهور"
              : "Better Visibility",
            icon: Target,
          },
        ],
      },
  
      "job-internship-search": {
        title: ar
          ? "حوّل البحث العشوائي إلى بحث مستهدف"
          : "Turn random searching into a targeted strategy",
  
        result: ar
          ? "بحث أكثر تركيزاً"
          : "Focused Job Search",
  
        steps: [
          {
            label: ar
              ? "تحديد الهدف"
              : "Target Roles",
            icon: Target,
          },
          {
            label: ar
              ? "اختيار الشركات"
              : "Target Employers",
            icon: BriefcaseBusiness,
          },
          {
            label: ar
              ? "قنوات البحث"
              : "Search Channels",
            icon: Search,
          },
          {
            label: ar
              ? "تنظيم الفرص"
              : "Organize Leads",
            icon: ClipboardCheck,
          },
          {
            label: ar
              ? "خطة أسبوعية"
              : "Weekly Routine",
            icon: Map,
          },
        ],
      },
  
      "job-application-support": {
        title: ar
          ? "من العثور على الفرصة إلى تقديم طلب قوي"
          : "From finding the role to submitting a strong application",
  
        result: ar
          ? "تم التقديم"
          : "Application Submitted",
  
        steps: [
          {
            label: ar
              ? "العثور على الفرصة"
              : "Find Role",
            icon: Search,
          },
          {
            label: ar
              ? "فحص المتطلبات"
              : "Check Requirements",
            icon: ScanSearch,
          },
          {
            label: ar
              ? "تخصيص السيرة"
              : "Tailor CV",
            icon: FileText,
          },
          {
            label: ar
              ? "مراجعة الطلب"
              : "Review",
            icon: FileCheck2,
          },
          {
            label: ar
              ? "إرسال الطلب"
              : "Submit",
            icon: Send,
          },
        ],
      },
  
      "interview-preparation": {
        title: ar
          ? "تدرّب قبل أن تدخل المقابلة الحقيقية"
          : "Practice before the real interview",
  
        result: ar
          ? "جاهز للمقابلة"
          : "Interview Ready",
  
        steps: [
          {
            label: ar
              ? "فهم الوظيفة"
              : "Understand Role",
            icon: BriefcaseBusiness,
          },
          {
            label: ar
              ? "أسئلة الموارد البشرية"
              : "HR Questions",
            icon: MessageCircle,
          },
          {
            label: ar
              ? "أسئلة التخصص"
              : "Role Questions",
            icon: Target,
          },
          {
            label: ar
              ? "مقابلة تجريبية"
              : "Mock Interview",
            icon: UserCheck,
          },
          {
            label: ar
              ? "تحسين الأداء"
              : "Improve",
            icon: Sparkles,
          },
        ],
      },
  
      "career-roadmap": {
        title: ar
          ? "حوّل هدفك المهني إلى خارطة طريق"
          : "Turn your career goal into a roadmap",
  
        result: ar
          ? "خارطة طريق واضحة"
          : "Clear Career Roadmap",
  
        steps: [
          {
            label: ar
              ? "الهدف المهني"
              : "Career Goal",
            icon: Target,
          },
          {
            label: ar
              ? "المهارات"
              : "Skills",
            icon: Waypoints,
          },
          {
            label: ar
              ? "الشهادات"
              : "Certifications",
            icon: FileCheck2,
          },
          {
            label: ar
              ? "المشاريع والخبرة"
              : "Projects",
            icon: BriefcaseBusiness,
          },
          {
            label: ar
              ? "المحطات المهنية"
              : "Milestones",
            icon: Map,
          },
        ],
      },
  
      "course-selection-career-alignment": {
        title: ar
          ? "اختر ما تتعلمه بناءً على مستقبلك"
          : "Choose what to learn based on where you want to go",
  
        result: ar
          ? "مسار تعلم مناسب"
          : "Aligned Learning Path",
  
        steps: [
          {
            label: ar
              ? "هدفك"
              : "Career Goal",
            icon: Target,
          },
          {
            label: ar
              ? "المهارات المطلوبة"
              : "Required Skills",
            icon: Waypoints,
          },
          {
            label: ar
              ? "مراجعة الدورات"
              : "Review Courses",
            icon: Search,
          },
          {
            label: ar
              ? "تحديد الأولويات"
              : "Prioritize",
            icon: ClipboardCheck,
          },
          {
            label: ar
              ? "خطة التعلم"
              : "Learning Plan",
            icon: Map,
          },
        ],
      },
  
      "cover-letter-writing": {
        title: ar
          ? "من إعلان الوظيفة إلى خطاب مخصص"
          : "From job description to tailored cover letter",
  
        result: ar
          ? "خطاب جاهز للإرسال"
          : "Cover Letter Ready",
  
        steps: [
          {
            label: ar
              ? "إعلان الوظيفة"
              : "Job Description",
            icon: BriefcaseBusiness,
          },
          {
            label: ar
              ? "تحليل المتطلبات"
              : "Analyze Role",
            icon: ScanSearch,
          },
          {
            label: ar
              ? "ربط خبراتك"
              : "Match Experience",
            icon: Target,
          },
          {
            label: ar
              ? "كتابة الخطاب"
              : "Write Letter",
            icon: PenLine,
          },
          {
            label: ar
              ? "المراجعة النهائية"
              : "Final Review",
            icon: FileCheck2,
          },
        ],
      },
  
      "portfolio-github-review": {
        title: ar
          ? "حوّل مشاريعك إلى ملف يعرض قدراتك"
          : "Turn your projects into evidence of your skills",
  
        result: ar
          ? "ملف أعمال أقوى"
          : "Stronger Portfolio",
  
        steps: [
          {
            label: ar
              ? "مراجعة المشاريع"
              : "Review Projects",
            icon: Search,
          },
          {
            label: ar
              ? "مستودعات GitHub"
              : "GitHub Repos",
            icon: FileText,
          },
          {
            label: ar
              ? "ملفات README"
              : "README Files",
            icon: PenLine,
          },
          {
            label: ar
              ? "طريقة العرض"
              : "Presentation",
            icon: Sparkles,
          },
          {
            label: ar
              ? "التوصيات"
              : "Recommendations",
            icon: CheckCircle2,
          },
        ],
      },
  
      "final-year-project-guidance": {
        title: ar
          ? "من فكرة المشروع إلى العرض النهائي"
          : "From project idea to final presentation",
  
        result: ar
          ? "مشروع تخرج متكامل"
          : "Graduation Project Ready",
  
        steps: [
          {
            label: ar
              ? "فكرة المشروع"
              : "Project Idea",
            icon: Sparkles,
          },
          {
            label: ar
              ? "تحديد النطاق"
              : "Scope",
            icon: Target,
          },
          {
            label: ar
              ? "التخطيط"
              : "Planning",
            icon: Map,
          },
          {
            label: ar
              ? "التنفيذ"
              : "Development",
            icon: GraduationCap,
          },
          {
            label: ar
              ? "التوثيق والعرض"
              : "Document & Present",
            icon: FileCheck2,
          },
        ],
      },
    };
  
    return configs[slug] ?? null;
  }