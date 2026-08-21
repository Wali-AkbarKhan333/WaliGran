import {
    BadgeCheck,
    Globe,
    ShieldCheck,
    Sparkles,
  } from "lucide-react";
  
  import {
    Card,
    CardContent,
    CardHeader,
  } from "@/components/ui/Card";
  import { Typography } from "@/components/ui/Typography";
  
  interface TrustItem {
    title: string;
    description: string;
  }
  
  interface HomeTrustProps {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly TrustItem[];
  }
  
  const icons = [
    ShieldCheck,
    BadgeCheck,
    Globe,
    Sparkles,
  ] as const;
  
  export function HomeTrust({
    eyebrow,
    title,
    description,
    items,
  }: Readonly<HomeTrustProps>) {
    return (
      <section
        aria-labelledby="home-trust-title"
        className="bg-[var(--background-page)] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Typography
              variant="label"
              tone="brand"
            >
              {eyebrow}
            </Typography>
  
            <Typography
              id="home-trust-title"
              as="h2"
              variant="heading2"
              className="mt-4 text-balance"
            >
              {title}
            </Typography>
  
            <Typography
              variant="bodyLarge"
              tone="secondary"
              className="mt-4 text-pretty"
            >
              {description}
            </Typography>
          </div>
  
          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {items.map((item, index) => {
              const Icon = icons[index] ?? ShieldCheck;
  
              return (
                <Card
                  key={item.title}
                  variant="interactive"
                  className="h-full"
                >
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                      <Icon
                        aria-hidden="true"
                        focusable="false"
                        className="h-6 w-6"
                      />
                    </div>
  
                    <Typography
                      as="h3"
                      variant="heading4"
                      className="mt-5"
                    >
                      {item.title}
                    </Typography>
                  </CardHeader>
  
                  <CardContent>
                    <Typography tone="secondary">
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    );
  }