"use client";

import { ChevronDown } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  NavigationGroup,
  NavigationGroupKey,
  NavigationLinkKey,
  NavigationSectionKey,
} from "@/config/navigation";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface DesktopNavigationProps {
  items: readonly NavigationGroup[];

  groupLabels: Record<
    NavigationGroupKey,
    string
  >;

  sectionLabels: Record<
    NavigationSectionKey,
    string
  >;

  linkLabels: Record<
    NavigationLinkKey,
    string
  >;

  primaryNavigationLabel: string;
  openSubmenuLabel: string;
  closeSubmenuLabel: string;

  className?: string;
}

export function DesktopNavigation({
  items,
  groupLabels,
  sectionLabels,
  linkLabels,
  primaryNavigationLabel,
  openSubmenuLabel,
  closeSubmenuLabel,
  className,
}: Readonly<DesktopNavigationProps>) {
  const [openGroup, setOpenGroup] =
    useState<NavigationGroupKey | null>(
      null
    );

  const navigationRef =
    useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(
      event: MouseEvent
    ) {
      if (
        navigationRef.current &&
        !navigationRef.current.contains(
          event.target as Node
        )
      ) {
        setOpenGroup(null);
      }
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setOpenGroup(null);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <nav
      ref={navigationRef}
      aria-label={primaryNavigationLabel}
      className={cn(
        "hidden lg:block",
        className
      )}
    >
      <ul className="flex items-center gap-1">
        {items.map((group) => {
          const isOpen =
            openGroup === group.key;

          const groupLabel =
            groupLabels[group.key];

          const hasSections =
            Boolean(
              group.sections &&
                group.sections.length > 0
            );

          return (
            <li
              key={group.key}
              className="relative"
              onMouseEnter={() =>
                setOpenGroup(group.key)
              }
              onMouseLeave={() =>
                setOpenGroup(null)
              }
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-label={
                  isOpen
                    ? closeSubmenuLabel.replace(
                        "{name}",
                        groupLabel
                      )
                    : openSubmenuLabel.replace(
                        "{name}",
                        groupLabel
                      )
                }
                onClick={() =>
                  setOpenGroup(
                    (current) =>
                      current === group.key
                        ? null
                        : group.key
                  )
                }
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5",
                  "rounded-[var(--radius-md)] px-3",
                  "text-sm font-medium",
                  "text-[var(--text-secondary)]",
                  "transition-colors duration-200",
                  "hover:bg-[var(--color-primary-light)]",
                  "hover:text-[var(--color-primary)]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[var(--color-primary)]",
                  "focus-visible:ring-offset-2",
                  isOpen &&
                    "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                )}
              >
                <span>{groupLabel}</span>

                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>

              {isOpen ? (
                <div
                  className={cn(
                    "absolute top-full z-50 pt-2",
                    "start-0",
                    hasSections
                      ? "w-[720px]"
                      : "min-w-64"
                  )}
                >
                  <div
                    role="menu"
                    className={cn(
                      "rounded-[var(--radius-lg)]",
                      "border border-[var(--border-color)]",
                      "bg-[var(--background-card)]",
                      "p-3",
                      "shadow-[var(--shadow-lg)]"
                    )}
                  >
                    {group.sections ? (
                      <div className="grid grid-cols-3 gap-3">
                        {group.sections.map(
                          (section) => (
                            <div
                              key={
                                section.key
                              }
                              className="min-w-0"
                            >
                              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-primary)]">
                                {
                                  sectionLabels[
                                    section.key
                                  ]
                                }
                              </p>

                              <div className="space-y-1">
                                {section.items.map(
                                  (item) => (
                                    <NavigationLinkItem
                                      key={
                                        item.key
                                      }
                                      item={
                                        item
                                      }
                                      label={
                                        linkLabels[
                                          item
                                            .key
                                        ]
                                      }
                                      onClick={() =>
                                        setOpenGroup(
                                          null
                                        )
                                      }
                                    />
                                  )
                                )}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {(
                          group.items ?? []
                        ).map((item) => (
                          <NavigationLinkItem
                            key={item.key}
                            item={item}
                            label={
                              linkLabels[
                                item.key
                              ]
                            }
                            onClick={() =>
                              setOpenGroup(null)
                            }
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function NavigationLinkItem({
  item,
  label,
  onClick,
}: Readonly<{
  item: {
    key: NavigationLinkKey;
    href: string;
  };
  label: string;
  onClick: () => void;
}>) {
  return (
    <Link
      href={item.href}
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex min-h-10 items-center",
        "rounded-[var(--radius-md)] px-3",
        "text-sm font-medium",
        "text-[var(--text-secondary)]",
        "transition-colors duration-200",
        "hover:bg-[var(--color-primary-light)]",
        "hover:text-[var(--color-primary)]",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-[var(--color-primary)]"
      )}
    >
      {label}
    </Link>
  );
}