"use client";

import { FilterIcon } from "../../../atoms/icons/FilterIcon.js";
import { useSlots } from "../../../../../types/useSlots.js";
import {
  FILTER_MENU_DOCK_ICON_SIZE,
  FILTER_MENU_EXCLUSIVE_ID,
} from "./FilterMenu.constants.js";
import { filterMenuStyles } from "./FilterMenu.styles.js";
import type { FilterMenuProps } from "./FilterMenu.type.js";

/**
 * Dock filter action with Menu L&F (same chrome as Sort/View).
 * Children are typically {@link MenuSubmenu} facets + clear/toggle rows.
 */
export function FilterMenu({
  children,
  label = "Filters",
  badge = 0,
  open,
  defaultOpen = false,
  onOpenChange,
  exclusiveId = FILTER_MENU_EXCLUSIVE_ID,
  placement = "bottom",
  align = "right",
  slots,
  slotProps,
}: FilterMenuProps) {
  const active = badge > 0;
  const slot = useSlots(filterMenuStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "aria-label": label,
        placement,
        align,
        size: "sm" as const,
        closeOnSelect: false,
        exclusiveId: exclusiveId ?? undefined,
        open,
        defaultOpen,
        onOpenChange,
        triggerActive: active,
        triggerLabel: label,
      },
      triggerLabel: {
        opacity: active ? ("full" as const) : undefined,
        children: label,
      },
    },
  });

  return (
    <slot.root.Component
      {...slot.root.props}
      triggerChildren={
        <>
          <slot.iconWrap.Component {...slot.iconWrap.props}>
            <FilterIcon size={FILTER_MENU_DOCK_ICON_SIZE} />
          </slot.iconWrap.Component>
          <slot.labelWrap.Component {...slot.labelWrap.props}>
            <slot.triggerLabel.Component {...slot.triggerLabel.props} />
            {badge > 0 ? (
              <slot.badge.Component {...slot.badge.props}>
                <slot.badgeRow.Component {...slot.badgeRow.props}>
                  <slot.badgeLabel.Component {...slot.badgeLabel.props}>
                    {badge}
                  </slot.badgeLabel.Component>
                </slot.badgeRow.Component>
              </slot.badge.Component>
            ) : null}
          </slot.labelWrap.Component>
        </>
      }
    >
      {children}
    </slot.root.Component>
  );
}
