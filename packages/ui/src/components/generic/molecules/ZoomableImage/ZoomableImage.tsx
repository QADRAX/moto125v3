"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { Image } from "../../atoms/Image/Image.js";
import { Text } from "../../atoms/Text/Text.js";
import { Button } from "../../atoms/Button/Button.js";
import { Portal } from "../../atoms/Portal/Portal.js";
import { cn } from "../../../../utils/cn.js";
import type { ZoomableImageProps } from "./ZoomableImage.type.js";

/**
 * Inline image with lightbox zoom (parity with moto125-ui ZoomableImage).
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
        className={cn(
          "relative inline-block max-w-full my-4 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-white/70",
        )}
      >
        <Image
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "max-w-full h-auto transition-transform duration-200 ease-out hover:scale-[1.01]",
            className,
          )}
        />
      </Box>

      {open ? (
        <Portal>
          <Box
            component="div"
            role="dialog"
            aria-modal="true"
            aria-label="Imagen a pantalla completa"
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90"
            onClick={closeLightbox}
          >
            <Box
              component="figure"
              className="relative max-h-[95vh] max-w-[95vw] p-0 m-0"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <Image
                src={src}
                alt={alt}
                draggable={false}
                className="max-h-[95vh] max-w-[95vw] object-contain shadow-2xl"
              />
              <Button
                type="button"
                onClick={closeLightbox}
                aria-label="Cerrar imagen"
                className="absolute -top-3 -right-3 h-9 w-9 !p-0 rounded-full bg-white/95 text-black shadow-md hover:bg-white"
              >
                ✕
              </Button>
              {alt ? (
                <Text
                  component="figcaption"
                  variant="caption"
                  className="mt-3 text-center text-white/80"
                >
                  {alt}
                </Text>
              ) : null}
            </Box>
          </Box>
        </Portal>
      ) : null}
    </>
  );
}
