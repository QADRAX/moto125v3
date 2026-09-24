"use client";

import * as React from "react";
import { Image } from "../../../atoms/media/Image/Image.js";
import { Figure } from "../../../atoms/layout/Figure/Figure.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Overlay } from "../../../atoms/feedback/Overlay/Overlay.js";
import { ButtonBase } from "../../../atoms/actions/ButtonBase/ButtonBase.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";

/**
 * Inline image with lightbox zoom — composes Figure, Overlay, IconButton, Image.
 */
export function ZoomableImage({
  src,
  alt = "",
  className,
  sx,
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
      <ButtonBase
        component="span"
        role="button"
        tabIndex={0}
        focusRing="light"
        sx={{
          position: "relative",
          display: "inlineBlock",
          maxWidth: "full",
          my: "md",
          cursor: "zoomIn",
        }}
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
          loading="lazy"
          decoding="async"
          className={className}
          sx={{ height: "auto", hoverScale: "subtle", ...sx }}
        />
      </ButtonBase>

      <Overlay
        open={open}
        onClose={closeLightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Imagen a pantalla completa"
      >
        <Figure
          sx={{
            maxHeight: "viewport95",
            maxWidthViewport: "viewport95",
          }}
          caption={alt || undefined}
          captionSx={{ color: "whiteSoft" }}
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <Image
            src={src}
            alt={alt}
            draggable={false}
            fit="contain"
            sx={{
              maxHeight: "viewport95",
              maxWidthViewport: "viewport95",
              shadow: "xl",
            }}
          />
          <IconButton
            type="button"
            variant="overlay"
            size="medium"
            onClick={closeLightbox}
            aria-label="Cerrar imagen"
            sx={{ position: "absolute", top: "0", right: "0" }}
          >
            ✕
          </IconButton>
        </Figure>
      </Overlay>
    </>
  );
}
