"use client";

import * as React from "react";
import { ZoomFrame } from "../../../atoms/media/ZoomFrame/ZoomFrame.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useMediaBoxReveal } from "../../../../../utils/useMediaBoxReveal.js";
import { useLightbox } from "./ZoomableImage.hooks.js";
import { zoomableImageStyles } from "./ZoomableImage.styles.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";

/**
 * Morphing zoomable image: crossfade ↔ skeleton in a `ZoomFrame`, one box
 * resize, lightbox via slots.
 */
export function ZoomableImage({
  src,
  alt = "",
  onZoom,
  priority = false,
  spacing = "article",
  zoomDialogAria = "Zoomed image",
  zoomCloseAria = "Close",
  slots,
  slotProps,
}: ZoomableImageProps) {
  const hostRef = React.useRef<HTMLElement | null>(null);
  const { displaySrc, frameStyle, imageStyle, skeletonStyle } =
    useMediaBoxReveal(src, hostRef, { priority });
  const onOpen = React.useCallback(
    () => onZoom?.({ src, alt }),
    [src, alt, onZoom],
  );
  const { open, openLightbox, closeLightbox, lightboxRef } =
    useLightbox(onOpen);

  const slot = useSlots(zoomableImageStyles, {
    slots,
    slotProps,
    extras: {
      overlay: {
        ref: lightboxRef,
        open,
        onClose: closeLightbox,
        "aria-label": zoomDialogAria,
      },
      figure: {
        caption: alt || undefined,
        onClick: (e: React.MouseEvent) => e.stopPropagation(),
      },
      lightboxImage: { src, alt, reveal: false },
      closeButton: {
        onClick: closeLightbox,
        "aria-label": zoomCloseAria,
      },
    },
  });

  return (
    <>
      <ZoomFrame
        hostRef={hostRef}
        src={displaySrc}
        alt={alt}
        priority={priority}
        spacing={spacing}
        frameStyle={frameStyle}
        imageStyle={imageStyle}
        skeletonStyle={skeletonStyle}
        onActivate={openLightbox}
      />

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
