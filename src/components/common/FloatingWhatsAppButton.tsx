"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { getWhatsAppHref } from "@/lib/whatsapp";

interface FloatingWhatsAppButtonProps {
  locale: "en" | "ar";
  label: string;
  message: string;
  expandedText: string;
}

const OPENED_KEY = "waligran-whatsapp-opened";

/**
 * Drops into the corner when the page loads, then shows a red badge until the
 * visitor opens the chat. The label opens on hover or keyboard focus.
 */
export function FloatingWhatsAppButton({
  locale,
  label,
  message,
  expandedText,
}: Readonly<FloatingWhatsAppButtonProps>) {
  const pathname = usePathname();
  const href = getWhatsAppHref(message);
  const [hasBadge, setHasBadge] = useState(false);

  useEffect(() => {
    try {
      setHasBadge(!window.sessionStorage.getItem(OPENED_KEY));
    } catch {
      setHasBadge(true);
    }
  }, []);

  function handleClick() {
    setHasBadge(false);

    try {
      window.sessionStorage.setItem(OPENED_KEY, "1");
    } catch {
      // Storage is blocked: the badge returns on the next page load.
    }

    trackEvent("whatsapp_clicked", {
      locale,
      page: pathname ?? "",
      placement: "floating",
    });
  }

  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={handleClick}
      className={cn(
        "whatsapp-drop group fixed bottom-5 end-4 z-[70] sm:end-6",
        "flex h-14 items-center rounded-full",
        "bg-[#25D366] text-[#06301A]",
        "shadow-[0_8px_24px_rgba(6,48,26,0.25)]",
        "transition-shadow duration-200",
        "hover:shadow-[0_12px_28px_rgba(6,48,26,0.35)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[var(--color-primary)]",
        "focus-visible:ring-offset-2"
      )}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsAppIcon className="h-8 w-8" />
      </span>

      {hasBadge ? (
        <span
          aria-hidden="true"
          className="whatsapp-badge absolute -top-1 start-9 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#d92d20] text-xs font-bold leading-none text-white"
        >
          1
        </span>
      ) : null}

      <span
        aria-hidden="true"
        className={cn(
          "grid grid-cols-[0fr] transition-[grid-template-columns]",
          "duration-300 ease-out motion-reduce:transition-none",
          "group-hover:grid-cols-[1fr]",
          "group-focus-visible:grid-cols-[1fr]"
        )}
      >
        <span className="overflow-hidden whitespace-nowrap text-sm font-semibold">
          <span className="pe-5">{expandedText}</span>
        </span>
      </span>
    </a>
  );
}
