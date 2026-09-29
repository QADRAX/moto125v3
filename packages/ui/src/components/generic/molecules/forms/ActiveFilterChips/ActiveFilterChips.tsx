"use client";

import { FilterChip } from "../FilterChip/FilterChip.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { cn } from "../../../../../utils/cn.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";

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
  /**
   * `chip` — bordered removable pills (standalone bars).
   * `plain` — text badges without box/radius (chrome strip).
   */
  variant?: "chip" | "plain";
  className?: string;
};

/** Removable chips summarizing applied filters. */
export function ActiveFilterChips({
  items,
  clearHref,
  onClear,
  clearLabel = "Limpiar filtros",
  variant = "chip",
  className,
}: ActiveFilterChipsProps) {
  const { Link } = useUi();
  if (!items.length) return null;

  if (variant === "plain") {
    return (
      <div
        className={cn(
          "flex min-w-0 max-w-full flex-nowrap items-center gap-x-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
          className,
        )}
        data-active-filter-chips="plain"
      >
        {items.map((item) => {
          const removeLabel = `Quitar ${item.label}`;
          const body = (
            <>
              <span className="truncate">{item.label}</span>
              <span aria-hidden className="opacity-50">
                ×
              </span>
            </>
          );
          const classNamePlain = cn(
            "inline-flex max-w-[9rem] shrink-0 items-center gap-0.5 text-xs font-medium",
            "text-[var(--color-heading)] hover:text-[var(--color-primary)]",
            "rounded-none border-0 bg-transparent p-0 shadow-none",
          );
          if (item.href) {
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-label={removeLabel}
                title={removeLabel}
                className={classNamePlain}
                onClick={item.onRemove}
              >
                {body}
              </Link>
            );
          }
          return (
            <button
              key={item.key}
              type="button"
              aria-label={removeLabel}
              title={removeLabel}
              className={classNamePlain}
              onClick={item.onRemove}
            >
              {body}
            </button>
          );
        })}
        {onClear || clearHref ? (
          clearHref ? (
            <Link
              href={clearHref}
              onClick={onClear}
              className="shrink-0 text-xs font-medium text-[var(--color-muted)] underline-offset-2 hover:text-[var(--color-primary)] hover:underline"
            >
              {clearLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onClear}
              className="shrink-0 text-xs font-medium text-[var(--color-muted)] underline-offset-2 hover:text-[var(--color-primary)] hover:underline"
            >
              {clearLabel}
            </button>
          )
        ) : null}
      </div>
    );
  }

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
