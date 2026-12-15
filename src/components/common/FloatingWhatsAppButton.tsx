"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface FloatingWhatsAppButtonProps {
  locale: "en" | "ar";
  label: string;
  message: string;
  expandedText: string;
}

export function FloatingWhatsAppButton({
  locale,
  label,
  message,
  expandedText,
}: Readonly<FloatingWhatsAppButtonProps>) {
  const pathname = usePathname();

  const [hasArrived, setHasArrived] =
    useState(false);

  const [isExpanded, setIsExpanded] =
    useState(false);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
      /\D/g,
      ""
    ) ?? "";

  const href = useMemo(() => {
    if (!whatsappNumber) {
      return null;
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  }, [message, whatsappNumber]);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    setIsExpanded(false);

    if (prefersReducedMotion) {
      setHasArrived(true);
      return;
    }

    setHasArrived(false);

    const travelTimer = window.setTimeout(() => {
      setHasArrived(true);
    }, 120);

    const expandTimer = window.setTimeout(() => {
      setIsExpanded(true);
    }, 1700);

    const collapseTimer = window.setTimeout(() => {
      setIsExpanded(false);
    }, 6000);

    return () => {
      window.clearTimeout(travelTimer);
      window.clearTimeout(expandTimer);
      window.clearTimeout(collapseTimer);
    };
  }, [pathname]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsExpanded(true);

      const collapseTimer = window.setTimeout(() => {
        setIsExpanded(false);
      }, 4500);

      return () => {
        window.clearTimeout(collapseTimer);
      };
    }, 18000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  if (!href) {
    return null;
  }

  const startingTransform =
    locale === "ar"
      ? "translate3d(calc(100vw - 100% - 3rem), calc(-100vh + 100% + 3rem), 0)"
      : "translate3d(calc(-100vw + 100% + 3rem), calc(-100vh + 100% + 3rem), 0)";

  return (
    <div
      className={cn(
        "fixed bottom-5 z-[70]",
        locale === "ar"
          ? "left-4 sm:left-6"
          : "right-4 sm:right-6"
      )}
      style={{
        transform: hasArrived
          ? "translate3d(0, 0, 0)"
          : startingTransform,

          transition:
          "transform 2600ms cubic-bezier(0.22, 1, 0.36, 1)",

        willChange: "transform",
      }}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          "rounded-full bg-[#25D366]/35",
          hasArrived && "animate-ping"
        )}
      />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        onClick={() =>
          trackEvent("whatsapp_clicked", {
            locale,
            page: pathname ?? "",
          })
        }
        onMouseEnter={() =>
          setIsExpanded(true)
        }
        onMouseLeave={() =>
          setIsExpanded(false)
        }
        onFocus={() =>
          setIsExpanded(true)
        }
        onBlur={() =>
          setIsExpanded(false)
        }
        className={cn(
          "relative flex h-16 items-center",
          "overflow-hidden rounded-full",
          "bg-[#25D366] text-white",
          "shadow-[0_12px_35px_rgba(37,211,102,0.45)]",
          "transition-[width,transform,box-shadow]",
          "duration-500 ease-out",
          "hover:scale-[1.04]",
          "hover:shadow-[0_16px_40px_rgba(37,211,102,0.55)]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[#25D366]",
          "focus-visible:ring-offset-2",
          isExpanded
            ? "w-[260px] px-3"
            : "w-16 justify-center px-0"
        )}
      >
        <span
  className={cn(
    "flex h-16 w-16 shrink-0 items-center justify-center",
    "rounded-full",
    "bg-[#25D366]",
    "text-white"
  )}
>
  <WhatsAppIcon className="h-9 w-9" />
</span>

        <span
          className={cn(
            "whitespace-nowrap text-sm font-semibold",
            "transition-all duration-300",
            locale === "ar"
              ? "pe-2"
              : "ps-1",
            isExpanded
              ? "translate-x-0 opacity-100"
              : locale === "ar"
                ? "translate-x-3 opacity-0"
                : "-translate-x-3 opacity-0"
          )}
        >
          {expandedText}
        </span>
      </a>
    </div>
  );
}

function WhatsAppIcon({
  className,
}: Readonly<{
  className?: string;
}>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
    >
      <circle
        cx="16"
        cy="16"
        r="15"
        fill="white"
      />

      <path
        fill="#25D366"
        d="M16.04 6.2c-5.46 0-9.9 4.33-9.9 9.65 0 1.7.46 3.36 1.32 4.82L6.14 25.8l5.32-1.37a10.1 10.1 0 0 0 4.57 1.1h.01c5.46 0 9.84-4.33 9.84-9.65 0-5.31-4.38-9.68-9.84-9.68Zm0 17.56h-.01a8.3 8.3 0 0 1-4.24-1.15l-.31-.18-3.16.82.84-3.03-.2-.31a7.96 7.96 0 0 1-1.24-4.22c0-4.43 3.72-8.03 8.32-8.03 2.22 0 4.3.85 5.88 2.39a7.88 7.88 0 0 1 2.44 5.71c0 4.42-3.73 8-8.32 8Zm4.56-6.01c-.25-.12-1.48-.72-1.71-.8-.23-.08-.39-.12-.56.12-.17.24-.64.8-.79.96-.14.16-.29.18-.54.06-.25-.12-1.05-.38-2.01-1.21a7.44 7.44 0 0 1-1.39-1.69c-.15-.24-.02-.38.11-.5.11-.11.25-.28.37-.42.12-.15.16-.24.25-.4.08-.16.04-.3-.02-.42-.06-.12-.56-1.32-.77-1.81-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.3-.23.24-.87.83-.87 2.03 0 1.2.9 2.36 1.02 2.52.12.16 1.76 2.62 4.25 3.68.59.25 1.06.4 1.42.51.59.18 1.14.16 1.56.1.48-.07 1.48-.6 1.69-1.16.21-.56.21-1.04.15-1.14-.06-.1-.23-.16-.48-.28Z"
      />
    </svg>
  );
}