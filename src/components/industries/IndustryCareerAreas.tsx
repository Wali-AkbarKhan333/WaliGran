import { BriefcaseBusiness } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { getLocalizedText } from "@/lib/localization";
import type { Locale } from "@/types/common";
import type { IndustryCareerArea } from "@/types/industry";

interface IndustryCareerAreasProps {
  locale: Locale;
  areas: readonly IndustryCareerArea[];
}

export function IndustryCareerAreas({
  locale,
  areas,
}: Readonly<IndustryCareerAreasProps>) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {areas.map((area) => (
        <Card
          key={area.id}
          variant="interactive"
          className="h-full"
        >
          <CardHeader>
            <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
              <BriefcaseBusiness
                aria-hidden="true"
                focusable="false"
                className="h-5 w-5"
              />
            </div>

            <Typography
              as="h3"
              variant="heading4"
              className="mt-5"
            >
              {getLocalizedText(
                area.title,
                locale
              )}
            </Typography>
          </CardHeader>

          <CardContent>
            <Typography tone="secondary">
              {getLocalizedText(
                area.description,
                locale
              )}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}