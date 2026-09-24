import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BoxProps } from "../../../../generic/atoms/layout/Box/Box.type.js";
import type { ArticleEmphasisGridProps } from "./ArticleEmphasisGrid.type.js";
import { articleEmphasisGridStyles } from "./ArticleEmphasisGrid.styles.js";

/**
 * Article card grid matching moto125-ui ArticleGrid:
 * 4 columns; first two (or all) span 2 cols at lg with emphasis sizing.
 */
export function ArticleEmphasisGrid({
  articles,
  allEmphasis = false,
  className,
  sx,
  slots,
  slotProps,
}: ArticleEmphasisGridProps) {
  const slot = useSlots(articleEmphasisGridStyles, {
    slots,
    slotProps,
    className,
    sx,
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {articles.map((article, i) => {
        const emphasis = allEmphasis || i < 2;
        const itemProps = mergeSlotProps<BoxProps>(
          slot.item.props as BoxProps,
          {
            sx: {
              ...(emphasis || allEmphasis ? { colSpanLg: 2 } : {}),
            },
          },
        );
        return (
          <slot.item.Component
            key={article.documentId ?? article.id}
            {...itemProps}
          >
            <slot.card.Component
              {...slot.card.props}
              article={article}
              emphasis={emphasis}
              size={emphasis ? "large" : "medium"}
            />
          </slot.item.Component>
        );
      })}
    </slot.root.Component>
  );
}
