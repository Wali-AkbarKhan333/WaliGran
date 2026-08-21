export const formControlBaseClasses = [
    "w-full",
    "border border-[var(--border-color)]",
    "bg-[var(--background-card)]",
    "text-[var(--text-primary)]",
    "placeholder:text-[var(--text-muted)]",
    "transition-colors duration-200",
    "focus:border-[var(--color-primary)]",
    "focus:outline-none",
    "focus:ring-2",
    "focus:ring-[var(--color-primary-light)]",
    "disabled:cursor-not-allowed",
    "disabled:bg-[var(--gray-100)]",
    "disabled:text-[var(--text-muted)]",
    "disabled:opacity-70",
  ].join(" ");
  
  export const formControlErrorClasses = [
    "border-[var(--color-danger)]",
    "focus:border-[var(--color-danger)]",
    "focus:ring-red-100",
  ].join(" ");