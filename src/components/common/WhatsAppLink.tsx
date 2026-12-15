"use client";

import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface WhatsAppLinkProps {
  href: string;
  label: string;
  locale: string;
  placement: string;
  className?: string;
}

/** Inline WhatsApp button that records which part of the site was used. */
export function WhatsAppLink({
  href,
  label,
  locale,
  placement,
  className,
}: Readonly<WhatsAppLinkProps>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_clicked", { locale, placement })}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 px-6",
        "rounded-[var(--radius-md)] border border-[var(--gray-300)] bg-white",
        "text-lg font-semibold text-[var(--text-primary)]",
        "transition-colors duration-200 hover:border-[#128C4B]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-primary)]",
        "focus-visible:ring-offset-2",
        className
      )}
    >
      <WhatsAppIcon className="h-6 w-6 text-[#128C4B]" />
      {label}
    </a>
  );
}
