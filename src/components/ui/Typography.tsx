import type {
    ComponentPropsWithoutRef,
    ElementType,
    ReactNode,
  } from "react";
  
  import {
    typographyToneClasses,
    typographyVariantClasses,
    typographyWeightClasses,
    type TypographyTone,
    type TypographyVariant,
    type TypographyWeight,
  } from "@/lib/typography";
  
  type TypographyElement =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "p"
    | "span"
    | "div"
    | "label";
  
  interface TypographyBaseProps {
    children: ReactNode;
    variant?: TypographyVariant;
    tone?: TypographyTone;
    weight?: TypographyWeight;
    as?: TypographyElement;
    className?: string;
  }
  
  type TypographyProps<T extends ElementType = "p"> =
    TypographyBaseProps &
      Omit<
        ComponentPropsWithoutRef<T>,
        keyof TypographyBaseProps
      >;
  
  const defaultElements: Record<
    TypographyVariant,
    TypographyElement
  > = {
    display: "h1",
    heading1: "h1",
    heading2: "h2",
    heading3: "h3",
    heading4: "h4",
    bodyLarge: "p",
    body: "p",
    bodySmall: "p",
    label: "label",
    caption: "span",
  };
  
  const defaultWeights: Record<
    TypographyVariant,
    TypographyWeight
  > = {
    display: "bold",
    heading1: "bold",
    heading2: "bold",
    heading3: "semibold",
    heading4: "semibold",
    bodyLarge: "normal",
    body: "normal",
    bodySmall: "normal",
    label: "medium",
    caption: "normal",
  };
  
  function mergeClasses(
    ...classes: Array<string | undefined | false>
  ): string {
    return classes.filter(Boolean).join(" ");
  }
  
  export function Typography<T extends ElementType = "p">({
    children,
    variant = "body",
    tone = "primary",
    weight,
    as,
    className,
    ...props
  }: TypographyProps<T>) {
    const Component = (as ??
      defaultElements[variant]) as ElementType;
  
    const resolvedWeight =
      weight ?? defaultWeights[variant];
  
    return (
      <Component
        className={mergeClasses(
          "m-0",
          typographyVariantClasses[variant],
          typographyToneClasses[tone],
          typographyWeightClasses[resolvedWeight],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }