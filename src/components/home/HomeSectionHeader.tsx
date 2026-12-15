import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface HomeSectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  align?: "start" | "center";
  inverse?: boolean;
  className?: string;
}

export function HomeSectionHeader({
  eyebrow,
  title,
  description,
  id,
  align = "start",
  inverse = false,
  className,
}: Readonly<HomeSectionHeaderProps>) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "rise max-w-3xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <Typography
          variant="label"
          tone={inverse ? "inverse" : "brand"}
          className={cn(inverse && "text-white/70")}
        >
          {eyebrow}
        </Typography>
      ) : null}

      <Typography
        id={id}
        as="h2"
        variant="heading2"
        tone={inverse ? "inverse" : "primary"}
        className={cn(
          eyebrow && "mt-4",
          "text-balance"
        )}
      >
        {title}
      </Typography>

      {description ? (
        <Typography
          variant="bodyLarge"
          tone={inverse ? "inverse" : "secondary"}
          className={cn(
            "mt-4 text-pretty",
            inverse && "text-white/75"
          )}
        >
          {description}
        </Typography>
      ) : null}
    </div>
  );
}