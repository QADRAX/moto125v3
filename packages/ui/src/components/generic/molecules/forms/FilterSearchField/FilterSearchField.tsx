"use client";

import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { FacetIcon } from "../FacetIcon/FacetIcon.js";

export type FilterSearchChip = {
  key: string;
  label: string;
  iconUrl?: string;
  /** Powertrain value for SVG icon. */
  powertrainValue?: string;
  onRemove?: () => void;
};

export type FilterSearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  chips?: FilterSearchChip[];
  placeholder?: string;
  ariaLabel?: string;
  onClearAll?: () => void;
  clearAllLabel?: string;
  className?: string;
};

/**
 * Compact search field with selected-filter chips rendered inside the control.
 */
export function FilterSearchField({
  value,
  onChange,
  onSubmit,
  chips = [],
  placeholder,
  ariaLabel,
  onClearAll,
  clearAllLabel = "Quitar todos",
  className,
}: FilterSearchFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn(
        "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5",
        "focus-within:ring-2 focus-within:ring-[var(--color-primary)]",
        className,
      )}
      onClick={() => inputRef.current?.focus()}
    >
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          className={cn(
            "inline-flex max-w-[11rem] items-center gap-1.5 rounded-full border border-[var(--color-border)]",
            "bg-[var(--color-surface-2)] py-0.5 pl-0.5 pr-2 text-xs font-medium text-[var(--color-heading)]",
            "hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5",
          )}
          onClick={(e) => {
            e.stopPropagation();
            chip.onRemove?.();
          }}
          aria-label={`Quitar ${chip.label}`}
        >
          <FacetIcon
            iconUrl={chip.iconUrl}
            powertrainValue={chip.powertrainValue}
            label={chip.label}
            size="sm"
          />
          <span className="min-w-0 truncate">{chip.label}</span>
          <span
            aria-hidden
            className="ml-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[10px] leading-none text-[var(--color-muted)]"
          >
            ×
          </span>
        </button>
      ))}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onSubmit?.(value);
          }
          if (e.key === "Backspace" && !value && chips.length) {
            chips[chips.length - 1]?.onRemove?.();
          }
        }}
        placeholder={chips.length ? undefined : placeholder}
        aria-label={ariaLabel ?? placeholder}
        className="min-w-[6rem] flex-1 border-0 bg-transparent px-1 py-1 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-muted)]"
      />
      {(chips.length > 0 || value) && onClearAll ? (
        <button
          type="button"
          className="shrink-0 rounded px-1.5 py-0.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-heading)]"
          onClick={(e) => {
            e.stopPropagation();
            onClearAll();
          }}
        >
          {clearAllLabel}
        </button>
      ) : null}
    </div>
  );
}
