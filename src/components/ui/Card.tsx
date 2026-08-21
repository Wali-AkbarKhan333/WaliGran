import type {
    ComponentPropsWithoutRef,
    ElementType,
    ReactNode,
  } from "react";
  
  import { cn } from "@/lib/utils";
  
  export type CardVariant =
    | "default"
    | "outlined"
    | "elevated"
    | "muted"
    | "interactive";
  
  export type CardPadding = "none" | "sm" | "md" | "lg";
  
  interface CardBaseProps {
    children: ReactNode;
    variant?: CardVariant;
    padding?: CardPadding;
    as?: ElementType;
    className?: string;
  }
  
  type CardProps<T extends ElementType = "article"> =
    CardBaseProps &
      Omit<
        ComponentPropsWithoutRef<T>,
        keyof CardBaseProps
      >;
  
  interface CardSectionProps {
    children: ReactNode;
    className?: string;
  }
  
  const variantClasses: Record<CardVariant, string> = {
    default: [
      "border border-[var(--border-color)]",
      "bg-[var(--background-card)]",
      "shadow-[var(--shadow-sm)]",
    ].join(" "),
  
    outlined: [
      "border border-[var(--border-color)]",
      "bg-[var(--background-card)]",
    ].join(" "),
  
    elevated: [
      "border border-transparent",
      "bg-[var(--background-card)]",
      "shadow-[var(--shadow-md)]",
    ].join(" "),
  
    muted: [
      "border border-[var(--border-color)]",
      "bg-[var(--background-section)]",
    ].join(" "),
  
    interactive: [
      "border border-[var(--border-color)]",
      "bg-[var(--background-card)]",
      "shadow-[var(--shadow-sm)]",
      "transition-[transform,box-shadow,border-color]",
      "duration-200",
      "hover:-translate-y-1",
      "hover:border-[var(--color-primary)]",
      "hover:shadow-[var(--shadow-md)]",
      "focus-within:border-[var(--color-primary)]",
      "focus-within:ring-2",
      "focus-within:ring-[var(--color-primary-light)]",
    ].join(" "),
  };
  
  const paddingClasses: Record<CardPadding, string> = {
    none: "p-0",
    sm: "p-4",
    md: "p-6",
    lg: "p-6 sm:p-8",
  };
  
  export function Card<T extends ElementType = "article">({
    children,
    variant = "default",
    padding = "md",
    as,
    className,
    ...props
  }: CardProps<T>) {
    const Component = as ?? "article";
  
    return (
      <Component
        className={cn(
          "overflow-hidden rounded-[var(--radius-lg)]",
          variantClasses[variant],
          paddingClasses[padding],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
  
  export function CardHeader({
    children,
    className,
  }: CardSectionProps) {
    return (
      <header className={cn("space-y-2", className)}>
        {children}
      </header>
    );
  }
  
  export function CardContent({
    children,
    className,
  }: CardSectionProps) {
    return (
      <div className={cn("mt-4", className)}>
        {children}
      </div>
    );
  }
  
  export function CardFooter({
    children,
    className,
  }: CardSectionProps) {
    return (
      <footer
        className={cn(
          "mt-6 flex flex-wrap items-center gap-3",
          className
        )}
      >
        {children}
      </footer>
    );
  }
  
  export function CardMedia({
    children,
    className,
  }: CardSectionProps) {
    return (
      <div
        className={cn(
          "-mx-6 -mt-6 mb-6 overflow-hidden",
          className
        )}
      >
        {children}
      </div>
    );
  }