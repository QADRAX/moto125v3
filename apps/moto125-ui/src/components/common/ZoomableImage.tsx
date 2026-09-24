"use client";

import { useGAEvent } from "@/hooks/useGAEvent";
import { useMediaBoxReveal } from "@moto125/ui/useMediaBoxReveal";
import * as React from "react";
import * as ReactDOM from "react-dom";

export interface ZoomableImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  /** Load immediately (skip IntersectionObserver). */
  priority?: boolean;
}

/**
 * App ZoomableImage: shared morph/crossfade hook + local lightbox + GA.
 */
export default function ZoomableImage({
  src,
  alt,
  className = "",
  onLoad,
  priority = false,
  ...rest
}: ZoomableImageProps) {
  const [open, setOpen] = React.useState(false);
  const hostRef = React.useRef<HTMLElement | null>(null);
  const { trackEvent } = useGAEvent();

  const { displaySrc, frameStyle, imageStyle, skeletonStyle } = useMediaBoxReveal(
    src,
    hostRef,
    { priority },
  );

  const openLightbox = React.useCallback(() => {
    setOpen(true);
    trackEvent("image_zoom", {
      image_src: src,
      image_alt: alt || "",
    });
  }, [src, alt, trackEvent]);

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
      <span ref={hostRef} className="block w-full">
        <span
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              openLightbox();
            }
          }}
          onClickCapture={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openLightbox();
          }}
          className={[
            "ui-media-box relative my-4 mx-auto block cursor-zoom-in overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-white/70",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          style={frameStyle}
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
            onLoad={onLoad}
            draggable={false}
            {...rest}
          />
        </span>
      </span>

      {open && typeof window !== "undefined"
        ? ReactDOM.createPortal(
            <div
              aria-modal="true"
              role="dialog"
              aria-label="Imagen a pantalla completa"
              className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90"
              onClick={closeLightbox}
            >
              <figure
                className="relative max-h-[95vh] max-w-[95vw] p-0 m-0"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[95vh] max-w-[95vw] object-contain shadow-2xl"
                  draggable={false}
                />
                <button
                  onClick={closeLightbox}
                  aria-label="Cerrar imagen"
                  className="absolute -top-3 -right-3 h-9 w-9 rounded-full bg-white/95 text-black shadow-md hover:bg-white transition-colors flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>
                {alt && (
                  <figcaption className="mt-3 text-center text-white/80 text-sm">
                    {alt}
                  </figcaption>
                )}
              </figure>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
