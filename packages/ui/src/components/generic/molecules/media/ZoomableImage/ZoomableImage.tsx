"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { cn } from "../../../../../utils/cn.js";
import { useMediaBoxReveal } from "../../../../../utils/useMediaBoxReveal.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";
import { zoomableImageStyles } from "./ZoomableImage.styles.js";

/**
 * Morphing zoomable image: crossfade ↔ skeleton, one box resize, lightbox via slots.
 * Frame markup is owned here (raw img) so Image's lazy-reveal does not nest.
 * Lightbox slots only.
 */
export function ZoomableImage({
  src,
  alt = "",
  className,
  onZoom,
  priority = false,
  slots,
  slotProps,
}: ZoomableImageProps) {
  const m = useUiMessages();
  const [open, setOpen] = React.useState(false);
  const hostRef = React.useRef<HTMLElement | null>(null);

  const { displaySrc, frameStyle, imageStyle, skeletonStyle } = useMediaBoxReveal(
    src,
    hostRef,
    { priority },
  );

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
      overlay: {
        open,
        onClose: closeLightbox,
        "aria-label": m.media.zoomDialogAria,
      },
      figure: {
        caption: alt || undefined,
        onClick: (e: React.MouseEvent) => e.stopPropagation(),
      },
      lightboxImage: { src, alt, reveal: false },
      closeButton: {
        onClick: closeLightbox,
        "aria-label": m.media.zoomCloseAria,
      },
    },
  });

  return (
    <>
      {/* span (not div): valid inside markdown <p>; display:block for layout */}
      <span ref={hostRef} className="block w-full">
        <span
          role="button"
          tabIndex={0}
          className={cn(
            "ui-media-box relative mx-auto my-4 block cursor-zoom-in overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-white/70",
            className,
          )}
          style={frameStyle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightbox();
            }
          }}
          onClickCapture={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openLightbox();
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          <span
            aria-hidden
            className="ui-media-skeleton ui-media-fade pointer-events-none absolute inset-0"
            style={skeletonStyle}
          />
          <img
            src={displaySrc}
            alt={alt}
            className="ui-media-fade absolute inset-0 h-full w-full object-cover"
            style={imageStyle}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
        </span>
      </span>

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
