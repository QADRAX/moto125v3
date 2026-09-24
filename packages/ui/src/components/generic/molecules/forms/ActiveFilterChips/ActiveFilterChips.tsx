"use client";

import { FilterChip } from "../FilterChip/FilterChip.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";

export type ActiveFilterChipItem = {
  key: string;
  label: string;
  /** Href that removes this filter (URL mode). */
  href?: string;
  /** Interactive remove handler. */
  onRemove?: () => void;
};

export type ActiveFilterChipsProps = {
  items: ActiveFilterChipItem[];
  clearHref?: string;
  onClear?: () => void;
  clearLabel?: string;
  className?: string;
};

/** Removable chips summarizing applied filters. */
export function ActiveFilterChips({
  items,
  clearHref,
  onClear,
  clearLabel = "Limpiar filtros",
  className,
}: ActiveFilterChipsProps) {
  if (!items.length) return null;

  return (
    <Stack direction="row" wrap gap="sm" className={className}>
      {items.map((item) => (
        <FilterChip
          key={item.key}
          href={item.href}
          onClick={item.onRemove}
          selected
        >
          {item.label} ×
        </FilterChip>
      ))}
      {onClear || clearHref ? (
        <FilterChip href={clearHref} onClick={onClear}>
          {clearLabel}
        </FilterChip>
      ) : null}
    </Stack>
  );
}
