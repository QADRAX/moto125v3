"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { SortIcon } from "../../../atoms/icons/SortIcon.js";
import type { CatalogBrowseSortConfig } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

type CatalogSortMenuProps = CatalogBrowseSortConfig & {
  label: string;
  className?: string;
  /** `up` opens above the trigger (bottom dock); `down` opens below (top strip). */
  menuPlacement?: "up" | "down";
};

const DOCK_ICON_SIZE = 18;

function optionDirection(
  value: string | undefined,
): "asc" | "desc" | "neutral" {
  if (!value) return "neutral";
  if (value.endsWith("-asc") || value === "name" || value === "title") {
    return "asc";
  }
  if (value.endsWith("-desc")) return "desc";
  return "neutral";
}

/** Icon + current-order label for catalog browse chrome. */
export function CatalogSortMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  className,
  menuPlacement = "up",
}: CatalogSortMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const direction =
    selected?.direction ?? optionDirection(selected?.value ?? value);
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const active = open || isCustom;
  const triggerLabel = `${label}: ${selectedLabel}`;

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <IconButton
        type="button"
        variant="ghost"
        size="comfortable"
        aria-label={triggerLabel}
        title={triggerLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "gap-1.5 overflow-visible",
          active && "text-[var(--color-primary)]",
        )}
        data-catalog-sort-active={isCustom ? value : undefined}
      >
        <SortIcon size={DOCK_ICON_SIZE} direction={direction} />
        <span
          className={cn(
            "hidden max-w-[7.5rem] truncate font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)] sm:inline",
            !isCustom && "opacity-70",
          )}
        >
          {selectedLabel}
        </span>
      </IconButton>
      {open ? (
        <div
          role="listbox"
          aria-label={label}
          className={cn(
            "absolute right-0 z-[60] max-h-72 min-w-[14rem] overflow-auto rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] py-1 shadow-md",
            menuPlacement === "up" ? "bottom-full mb-1" : "top-full mt-1",
          )}
        >
          {options.map((opt) => {
            const selectedOpt = opt.value === value;
            const dir = opt.direction ?? optionDirection(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selectedOpt}
                className={cn(
                  "flex w-full items-center gap-2 px-3 py-2 text-left font-heading text-sm uppercase tracking-[var(--tracking-wide-1)]",
                  selectedOpt
                    ? "bg-[var(--color-primary)]/10 font-bold text-[var(--color-primary)]"
                    : "font-bold text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
                )}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span
                  className={cn(
                    "inline-flex h-4 w-4 shrink-0 items-center justify-center text-[11px]",
                    selectedOpt ? "opacity-100" : "opacity-0",
                  )}
                  aria-hidden
                >
                  ✓
                </span>
                <span className="min-w-0 flex-1">{opt.label}</span>
                {dir !== "neutral" ? (
                  <span
                    className="shrink-0 font-mono text-[11px] opacity-60"
                    aria-hidden
                  >
                    {dir === "asc" ? "↑" : "↓"}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
