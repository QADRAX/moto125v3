"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { SnapGrid } from "../../../../shared/atoms/layout/SnapGrid/SnapGrid.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { ArticleEmphasisGridProps } from "./ArticleEmphasisGrid.type.js";

/**
 * Article cards: a rail to swipe on phones. From `lg`, 4 columns whose first
 * two cards (or all) take 2, with emphasis sizing.
 */
export function ArticleEmphasisGrid({
  articles,
  allEmphasis = false,
}: ArticleEmphasisGridProps) {
  return (
    <SnapGrid cell="card">
      {articles.map((article, i) => {
        const emphasis = allEmphasis || i < 2;
        return (
          <Box
            key={article.documentId ?? article.id}
            height="full"
            colSpanLg={emphasis ? 2 : 1}
          >
            <ArticleMediaCard
              article={article}
              emphasis={emphasis}
              size={emphasis ? "large" : "medium"}
            />
          </Box>
        );
      })}
    </SnapGrid>
  );
}
