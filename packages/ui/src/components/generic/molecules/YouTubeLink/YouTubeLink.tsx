"use client";

import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { YouTubeIcon } from "../../atoms/icons/YouTubeIcon.js";
import { normalizeYouTube } from "../../../../utils/normalizeYouTube.js";
import type { YouTubeLinkProps } from "./YouTubeLink.type.js";

/**
 * Compact YouTube icon link/button — parity with moto125-ui YouTubeLinkGA (no GA).
 */
export function YouTubeLink({
  href,
  ariaLabel = "Ver vídeo en YouTube (se abre en una pestaña nueva)",
  className,
  size = 36,
  as = "button",
  onOpen,
}: YouTubeLinkProps) {
  const { watchUrl } = normalizeYouTube(href);
  const url = watchUrl ?? href;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpen?.(url);
    if (as === "button") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const sx = {
    display: "inlineFlex" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    color: "white" as const,
    cursor: "pointer" as const,
    bg: "transparent" as const,
    border: "none" as const,
    p: "none" as const,
  };

  if (as === "a") {
    return (
      <Box
        component="a"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        sx={sx}
        className={className}
        onClick={handleClick}
        style={{ width: size, height: size }}
      >
        <YouTubeIcon size={20} />
      </Box>
    );
  }

  return (
    <Box
      component="button"
      type="button"
      aria-label={ariaLabel}
      sx={sx}
      className={className}
      onClick={handleClick}
      onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
      onKeyDown={(e: React.KeyboardEvent) => e.stopPropagation()}
      style={{ width: size, height: size }}
    >
      <YouTubeIcon size={20} />
    </Box>
  );
}
