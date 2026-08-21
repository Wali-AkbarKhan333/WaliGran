import type {
    ComponentPropsWithoutRef,
    ElementType,
    ReactNode,
  } from "react";
  
  import { Container, type ContainerSize } from "@/components/layout/Container";
  import { cn } from "@/lib/utils";
  
  export type SectionSpacing = "sm" | "md" | "lg";
  export type SectionBackground =
    | "default"
    | "muted"
    | "primary"
    | "dark";
  
  interface SectionBaseProps {
    children: ReactNode;
    as?: ElementType;
    containerSize?: ContainerSize;
    spacing?: SectionSpacing;
    background?: SectionBackground;
    className?: string;
    containerClassName?: string;
  }
  
  type SectionProps<T extends ElementType = "section"> =
    SectionBaseProps &
      Omit<
        ComponentPropsWithoutRef<T>,
        keyof SectionBaseProps
      >;
  
  const spacingClasses: Record<SectionSpacing, string> = {
    sm: "py-12 sm:py-16",
    md: "py-16 sm:py-20 lg:py-24",
    lg: "py-20 sm:py-24 lg:py-32",
  };
  
  const backgroundClasses: Record<SectionBackground, string> = {
    default: "bg-[var(--background-page)]",
    muted: "bg-[var(--background-section)]",
    primary: [
      "bg-[var(--color-primary)]",
      "text-[var(--text-inverse)]",
    ].join(" "),
    dark: [
      "bg-[var(--gray-900)]",
      "text-[var(--text-inverse)]",
    ].join(" "),
  };
  
  export function Section<T extends ElementType = "section">({
    children,
    as,
    containerSize = "wide",
    spacing = "md",
    background = "default",
    className,
    containerClassName,
    ...props
  }: SectionProps<T>) {
    const Component = as ?? "section";
  
    return (
      <Component
        className={cn(
          spacingClasses[spacing],
          backgroundClasses[background],
          className
        )}
        {...props}
      >
        <Container
          size={containerSize}
          className={containerClassName}
        >
          {children}
        </Container>
      </Component>
    );
  }