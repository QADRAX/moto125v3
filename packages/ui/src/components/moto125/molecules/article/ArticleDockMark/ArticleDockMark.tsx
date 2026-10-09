"use client";

import type * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

export type ArticleDockMarkProps = {
  /** Accessible / fallback label when there is no image. */
  label: string;
  imageUrl?: string | null;
  imageAlt?: string;
  /**
   * `brand` = logo box; `icon` = compact control (YouTube).
   * @default "brand"
   */
  variant?: "brand" | "icon";
  /** Vector / icon content (e.g. YouTube) instead of a raster logo. */
  children?: React.ReactNode;
};

/** Shared dock trigger chrome for brand logos and the YouTube control. */
export const ARTICLE_DOCK_MARK_TRIGGER_STYLE = {
  overflow: "visible",
  background: "transparent",
  paddingInline: 2,
  paddingBlock: 0,
  height: "auto",
  alignSelf: "flex-end",
} as const;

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
