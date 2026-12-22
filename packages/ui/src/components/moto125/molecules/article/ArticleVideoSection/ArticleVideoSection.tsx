"use client";

import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { YouTubeEmbed } from "../../../../shared/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { ArticleVideoSectionProps } from "./ArticleVideoSection.type.js";

/** Article body section: heading + YouTube embed. */
export function ArticleVideoSection({
  src,
  title,
  heading,
}: ArticleVideoSectionProps) {
  return (
    <Section
      id={ARTICLE_SECTION_IDS.video}
      data-article-section={heading}
      scrollMargin="dock"
      title={heading}
      mt="none"
      mb="lg"
    >
      <YouTubeEmbed src={src} title={title} />
    </Section>
  );
}
