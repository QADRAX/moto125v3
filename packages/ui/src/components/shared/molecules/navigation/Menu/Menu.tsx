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
 * Surfaces are fixed flush-right; grow left + down (default) or left + up.
 */
export function Menu({
  open,
  defaultOpen,
  onOpenChange,
  exclusiveId,
  size = "md",
  anchorSide = "down",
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
    anchorSide,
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
        // Sheet (<sm): drop min-width sizes so full-bleed width wins.
        size: state.anchor?.layout === "sheet" ? ("full" as const) : size,
        role: "menu",
        "aria-label": ariaLabel,
        "data-menu-axis": "y",
        "data-menu-surface": true,
        "data-menu-side": state.anchor?.side ?? anchorSide,
        "data-menu-layout": state.anchor?.layout ?? "flush",
        "data-state": state.presence.state,
        style: state.anchor
          ? {
              top: state.anchor.top,
              bottom: state.anchor.bottom,
              right: state.anchor.right,
              left:
                state.anchor.layout === "sheet"
                  ? state.anchor.left
                  : "auto",
              width: state.anchor.width,
              maxHeight: state.anchor.maxHeight,
              zIndex: 70,
              overflowX: "hidden",
              // Sheet keeps overflow hidden so drill-in covers (portaled into
              // the surface) paint edge-to-edge; the list is the scrollport.
              overflowY:
                state.anchor.layout === "sheet" ? "hidden" : "auto",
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
              minHeight: 0,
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
