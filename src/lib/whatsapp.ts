/** Builds a WhatsApp chat link, or null when no number is configured. */
export function getWhatsAppHref(message: string): string | null {
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}
