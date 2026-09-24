"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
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
    <Box className={className}>
      <Box
        sx={{ position: "relative", width: "full", aspectRatio: "video" }}
        onClick={() => onPlayClick?.({ src, embedUrl })}
      >
        <Box
          component="iframe"
          sx={{
            position: "absolute",
            left: "0",
            top: "0",
            height: "full",
            width: "full",
            border: "none",
          }}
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
