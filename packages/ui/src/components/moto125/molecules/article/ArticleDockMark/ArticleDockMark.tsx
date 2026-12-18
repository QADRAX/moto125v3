"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { ArticleDockMarkProps } from "./ArticleDockMark.type.js";

/**
 * Fixed responsive mark box (square or rectangular logos via contain).
 * Peeks into the ActionDock fade; zoom via theme.css on the host button.
 */
export function ArticleDockMark({
  label,
  imageUrl,
  imageAlt,
  variant = "brand",
  children,
}: ArticleDockMarkProps) {
  if (!imageUrl && !children) {
    return (
      <Text
        component="span"
        variant="dockAction"
        mb="none"
        data-article-dock-entity=""
        data-article-dock-mark=""
        data-article-dock-mark-fallback=""
      >
        {label}
      </Text>
    );
  }

  return (
    <Box
      shrink={0}
      overflow="visible"
      data-article-dock-entity=""
      data-article-dock-mark={variant === "icon" ? "icon" : "brand"}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={imageAlt ?? label}
          fit="contain"
          reveal={false}
        />
      ) : (
        children
      )}
    </Box>
  );
}
