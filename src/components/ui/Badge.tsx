import type {
    ComponentPropsWithoutRef,
    ElementType,
    ReactNode,
  } from "react";
  
  import { cn } from "@/lib/utils";
  
  export type BadgeVariant =
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "outline";
  
  export type BadgeSize = "sm" | "md";
  
  interface BadgeBaseProps {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    as?: ElementType;
    className?: string;
  }
  
  type BadgeProps<T extends ElementType = "span"> =
    BadgeBaseProps &
      Omit<
        ComponentPropsWithoutRef<T>,
        keyof BadgeBaseProps
      >;
  
  const variantClasses: Record<BadgeVariant, string> = {
    default: [
      "border-transparent",
      "bg-[var(--gray-100)]",
      "text-[var(--gray-700)]",
    ].join(" "),
  
    primary: [
      "border-transparent",
      "bg-[var(--color-primary-light)]",
      "text-[var(--color-primary-dark)]",
    ].join(" "),
  
    secondary: [
      "border-transparent",
      "bg-[var(--color-secondary-light)]",
      "text-[var(--color-secondary)]",
    ].join(" "),
  
    success: [
      "border-transparent",
      "bg-green-50",
      "text-[var(--color-success)]",
    ].join(" "),
  
    warning: [
      "border-transparent",
      "bg-[var(--color-accent-light)]",
      "text-amber-800",
    ].join(" "),
  
    danger: [
      "border-transparent",
      "bg-red-50",
      "text-[var(--color-danger)]",
    ].join(" "),
  
    info: [
      "border-transparent",
      "bg-blue-50",
      "text-[var(--color-info)]",
    ].join(" "),
  
    outline: [
      "border-[var(--border-color)]",
      "bg-transparent",
      "text-[var(--text-secondary)]",
    ].join(" "),
  };
  
  const sizeClasses: Record<BadgeSize, string> = {
    sm: "min-h-6 px-2 text-xs",
    md: "min-h-7 px-2.5 text-sm",
  };
  
  export function Badge<T extends ElementType = "span">({
    children,
    variant = "default",
    size = "md",
    leadingIcon,
    trailingIcon,
    as,
    className,
    ...props
  }: BadgeProps<T>) {
    const Component = as ?? "span";
  
    return (
      <Component
        className={cn(
          "inline-flex w-fit items-center justify-center gap-1.5",
          "rounded-[var(--radius-full)] border",
          "font-medium leading-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {leadingIcon ? (
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center"
          >
            {leadingIcon}
          </span>
        ) : null}
  
        <span>{children}</span>
  
        {trailingIcon ? (
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center"
          >
            {trailingIcon}
          </span>
        ) : null}
      </Component>
    );
  }