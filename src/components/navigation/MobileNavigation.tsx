"use client";

import {
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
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

interface MobileNavigationProps {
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

  openLabel: string;
  closeLabel: string;
  consultationLabel: string;
  mobileNavigationLabel: string;
}

export function MobileNavigation({
  items,
  groupLabels,
  sectionLabels,
  linkLabels,
  openLabel,
  closeLabel,
  consultationLabel,
  mobileNavigationLabel,
}: Readonly<MobileNavigationProps>) {
  const [isOpen, setIsOpen] =
    useState(false);

  const [openGroup, setOpenGroup] =
    useState<NavigationGroupKey | null>(
      null
    );

  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setIsOpen(false);
        setOpenGroup(null);
      }
    }

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    setOpenGroup(null);
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={
          isOpen
            ? closeLabel
            : openLabel
        }
        onClick={() =>
          setIsOpen(
            (current) => !current
          )
        }
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center",
          "rounded-[var(--radius-md)]",
          "text-[var(--text-primary)]",
          "transition-colors duration-200",
          "hover:bg-[var(--gray-100)]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-[var(--color-primary)]",
          "focus-visible:ring-offset-2"
        )}
      >
        {isOpen ? (
          <X
            aria-hidden="true"
            className="h-6 w-6"
          />
        ) : (
          <Menu
            aria-hidden="true"
            className="h-6 w-6"
          />
        )}
      </button>

      {isOpen ? (
        <div
          id={menuId}
          className={cn(
            "absolute inset-x-0 top-full",
            "max-h-[calc(100vh-5rem)] overflow-y-auto",
            "border-b border-[var(--border-color)]",
            "bg-[var(--background-card)]",
            "shadow-[var(--shadow-md)]"
          )}
        >
          <nav
            aria-label={
              mobileNavigationLabel
            }
            className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
          >
            <ul className="space-y-2">
              {items.map((group) => {
                const isGroupOpen =
                  openGroup === group.key;

                return (
                  <li key={group.key}>
                    <button
                      type="button"
                      aria-expanded={
                        isGroupOpen
                      }
                      onClick={() =>
                        setOpenGroup(
                          (current) =>
                            current ===
                            group.key
                              ? null
                              : group.key
                        )
                      }
                      className={cn(
                        "flex min-h-11 w-full items-center justify-between",
                        "rounded-[var(--radius-md)] px-3",
                        "text-base font-semibold",
                        "text-[var(--text-primary)]",
                        "transition-colors duration-200",
                        "hover:bg-[var(--color-primary-light)]",
                        "hover:text-[var(--color-primary)]"
                      )}
                    >
                      <span>
                        {
                          groupLabels[
                            group.key
                          ]
                        }
                      </span>

                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-5 w-5 transition-transform duration-200",
                          isGroupOpen &&
                            "rotate-180"
                        )}
                      />
                    </button>

                    {isGroupOpen ? (
                      <div className="mt-2 border-s border-[var(--border-color)] ps-3">
                        {group.sections ? (
                          <div className="space-y-5">
                            {group.sections.map(
                              (section) => (
                                <div
                                  key={
                                    section.key
                                  }
                                >
                                  <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-primary)]">
                                    {
                                      sectionLabels[
                                        section
                                          .key
                                      ]
                                    }
                                  </p>

                                  <ul className="space-y-1">
                                    {section.items.map(
                                      (
                                        item
                                      ) => (
                                        <li
                                          key={
                                            item
                                              .key
                                          }
                                        >
                                          <MobileLink
                                            item={
                                              item
                                            }
                                            label={
                                              linkLabels[
                                                item
                                                  .key
                                              ]
                                            }
                                            onClick={
                                              closeMenu
                                            }
                                          />
                                        </li>
                                      )
                                    )}
                                  </ul>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          <ul className="space-y-1">
                            {(
                              group.items ??
                              []
                            ).map(
                              (item) => (
                                <li
                                  key={
                                    item.key
                                  }
                                >
                                  <MobileLink
                                    item={
                                      item
                                    }
                                    label={
                                      linkLabels[
                                        item.key
                                      ]
                                    }
                                    onClick={
                                      closeMenu
                                    }
                                  />
                                </li>
                              )
                            )}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 border-t border-[var(--border-color)] pt-5">
              <Link
                href="/consultation"
                onClick={closeMenu}
                className={cn(
                  "inline-flex min-h-11 w-full",
                  "items-center justify-center",
                  "rounded-[var(--radius-md)]",
                  "bg-[var(--color-primary)] px-5",
                  "text-base font-semibold",
                  "text-[var(--text-inverse)]",
                  "hover:bg-[var(--color-primary-dark)]"
                )}
              >
                {consultationLabel}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}

function MobileLink({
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
      onClick={onClick}
      className={cn(
        "flex min-h-10 items-center",
        "rounded-[var(--radius-md)] px-3",
        "text-sm font-medium",
        "text-[var(--text-secondary)]",
        "hover:bg-[var(--color-primary-light)]",
        "hover:text-[var(--color-primary)]"
      )}
    >
      {label}
    </Link>
  );
}