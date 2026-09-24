"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { cn } from "../../../../utils/cn.js";
import { normalizeYouTube } from "../../../../utils/normalizeYouTube.js";
import type { YouTubeEmbedProps } from "./YouTubeEmbed.type.js";

/**
 * Responsive 16:9 YouTube iframe — parity with moto125-ui YouTubeEmbed
 * (without cookie/GA coupling; optional privacyEnhanced + onPlayClick).
 */
export function YouTubeEmbed({
  src,
  title = "YouTube video",
  className,
  privacyEnhanced = true,
  onPlayClick,
}: YouTubeEmbedProps) {
  const { embedUrl } = normalizeYouTube(src, { privacyEnhanced });
  if (!embedUrl) return null;

  return (
    <Box className={cn(className)}>
      <Box
        className="relative w-full"
        style={{ paddingBottom: "56.25%" }}
        onClick={() => onPlayClick?.({ src, embedUrl })}
      >
        <iframe
          className="absolute left-0 top-0 h-full w-full border-0"
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </Box>
    </Box>
  );
}
