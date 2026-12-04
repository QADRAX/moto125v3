"use client";

import { normalizeYouTube } from "../../../../../utils/normalizeYouTube.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { YouTubeEmbedProps } from "./YouTubeEmbed.type.js";
import { youTubeEmbedStyles } from "./YouTubeEmbed.styles.js";

/** Responsive 16:9 YouTube iframe with optional nocookie embed and play callback. */
export function YouTubeEmbed({
  src,
  title = "YouTube video",
  privacyEnhanced = true,
  onPlayClick,
  slots,
  slotProps,
}: YouTubeEmbedProps) {
  const { embedUrl } = normalizeYouTube(src, { privacyEnhanced });
  if (!embedUrl) return null;

  const slot = useSlots(youTubeEmbedStyles, {
    slots,
    slotProps,
    extras: {
      aspect: { onClick: () => onPlayClick?.({ src, embedUrl }) },
      iframe: {
        src: embedUrl,
        title,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.aspect.Component {...slot.aspect.props}>
        <slot.iframe.Component {...slot.iframe.props} />
      </slot.aspect.Component>
    </slot.root.Component>
  );
}
