"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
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
              backgroundColor: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
              color: "var(--color-primary)",
            }
          : undefined,
      },
    },
  });

  const content = (
    <>
      <span>{children}</span>
      {count != null ? (
        <Text component="span" variant="meta" mb="none" sx={{ opacity: "muted" }}>
          ({count})
        </Text>
      ) : null}
    </>
  );

  if (href) {
    const Link = LinkComponent;
    return (
      <Link href={href} aria-pressed={selected} onClick={onClick}>
        <slot.root.Component
          {...slot.root.props}
          component="span"
          type={undefined}
          aria-pressed={undefined}
          disabled={undefined}
        >
          {content}
        </slot.root.Component>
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
