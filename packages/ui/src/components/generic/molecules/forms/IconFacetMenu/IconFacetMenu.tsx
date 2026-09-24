"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { FacetOption } from "../../../../../utils/catalog/types.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { FacetIcon } from "../FacetIcon/FacetIcon.js";
import { ChevronDownIcon } from "../../../atoms/icons/ChevronDownIcon.js";

export type IconFacetMenuProps = {
  label: string;
  options: FacetOption[];
  selected?: string[];
  single?: boolean;
  onChange: (next: string[] | undefined) => void;
  /** Treat option values as powertrain keys (SVG icons). */
  powertrainIcons?: boolean;
  className?: string;
};

/**
 * Compact custom dropdown listing options with Strapi / powertrain icons.
 */
export function IconFacetMenu({
  label,
  options,
  selected = [],
  single = false,
  onChange,
  powertrainIcons = false,
  className,
}: IconFacetMenuProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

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

  const selectedSet = new Set(selected);
  const firstSelected = options.find((o) => selectedSet.has(o.value));
  const count = selected.length;

  const toggle = (value: string) => {
    if (single) {
      const next = selectedSet.has(value) ? undefined : [value];
      onChange(next);
      setOpen(false);
      return;
    }
    const next = new Set(selected);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    const arr = Array.from(next);
    onChange(arr.length ? arr : undefined);
  };

  return (
    <div ref={rootRef} className={cn("relative shrink-0", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={formatMessage("Abrir {label}", { label })}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-9 max-w-[10rem] items-center gap-1.5 rounded-lg border px-2 text-xs font-medium",
          count
            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
        )}
      >
        {firstSelected ? (
          <FacetIcon
            iconUrl={firstSelected.iconUrl}
            powertrainValue={
              powertrainIcons ? firstSelected.value : undefined
            }
            label={firstSelected.label}
            size="sm"
          />
        ) : null}
        <span className="truncate">{label}</span>
        {count > 0 ? (
          <span className="tabular-nums opacity-80">{count}</span>
        ) : null}
        <ChevronDownIcon size={12} className="opacity-50" />
      </button>

      {open ? (
        <div
          role="listbox"
          aria-multiselectable={!single}
          className={cn(
            "absolute left-0 z-30 mt-1 max-h-72 w-[min(20rem,calc(100vw-2rem))] overflow-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-1 shadow-md",
          )}
        >
          {options.length === 0 ? (
            <div className="px-3 py-2 text-sm text-[var(--color-muted)]">
              Sin opciones
            </div>
          ) : (
            options.map((o) => {
              const isOn = selectedSet.has(o.value);
              return (
                <button
                  key={o.value}
                  type="button"
                  role="option"
                  aria-selected={isOn}
                  disabled={o.count === 0 && !isOn}
                  onClick={() => toggle(o.value)}
                  className={cn(
                    "flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-sm",
                    isOn
                      ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                      : "text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
                    o.count === 0 && !isOn ? "opacity-40" : null,
                  )}
                >
                  <FacetIcon
                    iconUrl={o.iconUrl}
                    powertrainValue={powertrainIcons ? o.value : undefined}
                    label={o.label}
                    size="lg"
                  />
                  <span className="min-w-0 flex-1 truncate font-medium">
                    {o.label}
                  </span>
                  {o.meta ? (
                    <span className="shrink-0 text-xs text-[var(--color-muted)]">
                      {o.meta}
                    </span>
                  ) : null}
                  <span className="shrink-0 tabular-nums text-xs opacity-60">
                    {o.count}
                  </span>
                </button>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}
