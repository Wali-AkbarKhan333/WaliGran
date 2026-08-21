import {
    BriefcaseBusiness,
    GraduationCap,
    TrendingUp,
  } from "lucide-react";
  
  import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
  import { TestimonialCard } from "@/components/home/TestimonialCard";
  import { Section } from "@/components/layout/Section";
  import { Typography } from "@/components/ui/Typography";
  
  interface TestimonialItem {
    quote: string;
    name: string;
    role: string;
    result: string;
  }
  
  interface SuccessMetric {
    value: string;
    label: string;
  }
  
  interface HomeTestimonialsProps {
    eyebrow: string;
    title: string;
    description: string;
    ratingLabel: string;
    testimonials: readonly TestimonialItem[];
    metrics: readonly SuccessMetric[];
  }
  
  const metricIcons = [
    BriefcaseBusiness,
    GraduationCap,
    TrendingUp,
  ] as const;
  
  export function HomeTestimonials({
    eyebrow,
    title,
    description,
    ratingLabel,
    testimonials,
    metrics,
  }: Readonly<HomeTestimonialsProps>) {
    return (
      <Section
        aria-labelledby="testimonials-title"
        background="default"
      >
        <HomeSectionHeader
  id="testimonials-title"
  eyebrow={eyebrow}
  title={title}
  description={description}
  align="center"
/>
  
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              quote={testimonial.quote}
              name={testimonial.name}
              role={testimonial.role}
              result={testimonial.result}
              ratingLabel={ratingLabel}
            />
          ))}
        </div>
  
        <div className="mt-12 grid overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-color)] bg-[var(--background-card)] sm:grid-cols-3">
          {metrics.map((metric, index) => {
            const Icon = metricIcons[index] ?? TrendingUp;
  
            return (
                <div
                key={metric.label}
                className="flex min-w-0 items-center gap-4 border-b border-[var(--border-color)] p-5 last:border-b-0 sm:border-b-0 sm:border-e sm:last:border-e-0 lg:p-8"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon
                    aria-hidden="true"
                    focusable="false"
                    className="h-6 w-6"
                  />
                </div>
  
                <div>
                  <Typography
                    variant="heading3"
                    className="text-[var(--color-primary)]"
                  >
                    {metric.value}
                  </Typography>
  
                  <Typography
                    variant="bodySmall"
                    tone="secondary"
                    className="mt-1"
                  >
                    {metric.label}
                  </Typography>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    );
  }