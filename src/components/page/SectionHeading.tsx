import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: string;
  inverse?: boolean;
  className?: string;
}

/** Standard H2 for a page band. Slides up on scroll, never hidden. */
export function SectionHeading({
  id,
  title,
  description,
  inverse = false,
  className,
}: Readonly<SectionHeadingProps>) {
  return (
    <div className={cn("rise max-w-3xl", className)}>
      <h2
        id={id}
        className={cn(
          "scroll-mt-28 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em]",
          inverse ? "text-white" : "text-[var(--text-primary)]"
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-4 text-pretty text-lg leading-8",
            inverse ? "text-white/80" : "text-[var(--text-secondary)]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
