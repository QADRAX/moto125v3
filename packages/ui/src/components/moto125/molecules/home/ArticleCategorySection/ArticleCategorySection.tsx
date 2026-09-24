"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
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
  const m = useUiMessages();
  const linkLabel = moreLabel ?? m.common.more;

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
            {linkLabel}
          </Anchor>
        </Show>
      }
    >
      <ArticleEmphasisGrid articles={articles} />
    </Section>
  );
}
