"use client";

import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { YouTubeEmbed } from "../../../../generic/molecules/media/YouTubeEmbed/YouTubeEmbed.js";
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
      scrollMargin
      title={heading}
      mt="none"
      mb="lg"
    >
      <YouTubeEmbed src={src} title={title} />
    </Section>
  );
}
