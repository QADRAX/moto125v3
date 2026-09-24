"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import type { ArticleVideoSectionProps } from "./ArticleVideoSection.type.js";

/**
 * Article body section: heading + YouTube embed.
 */
export function ArticleVideoSection({
  src,
  title,
  heading = "Vídeo de Youtube",
}: ArticleVideoSectionProps) {
  useUiMessages();
  return (
    <Section title={heading} mt="none" mb="lg">
      <YouTubeEmbed src={src} title={title ?? "Vídeo"} />
    </Section>
  );
}
