export type TypographyVariant =
  | "display"
  | "heading1"
  | "heading2"
  | "heading3"
  | "heading4"
  | "bodyLarge"
  | "body"
  | "bodySmall"
  | "label"
  | "caption";

export type TypographyTone =
  | "primary"
  | "secondary"
  | "muted"
  | "inverse"
  | "brand"
  | "success"
  | "warning"
  | "danger";

export type TypographyWeight =
  | "normal"
  | "medium"
  | "semibold"
  | "bold";

export const typographyVariantClasses: Record<
  TypographyVariant,
  string
> = {
  display:
    "text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] tracking-[-0.03em]",
  heading1:
    "text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] tracking-[-0.025em]",
  heading2:
    "text-[clamp(1.875rem,4vw,3rem)] leading-[1.15] tracking-[-0.02em]",
  heading3:
    "text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em]",
  heading4:
    "text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3]",
  bodyLarge:
    "text-lg leading-8",
  body:
    "text-base leading-7",
  bodySmall:
    "text-sm leading-6",
  label:
    "text-sm leading-5",
  caption:
    "text-xs leading-5",
};

export const typographyToneClasses: Record<
  TypographyTone,
  string
> = {
  primary: "text-[var(--text-primary)]",
  secondary: "text-[var(--text-secondary)]",
  muted: "text-[var(--text-muted)]",
  inverse: "text-[var(--text-inverse)]",
  brand: "text-[var(--color-primary)]",
  success: "text-[var(--color-success)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-[var(--color-danger)]",
};

export const typographyWeightClasses: Record<
  TypographyWeight,
  string
> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};