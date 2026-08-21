import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Typography } from "@/components/ui/Typography";
import { HeroCareerClock } from "@/components/home/HeroCareerClock";
import { cn } from "@/lib/utils";
import { AnimatedHeroHeadline } from "@/components/home/AnimatedHeroHeadline";

interface HomeHeroProps {
  eyebrow: string;
  headlines: readonly string[];
  description: string;
  primaryAction: string;
  secondaryAction: string;
  trustItems: readonly string[];
}

export function HomeHero({
  eyebrow,
  headlines,
  description,
  primaryAction,
  secondaryAction,
  trustItems,
}: Readonly<HomeHeroProps>) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        "border-b border-[var(--border-color)]",
        "bg-[var(--background-page)]"
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute",
          "end-[-10rem] top-[-12rem]",
          "h-[34rem] w-[34rem]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-70 blur-3xl"
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute",
          "start-[-12rem] bottom-[-16rem]",
          "h-[28rem] w-[28rem]",
          "rounded-full",
          "bg-[var(--color-primary-light)]",
          "opacity-40 blur-3xl"
        )}
      />

<div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20 lg:pt-12">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* LEFT SIDE */}
          <div className="text-center lg:text-start">
            <Badge variant="primary">
              {eyebrow}
            </Badge>

            <AnimatedHeroHeadline
  headlines={headlines}
/>

            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mx-auto mt-6 max-w-2xl lg:mx-0"
            >
              {description}
            </Typography>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <ButtonLink
                href="/consultation"
                size="lg"
              >
                {primaryAction}
              </ButtonLink>

              <ButtonLink
                href="/solutions"
                variant="outline"
                size="lg"
              >
                {secondaryAction}
              </ButtonLink>
            </div>

            <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
              {trustItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--color-success)]"
                  />

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE - CAREER CLOCK */}
          <div className="relative">
            <HeroCareerClock />
          </div>
        </div>
      </div>
    </section>
  );
}