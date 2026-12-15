import {
  servicePricing,
  type ServicePricingItem,
} from "@/config/service-pricing";
import type { Locale } from "@/types/common";

export function getPricingItems(
  keys: readonly string[]
): readonly ServicePricingItem[] {
  return keys.flatMap((key) =>
    servicePricing.filter((item) => item.key === key)
  );
}

export function formatPrice(item: ServicePricingItem, locale: Locale): string {
  const isArabic = locale === "ar";
  const currency = isArabic ? "ر.س" : "SAR";

  if (item.pricingType === "free" || item.price === undefined) {
    return isArabic ? "مجاني" : "Free";
  }

  if (item.pricingType === "range" && item.maxPrice !== undefined) {
    return isArabic
      ? `من ${item.price} إلى ${item.maxPrice} ${currency}`
      : `${item.price} to ${item.maxPrice} ${currency}`;
  }

  if (item.pricingType === "starting") {
    return isArabic
      ? `من ${item.price} ${currency}`
      : `From ${item.price} ${currency}`;
  }

  return `${item.price} ${currency}`;
}

/** One price, or "From" the lowest when a page has several prices. */
export function formatLowestPrice(
  items: readonly ServicePricingItem[],
  locale: Locale
): string {
  const lowest = items.reduce((low, item) =>
    (item.price ?? 0) < (low.price ?? 0) ? item : low
  );

  const varies = items.some(
    (item) => item.price !== lowest.price || item.maxPrice !== undefined
  );

  return formatPrice(
    varies ? { ...lowest, pricingType: "starting" } : lowest,
    locale
  );
}
