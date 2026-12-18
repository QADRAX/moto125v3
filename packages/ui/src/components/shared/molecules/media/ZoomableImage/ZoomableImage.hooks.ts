import * as React from "react";
import { useModalLayer } from "../../../../../hooks/useModalLayer.js";

export type UseLightboxResult = {
  open: boolean;
  openLightbox: () => void;
  closeLightbox: () => void;
  /** Callback ref for the dialog element. */
  lightboxRef: (node: HTMLElement | null) => void;
};

/**
 * Lightbox open state with modal behavior (focus, Escape, scroll lock).
 * `onOpen` runs each time the lightbox is opened (analytics).
 */
export function useLightbox(onOpen?: () => void): UseLightboxResult {
  const [open, setOpen] = React.useState(false);

  const openLightbox = React.useCallback(() => {
    setOpen(true);
    onOpen?.();
  }, [onOpen]);

  const closeLightbox = React.useCallback(() => setOpen(false), []);

  const [node, lightboxRef] = React.useState<HTMLElement | null>(null);
  useModalLayer({ open, node, onClose: closeLightbox });

  return { open, openLightbox, closeLightbox, lightboxRef };
}
