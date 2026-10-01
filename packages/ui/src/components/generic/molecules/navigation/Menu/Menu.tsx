"use client";

import type * as React from "react";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useMenuState } from "./Menu.hooks.js";
import { menuStyles } from "./Menu.styles.js";
import type { MenuProps } from "./Menu.type.js";

/**
 * Anchored menu list (MUI-like Menu). Composes dismiss + surface; children are menu items.
 * Does not re-export Popover slots (no drill-down).
 */
export function Menu({
  open,
  defaultOpen,
  onOpenChange,
  placement = "bottom",
  align = "left",
  size = "md",
  closeOnSelect = true,
  triggerVariant = "iconButton",
  triggerActive = false,
  triggerLabel,
  triggerChildren,
  "aria-label": ariaLabel,
  children,
  slots,
  slotProps,
}: MenuProps) {
  const state = useMenuState({ open, defaultOpen, onOpenChange });
  const slot = useSlots(menuStyles, {
    slots: {
      ...(triggerVariant === "iconButton" ? { trigger: IconButton } : null),
      ...slots,
    },
    slotProps,
    extras: {
      trigger: {
        type: "button" as const,
        variant: "ghost" as const,
        size: "comfortable" as const,
        active: triggerActive || state.open,
        "aria-expanded": state.open,
        "aria-haspopup": "menu",
        "aria-label": triggerLabel ?? ariaLabel,
        title: triggerLabel ?? ariaLabel,
        onClick: state.toggle,
        children: triggerChildren,
        sx: { color: "heading", overflow: "visible" },
      },
      surface: {
        placement,
        align,
        size,
        role: "menu",
        "aria-label": ariaLabel,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props} ref={state.rootRef}>
      <slot.trigger.Component {...slot.trigger.props} />
      {state.open ? (
        <slot.surface.Component
          {...slot.surface.props}
          onClick={
            closeOnSelect
              ? (e: React.MouseEvent) => {
                  const t = e.target as HTMLElement | null;
                  if (t?.closest?.('[role="menuitem"], [role="option"]')) {
                    state.close();
                  }
                }
              : undefined
          }
        >
          <slot.list.Component {...slot.list.props}>
            {children}
          </slot.list.Component>
        </slot.surface.Component>
      ) : null}
    </slot.root.Component>
  );
}
