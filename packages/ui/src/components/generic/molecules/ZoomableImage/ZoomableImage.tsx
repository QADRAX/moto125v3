"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Image } from "../../atoms/Image/Image.js";
import { Text } from "../../atoms/Text/Text.js";
import { Button } from "../../atoms/Button/Button.js";
import { Overlay } from "../../atoms/Overlay/Overlay.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";

/**
 * Inline image with lightbox zoom (parity with moto125-ui ZoomableImage).
 * Look & feel via atom `variant` / `size` — no Tailwind or `classes` wiring here.
 */
export function ZoomableImage({
  src,
  alt = "",
  className,
  onZoom,
}: ZoomableImageProps) {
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

  return (
    <>
      <Box
        component="span"
        variant="zoomTrigger"
        role="button"
        tabIndex={0}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox();
          }
        }}
        onClickCapture={(e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          openLightbox();
        }}
        onDragStart={(e: React.DragEvent) => e.preventDefault()}
      >
        <Image
          src={src}
          alt={alt}
          variant="zoomThumb"
          loading="lazy"
          decoding="async"
          className={className}
        />
      </Box>

      <Overlay
        open={open}
        onClose={closeLightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Imagen a pantalla completa"
      >
        <Box
          component="figure"
          variant="zoomFigure"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <Image src={src} alt={alt} variant="lightbox" draggable={false} />
          <Button
            type="button"
            size="lightboxClose"
            variant="text"
            onClick={closeLightbox}
            aria-label="Cerrar imagen"
          >
            ✕
          </Button>
          {alt ? (
            <Text component="figcaption" variant="lightboxCaption">
              {alt}
            </Text>
          ) : null}
        </Box>
      </Overlay>
    </>
  );
}
