"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import type { ArticleVideoSectionProps } from "./ArticleVideoSection.type.js";

/**
 * Article body section: heading + YouTube embed.
 */
export function ArticleVideoSection({
  src,
  title,
  heading = "Vídeo de Youtube",
  className,
}: ArticleVideoSectionProps) {
  const m = useUiMessages();
  return (
    <Box component="section" sx={{ mb: "lg", spaceY: "md" }} className={className}>
      <SectionHeader>{heading}</SectionHeader>
      <YouTubeEmbed src={src} title={title ?? "Vídeo"} />
    </Box>
  );
}
