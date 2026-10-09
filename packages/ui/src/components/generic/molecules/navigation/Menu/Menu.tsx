"use client";

import * as React from "react";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Portal } from "../../../atoms/feedback/Portal/Portal.js";
import { useSlots } from "../../../../../types/useSlots.js";
import {
  MenuNestingProvider,
  useMenuNesting,
} from "../../../../../hooks/useMenuNesting.js";
import { useMenuState } from "./Menu.hooks.js";
import { menuStyles } from "./Menu.styles.js";
import type { MenuProps } from "./Menu.type.js";

/**
 * Anchored menu list (MUI-like Menu).
 * Surfaces are fixed under the trigger, flush-right, growing left + down.
 */
export function Menu({
  open,
  defaultOpen,
  onOpenChange,
  exclusiveId,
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
  const state = useMenuState({
    open,
    defaultOpen,
    onOpenChange,
    exclusiveId,
  });
  const showSurface = state.presence.mounted && state.anchor != null;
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
        placement: "anchored" as const,
        size,
        role: "menu",
        "aria-label": ariaLabel,
        "data-menu-axis": "y",
        "data-menu-surface": true,
        "data-state": state.presence.state,
        style: state.anchor
          ? {
              top: state.anchor.top,
              right: state.anchor.right,
              left: "auto",
              width: state.anchor.width,
              maxHeight: state.anchor.maxHeight,
              zIndex: 70,
              // Scroll long lists (outline / many options); flyouts still portal out.
              overflowX: "hidden",
              overflowY: "auto",
            }
          : undefined,
        "data-menu-scroll": true,
      },
      list: {
        style: state.anchor
          ? {
              maxHeight: state.anchor.maxHeight,
              overflowX: "hidden",
              overflowY: "auto",
            }
          : undefined,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props} ref={state.rootRef}>
      <slot.trigger.Component {...slot.trigger.props} />
      {showSurface ? (
        <Portal>
          <MenuNestingProvider
            closeRoot={state.close}
            escapeHandlerRef={state.escapeHandlerRef}
          >
            <MenuNestingBridge closeNestedThenRef={state.closeNestedThenRef} />
            <slot.surface.Component
              {...slot.surface.props}
              onClick={
                closeOnSelect
                  ? (e: React.MouseEvent) => {
                      const t = e.target as HTMLElement | null;
                      if (
                        !t?.closest?.('[role="menuitem"], [role="option"]')
                      ) {
                        return;
                      }
                      if (t.closest?.('[aria-haspopup="menu"]')) return;
                      state.close();
                    }
                  : undefined
              }
            >
              <slot.list.Component {...slot.list.props}>
                {children}
              </slot.list.Component>
            </slot.surface.Component>
          </MenuNestingProvider>
        </Portal>
      ) : null}
    </slot.root.Component>
  );
}

function MenuNestingBridge({
  closeNestedThenRef,
}: {
  closeNestedThenRef: React.MutableRefObject<(then: () => void) => void>;
}) {
  const nesting = useMenuNesting();
  React.useEffect(() => {
    if (!nesting) return;
    closeNestedThenRef.current = nesting.closeNestedThen;
    return () => {
      closeNestedThenRef.current = (then) => then();
    };
  }, [nesting, closeNestedThenRef]);
  return null;
}
