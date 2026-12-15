import { servicePricing } from "@/config/service-pricing";

/*
 * Rules shared by the forms and their API routes, so the browser and the
 * server never disagree about what is required.
 */

export const NAME_MIN = 2;
export const MESSAGE_MIN = 10;

/** Stored for optional answers, because the database columns are not nullable. */
export const NOT_PROVIDED = "Not provided";

/** Paid services people can request, plus "other" for "not sure yet". */
export const consultationServices: readonly string[] = [
  ...servicePricing
    .filter((item) => item.pricingType !== "free")
    .map((item) => item.key),
  "other",
];

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  return /^\+?\d{7,15}$/.test(value.replace(/[\s()-]/g, ""));
}

/**
 * Accepts Arabic digits and local Saudi mobiles (05…), and returns an
 * international number so WhatsApp links built from it work.
 */
export function normalizePhone(value: string): string {
  const phone = value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\s()-]/g, "")
    .replace(/^00/, "+");

  return /^0?5\d{8}$/.test(phone) ? `+966${phone.replace(/^0/, "")}` : phone;
}
