import * as React from "react";
import { useDismissableMenu } from "../../../../../hooks/useDismissableMenu.js";
import { useExclusiveOpen } from "../../../../../hooks/useExclusiveOpen.js";
import {
  useMenuSurfaceAnchor,
  type MenuSurfaceAnchorSide,
} from "../../../../../hooks/useMenuSurfaceAnchor.js";
import { usePresence } from "../../../../../hooks/usePresence.js";
import type { MenuOwnProps } from "./Menu.type.js";

export function useMenuState({
  open,
  defaultOpen,
  onOpenChange,
  exclusiveId,
  anchorSide = "down",
}: Pick<
  MenuOwnProps,
  "open" | "defaultOpen" | "onOpenChange" | "exclusiveId" | "anchorSide"
> & { anchorSide?: MenuSurfaceAnchorSide }) {
  const exclusive = useExclusiveOpen(exclusiveId);
  const escapeHandlerRef = React.useRef<((e: KeyboardEvent) => boolean) | null>(
    null,
  );
  /** Set by MenuNestingProvider — runs nested exit then `then`. */
  const closeNestedThenRef = React.useRef<(then: () => void) => void>(
    (then) => then(),
  );
  const exclusiveOpen = exclusive?.open;
  const exclusiveOnOpenChange = exclusive?.onOpenChange;

  React.useEffect(() => {
    if (!exclusiveId || open === undefined || !exclusiveOnOpenChange) return;
    if (open && !exclusiveOpen) exclusiveOnOpenChange(true);
    else if (!open && exclusiveOpen) exclusiveOnOpenChange(false);
  }, [open, exclusiveId, exclusiveOpen, exclusiveOnOpenChange]);

  const menu = useDismissableMenu({
    open: exclusive ? exclusive.open : open,
    defaultOpen: exclusive ? undefined : defaultOpen,
    onOpenChange: (next) => {
      exclusive?.onOpenChange(next);
      onOpenChange?.(next);
    },
    onEscape: (e) => escapeHandlerRef.current?.(e) ?? false,
    bindDismiss: false,
  });

  const closeOrdered = React.useCallback(() => {
    closeNestedThenRef.current(() => menu.close());
  }, [menu]);

  const toggle = React.useCallback(() => {
    if (menu.open) closeOrdered();
    else menu.setOpen(true);
  }, [menu, closeOrdered]);

  // Outside click / Escape use ordered close (child → parent).
  React.useEffect(() => {
    if (!menu.open) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menu.rootRef.current?.contains(t)) return;
      // Surface + cascade flyouts portal to body (escape parent transform,
      // e.g. StickyDock overlay `transform` which would break `position:fixed`).
      if (
        t instanceof Element &&
        (t.closest("[data-menu-surface]") || t.closest("[data-menu-flyout]"))
      ) {
        return;
      }
      closeOrdered();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (escapeHandlerRef.current?.(e)) return;
      closeOrdered();
    };
    // Height-only resizes (mobile keyboard / URL bar) must not dismiss.
    let lastWidth = document.documentElement.clientWidth;
    const onResize = () => {
      const next = document.documentElement.clientWidth;
      if (next === lastWidth) return;
      lastWidth = next;
      closeOrdered();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menu.open, menu.rootRef, closeOrdered]);

  const liveAnchor = useMenuSurfaceAnchor(menu.open, menu.rootRef, anchorSide);
  const frozenAnchorRef = React.useRef(liveAnchor);
  if (liveAnchor) frozenAnchorRef.current = liveAnchor;

  const ready = menu.open && liveAnchor != null;
  const presence = usePresence(ready);
  const anchor = liveAnchor ?? (presence.mounted ? frozenAnchorRef.current : null);

  return {
    open: menu.open,
    setOpen: menu.setOpen,
    rootRef: menu.rootRef,
    close: closeOrdered,
    toggle,
    escapeHandlerRef,
    closeNestedThenRef,
    presence,
    anchor,
  };
}
