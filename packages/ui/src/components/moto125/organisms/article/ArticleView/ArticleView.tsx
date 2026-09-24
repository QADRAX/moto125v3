"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleViewProps } from "./ArticleView.type.js";
import { articleViewStyles } from "./ArticleView.styles.js";

/**
 * Article detail page: hero, content blocks, tag footer, and related carousel.
 */
export function ArticleView({
  article,
  relatedArticles = [],
  className,
  slots,
  slotProps,
}: ArticleViewProps) {
  const slot = useSlots(articleViewStyles, {
    slots,
    slotProps,
    className,
    extras: {
      hero: { article },
      content: {
        blocks: article.content,
        youtubeLink: article.youtubeLink,
        youtubeTitle: article.title ?? article.slug,
        motos: article.relatedMotos,
        companies: article.relatedCompanies,
      },
      footer: { article },
      carousel: { articles: relatedArticles },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.hero.Component {...slot.hero.props} />
      <slot.contentWrap.Component {...slot.contentWrap.props}>
        <slot.content.Component {...slot.content.props} />
        <slot.footer.Component {...slot.footer.props} />
      </slot.contentWrap.Component>
      <slot.carousel.Component {...slot.carousel.props} />
    </slot.root.Component>
  );
}
