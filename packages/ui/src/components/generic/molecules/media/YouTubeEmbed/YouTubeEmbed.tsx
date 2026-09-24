"use client";

import { normalizeYouTube } from "../../../../../utils/normalizeYouTube.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { YouTubeEmbedProps } from "./YouTubeEmbed.type.js";
import { youTubeEmbedStyles } from "./YouTubeEmbed.styles.js";

/** Responsive 16:9 YouTube iframe with optional nocookie embed and play callback. */
export function YouTubeEmbed({
  src,
  title,
  className,
  privacyEnhanced = true,
  onPlayClick,
  slots,
  slotProps,
}: YouTubeEmbedProps) {
  const m = useUiMessages();
  const { embedUrl } = normalizeYouTube(src, { privacyEnhanced });
  if (!embedUrl) return null;

  const slot = useSlots(youTubeEmbedStyles, {
    slots,
    slotProps,
    className,
    extras: {
      aspect: { onClick: () => onPlayClick?.({ src, embedUrl }) },
      iframe: {
        src: embedUrl,
        title: title ?? m.media.youtubeEmbedTitle,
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
