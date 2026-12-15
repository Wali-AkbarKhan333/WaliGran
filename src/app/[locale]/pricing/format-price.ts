import type { ServicePricingItem } from "@/config/service-pricing";
import type { Locale } from "@/types/common";

export function formatAmount(amount: number, locale: Locale): string {
  // Western digits in both languages, for example 1,500.
  const value = amount.toLocaleString("en-US");

  // The space does not break, so the currency stays beside its number.
  return locale === "ar" ? `${value}\u00a0ر.س` : `${value}\u00a0SAR`;
}

export function formatPrice(item: ServicePricingItem, locale: Locale): string {
  if (item.price === undefined) {
    return locale === "ar" ? "مجاني" : "Free";
  }

  if (item.pricingType === "range" && item.maxPrice !== undefined) {
    const from = item.price.toLocaleString("en-US");
    const to = formatAmount(item.maxPrice, locale);

    return locale === "ar" ? `${from} إلى ${to}` : `${from} to ${to}`;
  }

  const amount = formatAmount(item.price, locale);

  if (item.pricingType === "starting") {
    return locale === "ar" ? `من ${amount}` : `From ${amount}`;
  }

  return amount;
}
