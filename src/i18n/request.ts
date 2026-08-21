import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "./routing";

import { messages } from "@/messages";
export default getRequestConfig(
  async ({ requestLocale }) => {
    const locale =
      (await requestLocale) ?? "en";

    const safeLocale =
      locale === "ar" ? "ar" : "en";

    return {
      locale: safeLocale,
      messages: messages[safeLocale],
    };
  }
);