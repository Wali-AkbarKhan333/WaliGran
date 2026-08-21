import {
    Quote,
    Star,
  } from "lucide-react";
  
  import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  
  interface TestimonialCardProps {
    quote: string;
    name: string;
    role: string;
    result: string;
    ratingLabel: string;
  }
  
  export function TestimonialCard({
    quote,
    name,
    role,
    result,
    ratingLabel,
  }: Readonly<TestimonialCardProps>) {
    return (
      <Card className="flex h-full flex-col">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                key={index}
                aria-hidden="true"
                focusable="false"
                className="h-4 w-4 fill-current text-[var(--color-primary)]"
              />
              ))}
  
              <span className="sr-only">
                {ratingLabel}
              </span>
            </div>
  
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <Quote
  aria-hidden="true"
  focusable="false"
  className="h-5 w-5"
/>
            </div>
          </div>
        </CardHeader>
  
        <CardContent className="flex-1">
        <blockquote>
  <Typography
    variant="bodyLarge"
    className="leading-8"
  >
    {quote}
  </Typography>
</blockquote>
  
          <div className="mt-6 rounded-[var(--radius-lg)] bg-[var(--background-muted)] p-4">
            <Typography
              variant="label"
              tone="brand"
            >
              {result}
            </Typography>
          </div>
        </CardContent>
  
        <CardFooter className="border-t border-[var(--border-color)] pt-5">
          <div>
            <Typography
              as="p"
              variant="body"
              className="font-semibold text-[var(--text-primary)]"
            >
              {name}
            </Typography>
  
            <Typography
              variant="bodySmall"
              tone="secondary"
              className="mt-1"
            >
              {role}
            </Typography>
          </div>
        </CardFooter>
      </Card>
    );
  }