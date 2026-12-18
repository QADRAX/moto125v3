import * as React from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Open layers, last one on top: only the top layer handles the keyboard. */
const layers: symbol[] = [];
let bodyOverflow = "";

function pushLayer(id: symbol) {
  if (layers.length === 0) {
    bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  layers.push(id);
}

function removeLayer(id: symbol) {
  const index = layers.indexOf(id);
  if (index >= 0) layers.splice(index, 1);
  if (layers.length === 0) document.body.style.overflow = bodyOverflow;
}

function tabbables(node: HTMLElement): HTMLElement[] {
  return Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.tabIndex >= 0 && !el.closest("[inert]"),
  );
}

/** True while any modal layer is open (global shortcuts should stay quiet). */
export function isModalLayerOpen(): boolean {
  return layers.length > 0;
}

export type UseModalLayerOptions = {
  open: boolean;
  /** Dialog element, once mounted. */
  node: HTMLElement | null;
  /** Called on Escape. */
  onClose?: () => void;
  /** Focused on open. Defaults to the first tabbable element. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
};

/**
 * Modal behavior for any dialog surface: moves focus in, keeps Tab inside,
 * closes on Escape, locks page scroll and gives focus back on close.
 */
export function useModalLayer({
  open,
  node,
  onClose,
  initialFocusRef,
}: UseModalLayerOptions) {
  const onCloseRef = React.useRef(onClose);
  React.useEffect(() => {
    onCloseRef.current = onClose;
  });

  React.useEffect(() => {
    if (!open || !node) return;
    const id = Symbol("modal-layer");
    const previous = document.activeElement as HTMLElement | null;
    pushLayer(id);
    (initialFocusRef?.current ?? tabbables(node)[0] ?? node).focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (layers[layers.length - 1] !== id) return;
      if (e.key === "Escape" && !e.isComposing) {
        e.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab") return;
      const items = tabbables(node);
      const first = items[0] ?? node;
      const last = items[items.length - 1] ?? node;
      const active = document.activeElement;
      const inside = node.contains(active) && active !== node;
      if (
        e.shiftKey ? !inside || active === first : !inside || active === last
      ) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      removeLayer(id);
      const active = document.activeElement;
      const focusIsOurs =
        !active || active === document.body || node.contains(active);
      if (focusIsOurs && previous?.isConnected) previous.focus();
    };
  }, [open, node, initialFocusRef]);
}
