"use client";

import { Show } from "../../../../shared/atoms/layout/Show/Show.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { ArticleEmphasisGrid } from "../../media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { ArticleCategorySectionProps } from "./ArticleCategorySection.type.js";

/**
 * Home category block: section header + “Ver más” + emphasis article grid.
 */
export function ArticleCategorySection({
  title,
  moreHref,
  articles,
  moreLabel,
}: ArticleCategorySectionProps) {
  return (
    <Section
      aria-label={title}
      title={title}
      mt="none"
      mb="md"
      pt="lg"
      pb="lg"
      action={
        <Show from="sm">
          <Anchor href={moreHref} typography="label" underline="hover">
            {moreLabel}
          </Anchor>
        </Show>
      }
    >
      <ArticleEmphasisGrid articles={articles} />
    </Section>
  );
}
