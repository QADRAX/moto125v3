"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import type { FilterChipProps } from "./FilterChip.type.js";
import { filterChipStyles } from "./FilterChip.styles.js";

/**
 * Selectable filter chip — button or link depending on `href`.
 */
export function FilterChip({
  selected = false,
  count,
  href,
  Link: LinkComponent = "a",
  onClick,
  children,
  icon,
  disabled,
  slots,
  slotProps,
}: FilterChipProps) {
  const slot = useSlots(filterChipStyles, {
    slots,
    slotProps,
    sx: disabled ? { opacity: "muted" } : undefined,
    extras: {
      root: {
        border: "default",
        bg: "surface",
        style: selected
          ? {
              borderColor: "var(--color-primary)",
              backgroundColor:
                "color-mix(in srgb, var(--color-primary) 10%, transparent)",
              color: "var(--color-primary-text)",
            }
          : undefined,
        ...(href
          ? {
              component: LinkComponent,
              href,
              type: undefined,
              disabled: undefined,
              "aria-current": selected ? ("page" as const) : undefined,
              onClick,
            }
          : {
              component: "button" as const,
              type: "button" as const,
              "aria-pressed": selected,
              disabled,
              onClick,
            }),
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {icon}
      <slot.label.Component {...slot.label.props}>
        {children}
      </slot.label.Component>
      {count != null ? (
        <slot.count.Component {...slot.count.props}>
          ({count})
        </slot.count.Component>
      ) : null}
    </slot.root.Component>
  );
}
