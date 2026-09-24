"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";
import { zoomableImageStyles } from "./ZoomableImage.styles.js";

/**
 * Inline image with lightbox zoom — composes Figure, Overlay, IconButton, Image.
 */
export function ZoomableImage({
  src,
  alt = "",
  className,
  sx,
  onZoom,
  slots,
  slotProps,
}: ZoomableImageProps) {
  const m = useUiMessages();
  const [open, setOpen] = React.useState(false);

  const openLightbox = React.useCallback(() => {
    setOpen(true);
    onZoom?.({ src, alt });
  }, [src, alt, onZoom]);

  const closeLightbox = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeLightbox]);

  const slot = useSlots(zoomableImageStyles, {
    slots,
    slotProps,
    extras: {
      trigger: {
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox();
          }
        },
        onClickCapture: (e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          openLightbox();
        },
        onDragStart: (e: React.DragEvent) => e.preventDefault(),
      },
      thumbnail: { src, alt, className, sx },
      overlay: {
        open,
        onClose: closeLightbox,
        "aria-label": m.media.zoomDialogAria,
      },
      figure: {
        caption: alt || undefined,
        onClick: (e: React.MouseEvent) => e.stopPropagation(),
      },
      lightboxImage: { src, alt },
      closeButton: {
        onClick: closeLightbox,
        "aria-label": m.media.zoomCloseAria,
      },
    },
  });

  return (
    <>
      <slot.trigger.Component {...slot.trigger.props}>
        <slot.thumbnail.Component {...slot.thumbnail.props} />
      </slot.trigger.Component>

      <slot.overlay.Component {...slot.overlay.props}>
        <slot.figure.Component {...slot.figure.props}>
          <slot.lightboxImage.Component
            {...slot.lightboxImage.props}
            draggable={false}
          />
          <slot.closeButton.Component {...slot.closeButton.props}>
            ✕
          </slot.closeButton.Component>
        </slot.figure.Component>
      </slot.overlay.Component>
    </>
  );
}
