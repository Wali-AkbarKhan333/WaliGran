import type {
    Locale,
    LocalizedStringList,
    LocalizedText,
  } from "@/types/common";
  
  export function normalizeLocale(locale: string): Locale {
    return locale === "ar" ? "ar" : "en";
  }
  
  export function getLocalizedText(
    value: LocalizedText,
    locale: Locale
  ): string {
    return value[locale];
  }
  
  export function getLocalizedList(
    value: LocalizedStringList,
    locale: Locale
  ): readonly string[] {
    return value[locale];
  }
  
  export function getDirection(
    locale: Locale
  ): "rtl" | "ltr" {
    return locale === "ar" ? "rtl" : "ltr";
  }
  
  export function getAlternateLocale(
    locale: Locale
  ): Locale {
    return locale === "ar" ? "en" : "ar";
  }