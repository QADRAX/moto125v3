import type * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { ZoomFrameProps } from "./ZoomFrame.type.js";

/**
 * Zoom trigger frame: skeleton + raw `<img>` crossfade inside a sized box.
 * Uses spans (display:block) so it stays valid inside markdown `<p>`.
 * Raw img (not `Image`) so Image's lazy-reveal pipeline does not nest.
 */
export function ZoomFrame({
  hostRef,
  src,
  alt = "",
  priority = false,
  spacing = "article",
  frameStyle,
  imageStyle,
  skeletonStyle,
  onActivate,
}: ZoomFrameProps) {
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onActivate();
    }
  };

  const onClickCapture = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onActivate();
  };

  return (
    <span ref={hostRef} className="block w-full">
      <span
        role="button"
        tabIndex={0}
        className={cn(
          "ui-media-box relative mx-auto block cursor-zoom-in overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
          spacing === "article" && "my-8",
        )}
        style={frameStyle}
        onKeyDown={onKeyDown}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        <span
          aria-hidden
          className="ui-media-skeleton ui-media-fade pointer-events-none absolute inset-0"
          style={skeletonStyle}
        />
        <img
          src={src}
          alt={alt}
          className="ui-media-fade absolute inset-0 h-full w-full object-cover"
          style={imageStyle}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      </span>
    </span>
  );
}
