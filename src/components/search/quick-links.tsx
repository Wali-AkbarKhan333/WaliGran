import { LinkRows } from "@/components/page/LinkRows";
import { messages } from "@/messages";
import type { Locale } from "@/types/common";

/** The pages people need most. Shown when a search or an address fails. */
export function QuickLinks({ locale }: Readonly<{ locale: Locale }>) {
  return <LinkRows items={messages[locale].QuickLinks.items} />;
}
