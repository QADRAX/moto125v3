"use client";

import * as React from "react";
import { normalizeYouTube } from "../../../../../utils/normalizeYouTube.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { YouTubeLinkProps } from "./YouTubeLink.type.js";
import { youTubeLinkStyles } from "./YouTubeLink.styles.js";

/** Compact YouTube icon control that opens the watch URL in a new tab. */
export function YouTubeLink({
  href,
  ariaLabel,
  className,
  size = 36,
  as = "button",
  onOpen,
  slots,
  slotProps,
}: YouTubeLinkProps) {
  const m = useUiMessages();
  const resolvedAria = ariaLabel ?? m.media.youtubeLinkAria;
  const { watchUrl } = normalizeYouTube(href);
  const url = watchUrl ?? href;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpen?.(url);
    if (as === "button") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const slot = useSlots(youTubeLinkStyles, {
    slots,
    slotProps,
    className,
    extras: {
      root: {
        style: { width: size, height: size },
        "aria-label": resolvedAria,
        onClick: handleClick,
      },
    },
  });

  if (as === "a") {
    return (
      <slot.root.Component
        component="a"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        {...slot.root.props}
      >
        <slot.icon.Component size={20} {...slot.icon.props} />
      </slot.root.Component>
    );
  }

  return (
    <slot.root.Component
      component="button"
      type="button"
      onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
      onKeyDown={(e: React.KeyboardEvent) => e.stopPropagation()}
      {...slot.root.props}
    >
      <slot.icon.Component size={20} {...slot.icon.props} />
    </slot.root.Component>
  );
}
