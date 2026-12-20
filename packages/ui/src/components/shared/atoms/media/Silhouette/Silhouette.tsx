"use client";

import * as React from "react";
import { useImageReady } from "../../../../../hooks/useImageReady.js";
import { cn } from "../../../../../utils/cn.js";
import { SILHOUETTE_SIZES, SILHOUETTE_TINTS } from "./Silhouette.constants.js";
import type { SilhouetteProps } from "./Silhouette.type.js";

/**
 * Cropped drawing. The tint is an SVG filter because a CSS mask needs CORS
 * headers that the media storage does not send.
 */
export function Silhouette({
  src,
  crop,
  sourceSize = [100, 100],
  tint,
  size = "fill",
  align = "center",
  reveal = false,
  label,
}: SilhouetteProps) {
  const filterId = React.useId();
  const { ready, imageProps } = useImageReady(src, reveal);
  return (
    <svg
      viewBox={(crop ?? [0, 0, ...sourceSize]).join(" ")}
      preserveAspectRatio={align === "end" ? "xMaxYMax meet" : "xMidYMid meet"}
      className={cn(
        "block shrink-0",
        SILHOUETTE_SIZES[size],
        !ready && "ui-media-skeleton rounded-sm",
      )}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {label ? <title>{label}</title> : null}
      {tint ? (
        <filter
          id={filterId}
          x="0"
          y="0"
          width="1"
          height="1"
          colorInterpolationFilters="sRGB"
        >
          <feFlood style={{ floodColor: SILHOUETTE_TINTS[tint] }} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      ) : null}
      <image
        {...imageProps}
        href={src}
        width={sourceSize[0]}
        height={sourceSize[1]}
        filter={tint ? `url(#${filterId})` : undefined}
      />
    </svg>
  );
}
