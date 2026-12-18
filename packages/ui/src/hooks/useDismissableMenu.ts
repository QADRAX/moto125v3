import * as React from "react";

export type UseDismissableMenuOptions = {
  /** Controlled open state. When set, internal state follows this value. */
  open?: boolean;
  /** Uncontrolled initial open. Ignored when `open` is set. */
  defaultOpen?: boolean;
  /** Fires whenever open changes (user or `setOpen`/`close`/`toggle`). */
  onOpenChange?: (open: boolean) => void;
  /**
   * Escape handler while open. Return `true` to consume the key without closing
   * (e.g. clear an inner search field first).
   */
  onEscape?: (event: KeyboardEvent) => boolean;
  /** Fires after the menu transitions to closed (outside click, Escape, or `close()`). */
  onClose?: () => void;
  /**
   * When false, skip document listeners (outside click / Escape / resize).
   * Caller owns dismiss — used by Menu for ordered child→parent close.
   */
  bindDismiss?: boolean;
};

export type UseDismissableMenuResult = {
  open: boolean;
  setOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  rootRef: React.RefObject<HTMLDivElement | null>;
  close: () => void;
  toggle: () => void;
};

/**
 * Open/close state for floating menus with click-outside + Escape dismiss.
 * Supports controlled (`open` + `onOpenChange`) and uncontrolled (`defaultOpen`) modes.
 */
export function useDismissableMenu(
  options: UseDismissableMenuOptions = {},
): UseDismissableMenuResult {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    onEscape,
    onClose,
    bindDismiss = true,
  } = options;

  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? Boolean(openProp) : uncontrolledOpen;

  const onOpenChangeRef = React.useRef(onOpenChange);
  const onEscapeRef = React.useRef(onEscape);
  const onCloseRef = React.useRef(onClose);
  onOpenChangeRef.current = onOpenChange;
  onEscapeRef.current = onEscape;
  onCloseRef.current = onClose;

  const rootRef = React.useRef<HTMLDivElement | null>(null);

  const setOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const resolved =
        typeof next === "function"
          ? next(isControlled ? Boolean(openProp) : uncontrolledOpen)
          : next;
      if (!isControlled) setUncontrolledOpen(resolved);
      onOpenChangeRef.current?.(resolved);
      if (!resolved) onCloseRef.current?.();
    },
    [isControlled, openProp, uncontrolledOpen],
  );

  const close = React.useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const toggle = React.useCallback(() => {
    setOpen((v) => !v);
  }, [setOpen]);

  React.useEffect(() => {
    if (!open || !bindDismiss) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (onEscapeRef.current?.(e)) return;
      close();
    };
    const onResize = () => {
      close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close, bindDismiss]);

  return { open, setOpen, rootRef, close, toggle };
}
