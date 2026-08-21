import {
    ArrowRight,
    Clock3,
    Construction,
    LockKeyhole,
    Upload,
  } from "lucide-react";
  
  import { Typography } from "@/components/ui/Typography";
  import { cn } from "@/lib/utils";
  import type {
    CareerToolAvailability,
  } from "@/types/career-tool";
  
  interface CareerToolWorkspaceProps {
    availability: CareerToolAvailability;
    estimatedMinutes: number;
    acceptsFileUpload: boolean;
  
    title: string;
    description: string;
    availableLabel: string;
    comingSoonLabel: string;
    maintenanceLabel: string;
    estimatedTimeLabel: string;
    fileUploadLabel: string;
    privacyLabel: string;
    startLabel: string;
  }
  
  export function CareerToolWorkspace({
    availability,
    estimatedMinutes,
    acceptsFileUpload,
    title,
    description,
    availableLabel,
    comingSoonLabel,
    maintenanceLabel,
    estimatedTimeLabel,
    fileUploadLabel,
    privacyLabel,
    startLabel,
  }: Readonly<CareerToolWorkspaceProps>) {
    const statusLabel =
      availability === "available"
        ? availableLabel
        : availability === "maintenance"
          ? maintenanceLabel
          : comingSoonLabel;
  
    const canStart =
      availability === "available";
  
    return (
      <div
        id="tool-workspace"
        className={cn(
          "rounded-[var(--radius-xl)]",
          "border border-[var(--border-color)]",
          "bg-[var(--background-card)]",
          "p-6 shadow-[var(--shadow-md)]",
          "sm:p-8"
        )}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
              <Construction
                aria-hidden="true"
                focusable="false"
                className="h-6 w-6"
              />
            </div>
  
            <Typography
              as="h2"
              variant="heading3"
              className="mt-5"
            >
              {title}
            </Typography>
  
            <Typography
              tone="secondary"
              className="mt-3"
            >
              {description}
            </Typography>
          </div>
  
          <span
            className={cn(
              "inline-flex w-fit rounded-full px-3 py-1.5",
              "text-sm font-semibold",
              canStart
                ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                : "bg-[var(--background-section)] text-[var(--text-secondary)]"
            )}
          >
            {statusLabel}
          </span>
        </div>
  
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          <WorkspaceMeta
            icon={Clock3}
            text={`${estimatedMinutes} ${estimatedTimeLabel}`}
          />
  
          {acceptsFileUpload ? (
            <WorkspaceMeta
              icon={Upload}
              text={fileUploadLabel}
            />
          ) : null}
  
          <WorkspaceMeta
            icon={LockKeyhole}
            text={privacyLabel}
          />
        </div>
  
        <button
          type="button"
          disabled={!canStart}
          className={cn(
            "mt-8 inline-flex min-h-12 items-center justify-center gap-2",
            "rounded-[var(--radius-md)] px-6",
            "font-semibold",
            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-[var(--color-primary)]",
            "focus-visible:ring-offset-2",
            canStart
              ? [
                  "bg-[var(--color-primary)] text-white",
                  "transition-colors duration-200",
                  "hover:bg-[var(--color-primary-dark)]",
                ]
              : [
                  "cursor-not-allowed",
                  "bg-[var(--background-section)]",
                  "text-[var(--text-muted)]",
                ]
          )}
        >
          <span>{startLabel}</span>
  
          <ArrowRight
            aria-hidden="true"
            focusable="false"
            className="h-4 w-4 rtl:rotate-180"
          />
        </button>
      </div>
    );
  }
  
  interface WorkspaceMetaProps {
    icon: typeof Clock3;
    text: string;
  }
  
  function WorkspaceMeta({
    icon: Icon,
    text,
  }: Readonly<WorkspaceMetaProps>) {
    return (
      <div className="flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--background-section)] p-4 text-sm text-[var(--text-secondary)]">
        <Icon
          aria-hidden="true"
          focusable="false"
          className="h-5 w-5 shrink-0 text-[var(--color-primary)]"
        />
  
        <span>{text}</span>
      </div>
    );
  }