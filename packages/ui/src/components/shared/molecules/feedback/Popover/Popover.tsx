"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { usePopoverState } from "./Popover.hooks.js";
import { popoverStyles } from "./Popover.styles.js";
import type { PopoverProps } from "./Popover.type.js";

/** Anchored floating surface (MUI-like Popover). No selection model. */
export function Popover({
  open,
  defaultOpen,
  onOpenChange,
  placement = "bottom",
  align = "left",
  size = "md",
  "aria-label": ariaLabel,
  children,
  slots,
  slotProps,
}: PopoverProps) {
  const state = usePopoverState({ open, defaultOpen, onOpenChange });
  const slot = useSlots(popoverStyles, {
    slots,
    slotProps,
    extras: {
      trigger: {
        "aria-expanded": state.open,
        "aria-haspopup": "dialog",
        onClick: state.toggle,
      },
      surface: {
        placement,
        align,
        size,
        "aria-label": ariaLabel,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props} ref={state.rootRef}>
      <slot.trigger.Component {...slot.trigger.props} />
      {state.open ? (
        <slot.surface.Component {...slot.surface.props}>
          {children}
        </slot.surface.Component>
      ) : null}
    </slot.root.Component>
  );
}
