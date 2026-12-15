import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
  } from "react";
  
  import { cn } from "@/lib/utils";
  import { Link } from "@/i18n/navigation";
  
  export type ButtonVariant =
    | "accent"
    | "onDark"
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger";
  
  export type ButtonSize = "sm" | "md" | "lg" | "icon";
  
  interface ButtonSharedProps {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    className?: string;
  }
  
  export type ButtonProps =
    ButtonSharedProps &
      Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        keyof ButtonSharedProps
      > & {
        isLoading?: boolean;
        loadingText?: string;
      };
  
      export type ButtonLinkProps =
      ButtonSharedProps &
        Omit<
          AnchorHTMLAttributes<HTMLAnchorElement>,
          keyof ButtonSharedProps | "href"
        > & {
          href: string;
        };
  
  const baseClasses = [
    "inline-flex items-center justify-center gap-2",
    "border font-semibold",
    "transition-colors duration-200",
    "motion-reduce:transition-none",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-[var(--color-primary)]",
    "focus-visible:ring-offset-2",
    "disabled:pointer-events-none",
    "disabled:cursor-not-allowed",
    "disabled:opacity-50",
  ].join(" ");
  
  const variantClasses: Record<ButtonVariant, string> = {
    /** Main action on dark backgrounds. */
    accent: [
      "border-[var(--color-accent)]",
      "bg-[var(--color-accent)]",
      "text-[#1b1304]",
      "hover:border-[#ffc861]",
      "hover:bg-[#ffc861]",
    ].join(" "),
    
    /** Second action on dark backgrounds. */
    onDark: [
      "border-white/60",
      "bg-transparent",
      "text-white",
      "hover:border-white",
      "hover:bg-white/10",
    ].join(" "),
    
    primary: [
      "border-[var(--color-primary)]",
      "bg-[var(--color-primary)]",
      "text-[var(--text-inverse)]",
      "hover:border-[var(--color-primary-dark)]",
      "hover:bg-[var(--color-primary-dark)]",
    ].join(" "),
  
    secondary: [
      "border-[var(--color-secondary)]",
      "bg-[var(--color-secondary)]",
      "text-[var(--text-inverse)]",
      "hover:brightness-90",
    ].join(" "),
  
    outline: [
      "border-[var(--border-color)]",
      "bg-transparent",
      "text-[var(--text-primary)]",
      "hover:border-[var(--color-primary)]",
      "hover:bg-[var(--color-primary-light)]",
      "hover:text-[var(--color-primary)]",
    ].join(" "),
  
    ghost: [
      "border-transparent",
      "bg-transparent",
      "text-[var(--color-primary)]",
      "hover:bg-[var(--color-primary-light)]",
    ].join(" "),
  
    danger: [
      "border-[var(--color-danger)]",
      "bg-[var(--color-danger)]",
      "text-[var(--text-inverse)]",
      "hover:brightness-90",
    ].join(" "),
  };
  
  const sizeClasses: Record<ButtonSize, string> = {
    sm: "min-h-9 rounded-[var(--radius-sm)] px-3 text-sm",
    md: "min-h-11 rounded-[var(--radius-md)] px-5 text-base",
    lg: "min-h-12 rounded-[var(--radius-md)] px-6 text-lg",
    icon:
      "h-11 w-11 shrink-0 rounded-[var(--radius-md)] p-0",
  };
  
  function ButtonContent({
    children,
    leadingIcon,
    trailingIcon,
  }: Pick<
    ButtonSharedProps,
    "children" | "leadingIcon" | "trailingIcon"
  >) {
    return (
      <>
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
      </>
    );
  }
  
  export function Button({
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    leadingIcon,
    trailingIcon,
    isLoading = false,
    loadingText,
    disabled,
    className,
    type = "button",
    ...props
  }: ButtonProps) {
    return (
      <button
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-current border-e-transparent motion-reduce:animate-none"
            />
  
            <span>{loadingText ?? children}</span>
          </>
        ) : (
          <ButtonContent
            leadingIcon={leadingIcon}
            trailingIcon={trailingIcon}
          >
            {children}
          </ButtonContent>
        )}
      </button>
    );
  }
  function isExternalHref(href: string) {
    return (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    );
  }
  
  export function ButtonLink({
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    leadingIcon,
    trailingIcon,
    className,
    href,
    ...props
  }: ButtonLinkProps) {
    const classes = cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      fullWidth && "w-full",
      className
    );
  
    if (isExternalHref(href)) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          <ButtonContent
            leadingIcon={leadingIcon}
            trailingIcon={trailingIcon}
          >
            {children}
          </ButtonContent>
        </a>
      );
    }
  
    return (
      <Link
        href={href}
        className={classes}
        {...props}
      >
        <ButtonContent
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
        >
          {children}
        </ButtonContent>
      </Link>
    );
  }