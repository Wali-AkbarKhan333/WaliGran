import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { normalizeLocale } from "@/lib/localization";

interface UnknownRouteProps {
  params: Promise<{ locale: string }>;
}

/** Sends unknown addresses to the localised not-found page. */
export default async function UnknownRoute({ params }: UnknownRouteProps) {
  setRequestLocale(normalizeLocale((await params).locale));
  notFound();
}
