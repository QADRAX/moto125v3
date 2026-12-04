"use client";

import { formatMessage } from "../../../../../messages/merge.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import {
  PAGINATION_PAGE_SIZE_DEFAULT_LABELS,
  PAGINATION_PAGE_SIZE_DEFAULT_OPTIONS,
  PAGINATION_PAGE_SIZE_EXCLUSIVE_ID,
} from "./PaginationPageSize.constants.js";
import { paginationPageSizeStyles } from "./PaginationPageSize.styles.js";
import type { PaginationPageSizeProps } from "./PaginationPageSize.type.js";
import { PaginationPageSizeTrigger } from "./PaginationPageSizeTrigger.js";

/**
 * Inline page-size control for pagination dock summary — dockMeta text, no box.
 */
export function PaginationPageSize({
  value,
  options = PAGINATION_PAGE_SIZE_DEFAULT_OPTIONS,
  onChange,
  labels,
  anchorSide = "up",
  slots,
  slotProps,
}: PaginationPageSizeProps) {
  const l = { ...PAGINATION_PAGE_SIZE_DEFAULT_LABELS, ...labels };
  const triggerText = formatMessage(
    l.pageSizeValue ?? `{size} ${l.pageSize}`,
    { size: value },
  );
  const isCustom = value !== options[0];

  const slot = useSlots(paginationPageSizeStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "aria-label": l.pageSize,
        exclusiveId: PAGINATION_PAGE_SIZE_EXCLUSIVE_ID,
        anchorSide,
        triggerActive: isCustom,
        triggerLabel: triggerText,
        slots: {
          // Menu defaults to IconButton; plain ButtonBase trigger for dockMeta text.
          trigger: PaginationPageSizeTrigger as never,
        },
        slotProps: {
          trigger: {
            focusRing: "none" as const,
            style: {
              height: "auto",
              minHeight: 0,
              padding: 0,
              gap: 0,
              background: "transparent",
            },
            sx: {
              color: "heading",
              overflow: "visible",
              hoverBg: "none" as const,
            },
          },
        },
      },
      triggerLabel: {
        opacity: isCustom ? ("full" as const) : ("muted" as const),
      },
    },
  });

  return (
    <slot.root.Component
      {...slot.root.props}
      triggerChildren={
        <slot.triggerLabel.Component {...slot.triggerLabel.props}>
          {triggerText}
        </slot.triggerLabel.Component>
      }
    >
      {options.map((n) => {
        const selected = n === value;
        return (
          <MenuOption
            key={n}
            selected={selected}
            density="compact"
            onClick={() => onChange(n)}
          >
            <Text
              component="span"
              variant="meta"
              tone={selected ? "primary" : undefined}
              shrink={0}
              opacity={selected ? "full" : "none"}
              aria-hidden
              mb="none"
            >
              ✓
            </Text>
            <Text
              component="span"
              variant="body"
              mb="none"
              tone={selected ? "primary" : undefined}
            >
              {formatMessage(l.pageSizeValue ?? `{size} ${l.pageSize}`, {
                size: n,
              })}
            </Text>
          </MenuOption>
        );
      })}
    </slot.root.Component>
  );
}
