"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleVideoSectionProps } from "./ArticleVideoSection.type.js";
import { articleVideoSectionStyles } from "./ArticleVideoSection.styles.js";

/**
 * Article body section: heading + YouTube embed.
 */
export function ArticleVideoSection({
  src,
  title,
  heading,
  className,
  slots,
  slotProps,
}: ArticleVideoSectionProps) {
  const m = useUiMessages();
  const resolvedHeading = heading ?? m.article.videoTitle;

  const slot = useSlots(articleVideoSectionStyles, {
    slots,
    slotProps,
    className,
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...slot.header.props}>
        {resolvedHeading}
      </slot.header.Component>
      <slot.embed.Component
        {...slot.embed.props}
        src={src}
        title={title ?? m.article.videoEmbed}
      />
    </slot.root.Component>
  );
}
