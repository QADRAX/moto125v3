import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { ArticleEmphasisGridProps } from "./ArticleEmphasisGrid.type.js";

/**
 * Article card grid matching moto125-ui ArticleGrid:
 * 4 columns; first two (or all) span 2 cols at lg with emphasis sizing.
 */
export function ArticleEmphasisGrid({
  articles,
  allEmphasis = false,
  className,
  sx,
}: ArticleEmphasisGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridCols: 4,
        gap: "lg",
        itemsStretch: true,
        ...sx,
      }}
      className={className}
    >
      {articles.map((article, i) => {
        const emphasis = allEmphasis || i < 2;
        return (
          <Box
            key={article.documentId ?? article.id}
            sx={{
              height: "full",
              ...(emphasis || allEmphasis ? { colSpan: "lg2" } : {}),
            }}
          >
            <ArticleMediaCard
              article={article}
              emphasis={emphasis}
              size={emphasis ? "large" : "medium"}
            />
          </Box>
        );
      })}
    </Box>
  );
}
