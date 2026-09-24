"use client";

import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { cn } from "../../../../../utils/cn.js";
import type { FilterChipProps } from "./FilterChip.type.js";
import { filterChipStyles } from "./FilterChip.styles.js";

/**
 * Selectable filter chip — button or link depending on `href`.
 */
export function FilterChip({
  selected = false,
  count,
  href,
  onClick,
  children,
  className,
  disabled,
  slots,
  slotProps,
}: FilterChipProps) {
  const { Link } = useUi();
  const slot = useSlots(filterChipStyles, {
    slots,
    slotProps,
    className: cn(
      selected
        ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)] hover:border-[var(--color-primary)]",
      disabled ? "opacity-50 pointer-events-none" : null,
      className,
    ),
  });

  const content = (
    <>
      <span>{children}</span>
      {count != null ? (
        <span className="opacity-60 tabular-nums">({count})</span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-pressed={selected}
        className={slot.root.props.className}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <slot.root.Component
      {...slot.root.props}
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </slot.root.Component>
  );
}
