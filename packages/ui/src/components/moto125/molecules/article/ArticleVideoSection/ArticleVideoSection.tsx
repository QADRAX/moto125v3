"use client";

import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import type { ArticleVideoSectionProps } from "./ArticleVideoSection.type.js";

/** Article body section: heading + YouTube embed. */
export function ArticleVideoSection({
  src,
  title,
  heading,
}: ArticleVideoSectionProps) {
  return (
    <Section title={heading} mt="none" mb="lg">
      <YouTubeEmbed src={src} title={title} />
    </Section>
  );
}
